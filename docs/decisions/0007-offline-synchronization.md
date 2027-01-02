---
status: draft
tags:
    - Decision:Backend
    - Decision:Frontend:iOS
---

# 0007: Server-authoritative offline synchronization

- status: draft
- date: 2027-01-02
- deciders:
    - Sebastian Kuxhaus

## Context

Clients should be able to browse, create, and modify supported data without connectivity.
Multiple users may change the same records, and conflicts must not interrupt cataloguing or cause information to disappear.
Devices need only current authorized data, not the server's full provenance or revision history.

## Decision

The server remains authoritative, while offline capable clients maintain a local representation of current authorized data and a durable queue of explicit operations.
Operations use stable identities and idempotent submission so retries do not duplicate effects.
The server validates authorization and concurrency, applies compatible changes, and preserves unresolved conflicts for later review.
Clients receive relevant current changes and operation outcomes through a versioned synchronization contract.
Administrative merging and conflict resolution are web-only and must be enforced by the backend.
Pending unsynchronized changes must survive application updates.

## Consequences

- Clients remain useful offline but require local persistence, synchronization state, and conflict handling.
- Reconciliation of external imports and device synchronization may share review concepts but have distinct ingestion mechanisms.
- The backend must enforce permissions regardless of which client submits an operation.
- Compatibility windows, revoked access, account changes, conflict details, and recovery of pending operations require explicit design and tests.
- Synchronization data and authoritative mutations must remain transactionally consistent.

## Alternatives considered

Online-only use and a read-only offline cache do not meet the offline editing requirement.
A fully decentralized local-first design would introduce additional synchronization complexity beyond the server-authoritative requirement.
Last-write-wins would risk silently discarding conflicting changes.

## Related

- [0006: Native Swift client](0006-native-swift-client.md)
