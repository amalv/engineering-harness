## Decisions

- A read-only reusable workflow runs the caller's locked tools. A web input enables production builds and PR-only Chromium checks. The caller retains write access only in its own release job.
- Read OpenSpec's native JSON for current specifications and active changes. Exclude archives. Compare scenario IDs with Playwright's JSON results after running the suite. A criterion can share a test with others.
- Run the checker from the workflow's own revision. Print only validated IDs and counts in the job summary.

## Limits

These checks establish a link to a passing test. Reviewers verify that assertions cover the behaviour and that the issue reflects product approval. Projects opting into web coverage must tag all applicable scenarios. Benchmark verification remains separate.
