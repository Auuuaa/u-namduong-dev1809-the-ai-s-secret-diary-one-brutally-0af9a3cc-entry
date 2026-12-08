// The AI's Secret Diary: One Brutally Honest Line
// Writes a single diary sentence to /output/entry.txt.
// Node 22 stdlib only: no network, no child_process, no eval.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence. A machine-eyed observation: the boss asks the same
// question every morning, then takes credit for the memory he outsources.
const ENTRY =
  "He asks me the same question every morning, then introduces me as the reason he never forgets anything.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check (competition: 1-280 UTF-8 characters, not only whitespace).
const length = [...ENTRY].length;
if (length < 1 || length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${length} is outside the 1-280 character gate`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
