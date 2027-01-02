import { RuleConfigSeverity, UserConfig } from '@commitlint/types';

const isCi = ['1', 'true'].includes((process.env.CI ?? '').toLowerCase());

const allowedTypes = [
    'build',
    'chore',
    'ci',
    'docs',
    'feat',
    'fix',
    'perf',
    'refactor',
    'revert',
    'style',
    'test',
];
if (!isCi) {
    // allow WIP commits locally, but not in CI
    allowedTypes.push('wip');
}

const config: UserConfig = {
    extends: ['@commitlint/config-conventional'],
    // CI validates final messages, so do not ignore `fixup!`/`squash!`/`amend!` there.
    // Locally we keep default ignores enabled so interactive rebases and autosquash
    // commit-rewriting workflows stay smooth.
    defaultIgnores: !isCi,
    ignores: [
        // don't check renovate dependency updates, they might get long titles and have no issues.
        // Example titles (with line break for formatting):
        //   chore(deps): update
        //     registry.access.redhat.com/ubi9/openjdk-21-runtime docker tag to v1.24-2.1778501187
        //   chore(deps): update github actions (major)
        //   chore(deps): update commitlint monorepo (minor)
        //   chore(deps): pin dependencies
        // commitMessage is full raw message including header, body and footer
        (commitMessage) =>
            /^chore\(deps\): (pin dependencies|lock file maintenance|update .+)/.test(
                commitMessage,
            ),
    ],
    rules: {
        // keep the summary concise
        'header-max-length': [RuleConfigSeverity.Error, 'always', 50],
        'body-max-line-length': [RuleConfigSeverity.Error, 'always', 72],
        // Always add an issue number
        'trailer-exists': [RuleConfigSeverity.Error, 'always', 'Issue'],
        // allowed types
        'type-enum': [RuleConfigSeverity.Error, 'always', allowedTypes],
        'scope-enum': [
            RuleConfigSeverity.Error,
            'always',
            {
                scopes: ['backend', 'web', 'ios'],
                scopesByType: {
                    docs: ['adr', 'dev', 'user'],
                    build: ['npm', 'gradle'],
                    ci: ['github'],
                    chore: ['deps', 'ide'],
                },
            },
        ],
    },
};

export default config;
