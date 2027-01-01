// `check-prettier-ignores.js` verifies that files ignored by Git are also ignored by Prettier when
// Prettier can parse them.
//
// It scans ignored files via `git ls-files --others --ignored --exclude-standard` and checks each
// file with `prettier.getFileInfo()`. If it finds a Git-ignored file that Prettier may still
// format, it prints the file path and exits with status `1`. If all relevant files are ignored by
// Prettier, it prints a success message.
//
// Use this check to prevent accidental formatting of generated files, caches, or other ignored
//artifacts.
import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);

const notIgnoredByPrettier = [];

const git = spawn('git', ['ls-files', '--others', '--ignored', '--exclude-standard', '-z'], {
    stdio: ['ignore', 'pipe', 'inherit'],
});
git.stdout.setEncoding('utf8');
let spawnError;
git.once('error', (error) => {
    spawnError = error;
});
const gitExit = new Promise((resolveExit) => {
    git.once('close', (code, signal) => resolveExit({ code, signal }));
});

async function checkPath(path) {
    const { ignored, inferredParser } = await prettier.getFileInfo(path, {
        ignorePath: ['.gitignore', '.prettierignore'],
    });

    if (!ignored && inferredParser !== null) {
        notIgnoredByPrettier.push(path);
    }
}

let pending = '';
try {
    for await (const chunk of git.stdout) {
        pending += chunk;
        let separator;
        while ((separator = pending.indexOf('\0')) >= 0) {
            const path = pending.slice(0, separator);
            pending = pending.slice(separator + 1);
            if (path) {
                await checkPath(path);
            }
        }
    }
    if (pending) {
        await checkPath(pending);
    }
} catch (error) {
    git.kill();
    await gitExit;
    throw error;
}

const { code, signal } = await gitExit;
if (spawnError) {
    throw spawnError;
}
if (code !== 0) {
    throw new Error(`git ls-files exited with status ${code ?? signal}`);
}

if (notIgnoredByPrettier.length > 0) {
    console.warn(
        'Git-ignored files that Prettier may format; add them to the root .prettierignore:',
    );
    for (const path of notIgnoredByPrettier) {
        console.warn(`  ${path}`);
    }
    process.exitCode = 1;
} else {
    console.log('All Git-ignored, Prettier-supported files are ignored by Prettier.');
}
