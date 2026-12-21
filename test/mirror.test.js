import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube, scramble, FACES, NORMALS, faceCell } from '../src/core/cube.js';
import { readMirror, withMiddles } from '../src/core/mirror.js';
import { findStickers } from '../src/core/stickers.js';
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

// What a camera straight above each face would see of a mirror cube, worked out from the pieces
// themselves: per face (in FACES order) 3 rows of 3 { w, h, lift } in mm, lift being how high the
// piece stands. delta: how much shorter a sticker is than its piece; q: one over the camera's
// distance; noise: relative error of every side.
function photosOf(cube, { delta = 0, q = 0, noise = 0, random = Math.random } = {}) {
  const thick = (cubie, axis) => {
    const h = [0, 1, 2].find((b) => cubie.m[axis * 3 + b] !== 0);
    return cube.layers[h][cubie.home[h] / 2 + 1];
  };
  return FACES.map((face) => {
    const axis = (a, b) => [0, 1, 2].find((x) => a[x] !== b[x]);
    const col = axis(faceCell(face, 1, 0, 3), faceCell(face, 1, 2, 3)), row = axis(faceCell(face, 0, 1, 3), faceCell(face, 2, 1, 3));
    const up = NORMALS[face].findIndex((v) => v !== 0);
    const scale = 3 + random() * 4;
    return { cells: [0, 1, 2].map((r) => [0, 1, 2].map((c) => {
      const pos = faceCell(face, r, c, 3).join(',');
      const cubie = cube.cubies.find((x) => cube.position(x).join(',') === pos);
      const lift = thick(cubie, up);
      const seen = (mm) => (mm - delta) / (1 - q * (lift - 19)) * (delta || q || noise ? scale : 1) * (1 + noise * (random() * 2 - 1));
      return { w: seen(thick(cubie, col)), h: seen(thick(cubie, row)), lift };
    })) };
  });
}

function turned(cells, times) {
  let cur = cells;
  for (let t = 0; t < times; t++)
    cur = [0, 1, 2].map((r) => [0, 1, 2].map((c) => ({ ...cur[2 - c][r], w: cur[2 - c][r].h, h: cur[2 - c][r].w })));
  return cur;
}

// The cube readMirror built must look, face by face, like the pictures it was given.
function looksLike(result, truth, order, spins, middles = true) {
  const built = new Cube(3, 'mirror');
  built.layers = result.layers;
  built.setHomes(result.letters);
  const mine = photosOf(built), real = photosOf(truth);
  result.faces.forEach(({ photo, turn }, f) => {
    const given = turned(turned(real[order[photo]].cells, spins[photo]), turn);
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 3; c++) {
        const a = mine[f].cells[r][c], b = given[r][c];
        if (r === 1 && c === 1 && !middles) continue;
        assert.ok(Math.abs(a.w - b.w) < 1.6 && Math.abs(a.h - b.h) < 1.6 && Math.abs(a.lift - b.lift) < 1.6,
          `face ${FACES[f]} cell ${r},${c}: built ${a.w}x${a.h} lift ${a.lift}, photo ${b.w}x${b.h} lift ${b.lift}`);
      }
  });
  return built;
}

function scrambled(random, layers) {
  const cube = new Cube(3, 'mirror');
  if (layers) cube.layers = layers;
  cube.apply(scramble(3, 25, random).join(' '));
  cube.apply(['', 'x', 'y', "z'", 'x2 y', "x' z2"][Math.floor(random() * 6)]);
  return cube;
}

// Six pictures handed over in any order, each turned any way.
function shoot(truth, random, options) {
  const order = [0, 1, 2, 3, 4, 5].sort(() => random() - 0.5);
  const spins = order.map(() => Math.floor(random() * 4));
  const all = photosOf(truth, { ...options, random });
  const photos = order.map((f, i) => ({ cells: turned(all[f].cells, spins[i]) }));
  return { photos, order, spins, marks: order.map((f) => FACES[f]) };
}

test('setHomes puts the pieces where the list says', () => {
  const random = seeded(5);
  for (let i = 0; i < 20; i++) {
    const cube = scrambled(random);
    const list = cube.facelets('face');
    const copy = new Cube(3, 'mirror').setHomes(list);
    assert.deepEqual(copy.facelets('face'), list);
    assert.equal(copy.isSolved(), false);
    const answer = solve(list, 3);
    assert.equal(answer.ok, true);
    assert.equal(copy.apply(answer.moves.join(' ')).isSolved(), true);
  }
  const solved = new Cube(3, 'mirror').facelets('face');
  assert.equal(new Cube(3, 'mirror').apply('R U').setHomes(solved).isSolved(), true);
  const twice = solved.slice();
  twice[0] = 'F';
  assert.throws(() => new Cube(3, 'mirror').setHomes(twice));
  assert.throws(() => new Cube(3, 'mirror').setHomes(solved.slice(1)));
});

test('a mirror cube is read back from the sizes of its stickers', () => {
  const random = seeded(11);
  for (let i = 0; i < 6; i++) {
    const truth = scrambled(random);
    const shot = shoot(truth, random, { delta: 2.4, q: 1 / 140, noise: 0.02 });
    const named = readMirror(shot.photos, shot.marks);
    assert.equal(named.ok, true);
    assert.equal(named.free, false);
    assert.equal(named.mirrored, false);
    assert.deepEqual(named.faces.map((f) => f.photo), FACES.map((f) => shot.marks.indexOf(f)));
    assert.equal(named.middles.length, 12);
    assert.ok(named.rms < 0.05, String(named.rms));
    assert.ok(named.margin > 6, String(named.margin));
    assert.ok(named.weak.length > 0 && named.weak.every((w) => [0, 1, 2, 3, 4, 5].includes(w.photo) && [0, 1, 2].includes(w.row) && [0, 1, 2].includes(w.col)));
    const built = looksLike(named, truth, shot.order, shot.spins);
    const answer = solve(built.facelets('face'), 3);
    assert.equal(answer.ok, true);
    // The answer found for the built cube solves the real one, held as the pictures say.
    assert.equal(built.apply(answer.moves.join(' ')).isSolved(), true);
  }
});

test('with no faces named the layout is found by trying', () => {
  const random = seeded(23);
  for (let i = 0; i < 2; i++) {
    const truth = scrambled(random);
    const shot = shoot(truth, random, { delta: 2, q: 1 / 160, noise: 0.02 });
    const free = readMirror(shot.photos);
    assert.equal(free.free, true);
    assert.equal(free.faces[0].photo, 0);
    looksLike(free, truth, shot.order, shot.spins);
  }
});

test('names that do not suit the pictures are dropped', () => {
  const random = seeded(31);
  const truth = scrambled(random);
  const shot = shoot(truth, random, { delta: 2, q: 1 / 150, noise: 0.01 });
  const wrong = shot.marks.slice();
  const a = wrong.indexOf('U'), b = wrong.indexOf('F');
  [wrong[a], wrong[b]] = [wrong[b], wrong[a]];
  const r = readMirror(shot.photos, wrong);
  assert.equal(r.marksFit, false);
  assert.equal(r.free, true);
  looksLike(r, truth, shot.order, shot.spins);
});

test('other layer sizes and the mirror-image cube are read too', () => {
  const random = seeded(41);
  const other = scrambled(random, [[14, 19, 24], [28, 19, 10], [21.5, 19, 16.5]]);
  const shotOther = shoot(other, random, { delta: 2, q: 1 / 150, noise: 0.01 });
  const a = readMirror(shotOther.photos, shotOther.marks);
  assert.ok(Math.abs(a.layers[1][2] - 10) < 1 && Math.abs(a.layers[0][0] - 14) < 1 && Math.abs(a.layers[2][2] - 16.5) < 1, JSON.stringify(a.layers));
  looksLike(a, other, shotOther.order, shotOther.spins);

  const image = scrambled(random, [[25, 19, 13], [29, 19, 9], [21, 19, 17]]);
  const shotImage = shoot(image, random, { delta: 2, q: 1 / 150, noise: 0.01 });
  const b = readMirror(shotImage.photos, shotImage.marks);
  assert.equal(b.mirrored, true);
  looksLike(b, image, shotImage.order, shotImage.spins);
});

test('sides that could not be measured are done without', () => {
  const random = seeded(53);
  const truth = scrambled(random);
  const shot = shoot(truth, random, { delta: 2.5, q: 1 / 130, noise: 0.02 });
  shot.photos[1].cells[0][1].w = NaN;
  shot.photos[3].cells[2][2] = { w: NaN, h: NaN };
  shot.photos[4].cells[1][0].h *= 1.7; // and one measured wrong
  const r = readMirror(shot.photos, shot.marks);
  looksLike(r, truth, shot.order, shot.spins);
  assert.equal(readMirror(shot.photos.slice(1)).ok, false);
});

test('sides that came out short under a taller neighbour do not mislead', () => {
  const random = seeded(71);
  for (let i = 0; i < 3; i++) {
    const truth = scrambled(random);
    const shot = shoot(truth, random, { delta: 2.4, q: 1 / 140, noise: 0.01 });
    // A shadow from the piece beside it takes a fifth off a sticker's width: every third such
    // sticker, eight in all.
    let done = 0, met = 0;
    for (const photo of shot.photos)
      for (const row of photo.cells)
        row.forEach((cell, c) => {
          const beside = [row[c - 1], row[c + 1]].filter(Boolean);
          if (done < 8 && beside.some((other) => other.lift - cell.lift >= 4) && met++ % 3 === 0) { cell.w *= 0.8; done++; }
        });
    assert.equal(done, 8);
    looksLike(readMirror(shot.photos, shot.marks), truth, shot.order, shot.spins);
  }
});

test('the other ways for the middle pieces are all cubes that can be solved', () => {
  const random = seeded(61);
  const truth = scrambled(random);
  const shot = shoot(truth, random, { delta: 2, q: 0, noise: 0.01 });
  const r = readMirror(shot.photos, shot.marks);
  // No perspective: nothing tells the middles apart, the rest is still right.
  looksLike(r, truth, shot.order, shot.spins, false);
  const seen = new Set();
  for (const way of r.middles) {
    const cube = new Cube(3, 'mirror').setHomes(withMiddles(r.letters, way.letters));
    seen.add(way.letters.join(''));
    const answer = solve(cube.facelets('face'), 3);
    assert.equal(answer.ok, true, way.letters.join(''));
    assert.equal(cube.apply(answer.moves.join(' ')).isSolved(), true);
  }
  assert.equal(seen.size, 12);
});

test('nine stickers are found and measured in a drawn picture', () => {
  const w = 600, h = 800;
  const data = new Uint8Array(w * h * 4);
  const fill = (x0, y0, x1, y1, [r, g, b]) => {
    for (let y = y0; y < y1; y++)
      for (let x = x0; x < x1; x++) { const i = (y * w + x) * 4; data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255; }
  };
  fill(0, 0, w, h, [228, 206, 176]);       // table
  fill(90, 190, 510, 610, [34, 30, 28]);   // body
  const xs = [[100, 190], [202, 322], [334, 500]], ys = [[200, 330], [342, 462], [474, 560]];
  ys.forEach(([y0, y1], r) => xs.forEach(([x0, x1], c) => fill(x0, y0, x1, y1, (r + c) % 2 ? [132, 50, 26] : [150, 62, 36])));
  fill(100, 474, 190, 520, [47, 15, 16]);  // the top of one sticker lies in shadow
  const found = findStickers({ data, width: w, height: h });
  assert.equal(found.ok, true);
  ys.forEach(([y0, y1], r) => xs.forEach(([x0, x1], c) => {
    const cell = found.cells[r][c];
    // The sticker with the shadow across it: of one tone with its lit part, it is measured whole;
    // when only the lit part is seen, that height is left out rather than given short.
    if (r === 2 && c === 0) assert.ok((Number.isNaN(cell.h) && cell.bh < 50) || Math.abs(cell.h - (y1 - y0)) <= 6, `${cell.h} ${cell.bh}`);
    else assert.ok(Math.abs(cell.h - (y1 - y0)) <= 6, `${r},${c}: ${cell.w}x${cell.h}`);
    assert.ok(Math.abs(cell.w - (x1 - x0)) <= 6, `${r},${c}: ${cell.w}x${cell.h}`);
  }));
  fill(0, 0, w, h, [228, 206, 176]);
  assert.equal(findStickers({ data, width: w, height: h }).ok, false);
});
