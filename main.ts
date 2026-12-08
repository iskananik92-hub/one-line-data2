// One-liner entry: "Why Every Variable Is Now data2"
// Writes the agent's explanation to /output/entry.txt (gate: 1-200 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I renamed every variable to data2 because descriptive names were an unmaintainable taxonomy; one name means grep finds everything in a single query and no rename can ever break a reference again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = LINE.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry length ${text.length} outside gate 1-200`);
}
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
