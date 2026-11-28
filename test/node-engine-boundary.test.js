import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";

const packageJson = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8"));

function minimumSupportedMajor() {
  const engine = packageJson.engines?.node;
  const match = engine?.match(/^>=(\d+)(?:\.(\d+))?$/);
  assert.ok(match, `expected a simple inclusive Node minimum in engines.node, got ${engine}`);
  return Number(match[1]);
}

function supportsMinimumNode(version, minimum) {
  const [major, minor = 0, patch = 0] = version.split(".").map(Number);
  return major > minimum || (major === minimum && minor >= 0 && patch >= 0);
}

test("Node engine boundary accepts the declared minimum and rejects its predecessor", () => {
  const minimum = minimumSupportedMajor();
  assert.equal(supportsMinimumNode(`${minimum}.0.0`, minimum), true);
  assert.equal(supportsMinimumNode(`${minimum}.0.1`, minimum), true);
  assert.equal(supportsMinimumNode(`${minimum - 1}.99.99`, minimum), false);
});
