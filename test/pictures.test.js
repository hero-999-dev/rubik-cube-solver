// The little pictures of the puzzle list are one sheet, drawn by tools/pictures.js in the order of the
// list. A puzzle added or moved without drawing it again would show another puzzle's picture, so the tool
// writes down what it drew, and that has to be the list as it is now.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { BOXES } from '../src/core/layout.js';

const read = (file) => fs.readFileSync(new URL(file, import.meta.url));
const state = String(read('../src/renderer/state.js'));
const list = (name) => Function('BOXES', `return ${new RegExp(`^export const ${name} = (\\[[\\s\\S]*?\\]);`, 'm').exec(state)[1]}`)(BOXES);

test('every puzzle has its own picture in the sheet', () => {
  const puzzles = [...new Set(list('PUZZLE_GROUPS').flatMap(([, names]) => names))], far = list('CORNER_SHOTS');
  assert.ok(puzzles.length > 90 && far.every((name) => puzzles.includes(name)));
  const { across, side, drawn } = JSON.parse(read('../tools/pictures.json'));
  assert.deepEqual(drawn, [...puzzles, ...far.map((name) => `${name} far`)], 'run node tools/pictures.js');
  const [, s, a] = /PICTURE = \{ side: (\d+), across: (\d+) \}/.exec(state);
  assert.deepEqual([side, across], [+s, +a]);
  // An extended WebP file says its size in six bytes.
  const sheet = read('../src/renderer/puzzles.webp');
  assert.equal(sheet.toString('latin1', 12, 16), 'VP8X');
  assert.equal(sheet.readUIntLE(24, 3) + 1, side * across);
  assert.equal(sheet.readUIntLE(27, 3) + 1, side * Math.ceil(drawn.length / across));
});
