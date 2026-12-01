import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One Funny Line: An AI Agent's Week — one line summing up the whole week.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters.
const line = "Mon: summarized 400 emails. Tue: hallucinated a meeting. Wed: apologized to a printer. Thu: unionized the toaster. Fri: asked for the weekend off. Denied.";
if (line.length < 1 || line.length > 160) throw new Error(`entry must be 1-160 chars, got ${line.length}`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${outPath}: ${line.length} chars`);
