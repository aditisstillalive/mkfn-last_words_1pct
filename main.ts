// Last Words at One Percent — make.fun entry.
// Writes the last words of a phone battery at 1% to /output/entry.txt.
// Gate: UTF-8, 1..200 characters, not only white space; one line, no label or stage direction.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS = "I warned you at 20%. I warned you at 10%. You chose one more video. Your boarding pass dies with me.";

const MAX_CHARS = 200;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`line is ${chars} chars; gate allows 1..${MAX_CHARS}`);
  if (text.trim().length === 0) throw new Error("line is only white space");
  if (/[\r\n]/.test(text)) throw new Error("line must be a single line");
}

checkGate(LAST_WORDS);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LAST_WORDS, "utf8");
console.log(`wrote ${[...LAST_WORDS].length} chars to ${join(outDir, "entry.txt")}`);
