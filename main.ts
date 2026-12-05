// Indonesia in One Line — make.fun entry.
// Writes one vivid line promoting Indonesia to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 280 characters, not only white
// space. The text is fixed and deterministic: every run writes the
// same bytes. Node 22, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "Watch the sun rise over Mount Bromo\u2019s sea of clouds, sulfur smoke curling around your ankles, then eat nasi goreng from a roadside warung as the volcanoes turn gold \u2014 Indonesia is one flight away, and it will ruin every other sunrise for you.";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Re-read and verify the gate before exiting: 1-280 characters,
// not only white space, and the file must match the line exactly.
const back: string = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt differs from the entry line");
if (back.length < 1 || back.length > 280) {
  throw new Error(`entry.txt is ${back.length} characters, outside the 1-280 gate`);
}
if (back.trim().length === 0) throw new Error("entry.txt is only white space");
console.log(`wrote ${outPath}: ${back.length} characters, ${Buffer.byteLength(back, "utf8")} bytes`);
