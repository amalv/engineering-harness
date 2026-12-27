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

After approval, update the issue first. Carry the criterion IDs through the scenarios, tests and PR results. Link the approval in the PR. Reviewers verify this evidence and the single Given, When and Then per scenario. Strict OpenSpec validation checks structure.

To see the instructions an agent receives during implementation, run `bun run openspec instructions apply --change example-change` in the consuming project.

## Changelog

[GitHub Releases](https://github.com/amalv/engineering-harness/releases) is the changelog. After checks pass on main, semantic-release reads commits since the last tag and publishes release notes. The first releasable change creates v1.0.0.

Use the validated PR title as the squash commit subject. A `feat` adds a minor version, `fix` or `perf` adds a patch, and `!` or a `BREAKING CHANGE:` footer triggers a major release. Documentation and maintenance commits alone normally skip publication.
