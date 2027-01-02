---
status: draft
tags:
    - Decision:Backend
    - Decision:Frontend
    - Decision:Authorization
---

# 0009: External OIDC authentication

- status: draft
- date: 2027-01-02
- deciders:
    - Sebastian Kuxhaus

## Context

The application needs individual accounts.
The intended self-hosted installation targets approximately 2 GiB RAM and must not depend on external internet services for normal operation.
The clients need standards-based authentication.
Application permissions should remain domain concerns.

## Decision

Use an external OIDC provider for authentication and keep application authorization and privacy rules within Manybound.
We select a suitable existing provider (e.g. Pocket ID) as the default self-hosted provider, with Keycloak or another compatible OIDC provider usable as an alternative.
The architecture must not require a provider-specific API for normal application operation.
Accounts are administrator-created or invited rather than self-registered.
Use issuer and subject together to identify external users, and use an appropriate authorization code flow for the clients.

## Consequences

- Operators must configure and maintain an identity provider, trusted HTTPS, account recovery, and backups.
- Provider behavior, native and web interoperability, revocation, offline behavior, and resource consumption require validation.
- Application authorization must still protect privileged operations and personal data.
- Development-only early slices may omit authentication only when using test data and must not be treated as production deployments.

## Alternatives considered

Application-managed credentials would add authentication and recovery responsibilities to Manybound.
We don't want to implement our own credential management.
Keycloak is a compatible alternative with broader identity-management capabilities, but its resource use needs particular attention on a constrained host.
Third-party social authentication is not required.

## Related
