---
status: draft
tags:
    - Decision:Deployment
---

# 0002: Deployment environment

- status: draft
- date: 2027-01-02

## Context

Manybound is intended for a single self-hosted library shared by family and friends.
The initial sizing target is approximately 10,000 books and 10 users.
A family installation should be straightforward to operate on modest hardware without relying on external internet services for normal operation.

## Decision

Target a self-hosted deployment with a few CPU cores and approximately 2 GiB of memory for the complete installation.
Use Docker Compose files to provide a simple deployment of the application and its required services.
Consider support for smaller systems, such as small bare-bones machines, as a future possibility rather than a current minimum requirement.

## Consequences

- Deployment and operational choices must account for the resource use of the complete installation, including supporting services.
- Memory and CPU consumption must be measured under representative workloads before the target can be considered validated.
- Compose files provide a reproducible installation but require a compatible container runtime and persistent data storage.
- Smaller systems may require further optimization and have no guaranteed resource minimum at this stage.

## Alternatives considered

Larger server or managed cloud deployments can provide more resources but do not address the intended simple family self-hosting environment.
