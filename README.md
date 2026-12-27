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

The preset guides proposal writing, BDD scenarios, test-first tasks and archiving. Strict validation checks OpenSpec structure. Reviewers currently check the one-Given, one-When, one-Then rule.

## Changelog

[GitHub Releases](https://github.com/amalv/engineering-harness/releases) is the changelog. After checks pass on main, semantic-release reads commits since the last tag and publishes release notes. The first releasable change creates v1.0.0.

Use the validated PR title as the squash commit subject. A `feat` adds a minor version, `fix` or `perf` adds a patch, and `!` or a `BREAKING CHANGE:` footer triggers a major release. Documentation and maintenance commits alone normally skip publication.
