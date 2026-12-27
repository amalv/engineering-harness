import { expect, it } from "vitest";
import { coverage, criteria } from "../scripts/acceptance.js";

const rawText =
  "- **GIVEN** a draft\n- **WHEN** I save\n- **THEN** it persists";
const scenario = { name: "APP-7-AC01 Save a draft", rawText };
const second = { ...scenario, name: "APP-7-AC02 Reload a draft" };
const specs = [
  { id: "drafts", requirements: [{ name: "Save", scenarios: [scenario] }] },
];

it("HAR-5-AC01 reads current requirements and active changes together", () => {
  const change = {
    spec: "drafts",
    operation: "ADDED",
    requirement: { name: "Reload", scenarios: [second] },
  };
  expect(criteria(specs, [change])).toEqual(["APP-7-AC01", "APP-7-AC02"]);
  expect(
    criteria(specs, [
      {
        ...change,
        operation: "MODIFIED",
        requirement: { ...change.requirement, name: "Save" },
      },
    ]),
  ).toEqual(["APP-7-AC02"]);
});

it.each([
  `${rawText}\n- **AND** more`,
  `${rawText}\n- BUT extra`,
  rawText.replace("WHEN", "GIVEN"),
  rawText.replace("THEN", "WHEN"),
  rawText.replace("a draft", ""),
])("HAR-5-AC04 rejects malformed scenarios %s", (text) => {
  const bad = { ...scenario, rawText: text };
  expect(() =>
    criteria(
      [{ id: "drafts", requirements: [{ name: "Save", scenarios: [bad] }] }],
      [],
    ),
  ).toThrow(/APP-7-AC01/);
});

it("rejects absent IDs and empty inputs", () => {
  expect(() =>
    criteria(
      [
        {
          id: "drafts",
          requirements: [
            { name: "Save", scenarios: [{ name: "Save", rawText }] },
          ],
        },
      ],
      [],
    ),
  ).toThrow(/Save/);
  expect(() => criteria([], [])).toThrow(/No acceptance/);
});

const ids = ["APP-7-AC01", "APP-7-AC02"];
function suite(status: string, expectedStatus = "passed", tags = ids) {
  return {
    specs: [{ tags, tests: [{ expectedStatus, results: [{ status }] }] }],
  };
}

it("HAR-5-AC02 counts a nested passing test for multiple criteria", () => {
  expect(coverage(ids, [{ suites: [suite("passed")] }])).toEqual([]);
});

it.each(["failed", "skipped", "timedOut", "interrupted"])(
  "HAR-5-AC03 rejects %s results and partial ID matches",
  (status) => {
    expect(
      coverage(ids, [
        suite(status),
        suite("passed", "passed", ["APP-7-AC010"]),
      ]),
    ).toEqual(ids);
  },
);
it("HAR-5-AC03 ignores expected failures and absent tests", () => {
  expect(coverage(ids, [suite("failed", "failed")])).toEqual(ids);
  expect(coverage(ids, [])).toEqual(ids);
});

it("reports duplicate IDs even across capabilities", () => {
  expect(() =>
    criteria(
      [
        ...specs,
        {
          id: "other",
          requirements: [{ name: "Edit", scenarios: [scenario] }],
        },
      ],
      [],
    ),
  ).toThrow(/duplicate/);
});

it("removes retired requirements from the denominator", () => {
  const removed = {
    spec: "drafts",
    operation: "REMOVED",
    requirement: { name: "Save", scenarios: [] },
  };
  const remaining = {
    id: "other",
    requirements: [{ name: "Reload", scenarios: [second] }],
  };
  expect(criteria([...specs, remaining], [removed])).toEqual(["APP-7-AC02"]);
});
