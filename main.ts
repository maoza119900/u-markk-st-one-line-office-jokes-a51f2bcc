// one-line-office-jokes — entry for make.fun bounty
// u-markk-st-one-line-office-jokes-a51f2bcc ("One-Line Office Jokes").
//
// Writes one single-line joke about office life to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The output is fully deterministic:
// a fixed string, no randomness, no timestamps, no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "HR said the open-plan office encourages collaboration, which is why I now know everyone's lunch order and nobody's name.";

// The gate requires 1 to 199 characters on a single line.
if (JOKE.length < 1 || JOKE.length > 199 || JOKE.includes("\n")) {
  console.error("joke violates the gate: must be 1-199 characters on one line");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), JOKE + "\n", "utf8");
