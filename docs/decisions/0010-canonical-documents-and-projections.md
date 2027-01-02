---
status: accepted
tags:
    - Decision:Backend
    - Decision:Storage
---

# 0010: Canonical documents and relational projections

- status: draft
- date: 2027-01-02
- deciders:
    - Sebastian Kuxhaus

## Context

Manybound must support incomplete and evolving metadata, historical revisions, provenance, reconciliation, and long-term portability.
Its queries also need relational views of bibliographic, inventory, and user data.
The primary motivation is flexible schema evolution and the ability to rebuild query models, not editing authoritative files directly on disk.

## Decision

Store authoritative, versioned domain documents in PostgreSQL JSONB and maintain derived relational projections in the same database.
Canonical mutations, affected projection updates, and relevant synchronization changes commit in one transaction.
Preserve immutable catalogue revisions and all other information necessary to reconstruct domain state outside the projections.
Use jOOQ for explicit database access and Flyway for migrations.
Support versioned portable archives, with externally edited data entering through validated import and reconciliation rather than bypassing domain rules.

## Consequences

- Projections can be discarded and rebuilt without losing domain information.
- Synchronous projection updates favor immediate consistency but add work to each mutation.
- Application logic must enforce document validation, referential integrity, schema evolution, and safe concurrent updates.
- Portable export and restoration require explicit contracts, including media and identity mapping.
- Rebuild and restore behavior must be demonstrated by tests rather than assumed.

## Alternatives considered

Authoritative JSON files would make direct inspection easy but require custom multi-document transactions and crash recovery.
A separate document database plus relational database would add operational and consistency complexity.
Conventional relational tables as the sole authoritative model do not provide the selected document-oriented portability and schema evolution approach.
Full event sourcing is not required for the chosen revision and provenance model.

## Related
