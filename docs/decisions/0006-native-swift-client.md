---
status: draft
tags:
    - Decision:Frontend:iOS
---

# 0006: Native Swift client

- status: draft
- date: 2027-01-02
- deciders:
    - Sebastian Kuxhaus

## Context

Manybound needs a first-class native experience on iPhone and iPad, including offline browsing and supported offline changes.
The application must connect to a configurable self-hosted server and preserve local work across updates.

## Decision

Build native iOS and iPadOS clients with SwiftUI, GRDB/SQLite local persistence, and String Catalogs for localization.
Use the shared REST/OpenAPI and synchronization contracts with server-authoritative behavior.
Use Swift Testing and XCUITest for native tests and prepare distribution through at least TestFlight.
Do not expose administrative merging or conflict resolution in the native client.
The backend also enforces that boundary.

## Consequences

- Native platform conventions and offline access can be supported directly.
- The team must maintain a separate Swift implementation and a macOS build and test environment.
- Local migrations, account isolation, durable pending operations, and synchronization behavior require careful testing.
- The minimum supported OS version and detailed distribution process remain to be decided.

## Alternatives considered

A shared web-only experience would not meet the first-class native and offline requirements.
SwiftData and Core Data were considered for local persistence.
GRDB was selected for explicit SQLite schema, transaction, and synchronization control.

## Related

- [0007: Server-authoritative offline synchronization](0007-offline-synchronization.md)
