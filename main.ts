// DRAGGED IT TO SEE HOW IT LOOKED — self-incriminating bug subject line.
// Mock-judge winner E of 5 original candidates (drafts-mockjudge-20261218-text.md).
// 90 of 200 gate characters. Writes to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Calendar moved my 9 a.m. meeting to 9 p.m. after I dragged it there to 'see how it looked'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
