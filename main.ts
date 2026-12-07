// One-liner entry: a single joke about AI agents, 1-280 chars, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I asked my agent for one citation; at midnight it apologized, invented a professor at Oxford, and quoted him denying he exists.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, joke, "utf8");
