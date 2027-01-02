// The Mirror Pyraminx from a photo of each of its four sides. All its stickers are of one metal; its
// sides stand at different heights, so every piece has an outline of its own (see outline.js).
// Each photo is laid by itself, then all settings turns can reach are laid over the four together.

import { Twisty } from './twisty.js';
import { mul } from './cube.js';
import { paintsOf, small } from './shape-photo.js';
import { inset } from './shapes.js';
import { aim, along, bordersOf, edgesOf, offOf, turned } from './outline.js';

const SIDE = 800;      // how large the photos are looked at
const GOOD = 0.006;    // how far off the outlines may lie, in units of the puzzle
const SHINY = 0.0095;  // the same where the borders are found by the light alone
const PLAIN = 0.02;    // the least by which the next reading has to fit worse
const KEEP = 4;        // pieces a place that are followed while a photo is laid
const flat = (m) => m.flat();
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => a.map((v) => v / Math.hypot(...a));

export const readsPyra = (kind) => kind === 'mirrorpyra';

let made = null;
function modelOf(kind) {
  if (made) return made;
  const p = new Twisty(kind), { built, def } = p, group = built.group.map(flat), key = new Map(group.map((g, i) => [g.map((v) => Math.round(v * 100)).join(), i]));
  const times = group.map((a) => group.map((b) => key.get(mul(a, b).map((v) => Math.round(v * 100)).join())));
  const front = def.planes[0].n, side = unit(cross(front, def.planes[1].n)), view = [...side, ...cross(front, side), ...front];
  const spots = (i, r) => Object.values(built.turns).map((t) => (t.hit[i][r] ? 1 : 0)).join(); // the layers it is in
  // Every piece turned every way that then shows a sticker to the camera, by the place it stands in.
  const places = new Map(), at = p.cubies.map(() => Array(group.length).fill(null));
  let reach = 0;
  p.cubies.forEach((c, i) => group.forEach((g, r) => {
    if (!spots(i, r).includes('1')) return;
    const pts = [];
    for (const f of c.faces) {
      for (const q of f.points) reach = Math.max(reach, Math.hypot(...q));
      if (f.color && dot(turned(g, f.normal), front) > 0.35) along(inset(f.points, f.normal, 0.055).map((q) => turned(view, turned(g, q))), pts);
    }
    if (!pts.length) return;
    const spot = spots(i, r);
    if (!places.has(spot)) places.set(spot, []);
    const list = places.get(spot);
    at[i][r] = [places.get(spot), list.length];
    list.push({ i, r, pts: Float32Array.from(pts) });
  }));
  const cells = [...places.values()], index = new Map(cells.map((c, j) => [c, j]));
  const spotOf = at.map((row) => row.map((v) => v && [index.get(v[0]), v[1]]));
  // The pieces by how they move: those that only spin, and the edges with every setting they can have.
  const stays = p.cubies.map((c, i) => group.map((g, r) => r).filter((r) => spots(i, r) === spots(i, 0)));
  const edges = p.cubies.map((c, i) => i).filter((i) => c2(p, i) === 2), spins = p.cubies.map((c, i) => i).filter((i) => !edges.includes(i) && spots(i, 0).includes('1')); // not the core: no turn moves it
  const known = new Map([[edges.map(() => 0).join(), edges.map(() => 0)]]), moves = def.solve.map((t) => p.parse(t));
  for (const s of known.values()) for (const m of moves) {
    p.reset();
    const all = p.state; edges.forEach((i, k) => { all[i] = s[k]; });
    p.setState(all).applyParsed(m);
    const now = edges.map((i) => p.state[i]), k = now.join();
    if (!known.has(k)) known.set(k, now);
  }
  return (made = { group, times, cells, spotOf, stays, edges, spins, settings: [...known.values()], count: p.cubies.length, reach, level: def.planes.reduce((n, q) => n + q.d, 0) / 4 });
}
const c2 = (p, i) => p.cubies[i].faces.filter((f) => f.color).length;

const costsOf = (model, { pic, cam }) => model.cells.map((list) => list.map((c) => offOf(pic, model.level, c.pts, cam)));

// Where the puzzle lies on a photo, roughly: the middle of what is not the table, and how much that is.
function patchOf({ w, h, labs }) {
  const rim = [];
  for (let i = 0; i < 60; i++) { const x = Math.floor((i + 0.5) * w / 60), y = Math.floor((i + 0.5) * h / 60); for (const o of [w + x, (h - 2) * w + x, y * w + 1, y * w + w - 2]) rim.push([0, 1, 2].map((a) => labs[o * 3 + a])); }
  const mid = [0, 1, 2].map((a) => rim.map((c) => c[a]).sort((x, y) => x - y)[rim.length >> 1]);
  let n = 0, x0 = 0, y0 = 0;
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
    const o = (y * w + x) * 3;
    if (Math.hypot(0.5 * (labs[o] - mid[0]), labs[o + 1] - mid[1], labs[o + 2] - mid[2]) < 13) continue;
    n++; x0 += x; y0 += y;
  }
  return { x: x0 / n, y: y0 / n, area: n * 4 };
}

function layPyra(model, raw, pic) {
  const { x, y, area } = patchOf(raw), about = Math.sqrt(area / 7.9), tries = [], every = model.cells.map((l) => l.map((c) => c.pts));
  if (!(area > 4000)) return null;
  for (const grow of [0.88, 0.94, 1, 1.06, 1.12]) for (let t = 0; t < 30; t++) for (const [dx, dy] of [[0, 0], [0.15, 0], [-0.15, 0], [0, 0.15], [0, -0.15]]) {
    const s = about * grow, cam = [x + dx * s, y + dy * s, s, (t / 30) * Math.PI * 2 / 3, 0, 0, 0.06];
    let sum = 0;
    for (const list of every) { let least = Infinity; for (const pts of list) least = Math.min(least, offOf(pic, model.level, pts, cam, 5)); sum += least; }
    tries.push({ cam, sum });
  }
  tries.sort((a, b) => a.sum - b.sum);
  let best = null;
  const near = tries.slice(0, 6).map(({ cam }) => aim(model, pic, cam, every, 1, 6, 4)).sort((a, b) => a.least - b.least);
  for (let got of near.slice(0, 2)) {
    for (let k = 0, size = 0.7; k < 3; k++, size *= 0.6) {
      const rows = costsOf(model, { pic, cam: got.cam });
      got = aim(model, pic, got.cam, rows.map((row, j) => [...row.keys()].sort((a, b) => row[a] - row[b]).slice(0, KEEP).map((v) => every[j][v])), size, 12);
    }
    if (!best || got.least < best.least) best = got;
  }
  return { pic, x, y, about, ...best };
}

// The four laid together: [{ sum, state, holds }], best first. holds: how the puzzle stood, turned, before each photo.
function joined(model, sides) {
  const { times, group, spotOf, edges, spins, stays, settings, count } = model, costs = sides.map((s) => costsOf(model, s)), N = group.length, found = [];
  // What a piece turned as R before the first photo costs on photo k, the puzzle then turned on by hold.
  const own = costs.map((rows) => spotOf.map((list) => list.map((v) => (v ? rows[v[0]][v[1]] : 0))));
  const total = Array.from({ length: count }, () => new Float64Array(N));
  const holds = [0, 0, 0, 0];
  const go = (k, used) => {
    if (k === 4) {
      for (let i = 0; i < count; i++) for (let R = 0; R < N; R++) { let sum = 0; for (let q = 0; q < 4; q++) sum += own[q][i][times[holds[q]][R]]; total[i][R] = sum; }
      for (let g = 0; g < N; g++) {
        let sum = 0;
        for (const i of spins) sum += Math.min(...stays[i].map((r) => total[i][times[g][r]]));
        const low = edges.map((i) => Math.min(...total[i])).reduce((a, b) => a + b, 0), worst = found.length > 7 ? found[7].sum : Infinity;
        if (sum + low >= worst) continue;
        const table = edges.map((i) => group.map((_, r) => total[i][times[g][r]]));
        for (const s of settings) {
          let all = sum;
          for (let e = 0; e < 6; e++) all += table[e][s[e]];
          if (found.length > 7 && all >= found[7].sum) continue;
          const state = Array(count).fill(0);
          for (const i of spins) state[i] = stays[i].reduce((a, r) => (total[i][times[g][r]] < total[i][times[g][a]] ? r : a));
          edges.forEach((i, e) => { state[i] = s[e]; });
          // the next best: one piece that only spins turned another way
          found.push({ sum: all, state, holds: holds.map((h) => times[h][g]), near: spins.flatMap((i) => stays[i].filter((r) => r !== state[i]).map((r) => [total[i][times[g][r]] - total[i][times[g][state[i]]], i])).sort((a, b) => a[0] - b[0]) });
          found.sort((a, b) => a.sum - b.sum);
          if (found.length > 8) found.pop();
        }
      }
      return;
    }
    for (let h = 0; h < N; h++) if (k || !h) { const f = model.faceAt[h]; if (!(used >> f & 1)) { holds[k] = h; go(k + 1, used | 1 << f); } }
  };
  go(0, 0);
  return found;
}

// Returns { ok, state: for a Twisty of this kind, off, plain: how much worse the next setting fits, guess }
// or { ok: false, why: 'missing' (photo: which) | 'fit' }.
export function readMirrorPyra(images, step = () => {}) {
  const r = readBy(images, step, false);
  return r.ok ? r : readBy(images, () => {}, true);
}
// shiny: the borders by the light alone, for metal too bright or too dark to be told by its colour.
function readBy(images, step, shiny) {
  const model = modelOf('mirrorpyra'), paints = paintsOf({ letters: ['M'], shape: {} }, images.map((image) => small(image, 420))), sides = [];
  if (!model.faceAt) {
    const planes = new Twisty('mirrorpyra').def.planes.map((p) => p.n);
    model.faceAt = model.group.map((g) => planes.findIndex((n) => dot(turned(g, n), planes[0]) > 0.99));
  }
  for (const [photo, image] of images.entries()) {
    const raw = small(image, SIDE), side = layPyra(model, raw, shiny ? edgesOf(raw) : bordersOf(raw, paints));
    if (!side) return { ok: false, why: 'missing', photo };
    sides.push(side);
    step(photo + 1);
  }
  let found = joined(model, sides), past = '';
  for (let k = 0; k < 5; k++) {
    const { state, holds } = found[0], now = state.join() + holds;
    if (now === past) break;
    past = now;
    sides.forEach((side, q) => {
      const lists = model.cells.map((list) => list.filter((c) => c.r === model.times[holds[q]][state[c.i]]).map((c) => c.pts)).filter((l) => l.length);
      let got = aim(model, side.pic, side.cam, lists, 0.4, 14);
      if (got.least > 0.035) for (const a of [0.12, 0, -0.12]) for (const b of [0.12, 0, -0.12]) for (const from of [side.cam, [side.x, side.y, side.about, side.cam[3]]]) {
        if (got.least < 0.035) break;
        const other = aim(model, side.pic, [...from.slice(0, 4), a, b, 0.07], lists, 1, 20, 3);
        if (other.least < got.least) got = other;
      }
      side.cam = got.cam; side.least = got.least;
    });
    found = joined(model, sides);
  }
  const best = found[0], next = found.find((f) => f.state.join() !== best.state.join()), plain = Math.min(...best.near.map((v) => v[0]), next ? next.sum - best.sum : Infinity);
  const off = Math.max(...sides.map((s) => s.least / 9));
  return off < (shiny ? SHINY : GOOD) ? { ok: true, off, state: best.state, plain, guess: shiny || plain < PLAIN } : { ok: false, why: 'fit', off };
}
