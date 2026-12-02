// Entry program for boost-x-daily-20261202-0600 (Node 22, standard library only).
//
// The entry is the X posts themselves: up to 4 of our own posts from @oktamind,
// each quoting (or replying directly to) a different @makefunai pool post, with
// make.fun and play code makefun-backpack-cherry-cradle in each post's own words.
// This program only copies POSTS.json from the repo root to the output dir and
// exits 0. Nothing it writes is scored — the house reads POSTS.json from the
// repo and the posts' reposts, quotes and likes from X. The copy is
// deterministic (no network, no clock, no files outside the repo), so both
// grader runs write identical bytes.
//
// Local run (same as the grader, with env stand-ins for /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(
    `Could not copy POSTS.json from ${botDir}: ${(error as Error).message}`,
  );
  process.exit(1);
}
