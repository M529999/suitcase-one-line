// One line from a suitcase after the trip (make.fun bounty entry).
// Writes the line to entry.txt in the output directory: UTF-8, one line.
// Node 22 standard library only, no network, deterministic output.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "You sat on me to zip me shut, paid overweight for three outfits you never wore, and a week later I'm still unopened by the door.";

// The brief asks for one line of 1-160 characters, no explanation.
if (line.length < 1 || line.length > 160 || line.includes('\n')) {
  console.error(`error: line must be a single line of 1-160 characters, got ${line.length}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, 'entry.txt');
writeFileSync(target, line + '\n', 'utf8');
chmodSync(target, 0o644);
console.log(`entry.txt written: ${line.length} characters`);
