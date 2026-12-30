// A clock read back from drawn photos of its two sides.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Clock } from '../src/core/clock.js';
import { findDials, readClock } from '../src/core/clock-photo.js';
import { LOOKS, shootClock } from './clock-shots.js';
import { seeded } from './shots-kit.js';

const mixed = (random) => { // any hours the gears allow
  const s = Array.from({ length: 18 }, () => Math.floor(random() * 12));
  for (const [a, b] of [[0, 2], [2, 0], [6, 8], [8, 6]]) s[9 + b] = (12 - s[a]) % 12;
  return [...s, 0];
};
const WAYS = [{}, { turn: 0.2, light: 0.5 }, { lean: [0.08, -0.06], tail: 0.1 }, { size: 420, fill: 0.6, at: [0.1, -0.08], noise: 9 }];
Object.keys(LOOKS).forEach((look, n) => {
  test(`a ${look} clock is read from a photo of each side`, () => {
    const random = seeded(40 + n), state = mixed(random), way = WAYS[n];
    const sides = [state.slice(0, 9), state.slice(9, 18)].map((hours) => findDials(shootClock(hours, { look, random, ...way })));
    const r = readClock(sides);
    assert.equal(r.ok, true, r.error);
    assert.deepEqual([...r.state].slice(0, 18), state.slice(0, 18));
    assert.equal(new Clock().setState(r.state).solve().ok, true);
  });
});
test('dark dials whose places the strong edges get wrong are read by the faint ones', () => {
  const hours = [8, 10, 7, 7, 11, 6, 0, 9, 6];
  const r = findDials(shootClock(hours, { look: 'navy', size: 436, fill: 0.8151956412523985, noise: 0, light: 0.2, at: [-0.004809049977920949, 0.000806860588490963] }));
  assert.equal(r.ok, true, r.error);
  assert.deepEqual(r.hours, hours);
});
test('sides that do not belong together, too few of them and a picture of no clock are refused', () => {
  const random = seeded(9), a = mixed(random), b = [...a];
  b[9] = (b[9] + 1) % 12;
  const read = (s) => ({ ok: true, hours: s });
  assert.equal(readClock([read(a.slice(0, 9)), read(a.slice(9, 18))]).ok, true);
  assert.equal(readClock([read(a.slice(0, 9)), read(b.slice(9, 18))]).error, 'fit');
  assert.equal(readClock([read(a.slice(0, 9))]).error, 'count');
  const blank = { data: new Uint8ClampedArray(200 * 200 * 4).fill(180), width: 200, height: 200 };
  assert.equal(findDials(blank).ok, false);
});
