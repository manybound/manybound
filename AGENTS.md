# Agent Instructions for the Manybound Repository

Follow the conventions of `CONTRIBUTING.md`.

## Documentation

- The `docs` directory contains application documentation, development conventions, and architectural decisions.
- `README.md` provides a repository overview, so do not add application documentation to it.
- In Markdown files, use one sentence per line.

## Commit Conventions

This repository enforces commit conventions with commitlint.

- Read the rules before committing: `npx commitlint --print-config json`
- Validate a message before using it: `printf '%s' "<message>" | npx commitlint`
  (`exit 0` means valid)
- If the commit-msg hook rejects a commit, fix the rules named in brackets
  (e.g. `[subject-case]`) and retry. Never use `git commit --no-verify`.
