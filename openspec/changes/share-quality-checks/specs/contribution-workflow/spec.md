## ADDED Requirements

### Requirement: Check acceptance evidence

Participating projects SHALL validate each scenario's ID and single Given, When and Then in order. Web pull requests SHALL report coverage by ID using actual passing browser results. Missing, skipped and expected-failure results alone SHALL fail coverage.

#### Scenario: HAR-5-AC01 Share validation

- **GIVEN** a project using the shared checks
- **WHEN** a pull request is opened
- **THEN** the project receives the standard quality checks

#### Scenario: HAR-5-AC02 See passing criteria

- **GIVEN** a web project with a passing browser test for each criterion
- **WHEN** the checks finish
- **THEN** reviewers see each covered criterion ID

#### Scenario: HAR-5-AC03 Flag missing coverage

- **GIVEN** a criterion with only skipped or missing tests
- **WHEN** the checks finish
- **THEN** the check fails with the uncovered ID

#### Scenario: HAR-5-AC04 Reject extra BDD steps

- **GIVEN** a scenario with extra acceptance steps
- **WHEN** a contributor runs the checks
- **THEN** the check identifies the malformed scenario

#### Scenario: HAR-5-AC05 Keep browsers on pull requests

- **GIVEN** a change merged into the default branch
- **WHEN** the shared checks run
- **THEN** browser tests stay off
