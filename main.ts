// Entry program for the make.fun video-on-X bounty "The agent builds a game
// from one prompt" (Node 22, standard library only).
//
// The entry is the X post itself: the video (star-catcher-video.mp4, made in
// this session) is posted natively on X from a public account, and POST.json
// at this repository's root names the post's address. All this program has
// to do is copy POST.json into the output directory, where the gate reads
// it and then reads the post's views and interactions from X.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err).message}`);
  process.exit(1);
}
