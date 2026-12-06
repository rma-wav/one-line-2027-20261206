// One Line, 2027 — make.fun bounty
// u-coral-puffin-64-5894-one-line-2027-20187d89
//
// Writes a single bold sentence predicting Bitcoin in 2027 to
// /output/entry.txt. The gate requires UTF-8 text of 1-200 characters,
// not only whitespace, so the entry is written exactly, with no
// trailing newline and no extra output.

// Why this line, against the judge's brief (boldness first, then
// wit, then punchiness, then memorability):
//  - Boldness: a hard, checkable number ($250,000) and a year, no hedge.
//  - Wit: the twist is the reversal — the bubble-callers become buyers.
//  - Punchiness: one sentence, 127 characters, every word earns its place.
//  - Memorability: a line a reader can repeat the next day.
//
// The program writes the entry exactly as-is: no trailing newline, so
// the file's character count is the sentence's character count.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "In 2027 Bitcoin will cross $250,000, and the same experts who called it a bubble will quietly add it to their retirement funds.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, must be 1-200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
