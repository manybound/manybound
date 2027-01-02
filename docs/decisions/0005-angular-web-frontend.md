---
status: draft
tags:
    - Decision:Frontend:Web
---

# 0005: Angular web frontend

- status: draft
- date: 2027-01-02
- deciders:
    - Sebastian Kuxhaus

## Context

The web application needs catalogue management and eventually complex administration workflows such as comparison, reconciliation, and merge review.
It must support a multilingual interface and communicate with the backend using a shared contract.

## Decision

Build the web frontend with Angular and TypeScript, using Angular Material and CDK for components and Transloco for localization.
Use the backend REST interface and keep client-facing API representations distinct from canonical documents.
Exercise user workflows with Cucumber.js and Playwright.
Support administrative reconciliation and merge workflows in the web client, with authorization enforced by the backend.

## Consequences

- An opinionated framework and component toolkit provide structure for complex, data-dense workflows.
- English and German interfaces require maintained translation resources and terminology.
- Web behavior and API contracts must remain consistent with other clients without requiring identical visual design.
- Angular and its toolchain add frontend build and maintenance responsibilities.

## Alternatives considered

React, Vue, Svelte, Angular, and primarily server-rendered interfaces were considered.
As we want to decouple the backend and frontend development we dismissed the server-rendered interfaces.
We settled on Angular mainly because we already use it in other contexts and have therefore some familiarity with this framework.
The selected Angular approach provides a structured TypeScript frontend for interactive administration.

## Related

- [0003: Application architecture](0003-architecture.md)
