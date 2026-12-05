import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { generate } from "./history-parser.mjs";
const md = readFileSync(new URL("../docs/integrated-history.md", import.meta.url), "utf8");
test("deterministic output and committed file", () => {
  assert.equal(generate(md), generate(md));
  assert.equal(generate(md), readFileSync(new URL("../src/history/generated.tsx", import.meta.url), "utf8"));
});
test("editing one language preserves others", () => {
  const changed = generate(md.replace("빈 보드, 샘플", "새 보드, 샘플"));
  assert.notEqual(changed, generate(md));
  assert.ok(changed.includes("새 보드, 샘플"));
  assert.ok(changed.includes("Open a blank board"));
});
test("reject missing language, raw HTML, foreign URL and duplicate evidence", () => {
  for (const bad of [md.replace("### ja", "### xx"), md.replace("출발점과 제품 정체성", "<script>"), md.replace("https://github.com/hslcrb/LabelStudio/commit/", "https://example.com/"), md.replace("## E002", "## E001")]) assert.throws(() => generate(bad));
});
