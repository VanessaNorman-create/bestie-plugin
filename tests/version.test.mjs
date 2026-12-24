// Run from the repo root: node --test
// The plugin's version is written in three files, and all three must match. At each release:
//   1. Change it in all three files here, and merge.
//   2. Then change lib/mcp/bestie-plugin-version.ts in the app (compliance-engine), and merge. Never the other way round.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the version is the same in the manifest, the marketplace and the weekly command", () => {
  const { version } = JSON.parse(read("bestie/.claude-plugin/plugin.json"));
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.equal(JSON.parse(read(".claude-plugin/marketplace.json")).plugins[0].version, version);
  const lines = [...read("bestie/commands/bestie-weekly-update.md").matchAll(/^Bestie plugin version: (.+?)\r?$/gm)];
  assert.equal(lines.length, 1, "the weekly command states its version once");
  assert.equal(lines[0][1], version);
});
