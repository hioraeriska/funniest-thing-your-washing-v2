import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Thing Your Washing Machine Would Say — v2 entry.
// One first-person line from the machine, written to entry.txt.
const LINE =
  "I lock my door when I spin. Not to keep you out. To keep the truth in: your jeans have been lying about their size.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
