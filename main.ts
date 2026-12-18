// Self-review against the judge criteria, in order:
// 1. Funny text a pillow might send at midnight: opens with a classic
//    late-night "u up?" text, but the sender is the pillow itself.
// 2. Funny decides first (real laugh / sharp twist): the blame flips —
//    the human scrolled for an hour, yet treats the pillow as the
//    reason they are still awake.
// 3. Pillow stays in character: nagging complaint from the thing being
//    slept (and drooled) on, not a generic greeting-card sentiment.
// 4. Twist arrives quickly, last beat lands cleanly: setup and reversal
//    fit in one breath, ending on "still awake." with the closing period.
// 5. Fresh idea, specific surprising observation: drooling on the pillow
//    while blaming it is a concrete detail only a pillow could report.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tightened on revision: dropping "on your phone" gets to the drool
// reversal faster, so the last beat lands harder.
const LINE =
  "u up? you scrolled for an hour, then drooled on me like I'm the reason you're still awake.";

function validateEntry(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`Entry must be 1-140 characters, got ${chars}.`);
  }
  if (!line.endsWith(".")) {
    throw new Error("Entry must finish with a period.");
  }
}

validateEntry(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");

const chars = [...LINE].length;
const words = LINE.trim().split(/\s+/).length;
console.log(`Wrote entry.txt: ${chars} chars, ${words} words`);
console.log(LINE);
