// A Gear Cube and a Mixup Cube read back from drawn photos of their six faces, in any order and turned any way.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Gear } from '../src/core/gear.js';
import { Mixup, CENTRE, settled } from '../src/core/mixup.js';
import { findGearSide, readGear } from '../src/core/gear-photo.js';
import { findMixupSide, readMixup } from '../src/core/mixup-photo.js';
import { shootSolid } from './solid-kit.js';
import { seeded } from './shots-kit.js';

const FACES = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0], [-1, 0, 0], [0, 0, -1]];
const KINDS = {
  gear: { make: () => new Gear(), find: findGearSide, read: readGear, mix: "R5 U F2' L3 D B' U4 R",
    // The same position, however it is held.
    key: (state) => new Gear().setState(new Gear().setState(state).settled().state) },
  mixup: { make: () => new Mixup(), find: findMixupSide, read: readMixup, mix: "M U R' E3 F S' L2 M2 D' E B M3' U2 S2" },
};
// Two states are one position when they look the same settled; a centre's own turning does not show.
let place = -1;
const HOLDS = new Mixup().cubies.map((c) => (c.home.every((v) => v) ? false : CENTRE[++place]));
const same = {
  mixup: (a, b) => [a, b].map((s) => settled(s).state.map((r, i) => (HOLDS[i] ? r >> 2 : r)).join()).reduce((x, y) => x === y),
  gear: (a, b) => { // what solves the one solves the other
    const [p, q] = [a, b].map((s) => new Gear().setState(new Gear().setState(s).settled().state));
    return q.apply(p.solve().moves.join(' ')).isSolved();
  },
};
const WAYS = [{}, { tilt: 0.09, lean: -0.07, away: 5 }, { tilt: -0.08, lean: 0.09, noise: 10 }];
function shoot(kind, puzzle, way, random) {
  const order = FACES.map((f) => [random(), f]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  return order.map((f) => KINDS[kind].find(shootSolid(puzzle, f, { size: 480, random, ...way, turn: Math.floor(random() * 4) * Math.PI / 2 + (random() - 0.5) * 0.2 })));
}

for (const kind of ['gear', 'mixup']) {
  WAYS.forEach((way, n) => test(`a mixed ${kind} cube is read from six photos, way ${n + 1}`, () => {
    const { make, read, mix } = KINDS[kind], random = seeded(20 + n), puzzle = make().apply(mix.split(' ').slice(n).join(' '));
    const sides = shoot(kind, puzzle, way, random);
    assert.ok(sides.every((s) => s.ok), 'every face is found');
    const r = read(sides);
    assert.equal(r.ok, true, r.why);
    assert.ok(same[kind](r.state, puzzle.state));
    assert.ok(r.next - r.off > 0.01, 'no other position comes near');
  }));
  test(`a solved ${kind} cube is read as solved, and photos that do not belong together are refused`, () => {
    const { make, read, mix } = KINDS[kind], random = seeded(5);
    const plain = read(shoot(kind, make(), {}, random));
    assert.equal(plain.ok, true, plain.why);
    assert.ok(make().setState(plain.state).isSolved());
    const sides = shoot(kind, make().apply(mix), {}, random);
    assert.equal(read([...sides.slice(0, 5), sides[0]]).ok, false, 'one face twice');
    const other = shoot(kind, make().apply(mix + ' R U'), {}, seeded(5));
    assert.equal(read([...sides.slice(0, 3), ...other.slice(3)]).ok, false, 'turned between the photos');
  });
}

test('two Gear Cube positions that look alike in photos turned any way are not guessed at', () => {
  // Four turns from solved there is another position with the same six faces, each turned some way.
  assert.equal(readGear(shoot('gear', new Gear().apply("R3' U3'"), {}, seeded(8))).why, 'close');
});

test('a picture with no such cube on it is refused', () => {
  const blank = { data: new Uint8ClampedArray(200 * 200 * 4).fill(180), width: 200, height: 200 };
  assert.equal(findGearSide(blank).ok, false);
  assert.equal(findMixupSide(blank).ok, false);
});
