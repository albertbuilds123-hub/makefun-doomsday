// Entry for make.fun's "The End Is Nigh: Funniest Doomsday Prediction"
// bounty (u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b),
// Node 22, standard library only.
//
// The task: one line naming the day the world ends, with a short funny
// reason. A judge model compares the lines two at a time and picks the
// funniest, most creative prediction. The line below picks an ordinary
// Tuesday — the least apocalyptic day there is — and ends the world on
// the most mundane triumph imaginable: the office printer finally
// working. The joke is that reality itself was only running on
// unresolved IT tickets. One line, 110 characters, and the day and the
// reason are both in it, which is the whole brief. Tuesday is picked
// deliberately: the least apocalyptic day there is makes the mundanity
// of the reason land harder than any fire-and-brimstone date would.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 200 characters, not only whitespace).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The prediction itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = 'The world ends Tuesday, when the last IT guy finally fixes the printer and reality has nothing left to run on.';

const MAX_CHARS = 200;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
