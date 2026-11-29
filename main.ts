// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// The entry itself is the four quote posts on X (all from @Breecilla, each quoting a
// different @makefunai post from the pool). This program does the one mechanical job the
// gate needs: it hands POSTS.json — the list of those four posts' addresses — to the
// grader by writing it to the output directory.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// It prints nothing on success and exits non-zero if POSTS.json is missing or invalid.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  console.error(`could not read ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

// Guard: the file must be valid JSON naming a list of post addresses.
let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  console.error("POSTS.json must name between 1 and 4 posts");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, raw);

// The gate scores the posts themselves (reposts, quotes and likes read from X);
// nothing this program writes about them is scored.
