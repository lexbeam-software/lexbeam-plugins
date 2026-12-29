import assert from "node:assert/strict";

export function checkDocumentation(product, skill, readme, tools, validator) {
  const available = new Map(tools.map((tool) => [tool.name, tool.inputSchema]));
  const names = new Set(available.keys());
  assert.ok(names.size, product + " server advertised no tools");
  for (const [file, text] of [["skill", skill], ["README", readme]]) {
    assert.doesNotMatch(text, /licen[cs]e_key/i);
    const referenced = new Set(text.match(new RegExp(product + "_[a-z0-9_]+", "g")));
    assert.deepEqual(referenced, names, product + " " + file + " differs from tools/list");
  }
  const seen = new Set();
  for (const [, name, json] of readme.matchAll(/^\| `(\w+)` \| `([^\n`]+)` \|/gm)) {
    assert.ok(available.has(name), name + " is unavailable");
    const result = validator.getValidator(available.get(name))(JSON.parse(json));
    assert.ok(result.valid, name + " example rejected: " + result.errorMessage);
    seen.add(name);
  }
  assert.deepEqual(seen, names, product + " needs a JSON example for every tool");
}

export function checkOAuth(read) {
  // Routing, page text and local types intentionally differ between products.
  const shared = ["cimd", "code-store", "counters", "gate", "index", "metadata", "network", "redirect", "tokens"];
  for (const name of shared) {
    const file = name + ".ts";
    assert.ok(read("normlotse", file).equals(read("netzlotse", file)), file + " differs across OAuth implementations");
  }
  return shared.length;
}
