---
status: draft
tags:
    - Decision:Backend
---

# 0004: Quarkus backend

- status: draft
- date: 2027-01-02
- deciders:
    - Sebastian Kuxhaus

## Context

Manybound needs a Java backend with explicit transactions, JSON serialization, contract-first REST APIs, OIDC integration, and support for a modular monolith.
The deployment target is approximately 2 GiB RAM for the complete self-hosted installation.

## Decision

Use Quarkus for the Java backend, with Jakarta REST and CDI, blocking JDBC and jOOQ, and Jakarta Transactions.
Target Java LTS and native compilation toolchain.
Use JVM mode for development and validate native builds in CI early.
Use a native executable in production where practical and justified by measurements.
Enforce module boundaries with ArchUnit and appropriate language and build mechanisms.
Use Cucumber JVM for backend scenarios.

## Consequences

- Quarkus offers build-time initialization, native compilation support, and Jakarta APIs that fit the target architecture.
- JVM mode supports a fast development cycle while native compilation can be evaluated for the resource-constrained deployment.
- The complete installation's memory consumption must be measured under representative workloads rather than inferred from framework benchmarks.
- Native builds can take longer and require more build-time memory, additional reflection or serialization configuration, and different diagnostics.
- The project must enforce module boundaries without Spring Modulith.

## Alternatives considered

Spring Boot has a broader ecosystem, established Cucumber integration, straightforward jOOQ integration, and Spring Modulith support.
It also supports native compilation, but Quarkus's emphasis on build-time processing and native deployment was considered a better fit for the constrained hosting target.
Both frameworks support the required PostgreSQL, Flyway, and OIDC capabilities.
The intended scale does not require reactive programming or distributed infrastructure.

## Related

- [0003: Application architecture](0003-architecture.md)
