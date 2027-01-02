# How to Contribute

## Language

Use English as the primary language for communication and documentation.

## Getting Started

Manybound uses Node.js and npm for repository tooling.
Install [Node.js](https://nodejs.org/) `>= 24.0.0` and npm `>= 11`.
Then install dependencies:

```
npm install
```

## Local Checks

Run these checks before opening a pull request:

- `npm run format:lint`
- `npm run commitlint:all`

Use these commands when you need to fix or inspect local issues:

- `npm run format` to apply formatting
- `npm run commitlint:new` to lint commits on your branch against `origin/main`
- `npm run format:ignore-check` to validate Prettier ignore coverage

## Repository Structure

- Documentation and supporting files:
    - `docs`: documentation, development conventions, and architectural decisions
    - `dev-support`: development tooling and helper scripts
- Build system:
    - `.github`: GitHub Actions workflows for CI/CD
    - `.husky`: local Git hooks
- Other directories:
    - `.idea`: IntelliJ project configuration

## Commit Conventions

Scope each commit to one self-contained change.
Keep commits small whenever possible.
Every commit should be **independently buildable** and have **passing tests**.

Use [Conventional Commits](https://conventionalcommits.org) to write commit messages.
Use the body to explain _what_ and _why_, not how.
Prefer one issue per commit when possible.

### Commit Content

Keep each commit to one logical self-contained change.

Why this matters:

- Small commits are easier to review and safer to revert
- Isolated changes improve debugging with tools like `git bisect` and `git annotate`
- Clear commit boundaries make history easier to understand and reuse

Avoid these patterns:

- Mixing formatting-only edits with behavioral changes
- Combining unrelated fixes/features in one commit
- Shipping a large feature as one giant commit when it can be split into reviewable steps

Rule of thumb: if a change can be split into a sequence of meaningful commits, split it.

### Commit Message

A commit message should provide a meaningful description of the change.

It is written in the standard Git format:

- a summary line
- a blank line
- an optional body
- exactly one Issue trailer, plus optional repeatable trailers (`Ref`, `Co-authored-by`)

#### Summary (Conventional Commits)

The summary line must follow the [Conventional Commits specification](https://www.conventionalcommits.org/en/v1.0.0/):

```
<type>(optional scope): short description
```

Example:

```
docs(commit): describe commit message structure
```

Commit types for user-visible changes:

- `feat`: new feature
- `fix`: bug fix
- `perf`: improved performance

Commit types for developer-facing changes:

- `refactor`: code structure without behavioral changes
- `style`: formatting that does not affect the meaning of the code
- `test`: tests

Commit types for environment changes:

- `build`: build system (e.g. Gradle build)
- `chore`: external dependencies or tooling
- `ci`: continuous integration (e.g. GitHub Actions)

Commit types for other changes:

- `docs`: documentation
- `revert`: revert a previous commit

#### Body

The body is separated from the summary by a blank line.
The text must be hard-wrapped at 80 characters.
Paragraphs should be separated by a blank line.

Use the body to explain what changed and why.
In most cases, you can omit implementation details.

Include the following information:

- The problem being solved and why it matters
- How the commit addresses the problem
- User-facing or developer-facing impact
- Important side effects, trade-offs, or risks
- Constraints, follow-up work, or known limitations
- References to related issues, tickets, or discussions (if available)
- Enough context so a reviewer unfamiliar with the task can understand the change

#### Trailer

Git trailers provide structured metadata in commit messages.
Trailers appear at the end of a commit message in the form `Key: value`.
They are designed to be human-readable and machine-parsable (use [git interpret-trailers](https://git-scm.com/docs/git-interpret-trailers)).

We currently use the following trailers:

- Issue
- Ref
- Co-authored-by

##### Issue Trailer (required)

Indicates the primary issue that the commit addresses.
Must appear exactly once per commit.

Supported formats:

- `Issue: #1234` (GitHub issue)

##### Ref Trailer (optional, repeatable)

References related issues without implying the exact relationship.
May appear multiple times per commit.

Typical use cases:

- background context
- dependencies
- follow-up work
- related bugs

Examples:

- `Ref: https://example.com/issue/1234` (URL)
- `Ref: org/repo#1234` (other GitHub issue)
- `Ref: JIRA-1234` (Jira issue)

##### Co-authored-by Trailer (optional, repeatable)

The `Co-authored-by` trailer is added for each additional author (e.g., in team or mob programming).
It may appear multiple times.
It is used by platforms (e.g. GitHub) to attribute contributions.

It follows standard Git format:

```
Co-authored-by: Name <email>
```

#### Complete Example

```
docs(commit): describe commit message structure

Explain the motivation behind introducing a commit message guideline
and how it improves readability and collaboration.

Issue: #4
Ref: manybound/manybound#1234
Ref: https://example.com/help-desk/1234
Co-authored-by: Sebastian Kuxhaus <sebastian@kuxhaus.de>
Co-authored-by: Samantha Kuxhaus <samantha@kuxhaus.de>
```

See also [Git Commit Good Practice](https://wiki.openstack.org/wiki/GitCommitMessages) for longer explanations and examples.

### Tool Support

We use [commitlint](https://commitlint.js.org/) with the [Conventional Commits config (`@commitlint/config-conventional`)](https://github.com/conventional-changelog/commitlint/tree/master/%40commitlint/config-conventional).

_GitHub Actions_ validates commit messages on pull requests and pushes to `main`.

[_Husky_](https://typicode.github.io/husky/) validates commit messages locally before they are pushed.

The `AGENTS.md` file contains information about how to use commitlint locally and how to fix commit messages that are rejected by the commit-msg hook.

### Pull Requests

Open focused pull requests that match the scope of your commits.
Describe the problem, the implemented change, and relevant validation.
Link the related issue in the pull request description.

### Linear History

We require a linear Git history and do not allow merge commits.
A linear history is easier to read, simpler to debug with tools like `git bisect`, and makes regressions easier to track to a specific change.
Before pushing, rebase your local commits on top of the current target branch (usually `main`).

### GitHub

We do not use GitHub’s auto\-close feature.
One issue is often handled in several commits or pull requests.
We close issues on the board when all related work is finished.
