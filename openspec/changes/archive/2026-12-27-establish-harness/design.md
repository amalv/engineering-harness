## Context

The harness is its own first consumer. Its public pull requests can contain untrusted code.

## Decisions

- Use the native spec-driven schema with a repository-relative preset. This lets a second project reuse the guidance without copying it.
- Run the same checks locally and in read-only PR jobs. Direct API commits skip local hooks.
- Run semantic-release in a separate write-enabled job after checks on main. Use GitHub Releases as the changelog to avoid additional commits on the default branch.

## Risks and trade-offs

OpenSpec validates structure. The single-step BDD rule is guidance until traceability checks land. A maintainer can edit a squash message after title validation, so the final subject still needs review.
