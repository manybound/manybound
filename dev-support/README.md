# Development Support

This directory contains helper scripts for local development workflows.

## check-prettier-ignores.js

`check-prettier-ignores.js` verifies that files ignored by Git are also ignored by Prettier.
Use this check to prevent accidental formatting of generated files, caches, or other ignored artifacts.

Run it with:

```bash
npm run format:ignore-check
```
