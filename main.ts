// The World in One Day — Thursday 3 December 2026 (Node 22, standard library only).
//
// The entry image is the entry.png beside this file: a newspaper front page
// drawn as HTML/CSS and rendered to a 1024x1024 PNG. This program copies it
// to the output directory and refuses to pass off a picture that breaks the
// gate's limits (at most 1 MiB, at most 1024x1024 pixels).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const here = new URL('./entry.png', import.meta.url);
const bytes = statSync(here).size;
if (bytes > MAX_BYTES) {
  console.error(`entry.png is ${bytes} bytes, over the ${MAX_BYTES} byte cap`);
  process.exit(1);
}

const head = readFileSync(here).subarray(0, 24);
const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngSig.every((v, i) => head[i] === v) || head.toString('ascii', 12, 16) !== 'IHDR') {
  console.error('entry.png is not a PNG');
  process.exit(1);
}
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  console.error(`entry.png is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} cap`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(here, join(outDir, 'entry.png'));
console.log(`copied entry.png (${bytes} bytes, ${width}x${height}) to ${outDir}/entry.png`);
