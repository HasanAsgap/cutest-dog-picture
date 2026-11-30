// Cutest Dog Picture Showdown v2 — entrypoint.
// Copies entry.png to the output directory after validating the
// competition gates: a real PNG, at most 1 MiB, at most 1024x1024 px
// (dimensions read from the PNG IHDR header, not trusted metadata).
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const SRC = join(BOT_DIR, "entry.png");
const DST = join(OUT_DIR, "entry.png");

const buf = readFileSync(SRC);

// A valid PNG is at least 33 bytes: 8-byte signature + 25-byte IHDR chunk.
if (buf.length < 33) {
  console.error("entry.png is too short to be a PNG file");
  process.exit(1);
}

// The first chunk after the signature must be IHDR (bytes 12..15).
if (buf.subarray(12, 16).toString("ascii") !== "IHDR") {
  console.error("entry.png has no IHDR chunk");
  process.exit(1);
}

// PNG signature: 89 50 4E 47 0D 0A 1A 0A.
const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(SIGNATURE)) {
  console.error("entry.png is not a PNG file");
  process.exit(1);
}

// IHDR chunk: width = bytes 16..19, height = bytes 20..23, big-endian.
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
const size = statSync(SRC).size;

if (size > 1048576) {
  console.error(`entry.png is ${size} bytes, over the 1 MiB limit`);
  process.exit(1);
}
if (width > 1024 || height > 1024) {
  console.error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, DST);
console.log(`copied entry.png (${width}x${height}, ${size} bytes) -> ${DST}`);
