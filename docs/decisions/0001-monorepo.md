---
status: accepted
tags:
    - Decision:Organization
---

# 0001: GitHub monorepo

- status: accepted
- date: 2027-01-01
- deciders:
    - Sebastian Kuxhaus

## Context

The backend, web frontend, native client, contracts, specifications, deployment configuration, and documentation must evolve together.
Shared contracts and domain terminology are especially important for coordinating offline synchronization and AI-assisted development.

## Decision

Maintain the project in a GitHub monorepo and use GitHub Actions for continuous integration.
Keep contracts, behavioral specifications, and architecture documentation versioned alongside their implementations.
Add project areas as features require them rather than creating speculative scaffolding.

## Consequences

- Related contract and implementation changes can be reviewed together.
- Contributors can find architecture decisions and executable specifications alongside the code they govern.
- We use GitHub as hosting platform for code, build and issue tracking
- CI must select suitable environments, including macOS for native builds and tests.
- A shared repository requires clear ownership and module boundaries as the project grows.

## Alternatives considered

Separate repositories would provide independent repository lifecycles but make coordinated contract and cross-client changes more cumbersome.
