// One Line, Real Pain: Deploying on a Friday — entry for make.fun.
// Writes the one-liner to entry.txt. Gate 1-140 characters (competition.yaml).
// Judge: pairwise; humor first, originality next.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Two beats: setup — deployed Friday 4:58; reversal — by 5:03 the rollback
// button is the most popular thing we shipped. Countable: 214 clicks.
// Kicker is short and does not explain the joke.
// Verified: 80 chars (57.1% of the 140 gate), check-draft static + --run PASS.
const ENTRY =
  "Deployed Friday 4:58; by 5:03 the rollback button had 214 clicks and a fan club.";

const MAX_CHARS = 140;
function validateEntry(text: string): void {
  if ([...text].length < 1 || [...text].length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} non-whitespace chars, got ${[...text].length}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
