// Drama Queen Houseplant — make.fun entry (u-adzinsyariif-drama-queen-houseplant-8e43dba3)
//
// One line, spoken by a houseplant that has not been watered in weeks:
// a last-will accusation, not a polite request for a drink. The program
// validates the line against the sealed gate (UTF-8, 1–140 characters,
// a single non-blank line) and writes it byte-for-byte to
// /output/entry.txt with no trailing newline. It is fully deterministic:
// every run produces the identical file.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry. Drafted as a diary count (absurd precision), a last will
// (doom), and a naming of the owner as the suspect (open accusation).
const ENTRY_LINE =
  "Day 47 without water: I've written my will, left the window to the cactus, and named you in it — as the suspect.";

const MAX_CHARS = 140;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function assertValidLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars}`);
  }
  if (line.trim() === "") {
    throw new Error("entry must contain more than whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
}

function run(): void {
  assertValidLine(ENTRY_LINE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  // No trailing newline: the gate counts every byte of the file.
  writeFileSync(OUTPUT_FILE, ENTRY_LINE, { encoding: "utf8" });
}

run();
