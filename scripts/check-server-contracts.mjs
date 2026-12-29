import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { checkDocumentation, checkOAuth } from "./contracts.mjs";

const plugins = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const parent = resolve(process.argv[2] ?? dirname(plugins));
const products = { normlotse: "normlotse", installflow: "netzlotse", azubiklar: "ausbildungs-atlas" };

for (const [product, repo] of Object.entries(products)) {
  const root = join(parent, repo, "mcp");
  const require = createRequire(join(root, "package.json"));
  const { Client } = require("@modelcontextprotocol/sdk/client/index.js");
  const { InMemoryTransport } = require("@modelcontextprotocol/sdk/inMemory.js");
  const { AjvJsonSchemaValidator } = require("@modelcontextprotocol/sdk/validation/ajv");
  const { createServer } = await import(pathToFileURL(join(root, "dist/server.js")));
  const server = createServer({ paidRoute: false });
  const client = new Client({ name: "plugin-release-check", version: "1" });
  const [a, b] = InMemoryTransport.createLinkedPair();
  try {
    await server.connect(a);
    await client.connect(b);
    const { tools } = await client.listTools();
    const dir = join(plugins, product, "skills");
    const skill = readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isDirectory())
      .map((entry) => readFileSync(join(dir, entry.name, "SKILL.md"), "utf8")).join("\n");
    const docs = readFileSync(join(plugins, product, "README.md"), "utf8");
    checkDocumentation(product, skill, docs, tools, new AjvJsonSchemaValidator());
    console.log(product, tools.length, "free tools and examples verified");
  } finally {
    await client.close();
    await server.close();
  }
}

const shared = checkOAuth((repo, file) => readFileSync(join(parent, repo, "mcp/src/oauth", file)));
console.log(shared, "shared OAuth files identical");
