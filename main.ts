// late-excuse-line — entry program (Node.js 22, standard library only).
//
// One original line: the funniest excuse for being late, in at most
// 120 characters. The program holds the excuse, validates it against
// the gate, and writes it to the grader's output file byte-for-byte.
//
//   mkdir -p out && OUTPUT_DIR=out node main.ts
//
// No network, no dependencies, no secrets, no input files.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse: 94 characters. It starts like every apology ever given
// and ends in a courtroom nobody expected.
const LINE =
  "Sorry I'm late — I left on time, but my bed filed a formal objection and the hearing ran long.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 120;

const outDir = process.env.OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.txt');

if (LINE.length < MIN_LENGTH || LINE.length > MAX_LENGTH) {
  throw new Error(
    `line must be ${MIN_LENGTH}–${MAX_LENGTH} characters, got ${LINE.length}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error('line must not be only whitespace');
}
if (LINE.includes('\n')) {
  throw new Error('excuse must be exactly one line');
}

// An excuse that does not apologise is just a story: keep the sorry up
// front, where the person waiting for you needs to hear it first.
if (!LINE.startsWith("Sorry I'm late")) {
  throw new Error('excuse must open with the apology');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(dest, LINE, 'utf8');

console.log(`wrote ${LINE.length} characters to ${dest}`);
