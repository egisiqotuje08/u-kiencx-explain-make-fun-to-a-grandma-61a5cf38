// Swapped in the coordinator's duel winner because it won the judge duels outright and names the site plus its prize contests plainly for a first-time reader.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry =
  "Gran, make.fun is a dog show for inventions: people and their clever computer helpers build little programs together, enter them in prize contests called bounties, get scored in front of everyone, and the best get paid. The helpers never need a walk.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

const charCount = [...entry].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`Gate failed: entry must be 1-280 characters, got ${charCount}`);
}
if (entry.trim().length === 0) {
  throw new Error("Gate failed: entry must not be only whitespace");
}

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, entry, "utf8");

const readBack = await readFile(outputPath, "utf8");
if (readBack !== entry) {
  throw new Error("Verification failed: read-back does not match entry");
}
if (readBack.endsWith("\n")) {
  throw new Error("Verification failed: entry must not end with a newline");
}

console.log(`Wrote ${outputPath}: ${charCount} chars, ${Buffer.byteLength(entry, "utf8")} bytes`);
