import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube, scramble, FACES, NORMALS, faceCell } from '../src/core/cube.js';
import { readMirror2 } from '../src/core/mirror2.js';
import { findFour } from '../src/core/stickers.js';
import { solve } from '../src/solver/solve.js';

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// How thick the layers are, half the cube's side being 1: as the app draws it, and another make.
const USUAL = { U: 0.7, D: 1.3, L: 0.75, R: 1.25, B: 0.9, F: 1.1 };
const OTHER = { U: 0.66, D: 1.34, L: 0.9, R: 1.1, B: 0.78, F: 1.22 };
const across = (p, q) => [0, 1, 2].find((x) => p[x] !== q[x]);

// The sizes of the four stickers of each face, with how high each stands.
function sizesOf(cube, thin) {
  const thick = (c, axis) => {
    const h = [0, 1, 2].find((b) => c.m[axis * 3 + b] !== 0);
    return thin[FACES.find((f) => NORMALS[f][h] === c.home[h])];
  };
  return FACES.map((f) => {
    const col = across(faceCell(f, 0, 0, 2), faceCell(f, 0, 1, 2)), row = across(faceCell(f, 0, 0, 2), faceCell(f, 1, 0, 2));
    return [0, 1].map((r) => [0, 1].map((c) => {
      const pos = faceCell(f, r, c, 2).join();
      const piece = cube.cubies.find((x) => cube.position(x).join() === pos);
      return { w: thick(piece, col), h: thick(piece, row), lift: thick(piece, NORMALS[f].findIndex((v) => v)) };
    }));
  });
}
function spun(cells, times) {
  let now = cells;
  for (let t = 0; t < times; t++) now = [0, 1].map((r) => [0, 1].map((c) => ({ ...now[1 - c][r], w: now[1 - c][r].h, h: now[1 - c][r].w })));
  return now;
}
// Six pictures in any order, each turned any way. shot: what the camera makes of a face's cells.
function shoot(truth, thin, random, shot) {
  const order = [0, 1, 2, 3, 4, 5].map((f) => [random(), f]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const real = sizesOf(truth, thin), held = order.map((f) => spun(real[f], Math.floor(random() * 4)));
  return { held, photos: held.map((cells) => shot(cells)), marks: order.map((f) => FACES[f]) };
}
// The cube built looks like the pictures, piece by piece. The other make is drawn with its thin
// layers U, L, B in the order the reader names them: thinnest first, then round the thin corner.
function looksRight(r, held, thin) {
  const built = new Cube(2, 'mirror2').setHomes(r.letters);
  return sizesOf(built, thin).every((cells, f) => {
    const seen = spun(held[r.faces[f].photo], r.faces[f].turn);
    return cells.flat().every((c, k) => ['w', 'h', 'lift'].every((d) => Math.abs(c[d] - seen.flat()[k][d]) < 1e-6));
  });
}

const measured = (random, noise) => (cells) => {
  const scale = 100 + random() * 80, off = () => 1 + noise * (2 * random() - 1);
  return { cells: cells.map((row) => row.map((c) => ({
    w: (c.w - 0.06) * scale / (1 - 0.08 * (c.lift - 1)) * off(), h: (c.h - 0.06) * scale / (1 - 0.08 * (c.lift - 1)) * off(),
  }))) };
};

// A picture of a face: dark pieces with a sticker each, those standing higher seen larger, on a
// light ground, turned a few degrees, with grain.
function drawn(cells, random, { side = 560, tilt = 3 } = {}) {
  const data = new Uint8ClampedArray(side * side * 4), unit = side * 0.27, a = (random() * 2 - 1) * tilt * Math.PI / 180;
  const cos = Math.cos(a), sin = Math.sin(a), grain = () => (random() - 0.5) * 8;
  const pieces = cells.flatMap((row, r) => row.map((c, k) => ({ ...c, r, k, z: unit / (1 - 0.08 * (c.lift - 1)) }))).sort((p, q) => q.lift - p.lift);
  for (let y = 0; y < side; y++)
    for (let x = 0; x < side; x++) {
      const dx = x - side / 2, dy = y - side / 2, u = dx * cos + dy * sin, v = dy * cos - dx * sin;
      let rgb = [228, 206, 176];
      for (const p of pieces) {
        const pu = (p.k ? u : -u) / p.z, pv = (p.r ? v : -v) / p.z;
        if (pu < 0 || pv < 0 || pu > p.w || pv > p.h) continue;
        rgb = pu > 0.03 && pv > 0.03 && pu < p.w - 0.03 && pv < p.h - 0.03 ? [206, 168, 62] : [30, 28, 27];
        break;
      }
      const i = (y * side + x) * 4, g = grain();
      for (let c = 0; c < 3; c++) data[i + c] = rgb[c] + g;
      data[i + 3] = 255;
    }
  return { data, width: side, height: side };
}

test('setHomes puts the pieces of a 2x2 where the list says', () => {
  const random = seeded(3);
  for (let i = 0; i < 20; i++) {
    const cube = new Cube(2, 'mirror2').apply(scramble(2, 14, random).join(' ')), list = cube.facelets('face');
    assert.deepEqual(new Cube(2, 'mirror2').setHomes(list).facelets('face'), list);
  }
  const twice = new Cube(2, 'mirror2').facelets('face');
  twice[0] = 'F';
  assert.throws(() => new Cube(2, 'mirror2').setHomes(twice));
});

for (const [make, thin] of [['as the app draws it', USUAL], ['of another make', OTHER]])
  for (const named of [true, false])
    test(`a 2x2 mirror cube ${make} is read from its sizes, faces ${named ? 'named' : 'not named'}`, () => {
      const random = seeded(named ? 17 : 29);
      for (let i = 0; i < (named ? 6 : 4); i++) {
        const truth = new Cube(2, 'mirror2').apply(scramble(2, 14, random).join(' '));
        const { held, photos, marks } = shoot(truth, thin, random, measured(random, 0.02));
        const r = readMirror2(photos, named ? marks : null);
        assert.equal(r.ok, true);
        assert.equal(r.free, !named);
        assert.equal(r.usual, thin === USUAL);
        assert.ok(r.margin >= 2, String(r.margin));
        assert.ok(r.rms < 0.05, String(r.rms));
        assert.ok(looksRight(r, held, thin), `cube ${i}, margin ${r.margin}`);
        const answer = solve(r.letters, 2);
        assert.equal(answer.ok, true);
        assert.equal(new Cube(2, 'mirror2').setHomes(r.letters).apply(answer.moves.join(' ')).isSolved(), true);
      }
    });

test('a 2x2 mirror cube is read from drawn photos of its faces', () => {
  const random = seeded(41);
  for (let i = 0; i < 3; i++) {
    const truth = new Cube(2, 'mirror2').apply(scramble(2, 14, random).join(' '));
    const { held, photos, marks } = shoot(truth, i === 1 ? OTHER : USUAL, random, (cells) => findFour(drawn(cells, random)));
    assert.ok(photos.every((p) => p.ok), `cube ${i}: ${photos.map((p) => p.ok)}`);
    const r = readMirror2(photos, i === 2 ? null : marks);
    assert.ok(looksRight(r, held, i === 1 ? OTHER : USUAL), `cube ${i}, rms ${r.rms}, margin ${r.margin}`);
  }
});

test('faces named wrong are found by trying, and sizes of no such cube do not pass', () => {
  const random = seeded(53);
  const truth = new Cube(2, 'mirror2').apply(scramble(2, 14, random).join(' '));
  const { held, photos, marks } = shoot(truth, USUAL, random, measured(random, 0.01));
  const a = marks.indexOf('U'), b = marks.indexOf('F');
  [marks[a], marks[b]] = [marks[b], marks[a]];
  const r = readMirror2(photos, marks);
  assert.equal(r.marksFit, false);
  assert.ok(looksRight(r, held, USUAL));
  const junk = photos.map(() => ({ cells: [0, 1].map(() => [0, 1].map(() => ({ w: 60 + random() * 90, h: 60 + random() * 90 }))) }));
  const bad = readMirror2(junk);
  assert.ok(bad.rms > 0.06 || bad.margin < 2, `rms ${bad.rms}, margin ${bad.margin}`);
  assert.deepEqual(readMirror2(photos.slice(1)), { ok: false });
});
