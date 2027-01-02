---
title: Architecture
status: draft
tags:
    - Architecture
---

# Architecture

This document describes the **target architecture** for Manybound.
The actual implementation might temporarily differ from this architecture.
The architecture and its implementation will evolve through small, working increments, with significant changes recorded in [architecture decision records](../decisions/index.md).

> [!WARNING]
> This is a first AI generated architecture.
> It was added after a first architecture interview and contains the current shared understanding about the target architecture.
> It sometimes lacks detail and will be reworked while we develop the system.

## 1. Introduction and goals

Manybound is intended to be an open-source, self-hosted library application for friends and family.
One installation manages a shared library while supporting individual reading histories and personal or shared collections.
The initial sizing target is approximately 10,000 books and 10 users.

The central goals are to:

- Separate bibliographic identity from ownership, including works, expressions, editions, and individual copies.
- Support historical books, incomplete metadata, multiple translations, compound publications, and relationships between works.
- Preserve source information, conflicting claims, verification, and revision history without forcing immediate resolution.
- Provide a multilingual web application and offline-capable native iOS and iPadOS applications.
- Preserve user data through portable archives and rebuildable query projections.

Users catalogue and browse the library, maintain inventory and collections, and record reading activity.
Administrators manage the installation and perform privileged reconciliation operations.
Contributors and maintainers need explicit contracts, executable specifications, and documented architecture decisions.

## 2. Constraints

- The application is a modular monolith maintained in a GitHub monorepo.
- The backend uses Quarkus, Java 25 LTS subject to toolchain compatibility, Gradle Kotlin DSL, PostgreSQL, jOOQ, Flyway, and Jakarta Transactions.
- The web client uses Angular, TypeScript, Angular Material and CDK, and Transloco.
- Native iOS and iPadOS clients use SwiftUI, GRDB/SQLite, and String Catalogs.
- APIs are contract-first REST/OpenAPI; canonical document contracts use JSON Schema.
- External OIDC handles authentication, with Pocket ID as the intended default and other compatible providers supported.
- Deployment targets Docker Compose, Caddy, a few CPU cores, and approximately 2 GiB RAM for the complete installation.
- Normal operation must not require external internet services.
- Documentation and specifications are in English, while the application supports English and German and an extensible multilingual domain vocabulary.
- Backend BDD uses Cucumber JVM, and web BDD uses Cucumber.js and Playwright.
- The open-source license is not yet decided.

These are target choices, not evidence that the components have already been integrated or that the resource target has been met.

## 3. System scope and context

The following C4-style context diagram shows the intended system and its external relationships.

```mermaid
flowchart LR
    member["Library member"] --> system["manybound"]
    admin["Library administrator"] --> system
    system --> idp["Self-hosted OIDC provider"]
    source["External data sources and files"] --> system
    system --> archive["Portable archive and media"]
```

Members use web or native clients to interact with the shared library, subject to their permissions.
External imports are optional inputs rather than dependencies for normal operation.
The identity provider supplies authentication, while manybound owns application authorization and privacy rules.
Portable archives are distinct from routine operational backups and reconciliation imports.

## 4. Solution strategy

The system favors a modular monolith, explicit module boundaries, lightweight hexagonal architecture, selective domain-driven design, and pragmatic command/query separation.
Canonical documents are authoritative, and relational query projections are derived, disposable, and rebuildable.
Updates to canonical data, affected projections, and relevant synchronization changes must commit transactionally.
The server is authoritative, while native clients retain current authorized data and durable offline operations.
Sources, claims, verification, and unresolved conflicts are preserved so that reconciliation can happen later.

The first development slice should create a work with a title, persist its canonical document and projection, and display it in the web application.
An iOS client follows early, with offline features and further domain capabilities introduced incrementally.
Any unauthenticated early deployment is for development with test data only, not real multi-user use.

## 5. Building block view

### Target containers

This C4-style container view is a logical target, not a description of currently deployed services.

```mermaid
flowchart TB
    web["Angular web client"] --> api["Quarkus application"]
    native["SwiftUI native client"] --> api
    native --> local["Local SQLite database and operation queue"]
    api --> db["PostgreSQL: canonical documents and projections"]
    api --> media["Persistent media storage"]
    web -. "OIDC login" .-> idp["External OIDC provider"]
    native -. "OIDC login" .-> idp
    api -. "OIDC integration" .-> idp
    proxy["Caddy reverse proxy"] --> web
    proxy --> api
```

The local database contains current authorized data rather than full server history.
The precise media storage and client synchronization contracts will be specified as those features are introduced.

### Logical backend modules

These boundaries are logical responsibilities, not separate services or a requirement to create every module immediately.

| Module          | Responsibility                                                                 |
| --------------- | ------------------------------------------------------------------------------ |
| Catalogue       | Works, expressions, editions, agents, contributors, series, and relationships. |
| Inventory       | Library items, bound publications, locations, and movements.                   |
| Reading         | Reading experiences, progress, completion, and ratings.                        |
| Collections     | Personal and shared, manual and dynamic collections.                           |
| Reconciliation  | Sources, imports, matching, conflicts, and merges.                             |
| Verification    | Field verification, record review, and inventory observations.                 |
| Synchronization | Device operations, change feeds, and offline consistency.                      |
| Identity        | Application users, permissions, and privacy.                                   |
| Media           | Cover images and media assets.                                                 |
| Configuration   | Field definitions, language preferences, and library settings.                 |
| Portability     | Archive export, restoration, and data migration.                               |

## 6. Runtime view

### Canonical update

An application command validates an authorized change against domain rules and the relevant document version.
The server writes the canonical state and its history, updates affected projections, and records relevant synchronization changes in one transaction.
If the transaction fails, none of those changes is committed.

### Offline operation

A native client records an operation durably when a supported change is made offline.
After reconnection, the server authenticates and authorizes the operation, handles retries idempotently, and checks for conflicts.
Compatible changes may be applied, while conflicting information is preserved for later review.
The client receives the outcome and current authorized changes without silently losing pending work.

### Import and reconciliation

An import retains source information and creates or updates records without silently discarding conflicting claims.
Potential matches and conflicts can remain unresolved while the library remains usable.
Verified values must not be automatically overwritten by untrusted sources.
Administrative merges and conflict resolution are web-only capabilities enforced by the backend, not merely hidden in native clients.

## 7. Deployment view

A self-hosted installation is intended to run the application, PostgreSQL, reverse proxy, static web assets, and an OIDC provider using Docker Compose.
The default provider is planned to be Pocket ID, with external compatible providers supported.
Native clients connect to the configured installation and retain their local data on the device.
Persistent database and media storage require an operational backup and restoration procedure.

JVM mode is intended for development.
A native backend executable is preferred for production where practical, with early native build validation and actual resource measurements rather than assumed savings.
The 2 GiB target includes the complete deployment and must be verified under representative workloads.
Private-network identity-provider access and trusted HTTPS configuration require explicit deployment guidance.

## 8. Cross-cutting concepts

### Domain and data integrity

Works, expressions, editions, and physical library items have distinct identities.
An edition can contain multiple expressions, and a physical item can contain multiple bound editions.
ISBNs are optional external identifiers, never internal primary keys.
Stable UUIDs, provenance, immutable catalogue revisions, and preserved source claims support reconciliation and portability.
Anything required to reconstruct domain state must be authoritative rather than stored only in projections.

### Localization and configuration

UI language, original work language, expression language, and metadata language are independent.
A work retains its original title and may display a localized title derived from an expression.
Language-specific metadata values can be verified and reconciled independently.
Global installation-level field configuration may hide standard fields or define custom fields without deleting preserved data.
The domain dictionary is intended to define stable concepts and English and German terminology, extensible to additional languages.

### Security and privacy

OIDC is delegated to an external provider, while manybound enforces application permissions.
Reading activity is private by default and can be selectively shared.
The native client must not expose another user's private cached data when accounts change.
Authentication and authorization must be present before real multi-user use.

### Portability and recovery

A versioned archive is intended to preserve domain data, history, provenance, and media for complete restoration.
Restoration replaces the target library; reconciliation is a separate import operation.
Derived projections and device synchronization cursors are not authoritative domain data.
Restoring users into an installation with a different identity provider requires identity mapping.

### Development and quality assurance

Specifications precede implementation, and API contracts precede client and server implementation.
Backend Cucumber scenarios and Playwright-backed web scenarios should cover behavior at the appropriate layer without duplicating every test.
Swift Testing and XCUITest cover native behavior, while ArchUnit enforces module boundaries as they are introduced.
Each increment should leave a working application and avoid speculative infrastructure.

## 9. Architecture decisions

The [decision index](../decisions/index.md) records all foundational decisions and their consequences.

## 10. Quality requirements

| Quality goal       | Architectural expectation                                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Data integrity     | Canonical mutations and affected projections commit together, and verified values are protected from untrusted automatic overwrites. |
| Recoverability     | Domain state and media can be restored from a complete archive, and projections can be rebuilt from authoritative data.              |
| Offline resilience | Supported native changes remain durable across restarts and updates, and retries do not duplicate operations.                        |
| Privacy            | Users see only authorized data, including on shared or previously used devices.                                                      |
| Usability          | Incomplete records and unresolved conflicts do not block ordinary cataloguing.                                                       |
| Portability        | Document formats are versioned and independent of derived relational schemas.                                                        |
| Operability        | A complete self-hosted deployment targets approximately 2 GiB RAM and works without external internet services.                      |

These are architectural requirements, not measured or implemented guarantees.

## 11. Risks and open questions

- The 2 GiB deployment target and performance at approximately 10,000 books require measurement, especially during imports, projection rebuilds, synchronization, and archive operations.
- Quarkus, Java 25, jOOQ, Cucumber, and the native compilation toolchain require compatibility validation.
- Pocket ID must be validated for web and native OIDC flows, offline-related authentication behavior, recovery, backup, trusted HTTPS, and the intended deployment constraints.
- The synchronization protocol, supported compatibility window, authorization changes, and account isolation require detailed design and acceptance tests.
- Safe merge reversal after subsequent changes needs explicit rules and review workflows.
- Localized title selection and fallback need precise specification for ambiguous or missing values.
- Archive format, restore safeguards, user identity mapping, and schema evolution need detailed contracts.
- The open-source license remains undecided.

## 12. Glossary

This initial glossary is not a substitute for the planned extensible multilingual domain dictionary.

| Term               | Meaning                                                                                                  | Example                              |
| ------------------ | -------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| Work               | An intellectual or artistic creation independent of a particular publication or copy.                    | The Hobbit                           |
| Expression         | A realization of a work, such as a translation or revision.                                              | German translation by Wolfgang Krege |
| Edition            | A published manifestation that can contain one or more expressions.                                      | Particular hardcover publication     |
| Library item       | An individually identifiable physical copy, which can contain multiple bound editions.                   | Your grandfather's Hardcover         |
| Agent              | Contributor with independent identity                                                                    | J.R.R. Tolkien                       |
| Contribution       | Association between an agent and bibliographic entity                                                    | Author, translator, illustrator      |
| Identifier         | Optional external identifier                                                                             | ISBN-10, ISBN-13, ASIN, DOI          |
| Canonical document | An authoritative representation of domain state, independent of query projections.                       |                                      |
| Projection         | A derived representation optimized for queries and rebuildable from authoritative data.                  |                                      |
| Reconciliation     | The process of matching and resolving source claims without silently discarding conflicting information. |                                      |
| Verification       | An explicit confirmation of a specific value, record, or inventory observation.                          |                                      |
