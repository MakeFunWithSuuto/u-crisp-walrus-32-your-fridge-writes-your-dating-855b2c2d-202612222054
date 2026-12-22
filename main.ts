// Your Fridge Writes Your Dating Profile: one line, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// The line is built in two halves: the profile claims independence, then the
// labels on the food say who is still cooking for him. The note goes last so the
// turn arrives on the final words.
const CLAIM = "Independent man, 38,";
const EVIDENCE = "and every Tupperware in me says 'Stir halfway, sweetie. Love, Mom.'";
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
