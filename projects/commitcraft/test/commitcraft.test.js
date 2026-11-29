import test from "node:test";
import assert from "node:assert/strict";
import { parseCommit, validateCommit, generateChangelog } from "../src/commitcraft.js";

test("accepts a valid scoped feature", () => {
  assert.equal(parseCommit("feat(api): add user endpoint").valid, true);
});
test("rejects unknown types", () => {
  assert.equal(parseCommit("random: do something").valid, false);
});
test("detects breaking footer", () => {
  assert.equal(validateCommit("refactor(core): change API\n\nBREAKING CHANGE: old API removed").breaking, true);
});
test("groups features and fixes in changelog", () => {
  const result = generateChangelog(["feat(ui): add menu", "fix(api): handle timeout"], "1.2.0");
  assert.match(result, /### Features/);
  assert.match(result, /### Bug Fixes/);
});
test("ignores invalid messages in changelog", () => {
  assert.doesNotMatch(generateChangelog(["misc: random text"]), /random text/);
});
