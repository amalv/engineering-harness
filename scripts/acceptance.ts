import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";

type Requirement = {
  name: string;
  scenarios: { name: string; rawText: string }[];
};
type Spec = { id: string; requirements: Requirement[] };
type Delta = {
  spec: string;
  operation: string;
  requirement?: Requirement;
  rename?: { from: string; to: string };
};
type Suite = {
  suites?: Suite[];
  specs?: {
    tags: string[];
    tests: { expectedStatus: string; results: { status: string }[] }[];
  }[];
};

// OpenSpec supplies the parsed scenarios. Apply active changes by requirement,
// leaving the archived history out of the coverage denominator.
export function criteria(specs: Spec[], deltas: Delta[]) {
  const current = new Map<string, Requirement>();
  for (const spec of specs) {
    for (const req of spec.requirements)
      current.set(`${spec.id}/${req.name}`, req);
  }
  for (const { spec, operation, requirement, rename } of deltas) {
    if (rename) {
      const key = `${spec}/${rename.from}`;
      const before = current.get(key);
      if (before) {
        current.delete(key);
        current.set(`${spec}/${rename.to}`, before);
      }
    } else if (requirement) {
      const key = `${spec}/${requirement.name}`;
      if (operation === "REMOVED") current.delete(key);
      else current.set(key, requirement);
    }
  }
  const ids = new Set<string>();
  for (const [key, req] of current) {
    for (const { name, rawText } of req.scenarios) {
      const id = name?.match(/^([A-Z][A-Z0-9]*-\d+-AC\d{2,})(?:\s|$)/)?.[1];
      if (!id) throw new Error(`${key}: missing criterion ID in "${name}"`);
      if (ids.has(id))
        throw new Error(`${id}: duplicate scenario ID in ${key}`);
      const steps = rawText
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      if (
        steps.length !== 3 ||
        !["GIVEN", "WHEN", "THEN"].every((step, i) =>
          new RegExp(`^[-*] +(?:\\*\\*${step}\\*\\*|${step}) +\\S`, "i").test(
            steps[i] ?? "",
          ),
        )
      ) {
        throw new Error(`${id}: expected one Given, When and Then in order`);
      }
      ids.add(id);
    }
  }
  if (!ids.size) throw new Error("No acceptance criteria found");
  return [...ids].sort();
}

export function coverage(ids: string[], suites: Suite[]) {
  const missing = new Set(ids);
  function visit(suite: Suite) {
    for (const spec of suite.specs ?? []) {
      if (
        spec.tests.some(
          (test) =>
            test.expectedStatus === "passed" &&
            test.results.at(-1)?.status === "passed",
        )
      ) {
        for (const tag of spec.tags) missing.delete(tag);
      }
    }
    suite.suites?.forEach(visit);
  }
  suites.forEach(visit);
  return [...missing];
}

function openspec<T>(...args: string[]): T {
  return JSON.parse(
    execFileSync("bun", ["run", "openspec", ...args, "--json"], {
      encoding: "utf8",
      maxBuffer: 10_000_000,
    }),
  );
}

function check(report?: string) {
  const { specs } = openspec<{ specs: { id: string }[] }>("list", "--specs");
  const { changes } = openspec<{ changes: { name: string }[] }>(
    "list",
    "--changes",
  );
  const ids = criteria(
    specs.map(({ id }) => openspec<Spec>("show", id, "--type", "spec")),
    changes.flatMap(
      ({ name }) =>
        openspec<{ deltas: Delta[] }>("show", name, "--type", "change").deltas,
    ),
  );
  if (!report) {
    console.log(`Validated ${ids.length} acceptance scenarios`);
    return;
  }
  const missing = coverage(
    ids,
    JSON.parse(readFileSync(report, "utf8")).suites,
  );
  const summary = [
    `### Browser coverage · ${ids.length - missing.length}/${ids.length}`,
    "",
    "| Criterion | Playwright |",
    "| --- | --- |",
    ...ids.map(
      (id) => `| ${id} | ${missing.includes(id) ? "Missing" : "Passed"} |`,
    ),
    "",
  ].join("\n");
  console.log(summary);
  if (process.env.GITHUB_STEP_SUMMARY)
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
  if (missing.length)
    throw new Error(`No passing browser test for ${missing.join(", ")}`);
}

if (import.meta.main) check(process.argv[2]);
