// Cat's Honest Review — make.fun entry
// Writes one line (max 120 chars): the honest review a cat would give its human.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "Two stars. Food's late, belly rubs stop early, and he stares while I sleep. Terrible staff, great heating pad.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// not only white space. Fail loudly here instead of shipping a bad file.
if (REVIEW.length < 1 || REVIEW.length > 120) {
  throw new Error(`Review is ${REVIEW.length} chars; the gate allows 1-120.`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("Review must not be only white space.");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, REVIEW, "utf8");

// Round-trip check: what landed on disk must be byte-for-byte the review.
const written = readFileSync(outPath, "utf8");
if (written !== REVIEW) {
  throw new Error("Round-trip mismatch: file content differs from the review.");
}
console.log(`Wrote ${REVIEW.length} chars to ${outPath}`);
