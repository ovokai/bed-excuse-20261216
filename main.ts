// The Funniest One-Line Excuse Your Bed Gave for Not Letting You Get Up
// One funny line, in the bed's own voice, written to entry.txt in the
// grader's output directory. Zero dependencies, Node stdlib only.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm not holding you hostage, I'm load-bearing: it took all night to mold this warm spot to your exact shape, the pillow has memorized your face, and Monday is out there — so lie back down, the pillow and I have voted, you're staying.";

// Gate guard: the sealed scorer wants 1-280 characters on one line.
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry line out of contract: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(line);
