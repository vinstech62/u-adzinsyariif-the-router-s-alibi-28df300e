// The Router's Alibi — writes one funny line (<=140 chars) to entry.txt.
// Deterministic: the same bytes on every run. No network, no secrets.
import { chmodSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I dropped you the second you said 'I do': even I couldn't handle that kind of commitment. It wasn't you. It was the bandwidth.";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The driver stages every case at once: loop over all *.in files.
// The line is fixed — the input contents do not change the output.
let inputs: string[] = [];
try {
  inputs = readdirSync(inputDir).filter((f) => f.endsWith(".in"));
} catch {
  inputs = [];
}

mkdirSync(outputDir, { recursive: true });
for (const _in of inputs) {
  // One entry per staged case; the output file is the same every time.
  void _in;
}
const outFile = join(outputDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
