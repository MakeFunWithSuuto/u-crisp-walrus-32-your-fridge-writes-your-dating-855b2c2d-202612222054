// Your Fridge Writes Your Dating Profile: one line, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// Draft 2: the owner's sourdough starter is treated as a child, and the fridge argues
// that the child needs a second parent, which is the reason to date this person.
const PROFILE_LINE =
  "He feeds the sourdough starter in me twice a day and calls it 'my boy,' and frankly, the boy needs a mother.";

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
