---
status: draft
tags:
    - Decision:Backend
    - Decision:Frontend
---

# 0008: Contract-first OpenAPI

## Status

- status: draft
- date: 2027-01-02
- deciders:
    - Sebastian Kuxhaus

## Context

Manybound has a Java backend and independently developed clients.
They need a shared and explicit API contract to coordinate changes support development.
The external API, internal domain model, and canonical documents have different responsibilities.

## Decision

Define REST APIs in OpenAPI before implementing the corresponding backend or client behavior.
Generate Java API interfaces and transport DTOs, TypeScript clients for Angular, and Swift clients for iOS and iPadOS from the contract.
Keep API transport types separate from internal domain objects and canonical document representations.
Version the contracts alongside the implementations in the monorepo.

## Consequences

- Backend and client implementations share an explicit interface that can be reviewed before implementation.
- Contract changes and their impact on each client must be coordinated.
- Generated code and its toolchain require maintenance and compatibility validation.
- Mapping between transport types and internal models adds work but avoids coupling the public API to persistence.

## Alternatives considered

In a code-first approach, Java controllers define the API and OpenAPI is generated from the implementation.
That would make the backend implementation the primary source of the contract rather than a shared design input for all clients.

## Related

- [0001: GitHub monorepo](0001-monorepo.md)
- [0004: Quarkus Backend](0004-quarkus-backend.md)
- [0005: Angular Web Frontend](0005-angular-web-frontend.md)
- [0006: Native Swift client](0006-native-swift-client.md)
