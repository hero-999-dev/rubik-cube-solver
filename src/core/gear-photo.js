// The Gear Cube read from six photos, one of each face, in any order and turned any way.
//
// Corners and centres lie flat on a face and are its five squares: they place the photo and give the
// six colours. A gear stands out of the face when it has rolled, so what a photo shows of it is worked
// out from the model for each of its six ways to stand (core/gear.js), at three points a side. There are
// only 41,472 positions: each is held against the photos, and the one that fits best is the answer when no
// other comes near it.
import { Gear, turned } from './gear.js';
import { findBlobs } from './stickers.js';
import { layPattern, shareColours, colourAt } from './shots.js';
import { FACES, LETTERS, dot, carry, square, paintsOf, costsOf, seenOn } from './solid-photo.js';

const HALF = 1.5, CORNER = 1.11, REACH = 0.45, BY = 0.08; // where a corner's middle is, and the points on a gear

// What is looked at on each: the middle, the corners, and three points on each gear, both clockwise, so
// that a quarter turn of the photo moves the corners on by one and the points by three.
const quarter = ([x, y]) => [-y, x];
const around = (at) => { const out = [at]; for (let k = 0; k < 3; k++) out.push(quarter(out.at(-1))); return out; };
const TEETH = [140, 90, 40].map((deg) => { const a = (deg * Math.PI) / 180; return [REACH * Math.cos(a), -HALF + REACH * Math.sin(a)]; });
const SPOTS = [[0, 0], ...around([-CORNER, -CORNER]), ...[0, 1, 2, 3].flatMap((k) => TEETH.map((p) => around(p)[k]))];
const MANY = SPOTS.length;
// The place that stands at place i once the photo is turned back by so many quarters.
const TURNED = [0, 1, 2, 3].map((q) => SPOTS.map((_, i) => (i === 0 ? 0 : i < 5 ? 1 + ((i - 1 + q) % 4) : 5 + ((i - 5 + 3 * q) % 12))));

const SQUARES = SPOTS.slice(0, 5).map((at, i) => square(at, i ? 0.7 : 0.92));
const POINTS = SPOTS.slice(5).map((at) => square(at, 0.16));

// One photo: { ok, colors: the colour at each spot, map }.
export function findGearSide(image) {
  const seen = findBlobs(image), laid = layPattern(seen.blobs, SQUARES, true);
  if (!laid || laid.count < 4 || laid.err > 0.12) return { ok: false };
  const colors = [...SQUARES, ...POINTS].map((s) => colourAt(seen, s, laid.map, 0.7));
  return colors.some((c) => !c) ? { ok: false } : { ok: true, colors, map: laid.map };
}

// What a piece shows as it stands: [spot, counted through all six faces, the set of colours it may have there].
function shows(cubie) {
  const out = [], home = carry(cubie.m, cubie.home), size = cubie.home.filter((v) => v).length;
  FACES.forEach((face, f) => {
    if (dot(home, face.n) < 0.5) return;
    const at = [dot(home, face.right), dot(home, face.down)], look = seenOn(cubie, face);
    SPOTS.forEach(([x, y], i) => {
      const mine = size === 1 ? i === 0 : size === 2 ? i > 4 && near(at, x, y)
        : i > 0 && i < 5 && Math.sign(x) === Math.round(at[0]) && Math.sign(y) === Math.round(at[1]);
      if (mine) out.push([f * MANY + i, size === 2 ? look(x, y, BY) : look(x, y)]);
    });
  });
  return out;
}
// Whether a point is one of this gear's: a gear rolls about the middle of its edge, which stays where it is.
const near = (at, x, y) => Math.hypot(at[0] * HALF - x, at[1] * HALF - y) < 0.6;

let table = null;
// Every position with the corner down, left and at the back in its place: { states, faces: per state the
// number of what each of its six faces shows, looks: what those numbers stand for }.
function positions() {
  if (table) return table;
  const model = new Gear(), first = model.state, memo = first.map(() => []);
  const numbers = new Map(); // what a piece shows, as one number: two states alike in all of them look the same
  const shown = (i, r) => {
    if (memo[i][r]) return memo[i][r];
    const spots = shows(model.setState(first.map((v, k) => (k === i ? r : v))).cubies[i]), key = spots.join(';');
    if (!numbers.has(key)) numbers.set(key, numbers.size);
    return (memo[i][r] = { spots, id: numbers.get(key) });
  };
  const states = [], faces = [], looks = [], known = new Map(), seen = new Set();
  const add = (state) => {
    const mine = state.map((r, i) => shown(i, r)), alike = String.fromCharCode(...mine.map((m) => m.id));
    if (seen.has(alike)) return;
    seen.add(alike);
    const all = new Uint8Array(6 * MANY);
    for (const m of mine) for (const [spot, set] of m.spots) all[spot] = set;
    const key = String.fromCharCode(...all);
    states.push(state);
    faces.push(FACES.map((_, f) => {
      const part = key.slice(f * MANY, (f + 1) * MANY);
      if (!known.has(part)) { known.set(part, looks.length); looks.push(all.slice(f * MANY, (f + 1) * MANY)); }
      return known.get(part);
    }));
  };
  add(first);
  for (let i = 0; i < states.length; i++) for (const key of 'URF') add(turned(states[i], key));
  return (table = { states, faces, looks });
}

const FAR = 1.6, CLOSE = 0.12; // the worst a spot can count, and how much worse than the answer any other must fit
// sides: six of findGearSide's. Returns { ok, state, off: how badly it fits, next: the same of the one after } or
// { ok: false, why: 'faces' (not six different middles) | 'fit' (no position fits) | 'close' (two fit alike) }.
export function readGear(sides) {
  const flat = sides.flatMap((s) => s.colors.slice(0, 5)), from = sides.flatMap((_, k) => Array(5).fill(k));
  const got = shareColours(flat, Object.fromEntries(LETTERS.map((l) => [l, 5])), from).map((g) => g.letter);
  const middles = sides.map((_, k) => got[k * 5]);
  if (new Set(middles).size !== 6) return { ok: false, why: 'faces' };
  const paints = paintsOf(got, flat), cost = sides.map((s) => costsOf(s.colors, paints, FAR));
  const { states, faces, looks } = positions();
  // Per look and photo the cheapest of the four ways the photo can lie.
  const priced = looks.map((look) => {
    const k = middles.findIndex((l) => look[0] === 1 << LETTERS.indexOf(l)); // its photo
    let best = Infinity;
    for (const way of TURNED) {
      let sum = 0;
      for (let i = 0; i < MANY && sum < best; i++) {
        const set = look[i], c = cost[k][way[i]];
        let least = FAR;
        for (let l = 0; l < 7; l++) if (set >> l & 1 && c[l] < least) least = c[l];
        sum += least;
      }
      best = Math.min(best, sum);
    }
    return best;
  });
  let one = -1, off = Infinity, next = Infinity;
  faces.forEach((list, i) => {
    let sum = 0;
    for (const f of list) sum += priced[f];
    if (sum < off) { next = off; off = sum; one = i; } else if (sum < next) next = sum;
  });
  off /= 6 * MANY; next /= 6 * MANY;
  if (off > 0.12) return { ok: false, why: 'fit', off, next };
  if ((next - off) * 6 * MANY < CLOSE * 10) return { ok: false, why: 'close', off, next };
  return { ok: true, state: states[one], off, next };
}
