// The Super Square-1 from six photos: its top, its bottom and its four sides, in any order, each held
// any way. Its four layers lie behind one another as seen from a side and never hide one another, so
// each is told by itself: every way a layer can be made of corners (two steps of 30°) and edges (one
// step) has its own pattern of sticker, dark gap and table across the photo. The four sides together
// settle each layer; the top and the bottom then give the colours of the outer layers' caps.

import { Twisty } from './twisty.js';
import { SQ1_LAYERS } from './layout.js';
import { turned } from './outline.js';
import { paintsOf, small } from './shape-photo.js';

const SIDE = 640;     // how large the photos are looked at
const EDGE = 0.055;   // the dark rim round a sticker
const T = Math.tan(Math.PI / 12);
const STEP = Math.PI / 6;
const GOOD = 0.25;    // how much of the pattern may not fit, at the most
const PLAIN = { shape: 0.05, inner: 0.4, outer: 0.4, turn: 0.4 }; // how much worse another reading has to fit, per thing read
const NEAR = 0.1;     // ways of laying the sides that fit the shapes this much worse than the best are still weighed by their colours
const MOST = 48;      // and so many of them at the most
const MATCH = 0.42;   // how badly the colours may fit, at the most: above it the photos do not go together
const LETTERS = ['W', 'Y', 'G', 'B', 'R', 'O'];

export const readsSuper4 = (kind) => kind === 'supersquare1';

const far = (a, b, o) => { const l = 0.5 * (a[o] - b[0]), m = a[o + 1] - b[1], n = a[o + 2] - b[2]; return Math.sqrt(l * l + m * m + n * n); };
const has = (mask, u) => (mask >> (((u % 12) + 12) % 12)) & 1;
// The same layer as seen a quarter turn on: what stood at step u stands at u - 3 * quarters.
const turnBy = (mask, by) => { let out = 0; for (let u = 0; u < 12; u++) if (has(mask, u)) out |= 1 << ((((u - by) % 12) + 12) % 12); return out; };
// Where the outside of a piece runs: step u covers the angles from 30u - 15 to 30u + 15 degrees, angle 0
// towards the camera, growing to the right. Points as [to the right, towards the camera].
const at = (r, a) => [r * Math.sin(a), r * Math.cos(a)];
const outerOf = (mask, u) => {
  const from = (u - 0.5) * STEP, near = Math.hypot(1, T);
  return has(mask, u + 1) ? [at(near, from), at(near, from + STEP)] : [at(near, from), at(Math.SQRT2, from + STEP), at(near, from + 2 * STEP)];
};

// What a camera in front of a layer sees from left to right: per column 'T' the table, 'K' the dark body, or a sticker.
const COLS = 61, WIDE = 1.5;
const xOf = (c) => -WIDE + (2 * WIDE * c) / (COLS - 1);
let fronts = null;
function frontOf(mask) {
  fronts ??= new Map();
  if (fronts.has(mask)) return fronts.get(mask);
  const walls = [], ring = [];
  for (let u = 0; u < 12; u++) if (has(mask, u)) {
    const pts = outerOf(mask, u);
    for (let k = 0; k + 1 < pts.length; k++) walls.push({ a: pts[k], b: pts[k + 1], u, k });
    ring.push(pts);
  }
  const kinds = new Uint8Array(COLS), z = new Float32Array(COLS), face = Array(COLS).fill(null);
  for (let c = 0; c < COLS; c++) {
    const x = xOf(c);
    let best = -Infinity;
    for (const w of walls) {
      const d = w.b[0] - w.a[0];
      if (Math.abs(d) < 1e-9) continue;
      const t = (x - w.a[0]) / d;
      if (t < 0 || t > 1) continue;
      const deep = w.a[1] + t * (w.b[1] - w.a[1]);
      if (deep <= best) continue;
      const long = Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]), rim = Math.min(t, 1 - t) * long;
      best = deep; z[c] = deep;
      const open = w.b[0] > w.a[0]; // turned towards the camera
      kinds[c] = open && rim > EDGE ? 2 : 1;
      face[c] = open && rim > EDGE * 1.6 && d / long > 0.3 ? w : null;
    }
  }
  const out = { mask, kinds, z, face };
  fronts.set(mask, out);
  return out;
}
const MASKS = SQ1_LAYERS.map((l) => l.mask), CORNERS = new Map(SQ1_LAYERS.map((l) => [l.mask, l.corners]));
// Layers that look the same from the front are tried once.
let looks = null;
function looksOf() {
  if (looks) return looks;
  const seen = new Map(), by = new Map();
  for (const m of MASKS) { const f = frontOf(m), key = f.kinds.join('') + Array.from(f.z, (v) => v.toFixed(2)).join(); if (!seen.has(key)) seen.set(key, seen.size); by.set(m, seen.get(key)); }
  const list = [];
  for (const m of MASKS) list[by.get(m)] ??= frontOf(m);
  return (looks = { list, by });
}

// A photo as what every point of it speaks against: the table, the dark body, a sticker.
function prepare(raw, paints) {
  const { w, h, labs } = raw, rim = [];
  for (let i = 0; i < 80; i++) { const x = Math.floor((i + 0.5) * w / 80), y = Math.floor((i + 0.5) * h / 80); for (const o of [w + x, (h - 2) * w + x, y * w + 1, y * w + w - 2]) rim.push([0, 1, 2].map((a) => labs[o * 3 + a])); }
  const table = [0, 1, 2].map((a) => rim.map((c) => c[a]).sort((x, y) => x - y)[rim.length >> 1]);
  const not = [0, 1, 2].map(() => new Float32Array(w * h)), on = new Uint8Array(w * h);
  let n = 0, x0 = 0, y0 = 0; const box = [];
  for (let i = 0; i < w * h; i++) {
    const t = far(labs, table, i * 3), k = far(labs, paints[0], i * 3);
    let s = Infinity; for (let p = 1; p < paints.length; p++) s = Math.min(s, far(labs, paints[p], i * 3));
    not[0][i] = Math.min(1, t / 22);
    not[1][i] = k < s ? 0 : Math.min(1, k / 22);
    not[2][i] = Math.min(1, s / 22) * (k < s ? 1 : 0.6);
    if (k < s && t > 14) not[2][i] = 1;
    if (t > 14) { on[i] = 1; if (!(i % 41)) box.push([i % w, Math.floor(i / w)]); }
  }
  // White stickers may be as light as the table: what has the puzzle on all four sides of it belongs to it.
  const thick = new Uint8Array(w * h), within = new Uint8Array(w * h);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; thick[i] = on[i] + on[i - 1] + on[i + 1] + on[i - w] + on[i + w] > 3 ? 1 : 0; }
  const sweep = (many, long, step, by) => {
    for (let a = 0; a < many; a++) {
      let from = -1, to = -1;
      for (let b = 0; b < long; b++) if (thick[a * step + b * by]) { if (from < 0) from = b; to = b; }
      if (from >= 0) for (let b = from; b <= to; b++) within[a * step + b * by]++;
    }
  };
  sweep(h, w, w, 1); sweep(w, h, 1, w);
  for (let i = 0; i < w * h; i++) if (within[i] === 2) { const x = i % w; n++; x0 += x; y0 += (i - x) / w; }
  return { w, h, labs, not, x: x0 / n, y: y0 / n, n, box };
}

// The place on the photo of a point of the puzzle; cam = [x, y, unit, turn, a, b, near], as in outline.js.
function eye([mx, my, s, turn, a, b, near]) {
  const ct = Math.cos(turn) * s, st = Math.sin(turn) * s, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
  return (x0, y0, z0) => {
    const y = ca * y0 - sa * z0 + sa, z1 = sa * y0 + ca * z0, x = cb * x0 + sb * z1 - sb, z = cb * z1 - sb * x0, f = 1 / (1 - near * (z - 1));
    return [mx + f * (ct * x + st * y), my + f * (st * x - ct * y)];
  };
}
const missAt = (pic, kind, [x, y]) => {
  const X = Math.round(x), Y = Math.round(y);
  return X < 0 || Y < 0 || X >= pic.w || Y >= pic.h ? (kind ? 1 : 0) : pic.not[kind][Y * pic.w + X];
};
const MID = [0.75, 0.25, -0.25, -0.75], OFF = [0, 0.13, -0.13];
// How badly a layer that looks so from the front lies at height level on the photo.
function missOf(pic, see, look, level, stride, rows) {
  let sum = 0, n = 0;
  for (let c = (stride >> 1); c < COLS; c += stride) for (let r = 0; r < rows; r++) { sum += missAt(pic, look.kinds[c], see(xOf(c), MID[level] + OFF[r], look.kinds[c] ? look.z[c] : 0.3)); n++; }
  return sum / n;
}
// The dark lines between the layers, and the table over and under them.
function linesOf(pic, see) {
  let sum = 0, n = 0;
  for (let x = -0.8; x < 0.85; x += 0.16) {
    for (const y of [0.5, 0, -0.5]) { sum += missAt(pic, 1, see(x, y, 1)); n++; }
    for (const y of [1.1, -1.1]) { sum += missAt(pic, 0, see(x, y, 0.6)); n++; }
  }
  return sum / n;
}
const USUAL = [0.06, 0.06, 0.03, 0.03, 0.05, 0.05, 0.03];
function creep(cost, cam, size, rounds) {
  const S = cam[2], units = USUAL.map((v, i) => (i < 3 ? v * S : v));
  let least = cost(cam);
  for (let k = 0; k < rounds && size > 0.05; k++) {
    let moved = false;
    for (let a = 0; a < 7; a++) for (const d of [size, -size]) {
      const next = cam.slice(); next[a] += d * units[a];
      if (next[6] < 0 || next[6] > 0.25 || Math.abs(next[4]) > 0.3 || Math.abs(next[5]) > 0.3) continue;
      const now = cost(next);
      if (now < least) { least = now; cam = next; moved = true; break; }
    }
    if (!moved) size /= 2;
  }
  return { cam, least };
}

// One photo taken as a side: the camera, and per layer how badly each look fits; once as it is held, once upside down.
function layFront(pic) {
  const { list } = looksOf(), tries = [];
  for (let t = 0; t < 48; t++) {
    const turn = (t / 48) * Math.PI, c = Math.cos(turn), s = Math.sin(turn);
    const up = pic.box.map(([x, y]) => (x - pic.x) * s - (y - pic.y) * c).sort((a, b) => a - b), side = pic.box.map(([x, y]) => (x - pic.x) * c + (y - pic.y) * s).sort((a, b) => a - b);
    const cut = (l, q) => l[Math.floor(q * (l.length - 1))], high = cut(up, 0.995) - cut(up, 0.005), mid = (cut(up, 0.995) + cut(up, 0.005)) / 2, left = cut(side, 0.005), right = cut(side, 0.995);
    for (const k of [0.94, 1, 1.05]) {
      const unit = (high / 2) * k, room = [Math.max(left + unit * 0.9, right - unit * 1.5), Math.min(right - unit * 0.9, left + unit * 1.5)];
      if (!(unit > 30) || room[0] > room[1] + 0.3 * unit) continue;
      for (let o = 0; o <= 6; o++) {
        const x = room[0] + (room[1] - room[0]) * o / 6, cam = [pic.x + x * c + mid * s, pic.y + x * s - mid * c, unit, turn, 0, 0, 0.06];
        tries.push({ cam, sum: linesOf(pic, eye(cam)) });
      }
    }
  }
  tries.sort((a, b) => a.sum - b.sum);
  const some = list.filter((_, i) => i % 3 === 0);
  const rate = (cam, all, stride, rows) => { const see = eye(cam); let sum = linesOf(pic, see); for (let l = 0; l < 4; l++) { let least = Infinity; for (const look of all) least = Math.min(least, missOf(pic, see, look, l, stride, rows)); sum += least; } return sum; };
  const next = tries.slice(0, 60).map(({ cam }) => ({ cam, sum: rate(cam, some, 4, 1) })).sort((a, b) => a.sum - b.sum).slice(0, 5);
  let best = null;
  for (const { cam } of next) {
    let got = { cam };
    for (let k = 0, size = 1; k < 3; k++, size *= 0.6) {
      const see = eye(got.cam), rows = [0, 1, 2, 3].map((l) => list.map((look) => ({ look, miss: missOf(pic, see, look, l, 2, 2) })).sort((a, b) => a.miss - b.miss).slice(0, 4).map((v) => v.look));
      got = creep((c) => { const e = eye(c); let sum = linesOf(pic, e); for (let l = 0; l < 4; l++) sum += Math.min(...rows[l].map((look) => missOf(pic, e, look, l, 2, 2))); return sum; }, got.cam, size, 12);
    }
    if (!best || got.least < best.least) best = got;
  }
  return best;
}
const upsideDown = ([x, y, s, turn, a, b, near]) => [x, y, s, turn + Math.PI, -a, -b, near];
const tableFor = (pic, cam) => { const see = eye(cam), { list } = looksOf(); return [0, 1, 2, 3].map((l) => Float32Array.from(list, (look) => missOf(pic, see, look, l, 1, 3))); };

const orders = (list) => (list.length < 2 ? [list] : list.flatMap((x, i) => orders([...list.slice(0, i), ...list.slice(i + 1)]).map((r) => [x, ...r])));
// The layers that fit all sides together: [{ sum, masks, order (photo of each quarter), flips }], best first.
function layersOf(sides) {
  const { by } = looksOf(), index = [0, 1, 2, 3].map((q) => MASKS.map((m) => by.get(turnBy(m, 3 * q)))), out = [];
  const tables = sides.map((s) => s.cams.map((cam) => tableFor(s.pic, cam)));
  for (const rest of orders([1, 2, 3])) for (let f = 0; f < 8; f++) {
    const order = [0, ...rest], flips = order.map((p) => (p ? (f >> (p - 1)) & 1 : 0));
    const best = [0, 1, 2, 3].map((l) => MASKS.map((m, i) => ({ m, sum: order.reduce((s, p, q) => s + tables[p][flips[q]][l][index[q][i]], 0) })).sort((a, b) => a.sum - b.sum).slice(0, 12));
    // Eight corners in the outer two layers together, and eight in the inner two.
    const pair = (a, b) => { const all = []; for (const x of best[a]) for (const y of best[b]) if (CORNERS.get(x.m) + CORNERS.get(y.m) === 8) all.push({ x, y, sum: x.sum + y.sum }); return all.sort((p, q) => p.sum - q.sum).slice(0, 2); };
    const outer = pair(0, 3), inner = pair(1, 2);
    if (!outer.length || !inner.length) continue;
    for (const o of outer) for (const i of inner) out.push({ sum: o.sum + i.sum, masks: [o.x.m, i.x.m, i.y.m, o.y.m], order, flips });
  }
  return out.sort((a, b) => a.sum - b.sum);
}

// Every piece turned every way: where it then stands, and the colours it shows there.
let spots = null;
function spotsOf() {
  if (spots) return spots;
  const p = new Twisty('supersquare1'), { group } = p.built;
  spots = { puzzle: p, by: new Map(), size: p.cubies.length };
  p.cubies.forEach((c, i) => group.forEach((g, r) => {
    const faces = c.faces.filter((f) => f.color).map((f) => { const mid = [0, 1, 2].map((a) => f.points.reduce((s, q) => s + q[a], 0) / f.points.length); return { color: f.color, n: turned(g, f.normal), mid: turned(g, mid) }; });
    const walls = faces.filter((f) => Math.abs(f.n[1]) < 0.5), cap = faces.find((f) => Math.abs(f.n[1]) > 0.5), home = turned(g, c.home);
    const angle = Math.atan2(home[0], home[2]) / STEP, u = ((Math.round(walls.length === 2 ? angle - 0.5 : angle) % 12) + 12) % 12;
    const level = home[1] > 0.5 ? 0 : home[1] > 0 ? 1 : home[1] > -0.5 ? 2 : 3, turn = (f) => { const a = Math.atan2(f.mid[0], f.mid[2]) / STEP - u; return a - 12 * Math.round(a / 12); };
    if (cap && (cap.n[1] > 0) !== (level === 0)) return; // its cap would lie inside
    const key = [level, u, walls.length].join();
    if (!spots.by.has(key)) spots.by.set(key, []);
    spots.by.get(key).push({ i, r, level, u, walls: walls.sort((a, b) => turn(a) - turn(b)).map((f) => f.color), cap: cap ? cap.color : null });
  }));
  return spots;
}

// What the points of a sticker say against each colour.
const against = (pic, paints, pts) => {
  const labs = [0, 1, 2].map((a) => pts.map(([x, y]) => pic.labs[(Math.min(pic.h - 1, Math.max(0, Math.round(y))) * pic.w + Math.min(pic.w - 1, Math.max(0, Math.round(x)))) * 3 + a]).sort((p, q) => p - q));
  const mid = labs.map((l) => l[l.length >> 1]);
  return paints.slice(1).map((p) => Math.min(1, far(mid, p, 0) / 40));
};

// A cap photo: the layer's shape laid on it, turned every way; each way with what its caps say against each colour.
function layCap(pic, mask, up, paints) {
  const rad = Math.sqrt(pic.n / 4.4), list = [], pts = [];
  // Points of the cap: on the stickers, and on the dark lines between and around them.
  for (let u = 0; u < 12; u++) if (has(mask, u)) {
    const wide = has(mask, u + 1) ? 1 : 2, mid = (u - 0.5 + wide / 2) * STEP, outer = outerOf(mask, u);
    for (const r of [0.35, 0.55, 0.75, ...(wide === 2 ? [1, 1.15] : [0.88])]) for (const k of wide === 2 && r < 1 ? [-0.5, 0, 0.5] : [-0.2, 0, 0.2]) pts.push([...at(r, mid + k * STEP * (wide === 2 ? 1 : 0.9)), 2, u]);
    for (const r of [0.4, 0.55, 0.7, 0.85, 1]) pts.push([...at(r, (u - 0.5) * STEP), 1, u]);
    for (let k = 0; k + 1 < outer.length; k++) for (const t of [0.2, 0.5, 0.8]) { const q = [0, 1].map((a) => outer[k][a] + t * (outer[k + 1][a] - outer[k][a])); pts.push([...q.map((v) => v * 0.975), 1, u]); }
  }
  const flat = (see) => pts.map(([x, z, kind, u]) => ({ kind, u, p: see(x, up ? -z : z, 1) }));
  const cost = (cam) => { const see = eye(cam); let a = 0, b = 0, n = 0, m = 0; for (const [x, z, kind] of pts) { const v = missAt(pic, kind, see(x, up ? -z : z, 1)); if (kind === 2) { a += v; n++; } else { b += v; m++; } } return a / n + b / m; };
  for (let t = 0; t < 72; t++) for (const k of [0.94, 1, 1.07]) for (const dx of [-0.16, 0, 0.16]) for (const dy of [-0.16, 0, 0.16]) {
    const cam = [pic.x + dx * rad, pic.y + dy * rad, rad * k, (t / 72) * Math.PI * 2, 0, 0, 0.06];
    list.push({ cam, sum: cost(cam) });
  }
  list.sort((a, b) => a.sum - b.sum);
  const laid = [];
  for (const { cam } of list.slice(0, 120)) {
    if (laid.length >= 12) break;
    if (laid.some((o) => Math.abs(Math.sin((o.from - cam[3]) / 2)) < 0.12)) continue;
    const got = creep(cost, cam, 0.8, 12);
    laid.push({ from: cam[3], cam: got.cam, least: got.least });
  }
  laid.sort((a, b) => a.least - b.least);
  return laid.filter((l) => l.least < laid[0].least + 0.12).map((l) => {
    const caps = new Map();
    for (const { kind, u, p } of flat(eye(l.cam))) if (kind === 2) caps.set(u, [...(caps.get(u) || []), p]);
    return { ...l, caps: new Map([...caps].map(([u, list]) => [u, against(pic, paints, list)])) };
  });
}

// The eight pieces of one sort to their eight places as cheaply as can be: { sum, picks, next: the same when one goes elsewhere }.
function giveOut(table, same) {
  const n = table.length, best = new Float64Array(1 << n).fill(Infinity), from = new Int8Array(1 << n);
  const solve = (ban) => {
    best.fill(Infinity); best[0] = 0;
    for (let m = 0; m < (1 << n) - 1; m++) {
      if (best[m] === Infinity) continue;
      let k = 0; for (let b = m; b; b &= b - 1) k++;
      for (let j = 0; j < n; j++) if (!(m >> j & 1) && !(ban && ban[0] === k && ban[1].has(j)) && best[m] + table[k][j] < best[m | 1 << j]) { best[m | 1 << j] = best[m] + table[k][j]; from[m | 1 << j] = j; }
    }
    const picks = []; for (let m = (1 << n) - 1, k = n - 1; k >= 0; k--) { picks[k] = from[m]; m &= ~(1 << from[m]); }
    return { sum: best[(1 << n) - 1], picks };
  };
  const first = solve(null);
  const next = Math.min(...first.picks.map((j, k) => solve([k, new Set([...Array(n).keys()].filter((o) => same(o, j)))]).sum));
  return { ...first, next };
}

// A piece's place and looks as a word, with the whole puzzle turned by so many steps, and turned over when asked.
const spotOf = (by, over = false) => ({ level, u, walls, cap }) => (over
  ? [3 - level, (((6 - u - (walls.length - 1) + by) % 12) + 12) % 12, walls.slice().reverse().join(''), cap] : [level, (u + by) % 12, walls.join(''), cap]).join();

// What the sides, laid so, say of every sticker: speaks(place, colour) is how badly that colour suits it.
function coloursOf(sides, { masks, order, flips }, paints) {
  const says = new Map();
  order.forEach((p, q) => {
    const s = sides[p], see = eye(s.cams[flips[q]]);
    masks.forEach((m, l) => {
      const look = frontOf(turnBy(m, 3 * q)), faces = new Map();
      look.face.forEach((w, c) => { if (w) { const key = [l, (w.u + 3 * q) % 12, w.k].join(); faces.set(key, [...(faces.get(key) || []), ...OFF.map((o) => see(xOf(c), MID[l] + o, look.z[c]))]); } });
      for (const [key, pts] of faces) { const weight = Math.min(1, pts.length / 24), now = against(s.pic, paints, pts), had = says.get(key); says.set(key, { w: weight + (had ? had.w : 0), row: now.map((v, i) => v * weight + (had ? had.row[i] : 0)) }); }
    });
  });
  return (key, color) => { const s = says.get(key); return s ? s.row[LETTERS.indexOf(color)] / s.w : 0.3; };
}

// The pieces of two layers to their places: { total, next: how much worse another way fits, put } or null.
// caps: what the cap photos say of the outer layers' caps, or null.
function settle(masks, speaks, levels, caps) {
  const { by, puzzle } = spotsOf(), put = [];
  let total = 0, next = Infinity;
  for (const wide of [1, 2]) {
    const places = levels.flatMap((l) => [...Array(12).keys()].filter((u) => has(masks[l], u) && (has(masks[l], u + 1) ? 1 : 2) === wide).map((u) => [l, u]));
    if (places.length !== 8) return null;
    const pieces = [...new Set(places.flatMap(([l, u]) => by.get([l, u, wide].join()).map((o) => o.i)))].filter((i) => levels.includes(0) === (Math.abs(puzzle.cubies[i].home[1]) > 0.5));
    if (pieces.length !== 8) return null;
    const ways = places.map(([l, u]) => pieces.map((i) => by.get([l, u, wide].join()).find((o) => o.i === i)));
    const table = places.map(([l, u], k) => ways[k].map((o) => (o ? o.walls.reduce((s, c, f) => s + speaks([l, u, f].join(), c), 0) + (caps && o.cap ? caps[l].get(u)[LETTERS.indexOf(o.cap)] : 0) : 50)));
    const text = (k, j) => (ways[k][j] ? ways[k][j].walls.join() + ways[k][j].cap : ''), got = giveOut(table, (a, b) => text(0, a) === text(0, b));
    got.picks.forEach((j, k) => put.push(ways[k][j]));
    total += got.sum; next = Math.min(next, got.next - got.sum);
  }
  return { total, next, put };
}

// Returns { ok, state (for a Twisty of this kind), off: how much of the pattern does not fit, colours: how badly the colours
// fit, plain: how much worse the next reading fits, 1 and more being enough, guess } or { ok: false, why: 'fit' }. The inner edges of one colour are alike to the eye: any of the two will do.
export function readSuper4(images, step = () => {}) {
  const paints = paintsOf({ letters: LETTERS, shape: {} }, images.map((image) => small(image, 420))), pics = images.map((image) => prepare(small(image, SIDE), paints));
  const all = pics.map((pic, k) => { const got = pic.n > 2000 ? layFront(pic) : null; step(k + 1); return got && { pic, ...got, cams: [got.cam, upsideDown(got.cam)] }; });
  if (all.some((s) => !s)) return { ok: false, why: 'missing', photo: all.findIndex((s) => !s) };
  // The two that suit a side worst are the top and the bottom.
  const ranked = all.slice().sort((a, b) => a.least - b.least), sides = ranked.slice(0, 4), caps = ranked.slice(4);
  let found = layersOf(sides);
  if (!found.length) return { ok: false, why: 'fit' };
  for (let k = 0; k < 4; k++) {
    const { masks, order, flips } = found[0], was = masks.join() + order + flips;
    order.forEach((p, q) => {
      const s = sides[p], rows = masks.map((m) => frontOf(turnBy(m, 3 * q)));
      const cost = (c) => { const e = eye(c); let sum = linesOf(s.pic, e); for (let l = 0; l < 4; l++) sum += missOf(s.pic, e, rows[l], l, 1, 2); return sum; };
      let got = creep(cost, s.cams[flips[q]], 0.6, 16);
      if (!k) for (const a of [0.1, -0.1]) for (const b of [0.1, -0.1]) { const o = creep(cost, [...got.cam.slice(0, 4), a, b, 0.08], 0.8, 12); if (o.least < got.least) got = o; }
      s.cams[flips[q]] = got.cam; s.cams[1 - flips[q]] = upsideDown(got.cam); s.least = got.least;
    });
    found = layersOf(sides);
    if (found[0].masks.join() + found[0].order + found[0].flips === was) break;
  }
  const off = found[0].sum / 16;
  if (off > GOOD) return { ok: false, why: 'fit', off };
  // Square layers look the same from every side, so the shapes alone may leave open which photo shows which
  // side and which is upside down: of the ways that fit about as well, the one whose colours fit best is taken.
  const worse = (f) => ((f.sum - found[0].sum) / PLAIN.shape) * PLAIN.inner;
  const ways = found.filter((f) => f.sum - found[0].sum < NEAR).slice(0, MOST).map((f) => {
    const speaks = coloursOf(sides, f, paints), inner = settle(f.masks, speaks, [1, 2], null), outer = settle(f.masks, speaks, [0, 3], null);
    return inner && outer && { ...f, speaks, inner, cost: inner.total + outer.total + worse(f) };
  }).filter(Boolean).sort((a, b) => a.cost - b.cost);
  const laid = new Map(), capOf = (k, mask, up) => {
    const key = [k, mask, up].join();
    if (!laid.has(key)) laid.set(key, layCap(caps[k].pic, mask, up, paints));
    return laid.get(key);
  };
  const ends = [];
  for (const way of ways.filter((f) => f.cost - ways[0].cost < 3).slice(0, 16)) for (const [top, bottom] of [[0, 1], [1, 0]]) {
    for (const t of capOf(top, way.masks[0], true)) for (const b of capOf(bottom, way.masks[3], false)) {
      const outer = settle(way.masks, way.speaks, [0, 3], { 0: t.caps, 3: b.caps });
      if (outer) ends.push({ way, outer, put: [...way.inner.put, ...outer.put], total: way.inner.total + outer.total + worse(way) + 4 * (t.least + b.least) });
    }
  }
  ends.sort((a, b) => a.total - b.total);
  const best = ends[0];
  if (!best || best.put.some((o) => !o)) return { ok: false, why: 'fit', off };
  const { size } = spotsOf(), state = Array(size).fill(0);
  for (const o of best.put) state[o.i] = o.r;
  // Another reading counts only when it is another state, whichever way the whole puzzle is turned.
  const now = new Set(best.put.map(spotOf(0))), same = (e) => [0, 1, 2, 3].some((q) => [false, true].some((over) => e.put.every((o) => o && now.has(spotOf(3 * q, over)(o)))));
  const other = ends.find((e) => !same(e)), rival = found.find((f) => f.masks.join() !== best.way.masks.join());
  const parts = {
    shape: rival ? rival.sum - best.way.sum : 1, inner: best.way.inner.next, outer: best.outer.next, turn: other ? other.total - best.total : 1,
  }, plain = Math.min(...Object.keys(PLAIN).map((k) => parts[k] / PLAIN[k]));
  const colours = (best.way.inner.total + best.outer.total) / 32;
  if (colours > MATCH) return { ok: false, why: 'fit', off, colours };
  return { ok: true, state, off, colours, plain, parts, guess: plain < 1 };
}
