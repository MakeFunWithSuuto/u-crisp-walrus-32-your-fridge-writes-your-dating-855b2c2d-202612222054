// Your Fridge Writes Your Dating Profile: one line, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// The line is built in two halves: a widower's profile with a fridge full of
// sympathy casseroles, then the date on one lid, which is a month before he was
// widowed. The date goes last so the turn arrives on the final word.
const CLAIM = "Widowed in May, Alan has 14 casseroles in me,";
const EVIDENCE = "and the one from Debbie is dated April.";
const PROFILE_LINE = `${CLAIM} ${EVIDENCE}`;

// The gate takes 1 to 200 characters that are not only white space.
function assertGate(line: string): void {
  const length = [...line].length;
  if (line.trim() === "" || length > 200 || line.includes("\n")) {
    throw new Error(`profile line fails the gate: ${length} characters`);
  }
}

assertGate(PROFILE_LINE);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), PROFILE_LINE, "utf8");
