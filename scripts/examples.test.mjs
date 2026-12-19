// Every example must validate against the schema it names. Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const root = new URL("../", import.meta.url);
const read = (path) => JSON.parse(readFileSync(new URL(path, root), "utf8"));
const schema = read("schemas/v2.0.0/aic.schema.json");
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

for (const file of readdirSync(new URL("examples/", root)).filter((f) => f.endsWith(".json"))) {
  test(`examples/${file} validates against schemas/v2.0.0`, () => {
    const example = read(`examples/${file}`);
    assert.equal(example.$schema, schema.$id);
    assert.ok(validate(example), JSON.stringify(validate.errors, null, 2));
  });
}

test("the manifest this site publishes validates too", async () => {
  const { siteManifest } = await import("./build-site.mjs");
  const manifest = siteManifest(new Date("2026-01-01T00:00:00Z"));
  assert.ok(validate(manifest), JSON.stringify(validate.errors, null, 2));
});
