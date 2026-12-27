# Contributing

- Work in English. Keep the harness independent of application domains.
- Start from one approved issue and one observable outcome. Clarify unresolved business rules on the issue.
- Create a short-lived branch. Run `bun run openspec new change <name>` and follow `bun run openspec status --change <name>`.
- Follow the shared preset. Keep the same acceptance IDs in the issue, scenarios, tests and PR. Each scenario has exactly one Given, one When and one Then.
- Prove failure first. Run `bun run check` before requesting review. Report any checks you could not run.
- Use Conventional Commits. Link the issue in the PR and include an ID / Given / When / Then / Result table.
- Wait for explicit human approval before merging. After merge, archive the change with OpenSpec and verify the updated specifications.
