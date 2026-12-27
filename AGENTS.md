# Contributing

- Work in English. Keep the harness independent of application domains.
- Keep issues focused on why the change matters, what users should see and the acceptance criteria. Moving a ticket to In Progress signals product approval.
- Create a short-lived branch. Run `bun run openspec new change <name>` and follow `bun run openspec status --change <name>`.
- Keep technical decisions and tasks in OpenSpec. Commit the plan on the ticket branch before implementing it.
- Follow the preset's apply guidance when requirements change. Pause affected work until product explicitly approves revised behaviour in the issue. Link that decision in the PR.
- Follow the shared preset. Keep the same acceptance IDs in the issue, scenarios, tests and PR. Each scenario has exactly one Given, one When and one Then.
- Prove failure first. Run `bun run check` before requesting review. Report any checks you could not run.
- Use Conventional Commits. Link the issue in the PR and include an ID / Given / When / Then / Result table.
- Wait for explicit human approval before merging. After merge, archive the change with OpenSpec and verify the updated specifications.
