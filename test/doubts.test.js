// The doubted pieces of a big mirror cube: marked, changed about, settled.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube, scramble } from '../src/core/cube.js';
import { SHAPES, pieceFaces } from '../src/core/shapes.js';
import { reachable } from '../src/core/reach.js';
import { netOf } from '../src/core/unfold.js';
import { clearMarks, countMarks, sideKey } from '../src/core/marks.js';
import { isDoubted, markDoubts, settleDoubt, swapDoubts } from '../src/core/doubts.js';
import { seeded } from './shots-kit.js';

const sidesOf = (cube, i) => pieceFaces(SHAPES[cube.kind], cube.cubies[i].home).filter((f) => f.color);
const name = (cube, i, k = 0) => sideKey(i, sidesOf(cube, i)[k].normal);
const made = () => new Cube(6, 'mirror6').apply(scramble(6, undefined, seeded(4)).join(' '));
const placeOf = (cube, i) => cube.position(cube.cubies[i]).join();
// How high the middle standing at a place is.
const heightAt = (cube, place) => { const [f] = sidesOf(cube, cube.cubies.findIndex((_, i) => placeOf(cube, i) === place)); return f.points[0].reduce((sum, v, k) => sum + v * f.normal[k], 0); };
// Two middles of one kind, of different heights.
function two(cube) {
  const kind = (i) => cube.cubies[i].home.map(Math.abs).sort().join(), all = cube.cubies.map((_, i) => i).filter((i) => kind(i) === '1,1,5'), a = all[0];
  return [a, all.find((i) => heightAt(cube, placeOf(cube, i)) !== heightAt(cube, placeOf(cube, a)))];
}

test('two doubted middles change places, stay marked, and the cube stays one that turns can solve', () => {
  const cube = made(), [a, b] = two(cube), places = [placeOf(cube, a), placeOf(cube, b)], before = places.map((p) => heightAt(cube, p));
  const nets = netOf(cube).stickers.map((s) => s.light);
  markDoubts(cube, [a, b]);
  assert.deepEqual(countMarks(cube), { guess: 0, doubt: 2 });
  assert.equal(netOf(cube).stickers.filter((s) => s.mark === 'doubt').map((s) => s.key).sort().join(), [name(cube, a), name(cube, b)].sort().join());
  assert.equal(swapDoubts(cube, name(cube, a), name(cube, b)), true);
  assert.deepEqual(places.map((p) => heightAt(cube, p)), before.slice().reverse());
  assert.notEqual(reachable(cube), false);
  assert.equal(netOf(cube).stickers.filter((s, i) => Math.abs(s.light - nets[i]) > 1e-6).length, 2, 'nothing else looks different');
  const marked = cube.cubies.map((c, i) => i).filter((i) => cube.cubies[i].marks);
  assert.deepEqual(marked.map((i) => placeOf(cube, i)).sort(), places.slice().sort());
  assert.equal(swapDoubts(cube, name(cube, marked[0]), name(cube, marked[1])), true);
  assert.deepEqual(places.map((p) => heightAt(cube, p)), before, 'and back');
});

test('a mark goes with its piece when the cube is turned, and goes away when the piece is said to be right', () => {
  const cube = made(), [a, b] = two(cube);
  markDoubts(cube, [a, b]);
  cube.apply("R 2U' F");
  assert.ok(isDoubted(cube, name(cube, a)) && isDoubted(cube, name(cube, b)));
  settleDoubt(cube, name(cube, a));
  assert.ok(!isDoubted(cube, name(cube, a)));
  assert.equal(countMarks(cube).doubt, 1);
  clearMarks(cube);
  assert.equal(countMarks(cube).doubt, 0);
});

test('a middle and an edge cannot change places; an edge can be turned over in its own', () => {
  const cube = made(), [a] = two(cube), edge = cube.cubies.findIndex((_, i) => sidesOf(cube, i).length === 2), was = cube.cubies.map((c) => c.m.join());
  markDoubts(cube, [a, edge]);
  assert.equal(countMarks(cube).doubt, 3, 'an edge is marked on both sides');
  assert.equal(swapDoubts(cube, name(cube, a), name(cube, edge)), false);
  assert.deepEqual(cube.cubies.map((c) => c.m.join()), was);
  const wing = [0, 1].map((k) => name(cube, edge, k));
  assert.equal(swapDoubts(cube, ...wing), false, 'but the edge of a 6x6 has only one way to lie in its place');
});
