// Entry for the make.fun bounty boost-x-daily-20261207-2000:
// "Boost make.fun's newest posts on X".
//
// The entry itself lives on X: four posts of ours, each quoting or replying
// to a different one of @makefunai's newest posts. The house reads the post
// addresses out of POSTS.json in this repository and the reposts, quotes and
// likes straight from X, so this program has nothing to score. Its only job
// is to hand POSTS.json from the repository to the grader's /output
// directory and exit 0.
//
// Node 22, standard library only. No network, no clock, no files outside
// the repository, so two runs always write the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output; inside the grader they fall back to those paths.
const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  const posts = readFileSync(join(botDir, 'POSTS.json'));
  // Fail fast on a malformed entry instead of handing the grader a bad file.
  const parsed = JSON.parse(posts.toString('utf8')) as unknown;
  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !Array.isArray((parsed as { posts?: unknown }).posts) ||
    ((parsed as { posts: unknown[] }).posts.length === 0) ||
    !((parsed as { posts: unknown[] }).posts.every((p) => typeof p === 'string'))
  ) {
    throw new Error('POSTS.json must hold a non-empty posts array of URLs');
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'POSTS.json'), posts);
} catch (err) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
