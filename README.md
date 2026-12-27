# Engineering Harness

A shared OpenSpec preset for small, testable changes. This repository uses the preset to develop the harness itself.

## Check a change

Use Node.js 26.15.1 and Bun 1.5.0. From the repository root, run the following commands.

```sh
bun ci
bun run lefthook install
bun run check
```

The pre-commit hook fixes staged files with Biome, then runs TypeScript, Vitest and strict OpenSpec validation. CI checks the full tree. Use `bun run test` for Vitest alone.

## Reuse the preset

In a project initialized with OpenSpec 2.4.2, link a sibling checkout of this repository.

```sh
bun run openspec preset add engineering ../engineering-harness
bun run openspec new change example-change --preset engineering
bun run openspec instructions specs --change example-change
```

## When requirements change

Keep the issue short. Explain why the change matters, what users should see and how product will accept it. Put technical decisions in `design.md` and implementation steps in `tasks.md` on the ticket branch.

| What changed?                                             | Next step                                                                                                      |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Implementation choice or extra test of approved behaviour | Update affected artifacts and tests. Continue work.                                                            |
| Unclear or revised business rule                          | Keep the ticket In Progress. Pause affected work and ask product to approve the proposed wording in the issue. |
| Independently useful additional outcome                   | Propose a separate ticket.                                                                                     |

After approval, update the issue first. Carry the criterion IDs through the scenarios, tests and PR results. Link the approval in the PR. Reviewers verify approval and the meaning of the assertions. The shared workflow checks scenario structure and test results.

To see the instructions an agent receives during implementation, run `bun run openspec instructions apply --change example-change` in the consuming project.

## Share CI on GitHub.com

Call the workflow from a job with read-only access. Replace `COMMIT_SHA` with the full commit of the harness release you reviewed. Keep release permissions in a separate caller job.

```yaml
on:
  pull_request:
    types: [opened, synchronize, reopened, edited, ready_for_review]
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  checks:
    uses: amalv/engineering-harness/.github/workflows/quality.yml@COMMIT_SHA
    with:
      web: true
```

The caller supplies `.node-version` (Node 26 LTS), its Bun version in `package.json`, `bun.lock`, OpenSpec and a `check` script covering lint, types, unit tests and strict validation. Omit `web` for tooling projects. Web projects also supply `build`, Playwright Chromium and a `test:e2e` script that forwards Playwright flags.

Use one unique ID per scenario, for example `APP-7-AC01`, followed by one bullet each for Given, When and Then. In web projects, tag a Playwright test with `@APP-7-AC01`. A test can cover multiple IDs. Every current or proposed scenario needs a passing test in at least one browser project. Archived history, skipped tests and expected failures do not count. The full suite must also pass.

For local verification, run these commands from the web project with the harness checked out alongside it.

```sh
bun run build
PLAYWRIGHT_JSON_OUTPUT_NAME=results.json bun run test:e2e --reporter=list,json --forbid-only
node ../engineering-harness/scripts/acceptance.ts results.json
```

Omit the report argument to check scenario structure alone. The coverage table appears in the Actions summary. Matching IDs cannot establish product approval or prove what an assertion checks.

## Changelog

[GitHub Releases](https://github.com/amalv/engineering-harness/releases) is the changelog. After checks pass on main, semantic-release reads commits since the last tag and publishes release notes. The first releasable change creates v1.0.0.

Use the validated PR title as the squash commit subject. A `feat` adds a minor version, `fix` or `perf` adds a patch, and `!` or a `BREAKING CHANGE:` footer triggers a major release. Documentation and maintenance commits alone normally skip publication.
