// Cutest Dog Picture Showdown — main.ts (Node 22, standard library only).
// The entry is one AI-generated picture of a cute dog. This program copies
// entry.png from the repository root to /output/entry.png, where the house
// gate reads it. That is all it has to do: no network, no clock, no files
// outside the repository. Two runs write the same bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, openSync, readSync, closeSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'entry.png');
const TARGET = join(OUTPUT_DIR, 'entry.png');

let size = 0;
try {
  size = statSync(SOURCE).size;
} catch (err) {
  console.error(`entry.png could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

if (size === 0 || size > 1048576) {
  console.error(`entry.png is ${size} bytes; the gate allows at most 1048576 bytes.`);
  process.exit(1);
}

// The gate also caps the picture at 1024 by 1024 pixels. Read the width and
// height straight from the PNG header (bytes 16..24 of the IHDR chunk) and
// refuse anything larger before copying.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const header = Buffer.alloc(33);
const fd = openSync(SOURCE, 'r');
try {
  if (readSync(fd, header, 0, 33, 0) < 33 || !header.subarray(0, 8).equals(PNG_SIGNATURE)) {
    console.error('entry.png is not a whole PNG file.');
    process.exit(1);
  }
} finally {
  closeSync(fd);
}
const width = header.readUInt32BE(16);
const height = header.readUInt32BE(20);
if (width === 0 || height === 0 || width > 1024 || height > 1024) {
  console.error(`entry.png is ${width}x${height}; the gate allows at most 1024x1024.`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(SOURCE, TARGET);
} catch (err) {
  console.error(`entry.png could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
