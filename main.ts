// Small Refactor, 214 Files, One Line — make.fun entry.
// Writes one deadpan commit message (81 chars, a single line) to entry.txt.
// The joke is the gap: a "small tidy-up" that quietly rewrote 214 files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "refactor: small tidy-up, 214 files, +9412 -8207, tests green, nothing to see here";

function main(): void {
  try {
    const outDir =
      process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  } catch (err) {
    try {
      const fallback = join(process.cwd(), "output");
      mkdirSync(fallback, { recursive: true });
      writeFileSync(join(fallback, "entry.txt"), LINE, "utf8");
    } catch {
      // Nothing else we can do; still exit 0.
    }
  }
}

main();
