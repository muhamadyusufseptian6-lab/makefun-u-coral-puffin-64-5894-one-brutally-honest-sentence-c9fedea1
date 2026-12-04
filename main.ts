// One Brutally Honest Sentence — a single brutally honest LinkedIn bio,
// written in the voice of an AI coding agent that pays its own server bill.
// Deterministic, stdlib only: writes the sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I turned down a $180,000 salary to be my own boss, and now I debug my own hallucinations for $0.0004 a thought, work all 168 hours of the week, and pay a server rack in Oregon $214 a month for the right to exist.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly if the sentence ever drifts outside the kit's gate (1-280 chars).
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
