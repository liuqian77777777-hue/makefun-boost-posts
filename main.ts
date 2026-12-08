// Boost-posts entry for make.fun, bounty boost-x-daily-20261207-2000.
// The whole program is one job: hand POSTS.json from this repository to the
// grader's /output directory, then exit 0. The entry itself is the X posts
// POSTS.json names: up to 4 posts of our own on X, each quoting or replying
// to a different one of make.fun's newest posts, each carrying make.fun or
// @makefunai and our play code. The house reads POSTS.json from the repo and
// the posts' reposts, quotes and likes from X; nothing this program writes
// is scored, so it stays this simple on purpose.
//
// Node 22, standard library only. No network, no wall clock, no files
// outside the repository, so two runs always write the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output; inside the grader they fall back to those paths.
const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  const posts = readFileSync(join(botDir, 'POSTS.json'));
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'POSTS.json'), posts);
} catch (err) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
