---
status: draft
tags:
    - Decision:Organization
    - Decision:Backend
    - Decision:Frontends
---

# 0003: Application architecture

- status: draft
- date: 2027-01-02
- deciders:
    - Sebastian Kuxhaus

## Context

Manybound targets a single shared library with approximately 10,000 books and 10 users.
The domain has meaningful boundaries, including catalogue, inventory, reading, reconciliation, and synchronization.
We want to have multiple users of the system.
Currently, we plan a full-featured web frontend and an offline capable mobile app for iOS.
Other possible examples are a native Android app.
We have experience with Java and want to deepen that experience rather than learn another backend language for this project.
We also want to use AI-assisted development while retaining understandable, verifiable requirements and effective tests.

## Decision

Split the application in backend and multiple frontends.
Build the backend as modular monolith with explicit domain boundaries.
Use command/query separation where necessary to support offline requirements.

Use Java for the backend to build on and deepen our existing experience.
Each frontend is developed independently using the matching technology, e.g. TypeScript or Swift.

Introduce modules and infrastructure incrementally through working vertical slices.
Use behavior-driven development (BDD) to specify business behavior before implementation.
Start with Cucumber for Java backend scenarios and express specifications in human-readable Gherkin that AI-assisted coding tools can also interpret.
Begin each feature with a verifiable specification, then use an AI-assisted coding tool to implement and test the feature guided by that specification.
Review the specifications and execute the scenarios to verify the resulting behavior.

Use Error Prone and ArchUnit as static-analysis guardrails for coding, including AI-assisted changes.
Use ArchUnit and appropriate language or build mechanisms to enforce module boundaries as modules are introduced.
Keep code automatically formatted using Spotless and Prettier.
Try mutation testing to assess test effectiveness and help humans and agents improve tests, without treating a mutation score as proof of test quality.

## Consequences

- Split in backend and frontends allows independent development using matching technologies
- Backend interfaces must provide a stable contract for different frontends.
- Domain behavior can be isolated from external interfaces and persistence while remaining in one deployable backend application.
- Java experience reduces the need to learn a new backend language while providing an opportunity to deepen existing skills.
- Executable scenarios provide a shared understanding of business behavior across the backend and frontends.
- Scenarios and step definitions require maintenance as behavior evolves, without duplicating every scenario at every layer.
- Specifications, AI-generated implementations, and test results still require review.
- Static analysis, formatting, and mutation testing add tooling and execution costs.
- Richer modeling is reserved for rules that benefit from it, such as reconciliation, verification, and synchronization.
- Module boundaries require active enforcement and cannot be assumed from package names alone.
- One application deployment avoids operational complexity but does not independently scale its modules.

## Alternatives considered

### Backend architecture

Independently deployed microservices allow separate deployment and scaling but add operational and distributed consistency costs without a demonstrated need at the intended scale.
The modular monolith provides explicit boundaries without requiring separate services.

### Backend language

Other backend languages could be suitable, but adopting one would require learning another language instead of developing our Java experience.
This is a team preference rather than a claim that Java is inherently superior.

### Development and testing approach

Implementing features without a verifiable behavioral specification would leave humans and AI-assisted tools without the same explicit description of expected behavior.
BDD provides that shared specification and executable feedback, but it does not replace other appropriate forms of testing.

Test-driven development (TDD) can complement BDD, including inside an AI agent's development loop.
However, its value for agentic development is debated: one exploratory comparison found no clear advantage from strict TDD, while another practitioner argues that its small increments may be less useful for agents.
We therefore choose specification-first BDD without requiring every implementation to follow a strict TDD cycle.

## Related

- [0002: Deployment environment](0002-deployment-environment.md)

## References

- [Cucumber](https://cucumber.io/)
- [TDD inside the agent loop - theater or actual value?](https://martinfowler.com/articles/exploring-gen-ai/tdd-in-the-agent-loop.html)
- [Why I Prefer BDD over SDD for Agentic Development](https://vitalets.github.io/posts/bdd-agentic-workflow/)
- [Practices I Abandoned with Agents: An Ode to Test-Driven Development](https://adamtornhill.substack.com/p/practices-i-abandoned-with-agents)
- [What Does Quality Look Like When Software Development Becomes Agentic?](https://www.youtube.com/watch?v=2QiguGJo1s4)
