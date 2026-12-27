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
