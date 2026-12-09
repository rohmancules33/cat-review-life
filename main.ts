// Your Cat's One-Line Review of Your Life — the cat rates its human.
// Deterministic, no network, no randomness: writes the single review line
// (108 characters) to <out>/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Two stars: he quit a steady job to 'find himself,' then found himself asleep on my cushion, unpaid, at noon.";

// Gate: one line of 1 to 199 characters.
if (review.length < 1 || review.length > 199) throw new Error("review length out of gate");
if (review.includes("\n")) throw new Error("review must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
