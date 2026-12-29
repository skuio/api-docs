import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import stats from "./api-spec-stats.cjs";

const root = fileURLToPath(new URL("..", import.meta.url));

test("counts operations and size from the spec", () => {
  const file = join(mkdtempSync(join(tmpdir(), "spec-")), "openapi.yaml");
  const op = "    get:\n      operationId: a\n      description: 'operationId: not one'\n";
  writeFileSync(file, op.repeat(3) + "#".repeat(2_000_000));
  assert.deepEqual(stats.specStats(file), { operations: 3, megabytes: 2 });
});

test("fills tokens with grouped digits", () => {
  assert.equal(stats.renderTokens("{{API_OPERATIONS}} operations", { API_OPERATIONS: 12008 }), "12,008 operations");
});

test("refuses an unknown token and a zero", () => {
  assert.throws(() => stats.renderTokens("{{API_TYPO}}", { API_OPERATIONS: 1 }), /API_TYPO/);
  assert.throws(() => stats.renderTokens("{{API_OPERATIONS}}", { API_OPERATIONS: 0 }), /API_OPERATIONS/);
});

test("no file agents read states the size of the API by hand", () => {
  const files = [
    ...["docs/guides", "static", "mcp"].flatMap((dir) =>
      readdirSync(join(root, dir), { recursive: true })
        .filter((f) => /\.(mdx?|txt|mjs)$/.test(f) && !f.includes("node_modules"))
        .map((f) => join(dir, f))
    ),
    "plugins/publish-openapi/index.js",
  ];
  const typed = /\d[\d,.]*k?\+?\s+(operations|endpoints|domains|tools)\b|\d\s?MB\b/i;
  const found = files.flatMap((file) =>
    readFileSync(join(root, file), "utf8")
      .split("\n")
      .flatMap((line, i) => (typed.test(line) ? [`${file}:${i + 1}: ${line.trim()}`] : []))
  );
  assert.deepEqual(found, []);
});
