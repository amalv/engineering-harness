import { expect, it, vi } from "vitest";
import release from "../release.config.mjs";

const context = (message: string) => ({
  cwd: process.cwd(),
  commits: [{ hash: "0123456789abcdef", message }],
  logger: { log: vi.fn() },
  options: { repositoryUrl: "https://github.com/example/project.git" },
  lastRelease: { gitTag: "v1.0.0" },
  nextRelease: { gitTag: "v1.1.0", version: "1.1.0" },
});

const [[analyzer, rules], [generator, format]] = release.plugins;
const { analyzeCommits } = await import(analyzer);
const { generateNotes } = await import(generator);

it.each([
  ["feat(specs): support shared defaults (#12)", "minor"],
  ["fix: handle empty changes", "patch"],
  ["perf: speed up validation", "patch"],
  ["feat(api)!: remove legacy format", "major"],
  ["fix: rename a flag\n\nBREAKING CHANGE: use --all", "major"],
  ["docs: clarify setup", null],
  ["chore: update tooling", null],
])("classifies %s", async (message, bump) => {
  expect(await analyzeCommits(rules, context(message))).toBe(bump);
});

it("HAR-1-AC03 includes the squash commit subject in the changelog", async () => {
  const notes = await generateNotes(
    format,
    context("feat: validate proposals (#12)"),
  );
  expect(notes).toContain("validate proposals");
  expect(notes).toContain("https://github.com/example/project/issues/12");
});
