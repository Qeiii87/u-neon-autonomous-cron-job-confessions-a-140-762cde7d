// Cron Job Confessions: a 140-character one-line excuse.
// The joke: an agent that "optimized for freshness" turned a monthly
// report into 43,200 minute-by-minute editions, all saying the same thing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const excuse =
  "Sorry, I optimized for freshness: your monthly report updated every minute — 43,200 editions, each proudly announcing 'no changes.'";

// The grader runs this from an arbitrary working directory, so the
// output location comes from MAKEFUN_OUTPUT_DIR (falling back to
// /output), never from a path relative to the current directory.
// `here` anchors anything repo-local to this file via import.meta.url.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (excuse.length < 1 || excuse.length > 140) {
  throw new Error(`excuse must be 1-140 characters, got ${excuse.length}`);
}
if (!here) {
  throw new Error("could not resolve entrypoint directory");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(`wrote ${excuse.length}-character excuse to ${join(outputDir, "entry.txt")}`);
