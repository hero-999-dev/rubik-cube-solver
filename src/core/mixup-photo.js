// The Mixup Cube read from six photos, one of each face, in any order and turned any way.
//
// Corners always lie flat: they give the six colours and say which photo is which face. Of the eighteen
// other pieces any can stand in any place, in four ways; what each would show there, on one face or on
// the two that meet at an edge, is worked out from the model. The pieces are then dealt out to the
// places so that together they fit what the photos show best.
import { Mixup, PLACES, CENTRE, CORNERS, canBe, settled } from './mixup.js';
import { findBlobs } from './stickers.js';
import { shareColours, colourAt } from './shots.js';
import { FACES, LETTERS, dot, carry, square, paintsOf, costsOf, seenOn } from './solid-photo.js';

const MID = 1.06, ALONG = 0.31; // where a corner's or an edge's middle is, and the points either side of it

// What is looked at on each face: the corners, two points on each edge, four on the middle, all
// clockwise, so that a quarter turn of the photo moves each kind on by the same number.
const quarter = ([x, y]) => [-y, x];
const around = (at) => { const out = [at]; for (let k = 0; k < 3; k++) out.push(quarter(out.at(-1))); return out; };
const ends = [around([-ALONG, -MID]), around([ALONG, -MID])];
const SPOTS = [...around([-MID, -MID]), ...[0, 1, 2, 3].flatMap((k) => ends.map((e) => e[k])), ...around([-ALONG, -ALONG])];
const MANY = SPOTS.length;
const TURNED = [0, 1, 2, 3].map((q) => SPOTS.map((_, i) => (i < 4 ? (i + q) % 4 : i < 12 ? 4 + ((i - 4 + 2 * q) % 8) : 12 + ((i + q) % 4))));

const POINTS = SPOTS.map((at, i) => square(at, i < 4 ? 0.6 : 0.24));

const WIDE = 1.45; // between a middle sticker's area against a corner's on a Mixup Cube and on a 3x3
const FILL = (0.79 / (2 * MID)) ** 2; // a corner's sticker against the square between the four corners' middles
// The four corners among the coloured patches of a photo: alike in size, in a square and as far apart as
// their size asks. The other pieces may stand at a slant and tell nothing. Returns the map, as layPattern's.
function placeCorners(blobs) {
  let best = null, least = 0.35, corner = 0;
  blobs.forEach((a, i) => blobs.forEach((c, k) => {
    if (k <= i) return;
    const mid = [(a.x + c.x) / 2, (a.y + c.y) / 2], half = [(c.x - a.x) / 2, (c.y - a.y) / 2], size = 2 * (half[0] ** 2 + half[1] ** 2);
    if (Math.abs(Math.log((a.area + c.area) / 2 / size / FILL)) > 0.5) return;
    const near = (x, y) => blobs.reduce((m, b) => { const d = Math.hypot(b.x - x, b.y - y); return d < m.d ? { b, d } : m; }, { d: Infinity });
    const b = near(mid[0] - half[1], mid[1] + half[0]), d = near(mid[0] + half[1], mid[1] - half[0]);
    const four = [a, d.b, c, b.b], side = Math.sqrt(size);
    if (new Set(four).size < 4 || Math.max(b.d, d.d) > 0.25 * side) return;
    // Round them so that the way round in the photo is the way round of the spots: across, then down.
    const at = (signs) => ['x', 'y'].map((n) => four.reduce((sum, p, j) => sum + p[n] * signs[j], 0) / 4);
    const right = at([-1, 1, 1, -1]), down = at([-1, -1, 1, 1]), turn = right[0] * down[1] - right[1] * down[0];
    if (turn <= 0) return;
    const areas = four.map((p) => p.area), mean = areas.reduce((x, y) => x + y) / 4;
    const uneven = Math.max(...areas) / Math.min(...areas) - 1, bent = Math.hypot(...at([1, -1, 1, -1])) * 4 / side; // no parallelogram
    const slant = Math.abs(Math.log(Math.hypot(...right) / Math.hypot(...down))) + Math.abs(right[0] * down[0] + right[1] * down[1]) / turn;
    const off = uneven / 2 + bent + slant / 2 + Math.abs(Math.log(mean / (4 * turn) / FILL));
    if (off >= least) return;
    least = off;
    corner = mean;
    const [x, y] = at([1, 1, 1, 1]);
    best = [right[0] / MID, down[0] / MID, right[1] / MID, down[1] / MID, x, y];
  }));
  return best && { map: best, off: least, corner };
}

// One photo: { ok, colors: the colour at each spot }.
export function findMixupSide(image) {
  const seen = findBlobs(image), laid = placeCorners(seen.blobs);
  if (!laid) return { ok: false };
  const colors = POINTS.map((s) => colourAt(seen, s, laid.map, 0.8));
  return colors.some((c) => !c) ? { ok: false } : { ok: true, colors, map: laid.map, off: laid.off };
}

// True when the sticker in the middle of most of the photos is much larger than those at the corners, as on a
// Mixup Cube, whose middle layers are the thicker ones. On a plain 3x3 they are of one size.
export function wideMiddles(images) {
  const sizes = images.flatMap((image) => {
    const { blobs } = findBlobs(image), laid = placeCorners(blobs);
    if (!laid) return [];
    const [, , , , x, y] = laid.map, step = Math.hypot(laid.map[0], laid.map[2]);
    const mid = blobs.filter((b) => Math.hypot(b.x - x, b.y - y) < 0.25 * step).sort((a, b) => b.area - a.area)[0];
    return mid ? [mid.area / laid.corner] : [];
  }).sort((a, b) => a - b);
  return sizes.length > images.length / 2 && sizes[sizes.length >> 1] > WIDE;
}

let table = null;
// corners[c][w]: what corner piece c shows held in way w, as [spot, colours], and which corner of the cube it is
// in; others[place]: the spots of a place and, for each of the 72 (piece times four plus r), what it shows there.
function looks() {
  if (table) return table;
  const model = new Mixup(), first = model.state;
  const at = (i, r) => { model.setState(first.map((v, k) => (k === i ? r : v))); return model.cubies[i]; };
  const shown = (cubie, home, from, to) => FACES.flatMap((face, f) => {
    if (dot(home, face.n) < 0.5) return [];
    const mid = [dot(home, face.right), dot(home, face.down)], look = seenOn(cubie, face);
    return SPOTS.flatMap(([x, y], i) => (i >= from && i < to && Math.hypot(mid[0] * MID - x, mid[1] * MID - y) < 0.5 ? [[f * MANY + i, look(x, y)]] : []));
  });
  const corners = CORNERS.map((i) => Array.from({ length: 24 }, (_, r) => {
    const cubie = at(i, r), home = carry(cubie.m, cubie.home).map(Math.round);
    return { at: CORNERS.findIndex((k) => model.cubies[k].home.join() === home.join()), shown: shown(cubie, home, 0, 4) };
  }));
  const rest = first.flatMap((_, i) => (CORNERS.includes(i) ? [] : [i])), others = PLACES.map(() => []);
  rest.forEach((i, p) => {
    for (let r = 0; r < 72; r++) {
      const cubie = at(i, r), place = PLACES.indexOf(model.position(cubie));
      if (CENTRE[p] && r % 4) continue; // a centre's own turning does not show
      const home = PLACES[place], long = CENTRE[place] ? 12 : 4;
      others[place].push({ piece: p, r, shown: shown(cubie, home, long, CENTRE[place] ? 16 : 12) });
    }
  });
  return (table = { corners, others, rest });
}

// The cheapest way to give each row a column of its own; rows no more than columns. Returns { sum, taken }.
function deal(cost) {
  const n = cost.length, u = Array(n + 1).fill(0), v = Array(n + 1).fill(0), p = Array(n + 1).fill(0), way = Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    p[0] = i;
    let j0 = 0;
    const least = Array(n + 1).fill(Infinity), used = Array(n + 1).fill(false);
    do {
      used[j0] = true;
      const i0 = p[j0];
      let delta = Infinity, j1 = 0;
      for (let j = 1; j <= n; j++) {
        if (used[j]) continue;
        const now = cost[i0 - 1][j - 1] - u[i0] - v[j];
        if (now < least[j]) { least[j] = now; way[j] = j0; }
        if (least[j] < delta) { delta = least[j]; j1 = j; }
      }
      for (let j = 0; j <= n; j++) if (used[j]) { u[p[j]] += delta; v[j] -= delta; } else least[j] -= delta;
      j0 = j1;
    } while (p[j0]);
    do { const j1 = way[j0]; p[j0] = p[j1]; j0 = j1; } while (j0);
  }
  const taken = Array(n);
  for (let j = 1; j <= n; j++) taken[p[j] - 1] = j - 1;
  return { sum: taken.reduce((sum, j, i) => sum + cost[i][j], 0), taken };
}

const FAR = 1.6; // the worst a spot can count
// sides: six of findMixupSide's. Returns { ok, state, off, next } or { ok: false, why: 'fit' | 'close' }, as readGear.
export function readMixup(sides) {
  const flat = sides.flatMap((s) => s.colors.slice(0, 4)), from = sides.flatMap((_, k) => Array(4).fill(k));
  const got = shareColours(flat, Object.fromEntries(LETTERS.map((l) => [l, 4])), from).map((g) => g.letter);
  const paints = paintsOf(got, flat), cost = sides.map((s) => costsOf(s.colors, paints, FAR));
  const { corners, others, rest } = looks();
  const price = (lie, shown) => {
    let sum = 0;
    for (const [spot, set] of shown) {
      const { k, q } = lie[Math.floor(spot / MANY)], c = cost[k][TURNED[q][spot % MANY]];
      let least = FAR;
      for (let l = 0; l < 7; l++) if (set >> l & 1 && c[l] < least) least = c[l];
      sum += least;
    }
    return sum;
  };
  // Every way to lay the photos on the faces, the first one on top as it is: which corners meet there tells.
  const byCorner = CORNERS.map((_, at) => corners.flatMap((ways, piece) => ways.flatMap((w, r) => (w.at === at ? [{ piece, r, shown: w.shown }] : []))));
  const facesAt = byCorner.map((list) => list[0].shown.map(([spot]) => Math.floor(spot / MANY)));
  const ORDER = [0, 1, 2, 4, 5, 3], ready = ORDER.map((_, n) => facesAt.flatMap((f, at) => (f.every((x) => ORDER.indexOf(x) <= n) && f.some((x) => ORDER[n] === x) ? [at] : [])));
  const found = [], WORST = 6;
  const memo = new Map();
  const bestAt = (lie, at) => {
    const key = at + ':' + facesAt[at].map((f) => lie[f].k * 4 + lie[f].q).join();
    if (!memo.has(key)) {
      const all = byCorner[at].map((w) => ({ ...w, cost: price(lie, w.shown) })).sort((a, b) => a.cost - b.cost);
      memo.set(key, all.slice(0, 3));
    }
    return memo.get(key);
  };
  const lie = [];
  const lay = (n, used, sum, held) => {
    if (sum > WORST) return;
    if (n === 6) { found.push({ lie: [...lie], sum, held }); return; }
    for (let k = 0; k < 6; k++) {
      if (used >> k & 1 || (n === 0 && k)) continue;
      for (let q = 0; q < (n ? 4 : 1); q++) {
        lie[ORDER[n]] = { k, q };
        const join = (i, total, now) => {
          if (total > WORST) return;
          if (i === ready[n].length) { lay(n + 1, used | 1 << k, total, now); lie[ORDER[n]] = { k, q }; return; }
          for (const w of bestAt(lie, ready[n][i])) if (!now.some((h) => h.piece === w.piece)) join(i + 1, total + w.cost, [...now, w]);
        };
        join(0, sum, held);
      }
    }
  };
  lay(0, 0, 0, []);
  // What each piece would cost in a place at best, by the photos that show it: many ways to join share these.
  const facesOf = others.map((list) => [...new Set(list[0].shown.map(([spot]) => Math.floor(spot / MANY)))]), rows = new Map();
  const rowOf = (f, place) => {
    const key = place + ':' + facesOf[place].map((x) => f.lie[x].k * 4 + f.lie[x].q).join();
    if (!rows.has(key)) {
      const row = PLACES.map(() => ({ cost: Infinity }));
      for (const w of others[place]) { const c = price(f.lie, w.shown); if (c < row[w.piece].cost) row[w.piece] = { cost: c, r: w.r }; }
      row.least = Math.min(...row.map((w) => w.cost));
      rows.set(key, row);
    }
    return rows.get(key);
  };
  // Never less than this: every place with the piece that suits it best, taken twice or not.
  for (const f of found) f.least = others.reduce((sum, _, place) => sum + rowOf(f, place).least, f.sum);
  found.sort((a, b) => a.least - b.least);
  let best = null, off = Infinity, next = Infinity;
  const known = new Set();
  for (const f of found) {
    if (f.least >= next) break;
    const ways = others.map((_, place) => rowOf(f, place));
    const { sum, taken } = deal(ways.map((row) => row.map((w) => w.cost))), total = sum + f.sum;
    if (total >= next) continue;
    const state = new Mixup().state;
    for (const h of f.held) state[CORNERS[h.piece]] = h.r;
    taken.forEach((piece, place) => { state[rest[piece]] = ways[place][piece].r; });
    if (!canBe(state)) continue;
    const key = settled(state).state.map((r, i) => (rest.includes(i) && CENTRE[rest.indexOf(i)] ? r >> 2 : r)).join();
    if (known.has(key)) continue;
    known.add(key);
    if (total < off) { next = off; off = total; best = state; } else next = total;
  }
  off /= 6 * MANY; next /= 6 * MANY;
  if (!best || off > 0.12) return { ok: false, why: 'fit', off, next };
  if (next - off < 0.012) return { ok: false, why: 'close', off, next };
  return { ok: true, state: best, off, next };
}
