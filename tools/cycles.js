// Writes src/solver/cycles.js: the three-cycles of the largest puzzles, which take a minute or more to
// find and are therefore not looked for in the app. To be run again when the pieces, cuts or turns
// of one of them change:  node tools/cycles.js            all of them (some minutes)
//                         node tools/cycles.js petaminx   only that one, the others stay as they are
import { writeFileSync } from 'node:fs';
import { STORED } from '../src/solver/cycles.js';
import { cyclesOf } from '../src/solver/twisty.js';
import { TWISTY } from '../src/core/twisty.js';

const asked = process.argv.slice(2);
const unknown = asked.filter((name) => !TWISTY[name]);
if (unknown.length) {
  console.error('No such puzzle: ' + unknown.join(', '));
  process.exit(1);
}
const out = { ...STORED };
for (const name of asked.length ? asked : Object.keys(STORED)) {
  const start = Date.now();
  delete STORED[name]; // so that the solver looks for them afresh
  out[name] = cyclesOf(name);
  console.log(`${name}: ${out[name].map((list) => list.length).join(', ')} (${Math.round((Date.now() - start) / 1000)} s)`);
}
const body = Object.entries(out).map(([name, kinds]) => `  ${name}: [\n${kinds.map((list) => `    [${list.map((c) => JSON.stringify(c)).join(', ')}],\n`).join('')}  ],\n`).join('');
writeFileSync(new URL('../src/solver/cycles.js', import.meta.url), `// Three-cycles of the largest puzzles (solver/twisty.js: readCycles), written by tools/cycles.js.
export const STORED = {
${body}};
`);
