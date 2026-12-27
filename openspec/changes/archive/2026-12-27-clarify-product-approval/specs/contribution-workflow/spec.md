## ADDED Requirements

### Requirement: Preserve product decisions during implementation

The preset SHALL distinguish product decisions from technical decisions and guide contributors through approval and traceability when expected behaviour changes.

#### Scenario: HAR-3-AC01 Keep the issue readable

- **GIVEN** an approved ticket
- **WHEN** a contributor plans the work
- **THEN** the ticket explains why and what will change in plain language

#### Scenario: HAR-3-AC02 Revise the technical plan

- **GIVEN** a technical decision that preserves approved behaviour
- **WHEN** the implementation changes
- **THEN** engineering can update the plan without another product review

#### Scenario: HAR-3-AC03 Resolve a changed requirement

- **GIVEN** a new or revised business rule
- **WHEN** the agent encounters it during implementation
- **THEN** the agent pauses affected work for explicit product approval in the issue

#### Scenario: HAR-3-AC04 Trace the approved revision

- **GIVEN** an approved revision
- **WHEN** the agent resumes work
- **THEN** reviewers can trace the revised criterion from the issue through tests to the PR
