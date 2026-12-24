// The faces of a picture cube held in the hand: seen at a slant, two or three in one photo, partly
// covered. All photos are drawn (held-shots.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube } from '../src/core/cube.js';
import { shotFaces, sameFaces, cutTiles, turnFace, turnCell, handFace, markedFace, readPictureCube, stickersNow, demoPictures } from '../src/core/picture.js';
import { rng, pictures, shoot, shootCube, solvedShots, mixed } from './picture-shots.js';
import { shootHeld, whichFace } from './held-shots.js';

// The cube held so that another face is in front: quarter turns of the whole cube, no mirror.
const HOLDS = {
  F: (v) => v, B: ([x, y, z]) => [-x, y, -z], R: ([x, y, z]) => [-z, y, x], L: ([x, y, z]) => [z, y, -x],
  U: ([x, y, z]) => [x, -z, y], D: ([x, y, z]) => [x, z, -y],
};
const facesOf = (image) => { const { faces } = shotFaces(image); return faces.map((face) => ({ image, face, tiles: cutTiles(image, face) })); };

// What was read is what was drawn: every tile of a photo is at home where the drawing has it. The
// solved pictures were shot upright, in the order U R F D L B.
function sameTiles(read, items, cube) {
  const now = stickersNow(cube);
  assert.equal(read.ok, true, read.error);
  read.tiles.forEach((src, i) => {
    const home = (i / 9) | 0, { is } = items[src.photo];
    // Cell of the drawn face: the found face's corners are on by is.q quarter turns.
    const s = now['URFDLB'.indexOf(is.face) * 9 + turnCell(src.cell, is.q)];
    assert.equal('URFDLB'[read.given[home]], s.face, 'tile ' + i);
    assert.equal(turnCell(i % 9, -read.givenTurn[home]), s.cell, 'tile ' + i);
  });
}

test('a face seen at a slant is found where it is', () => {
  const rand = rng(3), pics = pictures(11);
  let found = 0, seen = 0;
  for (const [yaw, pitch, roll] of [[25, 10, 5], [-30, 15, -12], [18, -22, 28], [35, 20, 0], [-20, -18, 40], [12, 30, -30]]) {
    const { image, quads } = shootHeld(pics, mixed(rand), rand, { yaw, pitch, roll });
    seen++;
    for (const { corners } of shotFaces(image).faces) {
      const is = whichFace(quads, corners);
      assert.ok(is.off < 9, `yaw ${yaw}: a face ${is.off.toFixed(1)} points off`);
      found++;
    }
  }
  assert.ok(found >= seen, `${found} faces in ${seen} photos`);
});

test('a cube held in the hand is read: two faces a photo, some twice, a finger over a corner', () => {
  const rand = rng(8), pics = pictures(29), cube = mixed(rand), items = [];
  const shots = [['F', 28, 12, 6], ['B', -25, 14, -10], ['R', 30, 10, 14], ['L', -22, -12, 8], ['U', 24, 16, -20], ['D', -26, 12, 18], ['F', -20, 20, 30]];
  for (const [n, [front, yaw, pitch, roll]] of shots.entries()) {
    const { image, quads } = shootHeld(pics, cube, rand, { yaw, pitch, roll, hold: HOLDS[front], light: 0.9 + rand() * 0.2, finger: n === 1 ? [0.5, 0.86, 0.09] : null });
    for (const f of facesOf(image)) items.push({ ...f, is: whichFace(quads, f.face.corners) });
  }
  items.forEach((f, i) => assert.ok(f.is.off < 9, `face ${i}: ${f.is.off.toFixed(1)} points off`));
  const groups = sameFaces(items);
  assert.equal(groups.length, 6);
  for (const g of groups) assert.equal(new Set(g.map((i) => items[i].is.face)).size, 1, 'one face in a group');
  assert.ok(items.length > 6, 'some faces come twice');
  const kept = groups.map((g) => items[g[0]]);
  const now = stickersNow(new Cube(3, 'super'));
  const refs = [0, 1, 2, 3, 4, 5].map((f) => shoot(pics, now.slice(f * 9, f * 9 + 9), { rand }).image);
  sameTiles(readPictureCube(kept.map((f) => f.image), refs, { shots: kept.map((f) => f.face) }), kept, cube);
});

test('solved pictures that come more than once are taken once', () => {
  const rand = rng(51), pics = pictures(52), cube = mixed(rand);
  const { shots } = shootCube(pics, cube, rand);
  const read = readPictureCube(shots, solvedShots(pics, rand, [3, 3, 0, 5, 1, 0, 4, 2, 5]));
  assert.equal(read.ok, true, read.error);
  assert.equal(read.changed, 0);
  assert.equal(new Set(read.given).size, 6);
  read.ms.forEach((m, i) => assert.deepEqual(m, cube.cubies[i].m));
  assert.equal(readPictureCube(shots, solvedShots(pics, rand, [3, 3])).given.filter((g) => g >= 0).length, 1);
});

// Corners set by hand are never quite on the face: they are brought to the lines near by, and what
// is left of the error does not change the cube.
test('corners set a few points off give the same cube', () => {
  const rand = rng(61), pics = pictures(62), cube = mixed(rand);
  const { shots, quads } = shootCube(pics, cube, rand, { size: 420 });
  const refs = solvedShots(pics, rand, [0, 1, 2, 3, 4, 5]);
  for (const px of [3, 6]) {
    const hand = quads.map((quad) => quad.map(([x, y]) => [x + (rand() * 2 - 1) * px, y + (rand() * 2 - 1) * px]));
    hand.forEach((quad, i) => {
      const off = (face) => Math.max(...face.corners.map((p, c) => Math.hypot(p[0] - quads[i][c][0], p[1] - quads[i][c][1])));
      assert.ok(off(handFace(shots[i], quad)) <= Math.max(3, off(markedFace(quad))), 'photo ' + i);
    });
    const read = readPictureCube(shots, refs, { shots: hand });
    assert.equal(read.ok, true, read.error);
    read.ms.forEach((m, i) => assert.deepEqual(m, cube.cubies[i].m, px + ' points off, piece ' + i));
  }
});

test('a face turned by the user: its corners go round, its tiles with them', () => {
  const rand = rng(71), pics = pictures(72), cube = mixed(rand);
  const { shots, quads } = shootCube(pics, cube, rand);
  assert.deepEqual(turnFace([[0, 0], [1, 0], [1, 1], [0, 1]], 1), [[0, 1], [0, 0], [1, 0], [1, 1]]);
  for (const face of [shotFaces(shots[1]).faces[0], markedFace(quads[1])]) {
    const as = cutTiles(shots[1], face), turned = cutTiles(shots[1], turnFace(face, 1));
    // A quarter turn clockwise: the tile of cell j comes to lie in cell turnCell(j, 1).
    const mean = (tile) => tile.reduce((a, b) => a + b, 0) / tile.length;
    as.forEach((tile, j) => assert.ok(Math.abs(mean(tile) - mean(turned[turnCell(j, 1)])) < 1.5, 'cell ' + j));
    assert.deepEqual(turnFace(turnFace(face, 3), 1).corners, face.corners);
  }
  // The turn says how the cube is held, never how it is mixed: the photos after the first may lie
  // any way and the cube comes out the same.
  const refs = solvedShots(pics, rand, [0, 1, 2, 3, 4, 5]);
  const read = readPictureCube(shots, refs, { shots: shots.map((s, i) => turnFace(shotFaces(s).faces[0], i && (i * 7) & 3)) });
  assert.equal(read.ok, true, read.error);
  read.ms.forEach((m, i) => assert.deepEqual(m, cube.cubies[i].m, 'piece ' + i));
});

test('pictures alone are no cube held in the hand', () => {
  for (const pic of demoPictures()) assert.equal(shotFaces(pic).faces.length, 0);
});
