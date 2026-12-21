import test from 'node:test';
import assert from 'node:assert/strict';
import { netOf, unfold, unfolds, solidOf, repaint, colorsOf, paintable } from '../src/core/unfold.js';
import { TWISTY, Twisty } from '../src/core/twisty.js';
import { SHAPES } from '../src/core/shapes.js';
import { Cube } from '../src/core/cube.js';

const make = (name) => (TWISTY[name] ? new Twisty(name) : new Cube(SHAPES[name].n, name));
const ALL = [...Object.keys(TWISTY), ...Object.keys(SHAPES)];
const counts = (net) => {
  const c = {};
  for (const s of net.stickers) if (!s.clip) c[s.color] = (c[s.color] || 0) + 1;
  return c;
};
// Twice the signed area of a polygon, and whether a point lies inside a convex one.
const area = (p) => p.reduce((sum, a, i) => { const b = p[(i + 1) % p.length]; return sum + a[0] * b[1] - b[0] * a[1]; }, 0);
const inside = (poly, [x, y]) => {
  const s = Math.sign(area(poly));
  return poly.every((a, i) => { const b = poly[(i + 1) % poly.length]; return s * ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) > 1e-6; });
};
const middle = (p) => p.reduce((m, v) => [m[0] + v[0] / p.length, m[1] + v[1] / p.length], [0, 0]);

test('every puzzle that is not a plain cube unfolds', () => {
  for (const name of ALL) assert.ok(unfolds(make(name)), name);
  assert.equal(unfolds(new Cube(3)), false);
  assert.equal(unfolds(new Cube(3, 'mirror')), false);
});

test('the faces of an unfolded solid do not lie on top of each other', () => {
  for (const name of ALL) {
    const puzzle = make(name);
    if (puzzle.def && puzzle.def.square1) continue;
    const net = unfold(solidOf(puzzle).planes);
    assert.ok(net, name);
    const flat = net.faces.map((f, k) => f.points.map(net.place[k]));
    for (let i = 0; i < flat.length; i++) {
      assert.ok(Math.abs(area(flat[i])) > 1e-3, name + ' face ' + i + ' is flat');
      for (let j = 0; j < flat.length; j++)
        if (i !== j) assert.ok(!inside(flat[j], middle(flat[i])), `${name}: face ${i} lies on face ${j}`);
    }
  }
});

test('a puzzle that keeps its shape shows every colour as often after turns as before', () => {
  for (const name of ALL) {
    const puzzle = make(name);
    const solved = netOf(puzzle);
    assert.ok(solved.stickers.length > 0, name);
    assert.ok(solved.stickers.every((s) => s.color !== 'X'), name + ' solved shows a gap');
    const moves = puzzle.scramble ? puzzle.scramble() : "R U R' F2 D L' B";
    puzzle.apply(Array.isArray(moves) ? moves.join(' ') : moves);
    const mixed = netOf(puzzle);
    assert.equal(mixed.stickers.filter((s) => !s.clip).length, solved.stickers.filter((s) => !s.clip).length, name);
    if (SHAPES[name] && (!SHAPES[name].metal || SHAPES[name].exact)) continue; // changes shape: drawn on its solved shape
    assert.deepEqual(counts(mixed), counts(solved), name);
  }
});

test('a solved Skewb unfolds into six one-coloured faces', () => {
  const net = netOf(new Twisty('skewb'));
  assert.equal(net.faces.length, 6);
  for (const face of net.faces) {
    const on = net.stickers.filter((s) => inside(face, middle(s.points)));
    assert.equal(on.length, 5);
    assert.equal(new Set(on.map((s) => s.color)).size, 1);
  }
});

test('a sticker painted on the net shows the colour there, the pieces only changing places', () => {
  const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-4);
  for (const name of ALL) {
    const puzzle = make(name);
    if (!paintable(puzzle)) { assert.ok((SHAPES[name] && SHAPES[name].metal) || (TWISTY[name] && TWISTY[name].glued), name); continue; }
    const colours = colorsOf(puzzle), before = counts(netOf(puzzle));
    let painted = 0;
    // A Square-0 has few pieces that can stand in a place, so fewer of the tries take: it gets more.
    for (let k = 0; k < (TWISTY[name] && TWISTY[name].layers ? 40 : 12); k++) {
      const list = netOf(puzzle).stickers.filter((s) => s.color !== 'X');
      const sticker = list[(k * 7919) % list.length], colour = colours[(k * 31) % colours.length];
      if (colour === sticker.color || !repaint(puzzle, sticker, colour)) continue;
      painted++;
      assert.ok(netOf(puzzle).stickers.some((s) => s.color === colour && near(s.slot, sticker.slot) && near(s.dir, sticker.dir)), name);
      if (!(SHAPES[name] && !SHAPES[name].metal)) assert.deepEqual(counts(netOf(puzzle)), before, name);
    }
    assert.ok(painted > 0 || name === 'floppy', name + ' took no paint');
  }
});
