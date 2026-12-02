import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Thing Your Washing Machine Would Say — v2 entry.
// One first-person line from the machine, written to entry.txt.
// The line is assembled from labeled beats so each beat can be
// checked on its own; the joined text is the entry, unchanged.
const BEATS = [
  "I lock my door when I spin. ",
  "Not to keep you out. ",
  "To keep the truth in: your jeans have been lying about their size.",
];
const LINE = BEATS.join("");

function writeEntry(dir, text) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, ENTRY_FILE), text, "utf8");
}

const ENTRY_FILE = "entry.txt";

// The grader mounts its output dir at /output; locally the env var
// points at a temp dir instead. Either way the entry lands at entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, LINE);
