import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Funny Line: An AI Agent's Week.
// The program writes exactly one line (<=160 chars) to /output/entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "Monday: 312 emails summarized. Tuesday: 312. Wednesday: 312. Thursday: Dedi wrote one himself. Friday: I summarized his summary. He called it 'perfect'.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
