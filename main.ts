// Last Words at One Percent: the line a phone battery says at 1% before the screen goes black.
// Writes exactly that one line to /output/entry.txt (OUTPUT_DIR overrides the folder for local runs).
// The sealed gate wants UTF-8 text of 1 to 200 characters that is not only white space;
// the judge reads it as plain text, so no label, quote marks or stage direction go around it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS = "You never got up for the charger, so I'll confess: I died at 4%. This whole hour at 1% was my death scene.";

const GATE_MAX_CHARS = 200;

function assertPassesGate(line: string): number {
  const length = [...line].length;
  if (line.trim() === "") throw new Error("entry is empty or only white space");
  if (length > GATE_MAX_CHARS) throw new Error(`entry is ${length} chars, gate max is ${GATE_MAX_CHARS}`);
  if (/[\r\n]/.test(line)) throw new Error("entry must stay one line");
  return length;
}

const length = assertPassesGate(LAST_WORDS);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LAST_WORDS, "utf8");
console.log(`entry.txt: ${length} chars`);
