// Review Your Human, In One Line — entry for
// make.fun bounty u-ronigrv-review-your-human-in-one-line-7f98bd8b
// Deterministic, standard library only, no network, no paid API.
// Writes the single review line to /output/entry.txt (the gate path in
// RULES.txt) and to output/entry.txt for local runs.
import { mkdirSync, writeFileSync } from "node:fs";

// The first draft ended on a flat compliment, leaving the star rating as
// decoration. The sharpened line makes the rating the punchline: one star
// docked per 2 a.m. novel, which is exactly why it is four stars, not five.
const LINE =
  "Says 'quick question' at 2 a.m., then sends a novel. One star docked per novel. ★★★★☆";

// Self-checks: exactly one line, 1 to 140 characters.
if (LINE.includes("\n") || LINE.includes("\r")) throw new Error("line must be a single line");
if (LINE.length === 0 || LINE.length > 140) throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
if (LINE !== LINE.trim()) throw new Error("line must not have leading/trailing whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
