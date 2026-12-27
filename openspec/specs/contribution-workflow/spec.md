# contribution-workflow Specification

## Purpose

Give contributors early feedback on requirements and a reliable history of released changes.

## Requirements

### Requirement: Validate proposed work

The harness SHALL apply strict OpenSpec validation locally and on pull requests.

#### Scenario: HAR-1-AC01 Validate a complete change

- **GIVEN** a proposed change with complete specifications
- **WHEN** a contributor runs the project checks
- **THEN** the specifications pass validation

#### Scenario: HAR-1-AC02 Report incomplete requirements

- **GIVEN** a requirement without a scenario
- **WHEN** the pull request checks run
- **THEN** validation reports the missing scenario

### Requirement: Generate a release changelog

The harness SHALL derive the version and public GitHub release notes from Conventional Commits on main after successful checks.

#### Scenario: HAR-1-AC03 Publish a feature

- **GIVEN** a feature merged into the release branch
- **WHEN** the release workflow succeeds
- **THEN** the published changelog describes the feature from its commit message

#### Scenario: HAR-1-AC04 Skip documentation-only changes

- **GIVEN** only documentation changes since the last release
- **WHEN** the release workflow runs
- **THEN** the published version stays unchanged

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
