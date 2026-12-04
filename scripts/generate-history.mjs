import { readFileSync, writeFileSync, renameSync } from "node:fs";
import { generate } from "./history-parser.mjs";
const source = new URL("../docs/integrated-history.md", import.meta.url);
const destination = new URL("../src/history/generated.tsx", import.meta.url);
const temporary = new URL("../src/history/generated.tsx.tmp", import.meta.url);
const output = generate(readFileSync(source, "utf8"));
if (process.argv.includes("--check")) {
  if (readFileSync(destination, "utf8") !== output) throw new Error("Stale generated history");
} else {
  writeFileSync(temporary, output, "utf8");
  renameSync(temporary, destination);
}
