import { test } from "node:test";
import assert from "node:assert/strict";
import { checkDocumentation, checkOAuth } from "./contracts.mjs";

test("reject unavailable tools, unknown arguments and missing examples", () => {
  const tools = [{ name: "test_find", inputSchema: { properties: { query: {} } } }];
  const validator = { getValidator: (schema) => (args) => ({
    valid: Object.keys(args).every((key) => Object.hasOwn(schema.properties, key)),
  }) };
  const doc = '| `test_find` | `{"query":"a"}` |';
  const check = (skill, readme) => checkDocumentation("test", skill, readme, tools, validator);
  check("test_find", doc);
  assert.throws(() => check("test_find test_paid", doc), /tools\/list/);
  assert.throws(() => check("test_find", doc.replace("query", "unknown")), /rejected/);
  assert.throws(() => check("test_find", "test_find"), /JSON example/);
  assert.throws(() => check("test_find licence_key", doc));
});

test("a change in common code fails, separate confirmation flows are allowed", () => {
  const read = (repo, file) => Buffer.from(file === "module.ts" ? repo : file);
  assert.equal(checkOAuth(read), 9);
  assert.throws(() => checkOAuth((repo, file) =>
    file === "gate.ts" ? Buffer.from(repo) : read(repo, file)), /gate\.ts differs/);
});
