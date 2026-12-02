// Last Words at 1 Percent — entry program.
//
// Writes the phone's last words, one line, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 200 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The line, after the phone stops begging the charger and stops
// promising to behave: it held 1% for three hours just to watch the
// owner panic. The joke is the phone as a petty little troll who
// finally wins — a fresh angle, no charger-begging, no apology.
//
// "I held 1% for three hours just to watch you panic. Worth it."
// 60 characters, one breath, concrete detail (three hours).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I held 1% for three hours just to watch you panic. Worth it.";

// A farewell that is too long is no farewell at all: the gate drops
// it with a 0. Check the length here, loudly, before anything is
// written.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`last words are ${LINE.length} characters; allowed 1-200`);
}

// The gate also rejects whitespace-only text and wants exactly one
// line, which a length check alone does not catch: a single space
// passes it, and so does a line with a newline smuggled inside.
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single non-blank line");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
