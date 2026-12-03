// News image entry for make.fun news-image-20261203.
// The image is the entry.png beside this file: a one-day world-news
// infographic for Thursday 3 December 2026, drawn beforehand from
// verified news reports. This program copies it to the output dir.
// Node 22, standard library only. No network, no randomness:
// every run writes the same bytes.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const src = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const out = join(outDir, "entry.png");
copyFileSync(src, out);

// Self-check against the gate's limits (PNG, at most 1 MiB, at most
// 1024x1024): warn on stderr when the copied file is past one, so a
// local run shows it before submitting. The gate itself decides.
const bytes = statSync(out).size;
const head = readFileSync(out).subarray(0, 24);
const isPng =
  head.length >= 24 &&
  head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const width = isPng ? head.readUInt32BE(16) : 0;
const height = isPng ? head.readUInt32BE(20) : 0;
if (!isPng) console.error("entry.png is not a PNG");
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes (max 1048576)`);
if (width > 1024 || height > 1024)
  console.error(`entry.png is ${width}x${height} (max 1024x1024)`);
