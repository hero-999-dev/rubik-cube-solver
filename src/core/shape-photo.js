// The cubes cut to another solid (shapes.js) read from six photos, one looked at straight along each of
// the cube's own axes, in any order and turned any way. No DOM, no three.js.
//
// Turned, such a cube has no flat faces and no pattern of stickers to lay over a photo. But looked at
// along an axis its nine (sixteen, twenty-five) outer pieces of that side stand side by side, each in
// its own column between the cuts, and none hides another. So what a column shows can be worked out for
// every piece that may stand there, held in every way, and compared with the photo point by point.
// Where the photo lies (its middle, size and turn) is what makes the columns fit best together.
import { Cube, QUARTER, IDENTITY, mul, rot, scramble } from './cube.js';
import { SHAPES, pieceFaces, inset } from './shapes.js';
import { lab, apart, assign } from './shots.js';

const DARK = 0, NONE = 255;
const EMPTY = 0.3;       // what a point costs where a piece shows nothing but the photo shows more than the table
const BARE = 0.04;       // and where it shows the table
const LEFT = 0.12;       // what each bit of puzzle costs that lies outside the columns
const FAR = 24;          // a colour this much further off than the nearest one counts as wrong
const TILT = 0.04;       // the steps leaning is tried in, in radians
const NEAR = [0, 0.05, 0.1]; // how much bigger things look for each unit nearer the camera

export const GROUP = [IDENTITY];
for (let i = 0; i < GROUP.length; i++)
  for (const q of QUARTER) {
    const m = mul(q, GROUP[i]);
    if (!GROUP.some((g) => g.join() === m.join())) GROUP.push(m);
  }
const KEY = new Map(GROUP.map((g, i) => [g.join(), i]));
const TIMES = GROUP.map((a) => GROUP.map((b) => KEY.get(mul(a, b).join())));
const BACK = GROUP.map((_, a) => TIMES[a].indexOf(0));

export const readsShape = (kind) => !!SHAPES[kind] && !SHAPES[kind].metal;

const inside = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

// Everything of a kind that does not depend on the photos.
const models = new Map();
export function shapeModel(kind) {
  if (models.has(kind)) return models.get(kind);
  const shape = SHAPES[kind], cube = new Cube(shape.n, kind), k = shape.n - 1;
  const faces = cube.cubies.map((c) => pieceFaces(shape, c.home).map((f) => ({ ...f, sticker: f.color && inset(f.points, f.normal, 0.055) })));
  const letters = [...new Set(shape.planes.map((p) => p.color))]; // code 1 is letters[0]; 0 is the dark body
  // Where the layers end, along an axis.
  const out = shape.n === 2 ? [] : [shape.cuts[0], ...(shape.wide || [])];
  const cuts = [...out.map((v) => -v).reverse(), ...(shape.n % 2 ? [] : [0]), ...out];
  let reach = 0;
  for (const list of faces) for (const f of list) for (const p of f.points) reach = Math.max(reach, ...p.map(Math.abs));
  const edges = [-reach - 0.1, ...cuts, reach + 0.1];
  const level = shape.n === 2 ? 0.75 : cuts.at(-1) + 0.6; // the height sizes are counted at
  // The cells of a side, seen along +z with x to the right and y up, and the pieces that can stand in each.
  const cells = [];
  for (let x = -k; x <= k; x += 2) for (let y = -k; y <= k; y += 2) {
    const slot = [x, y, k], ways = [];
    cube.cubies.forEach((c, i) => GROUP.forEach((g, r) => { if (rot(g, c.home).join() === slot.join()) ways.push({ i, r }); }));
    cells.push({ slot, ways, box: [edges[(x + k) / 2], edges[(x + k) / 2 + 1], edges[(y + k) / 2], edges[(y + k) / 2 + 1]] });
  }
  const model = { kind, shape, free: !!shape.metal && !shape.exact, n: shape.n, cube, faces, letters, cells, edges, reach, level, tables: new Map() };
  models.set(kind, model);
  return model;
}

// The points looked at in every cell and what each way of standing there shows at them.
//   step: how far apart the points are; near: see NEAR; a, b: how far the photo leans, as in draw()
function tableOf(model, step, near, a = 0, b = 0) {
  const key = [step, near, a, b].join(':');
  if (model.tables.has(key)) return model.tables.get(key);
  const cam = near ? model.level + 1 / near : 0;
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), L = model.level;
  const lean = ([x, y, z], pivot = L) => { const y2 = ca * y - sa * z + sa * pivot, z2 = sa * y + ca * z; return [cb * x + sb * z2 - sb * pivot, y2, cb * z2 - sb * x]; };
  const see = ([x, y, z]) => { const f = near ? 1 / (1 - near * (z - model.level)) : 1; return [x * f, y * f]; };
  // Small cells count for more than their size: big outer pieces leave gaps where other things show.
  const sizeOf = (c) => (c.box[1] - c.box[0]) * (c.box[3] - c.box[2]), usual = model.cells.reduce((n, c) => n + sizeOf(c), 0) / model.cells.length;
  const cells = model.cells.map((c0) => {
    const { box, ways } = c0;
    const xs = [], ys = [], [x0, x1, y0, y1] = box, a = Math.max(3, Math.round((x1 - x0) / step)), b = Math.max(3, Math.round((y1 - y0) / step));
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { xs.push(x0 + (i + 0.5) * (x1 - x0) / a); ys.push(y0 + (j + 0.5) * (y1 - y0) / b); }
    const drawn = ways.map(({ i, r }) => model.faces[i].flatMap((f) => {
      const n = lean(rot(GROUP[r], f.normal), 0), pts = f.points.map((p) => lean(rot(GROUP[r], p)));
      const p = pts[0], up = near ? n[2] * (cam - p[2]) - n[0] * p[0] - n[1] * p[1] : n[2];
      if (up < 0.02) return [];
      return [{ code: f.color ? model.letters.indexOf(f.color) + 1 : DARK, poly: pts.map(see), sticker: f.sticker && f.sticker.map((q) => see(lean(rot(GROUP[r], q)))) }];
    }));
    const at = (list, x, y) => { for (const d of list) if (inside(d.poly, x, y)) return d.sticker && inside(d.sticker, x, y) ? d.code : DARK; return NONE; };
    const codes = drawn.map((list) => Uint8Array.from(xs, (x, p) => at(list, x, ys[p])));
    // A point by a border says little, for the photo is never laid quite right: it counts less.
    const sure = drawn.map((list, w) => Float32Array.from(xs, (x, p) => {
      const c = codes[w][p], d = 0.035;
      return [[d, d], [-d, d], [d, -d], [-d, -d]].every(([u, v]) => at(list, x + u, ys[p] + v) === c) ? 1 : 0.3;
    }));
    // Points no piece ever covers are dropped.
    const keep = xs.map((_, p) => p).filter((p) => codes.some((c) => c[p] !== NONE));
    // Ways that look the same are tried once.
    const looks = new Map();
    codes.forEach((c, v) => { const k = keep.map((p) => c[p]).join(); if (!looks.has(k)) looks.set(k, v); });
    return { sorts: [...looks.values()], x: Float32Array.from(keep, (p) => xs[p]), y: Float32Array.from(keep, (p) => ys[p]),
      codes: codes.map((c) => Uint8Array.from(keep, (p) => c[p])), sure: sure.map((s) => Float32Array.from(keep, (p) => s[p])), area: sizeOf(c0) / (a * b), part: Math.sqrt(sizeOf(c0) * usual) / (a * b) };
  });
  const table = { cells, points: cells.reduce((s, c) => s + c.x.length, 0) };
  model.tables.set(key, table);
  return table;
}

// What a photo usually makes of the colours, to begin with; the photos' own take their place later.
const PAINT = {
  W: [225, 226, 220], Y: [226, 205, 50], R: [185, 35, 42], O: [236, 115, 35], G: [35, 150, 80], B: [32, 78, 170],
  P: [120, 64, 150], K: [236, 136, 180], C: [60, 180, 206], L: [140, 190, 60], E: [150, 154, 160], N: [222, 204, 160], M: [214, 172, 72], S: [196, 201, 209],
};
export const plainPaints = (model) => [[22, 21, 21], ...model.letters.map((l) => PAINT[l === 'M' && model.shape.silver ? 'S' : l])].map(lab);

// The photo made small: { w, h, f, labs }.
export function small(image, SIDE = 420) {
  const f = Math.max(1, Math.max(image.width, image.height) / SIDE), w = Math.floor(image.width / f), h = Math.floor(image.height / f);
  const labs = new Float32Array(w * h * 3), rgbs = new Float32Array(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let r = 0, g = 0, b = 0, n = 0;
    for (let v = Math.floor(y * f); v < Math.max(Math.floor((y + 1) * f), Math.floor(y * f) + 1); v++)
      for (let u = Math.floor(x * f); u < Math.max(Math.floor((x + 1) * f), Math.floor(x * f) + 1); u++) {
        const o = (v * image.width + u) * 4;
        r += image.data[o]; g += image.data[o + 1]; b += image.data[o + 2]; n++;
      }
    rgbs.set([r / n, g / n, b / n], (y * w + x) * 3);
    labs.set(lab([r / n, g / n, b / n]), (y * w + x) * 3);
  }
  return { w, h, f, labs, rgbs };
}
// How wrong each colour would be at every pixel.
function wrongness({ w, h, labs }, paints) {
  const many = paints.length, out = new Float32Array(w * h * many);
  for (let i = 0; i < w * h; i++) {
    let least = Infinity;
    for (let l = 0; l < many; l++) {
      const q = paints[l], x = 0.6 * (labs[i * 3] - q[0]), y = labs[i * 3 + 1] - q[1], z = labs[i * 3 + 2] - q[2], d = Math.sqrt(x * x + y * y + z * z);
      out[i * many + l] = d;
      if (d < least) least = d;
    }
    for (let l = 0; l < many; l++) out[i * many + l] = Math.min(1, (out[i * many + l] - least) / FAR);
  }
  return out;
}

// pose: [x, y of the middle, pixels to a unit, turn]. The cost of each way of each cell, and their least together.
function fit(pic, table, pose, full = false) {
  const { w, h, wrong, many, bare } = pic, [mx, my, s, turn] = pose, c = Math.cos(turn) * s, n = Math.sin(turn) * s;
  let sum = 0, out = 0, held = 0;
  const costs = [];
  for (const cell of table.cells) {
    const len = cell.x.length, at = cell.at || (cell.at = new Int32Array(len));
    for (let p = 0; p < len; p++) {
      const x = Math.round(mx + c * cell.x[p] + n * cell.y[p]), y = Math.round(my + n * cell.x[p] - c * cell.y[p]);
      at[p] = x < 0 || y < 0 || x >= w || y >= h ? -1 : (y * w + x) * many;
      if (at[p] < 0) out++;
      else if (bare[at[p] / many] > 0.1) held += cell.area;
    }
    let least = Infinity;
    const row = full ? new Float32Array(cell.codes.length) : null;
    // What fitted best the last time comes first: most of the others are then soon given up.
    const many2 = full ? cell.codes.length : cell.sorts.length, first = full ? 0 : cell.last || 0;
    let won = first;
    for (let u = 0; u < many2; u++) {
      const at0 = u === 0 ? first : u <= first ? u - 1 : u, v = full ? at0 : cell.sorts[at0];
      const code = cell.codes[v], sure = cell.sure[v], cap = least / cell.part;
      let cost = 0;
      for (let p = 0; p < len; p++) {
        const l = code[p];
        cost += l === NONE ? (at[p] < 0 ? BARE : bare[at[p] / many]) : at[p] < 0 ? sure[p] : wrong[at[p] + l] * sure[p];
        if (!full && cost >= cap) break;
      }
      cost *= cell.part;
      if (full) row[v] = cost;
      if (cost < least) { least = cost; won = at0; }
    }
    sum += least;
    if (!full) cell.last = won;
    if (full) costs.push(row);
  }
  sum += LEFT * Math.max(0, pic.all / (s * s) - held);
  return full ? { sum, costs, out } : sum;
}

// Small steps downhill from a pose.
function creep(pic, table, pose, step, rounds) {
  let best = pose, least = fit(pic, table, pose);
  let by = step.slice();
  for (let k = 0; k < rounds; k++) {
    let moved = false;
    for (let a = 0; a < 4; a++) for (const s of [1, -1]) {
      const next = best.slice();
      next[a] += s * by[a];
      if (pic.sizes && (next[2] < pic.sizes[0] || next[2] > pic.sizes[1])) continue;
      const now = fit(pic, table, next);
      if (now < least) { least = now; best = next; moved = true; break; }
    }
    if (!moved) by = by.map((v) => v / 2);
  }
  return { pose: best, sum: least };
}

// Where the puzzle roughly is: the box round what differs from the picture's rim.
function roughly({ w, h, labs }) {
  const rim = [];
  const add = (x, y) => { const o = (y * w + x) * 3; rim.push(labs[o], labs[o + 1], labs[o + 2]); };
  for (let i = 0; i < 40; i++) { const x = Math.floor((i + 0.5) * w / 40), y = Math.floor((i + 0.5) * h / 40); add(x, 1); add(x, h - 2); add(1, y); add(w - 2, y); }
  // Whether at least `many` of the rim's colours lie within `far` of pixel i's (or of any list's colour i).
  const like = (i, far, many, from = labs) => {
    const l = from[i * 3], a = from[i * 3 + 1], b = from[i * 3 + 2];
    for (let k = 0, n = 0; k < rim.length; k += 3) {
      const x = 0.6 * (l - rim[k]), y = a - rim[k + 1], z = b - rim[k + 2];
      if (x * x + y * y + z * z < far * far && ++n >= many) return true;
    }
    return false;
  };
  // How like the table every pixel is, for the pieces that leave a point bare.
  const bare = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) bare[i] = like(i, 12, 25) ? BARE : EMPTY;
  const cols = new Float32Array(w), rows = new Float32Array(h);
  let all = 0;
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
    if (!like(y * w + x, 14, 9)) { cols[x]++; rows[y]++; all++; }
  }
  const span = (list) => {
    let sum = 0, lo = 0, hi = list.length - 1;
    for (let i = 0; i < list.length; i++) { sum += list[i]; if (sum < all * 0.01) lo = i; if (sum < all * 0.99) hi = i; }
    return [lo, hi];
  };
  const [x0, x1] = span(cols), [y0, y1] = span(rows);
  return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, size: Math.sqrt((x1 - x0) * (y1 - y0)), hides: (paints) => paints.some((_, i) => like(i, 20, 9, paints.flat())), bare, all: bare.reduce((n, v) => n + (v > 0.1 ? 1 : 0), 0) };
}

// The colours as these photos show them: what lies nearest each usual one, its middle taken again and again.
export function paintsOf(model, pics) {
  const usual = [[22, 21, 21], ...model.letters.map((l) => PAINT[l === 'M' && model.shape.silver ? 'S' : l])], seen = [];
  for (const pic of pics) {
    const { bare } = roughly(pic);
    for (let y = 3; y < pic.h - 3; y += 3) for (let x = 3; x < pic.w - 3; x += 3) {
      const i = y * pic.w + x, o = i * 3;
      if (bare[i] < 0.1) continue;
      const c = [pic.labs[o], pic.labs[o + 1], pic.labs[o + 2]];
      // Borders mix two colours: only points that look like their neighbours count.
      if (![1, -1, pic.w, -pic.w].every((d) => far(c, [pic.labs[o + 6 * d], pic.labs[o + 6 * d + 1], pic.labs[o + 6 * d + 2]]) < 9)) continue;
      seen.push(c);
    }
  }
  // What has a colour of its own is not the dark body, however dim.
  const away = (c, p, l) => (l ? far(c, p) : far(c, p) + Math.max(0, Math.hypot(c[1], c[2]) - 8));
  // The light first, its strength and its tint: the one under which every point is near a colour and every
  // colour has points near it.
  const some = seen.filter((_, i) => i % Math.ceil(seen.length / 900) === 0), few = Math.ceil(some.length / 50);
  if (!some.length) return usual.map((c) => lab(c)); // nothing but a bare table on any of them
  let now = null, least = Infinity;
  for (const strong of [0.45, 0.55, 0.65, 0.75, 0.87, 1]) for (const warm of [-0.12, 0, 0.12, 0.24, 0.36, 0.48]) {
    const tint = [strong, strong * (1 - warm * 0.4), strong * (1 - warm)];
    const paints = usual.map((c, i) => lab(c.map((v, a) => (i ? v * tint[a] : v)))), d = paints.map((p, l) => some.map((c) => Math.min(40, away(c, p, l))));
    let sum = 0;
    for (let i = 0; i < some.length; i++) sum += Math.min(...d.map((v) => v[i])) / some.length;
    for (const v of d) sum += v.sort((x, y) => x - y)[few] / d.length;
    if (sum < least) { least = sum; now = paints; }
  }
  for (let k = 0; k < 8; k++) {
    const mine = now.map(() => []);
    for (const c of seen) {
      let best = 0, least = Infinity;
      now.forEach((p, l) => { const d = away(c, p, l); if (d < least) { least = d; best = l; } });
      if (least < 40) mine[best].push(c);
    }
    now = now.map((p, l) => (mine[l].length < 25 ? p : [0, 1, 2].map((a) => mine[l].map((c) => c[a]).sort((x, y) => x - y)[mine[l].length >> 1])));
  }
  return now;
}
export const far = (a, b) => Math.hypot(0.6 * (a[0] - b[0]), a[1] - b[1], a[2] - b[2]);

// Six photos read: what readShape says, or { ok: false, why: 'missing', photo } where no puzzle is seen.
export function readShapePhotos(kind, images, step = () => {}) {
  const model = shapeModel(kind), pics = images.map((image) => small(image, model.n > 4 ? 600 : 420)), paints = paintsOf(model, pics), sides = [];
  for (const [photo, pic] of pics.entries()) {
    const side = findShapeSide(pic, model, paints);
    if (!side.ok) return { ok: false, why: 'missing', photo };
    sides.push(side);
    step(photo + 1);
  }
  return readShape(model, sides);
}

// How much of a photo the puzzle covers, for one pixel to a unit: the least and the most over a spread of
// scrambled cubes. A cube laid twice as large would have to cover four times as much.
function areasOf(model) {
  if (model.areas) return model.areas;
  let seed = 7, least = Infinity, most = 0;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647, S = 14, size = Math.ceil(3.2 * model.reach * S);
  const buf = { code: new Uint8Array(size * size), deep: new Float32Array(size * size) };
  for (let k = 0; k < 24; k++) {
    const cube = new Cube(model.n, model.cube.kind);
    cube.apply(scramble(model.n, 30, random).join(' '));
    const turns = cube.cubies.map((c) => GROUP.findIndex((g) => g.every((v, i) => v === c.m[i])));
    for (const side of TO) {
      const code = draw(model, turns, side[k % 4], [size / 2, size / 2, S, 0, 0, 0, 0.06], size, size, buf);
      let n = 0;
      for (const v of code) if (v !== NONE) n++;
      least = Math.min(least, n / S / S); most = Math.max(most, n / S / S);
    }
  }
  return (model.areas = [least, most]);
}

// One photo laid: { ok, pic, pose, near, sum }.
export function findShapeSide(image, model, paints = plainPaints(model)) {
  const pic = image.labs ? image : small(image);
  pic.many = paints.length;
  pic.wrong = wrongness(pic, paints);
  const guess = roughly(pic);
  if (guess.size < 60) return { ok: false };
  pic.bare = guess.bare;
  pic.all = guess.all;
  const coarse = tableOf(model, model.reach / 7, 0.05), fine = tableOf(model, model.reach / 18, 0.05);
  const tries = [];
  // The thinner the layers, the closer the starting places have to lie.
  const [step, turns, side, stride, keep] = model.n > 3 ? [1.055, 24, 4, 0.16, 300] : [1.085, 18, 3, 0.22, 150];
  const [little, much] = areasOf(model), from = Math.sqrt(pic.all / much) * 0.93, to = Math.sqrt(pic.all / little) * (guess.hides(paints) ? 1.35 : 1.1); // white pieces on a white table go uncounted
  pic.sizes = [from * 0.97, to * 1.03];
  const sizes = Math.max(1, Math.ceil(Math.log(to / from) / Math.log(step))), grow = (to / from) ** (1 / sizes);
  for (let s = 0; s <= sizes; s++) {
    const unit = from * grow ** s, move = stride * unit * (model.reach / 2);
    for (let t = 0; t < turns; t++) for (let i = -side; i <= side; i++) for (let j = -side; j <= side; j++) {
      const pose = [guess.x + i * move, guess.y + j * move, unit, (t / turns) * Math.PI / 2];
      tries.push({ pose, sum: fit(pic, coarse, pose) });
    }
  }
  tries.sort((a, b) => a.sum - b.sum);
  const top = [];
  for (const t of tries) {
    if (top.length >= keep) break;
    if (!top.some((o) => Math.hypot(o.pose[0] - t.pose[0], o.pose[1] - t.pose[1]) < 1.3 * stride * model.reach / 2 * t.pose[2] && Math.abs(o.pose[2] / t.pose[2] - 1) < 1.2 * (grow - 1) && o.pose[3] === t.pose[3])) top.push(t);
  }
  const u = (p) => [0.1 * p[2], 0.1 * p[2], 0.04 * p[2], 0.04];
  let laid = top.map((t) => creep(pic, coarse, t.pose, u(t.pose), 5)).sort((a, b) => a.sum - b.sum).slice(0, keep / 5);
  laid = laid.map((t) => creep(pic, coarse, t.pose, u(t.pose), 10)).sort((a, b) => a.sum - b.sum);
  laid = laid.filter((t, i) => !laid.slice(0, i).some((o) => alike(o.pose, t.pose))).slice(0, 6);
  laid = laid.map((t) => creep(pic, fine, t.pose, u(t.pose).map((v) => v / 2), 16)).sort((a, b) => a.sum - b.sum);
  // The best place, and others that fit nearly as well: the six photos together decide.
  const ways = [];
  for (const t of laid) {
    if (ways.length >= 3 || (ways.length && t.sum > 1.4 * ways[0].sum + 0.12)) break;
    if (ways.some((o) => alike(o.pose, t.pose))) continue;
    let best = null;
    for (const near of NEAR) {
      const now = creep(pic, tableOf(model, model.reach / 18, near), t.pose, u(t.pose).map((v) => v / 3), 14);
      if (!best || now.sum < best.sum) best = { ...now, near };
    }
    // Photos are seldom taken quite straight on: the leaning that fits best, a step at a time.
    best.a = best.b = 0;
    for (let k = 0; k < 4; k++) {
      let better = null;
      for (const [da, db] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = best.a + da, b = best.b + db;
        if (Math.abs(a) > 3 || Math.abs(b) > 3) continue;
        const now = creep(pic, tableOf(model, model.reach / 18, best.near, a * TILT, b * TILT), best.pose, u(t.pose).map((v) => v / 4), 6);
        if (now.sum < (better || best).sum) better = { ...now, near: best.near, a, b };
      }
      if (!better) break;
      best = better;
    }
    ways.push({ ...best, a: best.a * TILT, b: best.b * TILT });
  }
  return { ok: ways.length > 0, pic, ways: ways.sort((a, b) => a.sum - b.sum) };
}
const alike = (a, b) => {
  const turn = Math.abs(a[3] - b[3]) % (Math.PI / 2);
  return Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.15 * a[2] && Math.abs(a[2] / b[2] - 1) < 0.06 && Math.min(turn, Math.PI / 2 - turn) < 0.06;
};

// ---------- the six together ----------

// Three different sizes, none of them nought, go round one way or the other: no turn makes one the other.
const handOf = ([x, y, z], [a, b, c]) => (!x || !y || !z || a === b || b === c || a === c ? '' : (x * y * z > 0) === ((a < b) === (b < c) === (a < c)) ? '+' : '-');
// Places of the cube by kind: corners, edges, centres and so on, each with the ways pieces can stand there.
export function orbitsOf(model) {
  if (model.orbits) return model.orbits;
  const kinds = new Map();
  model.cube.cubies.forEach((c, i) => {
    const size = c.home.map(Math.abs), key = size.slice().sort((a, b) => a - b).join() + handOf(c.home, size);
    if (!kinds.has(key)) kinds.set(key, []);
    kinds.get(key).push(i);
  });
  model.cellAt = new Map(model.cells.map((c, j) => [c.slot[0] + ',' + c.slot[1], j]));
  model.wayAt = model.cells.map((c) => new Map(c.ways.map((w, v) => [w.i * 24 + w.r, v])));
  return (model.orbits = [...kinds.values()].map((pieces) => ({
    pieces, core: pieces.length === 6,
    slots: pieces.map((i) => {
      const slot = model.cube.cubies[i].home, ways = [];
      for (const j of pieces) GROUP.forEach((g, r) => { if (rot(g, model.cube.cubies[j].home).join() === slot.join()) ways.push({ i: j, r }); });
      return { slot, ways, shown: slot.map((v, a) => (Math.abs(v) === model.n - 1 ? a * 2 + (v < 0 ? 1 : 0) : -1)).filter((a) => a >= 0) };
    }),
  })));
}

// Which way of holding brings each side of the cube (x, −x, y, −y, z, −z) to the camera.
const TO = [0, 1, 2, 3, 4, 5].map((side) => {
  const n = [0, 0, 0];
  n[side >> 1] = side % 2 ? -1 : 1;
  return GROUP.map((g, r) => [rot(g, n), r]).filter(([v]) => v[2] === 1).map(([, r]) => r);
});

// Which sums a real cube keeps: the turning of its corners and edges, and whether each kind of piece
// has been swapped an odd number of times. turnOf: how far a corner (0–2) or a middle edge (0–1) is turned.
function turnOf(home, slot, r, corner) {
  if (corner) {
    const v = rot(GROUP[r], [0, 1, 0]), a = v.findIndex((x) => x !== 0);
    return a === 1 ? 0 : (a === 2) === (slot[0] * slot[1] * slot[2] > 0) ? 1 : 2;
  }
  // The side that tells: up or down where the piece has one, front or back where it does not.
  const mark = home[1] ? 1 : 2, v = [0, 0, 0];
  v[mark] = 1;
  const a = rot(GROUP[r], v).findIndex((x) => x !== 0);
  return a === (slot[1] ? 1 : 2) ? 0 : 1;
}
const oddOf = (list) => {
  const seen = new Set();
  let odd = 0;
  list.forEach((_, i) => { for (let j = i, k = 0; !seen.has(j); j = list[j], k++) { seen.add(j); if (k) odd ^= 1; } });
  return odd;
};

// The best pieces of one kind of place for these photos, so that their turning adds up; and what the
// next best would cost more. price(slotIndex, wayIndex) → cost. want: { odd } or null.
function place(model, orbit, price, core) {
  const { slots, pieces } = orbit, n = model.n, corner = model.cube.cubies[pieces[0]].home.every((v) => Math.abs(v) === n - 1);
  const edge = n % 2 === 1 && pieces.length === 12, mod = corner ? 3 : edge ? 2 : 1;
  const inv = BACK[core], num = new Map(pieces.map((i, k) => [i, k]));
  const ways = slots.map((s, k) => s.ways.map((w, v) => {
    const home = model.cube.cubies[w.i].home, slot = rot(GROUP[inv], s.slot);
    return { i: w.i, r: w.r, cost: price(k, v), turn: mod > 1 ? turnOf(home, slot, TIMES[inv][w.r], corner) : 0 };
  }));
  // For each piece in each place its cheapest way for every turn.
  const cell = ways.map((list) => {
    const row = pieces.map(() => Array(mod).fill(null));
    for (const w of list) { const at = row[num.get(w.i)]; if (!at[w.turn] || w.cost < at[w.turn].cost) at[w.turn] = w; }
    return row;
  });
  const flat = cell.map((row) => row.map((t) => Math.min(...t.map((w) => (w ? w.cost : Infinity)))));
  const finish = (taken) => {
    // Turns that add up to nothing, as cheaply as can be; the runner-up differs in what is seen.
    let sums = Array.from({ length: mod }, (_, t) => (t ? null : { cost: 0, picks: [] }));
    taken.forEach((c, k) => {
      const now = Array(mod).fill(null);
      sums.forEach((s, t) => s && cell[k][c].forEach((w, u) => {
        if (!w) return;
        const to = (t + u) % mod, cost = s.cost + w.cost;
        if (!now[to] || cost < now[to].cost) now[to] = { cost, picks: [...s.picks, w] };
      }));
      sums = now;
    });
    if (!sums[0]) return null;
    // Whose place each piece is in, counted in the cube held as its core stands.
    const slotNo = new Map(slots.map((s, k) => [s.slot.join(), k])), perm = Array(pieces.length);
    slots.forEach((s, k) => { perm[slotNo.get(rot(GROUP[inv], s.slot).join())] = taken[k]; });
    return { ...sums[0], odd: oddOf(perm), taken };
  };
  const first = finish([...assign(flat)]);
  if (!first) return null;
  // The same with the other parity: the cheapest swap of two pieces.
  let other = null;
  for (let a = 0; a < slots.length; a++) for (let b = a + 1; b < slots.length; b++) {
    const t = first.taken.slice(), extra = flat[a][t[b]] + flat[b][t[a]] - flat[a][t[a]] - flat[b][t[b]];
    if (other && first.taken.reduce((s, c, k) => s + flat[k][c], 0) + extra > other.cost) continue;
    [t[a], t[b]] = [t[b], t[a]];
    const now = finish(t);
    if (now && (!other || now.cost < other.cost)) other = now;
  }
  // How much more another look of this kind of place would cost: a place's second choice, never less than
  // half of what changing two places costs together.
  return { ways, by: first.odd ? [other, first] : [first, other] };
}

const costsOf = (model, sides) => sides.map((s) => (s.costs || (s.costs = s.ways.map((w) => fit(s.pic, tableOf(model, model.reach / 18, w.near, w.a, w.b), w.pose, true).costs))));
// The prices of all ways of all places, with the photos laid so.
function rowsOf(model, sides, laid) {
  const costs = costsOf(model, sides);
  return orbitsOf(model).map((o) => o.slots.map((s) => {
    const row = new Float64Array(s.ways.length);
    for (const f of s.shown) {
      const { k, w, hold } = laid[f], at = rot(GROUP[hold], s.slot), j = model.cellAt.get(at[0] + ',' + at[1]);
      s.ways.forEach(({ i, r }, v) => { row[v] += costs[k][w][j][model.wayAt[j].get(i * 24 + TIMES[hold][r])]; });
    }
    return row;
  }));
}

// sides: six of findShapeSide's. Returns { ok, turns: a rotation (of GROUP) per piece, sum, next } or { ok: false, why }.
export function joinShape(model, sides, most = 3, keep = 6) {
  const orbits = orbitsOf(model), known = new Map(), costs = costsOf(model, sides);
  // Price of way (i, r) of a place on one of its sides, by the photo that shows the side and how it was held.
  const seen = (slot, hold, k, w, i, r) => {
    const at = rot(GROUP[hold], slot), j = model.cellAt.get(at[0] + ',' + at[1]);
    return costs[k][w][j][model.wayAt[j].get(i * 24 + TIMES[hold][r])];
  };
  const all = orbits.flatMap((o, a) => o.slots.map((s, b) => ({ ...s, a, b, id: a + ':' + b })));
  const ORDER = [4, 0, 2, 5, 1, 3], laid = Array(6).fill(null), found = [];
  const rowOf = (s) => {
    const key = s.id + '|' + s.shown.map((f) => (laid[f] ? laid[f].k * 72 + laid[f].w * 24 + laid[f].hold : -1)).join();
    let row = known.get(key);
    if (!row) {
      row = new Float64Array(s.ways.length);
      for (const f of s.shown) if (laid[f]) s.ways.forEach(({ i, r }, v) => { row[v] += seen(s.slot, laid[f].hold, laid[f].k, laid[f].w, i, r); });
      row.least = Math.min(...row);
      known.set(key, row);
    }
    return row;
  };
  // Places by the sides they show, and what each group costs at the least for the photos laid so far.
  const groups = [...all.reduce((m, s) => m.set(s.shown.join(), [...(m.get(s.shown.join()) || []), s]), new Map()).values()].map((slots) => ({ shown: slots[0].shown, slots, sums: new Map() }));
  const near = [0, 1, 2, 3, 4, 5].map((f) => groups.filter((g) => g.shown.includes(f)));
  const bound = (which) => {
    let sum = 0;
    for (const g of which) {
      let key = 0, some = false;
      for (const f of g.shown) { const l = laid[f]; key = key * 500 + (l ? 1 + l.k * 72 + l.w * 24 + l.hold : 0); if (l) some = true; }
      if (!some) continue;
      let v = g.sums.get(key);
      if (v === undefined) { v = 0; for (const s of g.slots) v += leastOf(s); g.sums.set(key, v); }
      sum += v;
    }
    return sum;
  };
  const leastOf = (s) => {
    const parts = s.shown.filter((f) => laid[f]).map((f) => { const l = laid[f], at = rot(GROUP[l.hold], s.slot), j = model.cellAt.get(at[0] + ',' + at[1]); return [costs[l.k][l.w][j], wayMap(s, l.hold, j)]; });
    let least = Infinity;
    for (let v = 0; v < s.ways.length; v++) { let sum = 0; for (const [row, map] of parts) sum += row[map[v]]; if (sum < least) least = sum; }
    return least;
  };
  const maps = new Map();
  const wayMap = (s, hold, j) => {
    const key = s.id + '/' + hold;
    let m = maps.get(key);
    if (!m) maps.set(key, m = Int32Array.from(s.ways, ({ i, r }) => model.wayAt[j].get(i * 24 + TIMES[hold][r])));
    return m;
  };
  // A photo not laid yet will cost at least what its own cells do.
  const alone = costs.map((ways) => Math.min(...ways.map((cells) => cells.reduce((n, row) => n + Math.min(...row), 0))));
  const toCome = (used) => alone.reduce((n, v, k) => n + (used >> k & 1 ? 0 : v), 0);
  let worst = Infinity;
  // most: how many of a photo's places are tried; the best of each alone first, so that the rest is soon given up.
  const lay = (n, used, upTo, sum = 0) => {
    const least = sum + toCome(used);
    if (least >= worst) return;
    if (n === 6) {
      found.push({ least, laid: laid.slice() });
      found.sort((a, b) => a.least - b.least);
      if (found.length > 60) found.pop();
      worst = Math.min(found.length === 60 ? found[59].least : Infinity, 1.25 * found[0].least + 0.4);
      return;
    }
    const f = ORDER[n], tries = [], base = sum - bound(near[f]);
    for (let k = 0; k < 6; k++) {
      if (used >> k & 1 || (!n && k)) continue;
      for (let w = 0; w < Math.min(upTo, costs[k].length); w++) for (const hold of n ? TO[f] : [0]) {
        laid[f] = { k, w, hold };
        const so = base + bound(near[f]);
        tries.push({ k, w, hold, so, now: so + toCome(used | 1 << k) });
      }
    }
    tries.sort((a, b) => a.now - b.now);
    for (const t of tries) { if (t.now >= worst) break; laid[f] = t; lay(n + 1, used | 1 << t.k, upTo, t.so); }
    laid[f] = null;
  };
  lay(0, 0, 1);
  if (most > 1 && costs.some((c) => c.length > 1)) { found.length = 0; lay(0, 0, most); }
  let ends = [];
  for (const f of found) {
    if (ends.length >= keep && f.least >= ends[keep - 1].sum) break;
    laid.splice(0, 6, ...f.laid);
    const rows = orbits.map((o, a) => o.slots.map((s, b) => rowOf({ ...s, a, b, id: a + ':' + b })));
    ends.push(...settleAll(model, rows).map((e) => ({ ...e, rows, laid: f.laid.map((l) => ({ ...l })) })));
    ends = ends.sort((x, y) => x.sum - y.sum).slice(0, Math.max(40, 3 * keep));
  }
  return ends;
}

// From what every way of standing costs in every place, the best whole cubes: one for each of the ways
// the middles can point that come nearest. rows[orbit][slot][way].
function settleAll(model, rows) {
  const orbits = orbitsOf(model), ends = [];
  {
    // The middles of an odd cube never change places: one of 24 ways for all six.
    const middles = orbits.findIndex((o) => o.core), cores = [];
    if (middles < 0) cores.push({ r: 0, sum: 0, by: null });
    else GROUP.forEach((g, r) => {
      let sum = 0;
      const picks = [];
      orbits[middles].slots.forEach((s, b) => {
        const i = model.cube.cubies.findIndex((c) => rot(g, c.home).join() === s.slot.join());
        const mine = s.ways.map((w, v) => ({ ...w, cost: rows[middles][b][v] })).filter((w) => w.i === i).sort((x, y) => x.cost - y.cost)
          .map((w) => ({ ...w, odd: spins(model, i, TIMES[BACK[r]][w.r]) }));
        sum += mine[0].cost;
        picks.push(mine);
      });
      cores.push({ r, sum, picks });
    });
    cores.sort((x, y) => x.sum - y.sum);
    for (const core of cores.slice(0, 3)) {
      const parts = orbits.map((o, a) => (o.core ? null : place(model, o, (b, v) => rows[a][b][v], core.r)));
      if (parts.some((p, a) => !p && !orbits[a].core)) continue;
      const end = settleOn(model, orbits, parts, core);
      if (end) ends.push(end);
    }
  }
  return ends;
}
// Whether a middle piece is a quarter turn off (0: none or half).
const spins = (model, i, r) => {
  const home = model.cube.cubies[i].home, a = home.findIndex((v) => v !== 0), v = [0, 0, 0];
  v[(a + 1) % 3] = 1;
  return rot(GROUP[r], v)[(a + 1) % 3] ? 0 : 1;
};

// ---------- the read cube drawn again ----------

// The whole cube as a photo would show it. cam: [x, y, pixels to a unit, turn, lean, lean the other way,
// how much nearer things grow]. Fills code (a colour's number, DARK, NONE) for a w × h picture.
function draw(model, turns, hold, cam, w, h, buf, only = null, over = false) {
  const { code, deep } = buf;
  if (!over) { code.fill(NONE); deep.fill(-Infinity); }
  const [mx, my, s, turn, a, b, near] = cam, ct = Math.cos(turn) * s, st = Math.sin(turn) * s;
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), L = model.level;
  const X = new Float64Array(16), Y = new Float64Array(16), Z = new Float64Array(16);
  const poly = (points, m, c, lift) => {
    const n = points.length;
    let x0 = w, x1 = 0, y0 = h, y1 = 0;
    for (let i = 0; i < n; i++) {
      const p = points[i];
      let x = m[0] * p[0] + m[1] * p[1] + m[2] * p[2], y = m[3] * p[0] + m[4] * p[1] + m[5] * p[2], z = m[6] * p[0] + m[7] * p[1] + m[8] * p[2];
      const y2 = ca * y - sa * z; z = sa * y + ca * z; y = y2 + sa * L;
      const x2 = cb * x + sb * z; z = cb * z - sb * x; x = x2 - sb * L;
      const f = 1 / (1 - near * (z - L));
      x *= f; y *= f;
      X[i] = mx + ct * x + st * y; Y[i] = my + st * x - ct * y; Z[i] = near ? f : z;
      if (X[i] < x0) x0 = X[i]; if (X[i] > x1) x1 = X[i]; if (Y[i] < y0) y0 = Y[i]; if (Y[i] > y1) y1 = Y[i];
    }
    // The height over the picture is flat: h = A x + B y + C, from three corners that are not in a line.
    let area = 0, k = 2;
    for (let i = 2; i < n; i++) { const q = (X[i - 1] - X[0]) * (Y[i] - Y[0]) - (X[i] - X[0]) * (Y[i - 1] - Y[0]); if (Math.abs(q) > Math.abs(area)) { area = q; k = i; } }
    if (area > -0.5) return; // seen from behind, or edge on (y runs down)
    const ux = X[k - 1] - X[0], uy = Y[k - 1] - Y[0], vx = X[k] - X[0], vy = Y[k] - Y[0], uz = Z[k - 1] - Z[0], vz = Z[k] - Z[0];
    const A = (uz * vy - vz * uy) / area, B = (vz * ux - uz * vx) / area, C = Z[0] - A * X[0] - B * Y[0] + lift;
    for (let y = Math.max(0, Math.ceil(y0)); y <= Math.min(h - 1, y1); y++) {
      let lo = -Infinity, hi = Infinity;
      for (let i = 0, j = n - 1; i < n; j = i++) {
        if ((Y[i] > y) === (Y[j] > y)) continue;
        const x = X[i] + ((y - Y[i]) * (X[j] - X[i])) / (Y[j] - Y[i]);
        if (lo === -Infinity) lo = x; else hi = x;
      }
      if (hi === Infinity) continue;
      if (lo > hi) [lo, hi] = [hi, lo];
      for (let x = Math.max(0, Math.ceil(lo)); x <= Math.min(w - 1, hi); x++) {
        const at = y * w + x, z = A * x + B * y + C;
        if (z > deep[at]) { deep[at] = z; code[at] = c; }
      }
    }
  };
  model.faces.forEach((list, i) => {
    if (only && !only(i)) return;
    const m = mul(GROUP[hold], GROUP[turns[i]]).flat();
    for (const f of list) {
      poly(f.points, m, DARK, 0);
      if (f.color) poly(f.sticker, m, model.letters.indexOf(f.color) + 1, 1e-4);
    }
  });
  return code;
}
// The part of a photo the puzzle lies in, for the drawings.
function cut(pic, pose, reach) {
  const r = 1.5 * reach * pose[2], x0 = Math.max(0, Math.floor(pose[0] - r)), y0 = Math.max(0, Math.floor(pose[1] - r));
  const w = Math.min(pic.w, Math.ceil(pose[0] + r)) - x0, h = Math.min(pic.h, Math.ceil(pose[1] + r)) - y0, { many } = pic;
  const wrong = new Float32Array(w * h * many), bare = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const from = (y + y0) * pic.w + x0;
    wrong.set(pic.wrong.subarray(from * many, (from + w) * many), y * w * many);
    bare.set(pic.bare.subarray(from, from + w), y * w);
  }
  return { w, h, x0, y0, many, wrong, bare };
}
// How badly a drawing fits its photo.
function misfit(pic, code, s) {
  const { wrong, many, bare } = pic;
  let sum = 0;
  for (let i = 0; i < code.length; i++) sum += code[i] === NONE ? (bare[i] > 0.1 ? 0.4 : 0) : wrong[i * many + code[i]];
  return sum / (s * s);
}

const LEAN = 0.25; // how far a photo may lean, in radians

// Photos that do not fit where they were laid, tried in each other's places and turned the other ways.
// The cube may be read right all the same: the other photos show most of it.
function layAgain(model, sides, end, each) {
  const usual = each.slice().sort((a, b) => a - b)[2], bad = [0, 1, 2, 3, 4, 5].filter((f) => each[f] > Math.max(0.6, 2 * usual));
  if (!bad.length || bad.length > 4) return null;
  const best = bad.map((f) => bad.map((g) => {
    const k = end.laid[g].k;
    let least = { sum: Infinity };
    sides[k].ways.forEach((side, w) => {
      const pic = cut(sides[k].pic, side.pose, model.reach), buf = { code: new Uint8Array(pic.w * pic.h), deep: new Float32Array(pic.w * pic.h) };
      for (const hold of TO[f]) {
        const cam = [side.pose[0] - pic.x0, side.pose[1] - pic.y0, side.pose[2], side.pose[3], side.a, side.b, side.near || 0.05];
        const sum = misfit(pic, draw(model, end.turns, hold, cam, pic.w, pic.h, buf), side.pose[2]);
        if (sum < least.sum) least = { sum, k, w, hold };
      }
    });
    return least;
  }));
  let won = { sum: Infinity };
  const go = (i, used, sum, list) => {
    if (sum >= won.sum) return;
    if (i === bad.length) { won = { sum, list }; return; }
    bad.forEach((_, j) => { if (!(used >> j & 1)) go(i + 1, used | 1 << j, sum + best[i][j].sum, [...list, best[i][j]]); });
  };
  go(0, 0, 0, []);
  const laid = end.laid.slice(), cams = end.cams.slice();
  let changed = false;
  won.list.forEach(({ k, w, hold }, i) => {
    const f = bad[i], old = laid[f];
    if (old.k === k && old.w === w && old.hold === hold) return;
    laid[f] = { k, w, hold }; cams[f] = undefined; changed = true;
  });
  if (!changed) return null;
  const rows = rowsOf(model, sides, laid), next = settleAll(model, rows).sort((x, y) => x.sum - y.sum)[0];
  return { ...(next || end), rows, laid, cams };
}

// The read cube looked at again, drawn as each photo shows it, leaning included; then every piece that
// has a look-alike is tried both ways in the drawing. Returns the cube settled anew, with `looks`: how
// badly the drawings fit, a unit square of the puzzle being 1.
export function lookAgain(model, sides, end, widely = true) {
  const orbits = orbitsOf(model), cams = end.cams || [];
  const sets = end.laid.map((l, f) => {
    const side = sides[l.k].ways[l.w], pic = cut(sides[l.k].pic, side.pose, model.reach), { w, h } = pic, buf = { code: new Uint8Array(w * h), deep: new Float32Array(w * h) };
    const cost = (cam) => misfit(pic, draw(model, end.turns, l.hold, cam, w, h, buf), side.pose[2]);
    let cam = cams[f] || [side.pose[0] - pic.x0, side.pose[1] - pic.y0, side.pose[2], side.pose[3], side.a, side.b, side.near], least = cost(cam), by = cams[f] ? [0.4, 0.4, 0.2, 0.005, 0.02, 0.02, 0.01] : [1.5, 1.5, 0.8, 0.015, 0.06, 0.06, 0.03];
    // Leaning moves the high and the low parts apart, so it is also tried together with a move of the whole.
    const S = side.pose[2] * model.reach, ways = [0, 1, 2, 3, 4, 5, 6].map((a) => { const v = [0, 0, 0, 0, 0, 0, 0]; v[a] = by[a]; return v; });
    const ct = Math.cos(side.pose[3]), st = Math.sin(side.pose[3]);
    for (const part of [0.5, -0.5]) {
      ways.push([st * by[4] * S * part, -ct * by[4] * S * part, 0, 0, by[4], 0, 0], [ct * by[5] * S * part, st * by[5] * S * part, 0, 0, 0, by[5], 0]);
      ways.push([0, 0, by[6] * S * part, 0, 0, 0, by[6]]);
    }
    let size = 1;
    const creepOn = (rounds) => {
      for (let k = 0; k < rounds; k++) {
        let moved = false;
        for (const v of ways) for (const d of [size, -size]) {
          const next = cam.map((c, a) => c + d * v[a]);
          if (next[6] < 0 || next[6] > 0.2 || Math.abs(next[4]) > LEAN || Math.abs(next[5]) > LEAN) continue;
          const now = cost(next);
          if (now < least) { least = now; cam = next; moved = true; break; }
        }
        if (!moved) { size /= 2; if (size < 0.1) break; }
      }
    };
    creepOn(cams[f] ? 4 : 12);
    // A photo that fits badly may have been followed the wrong way: begin again from other leanings.
    if (widely && !cams[f] && least > 0.45) {
      let best = { cam, least };
      const from = [side.pose[0] - pic.x0, side.pose[1] - pic.y0, side.pose[2], side.pose[3]];
      for (const [a, b] of [[0.07, 0.07], [0.07, -0.07], [-0.07, 0.07], [-0.07, -0.07]]) {
        cam = [...from, a, b, 0.07]; least = cost(cam); size = 1;
        creepOn(10);
        if (least < best.least) best = { cam, least };
      }
      ({ cam, least } = best);
    }
    return { ...l, pic, buf, cam, least, s: side.pose[2] };
  });
  const rows = orbits.map((o, a) => o.slots.map((s, b) => {
    const old = end.rows[a][b], mine = s.ways.findIndex(({ i, r }) => end.turns[i] === r && rot(GROUP[r], model.cube.cubies[i].home).join() === s.slot.join());
    const row = new Float64Array(old.length).fill(0);
    const held = s.ways[mine].i, tried = new Map(), rest = new Map();
    s.ways.forEach(({ i, r }, v) => {
      if (old[v] > old[mine] + 0.2 * s.shown.length) { row[v] = 1 + old[v] - old[mine]; return; }
      const key = solidOf(model, i, r);
      if (!tried.has(key)) {
        let sum = 0;
        for (const f of s.shown) {
          const t = sets[f];
          // Everything but this place is drawn once; each piece that may stand there goes on top.
          if (!rest.has(f)) { draw(model, end.turns, t.hold, t.cam, t.pic.w, t.pic.h, t.buf, (k) => k !== held); rest.set(f, { code: t.buf.code.slice(), deep: t.buf.deep.slice() }); }
          t.buf.code.set(rest.get(f).code); t.buf.deep.set(rest.get(f).deep);
          const turned = end.turns.slice();
          turned[i] = r;
          sum += misfit(t.pic, draw(model, turned, t.hold, t.cam, t.pic.w, t.pic.h, t.buf, (k) => k === i, true), t.s) - t.least;
        }
        tried.set(key, sum);
      }
      row[v] = tried.get(key);
    });
    return row;
  }));
  const next = settleAll(model, rows).sort((x, y) => x.sum - y.sum);
  return { ...next[0], rows: end.rows, laid: end.laid, cams: sets.map((t) => t.cam), looks: sets.reduce((n, t) => n + t.least, 0), each: sets.map((t) => t.least), second: next.slice(1), costs: rows };
}
// How plainly the photos tell every piece from its look-alikes: the least that another piece, or the same
// one turned, would worsen the drawings.
function plainness(model, end) {
  let least = Infinity;
  orbitsOf(model).forEach((o, a) => o.slots.forEach((s, b) => {
    const row = end.costs[a][b], v = s.ways.findIndex(({ i, r }) => end.turns[i] === r && rot(GROUP[r], model.cube.cubies[i].home).join() === s.slot.join());
    const mine = solidOf(model, s.ways[v].i, s.ways[v].r);
    s.ways.forEach(({ i, r }, u) => { if (row[u] - row[v] < least && solidOf(model, i, r) !== mine) least = row[u] - row[v]; });
  }));
  return least;
}
// Whether two readings are the same cube to the eye, whichever way it is held.
export function sameLook(model, a, b) {
  const all = (turns, g) => turns.map((r, i) => solidOf(model, i, TIMES[g][r])).filter(Boolean).sort().join('/');
  const want = all(a, 0);
  return GROUP.some((_, g) => all(b, g) === want);
}

const FITS = 6;      // the worst the six drawings may fit, together
const ONE = 1.6;     // the worst any one of them may
const APART = 1.15;  // and how much worse the next cube has to fit

// The cube in the six photos: { ok, turns, looks, plain, next } or { ok: false, why }.
//   'fit': the photos do not fit any cube of this kind; 'close': two different cubes fit about as well.
// guess: the cube is right but for a piece or two that the photos hardly tell from their look-alikes.
export function readShape(model, sides) {
  // Mostly each photo's best place is the right one; the others, and stronger leanings, are gone through only when that does not fit.
  const first = readWith(model, sides, 1);
  if (first.ok) return first;
  const second = readWith(model, sides, 3);
  return second.ok || !first.turns ? second : first;
}
function readWith(model, sides, most) {
  const ends = joinShape(model, sides, most);
  if (!ends.length) return { ok: false, why: 'fit' };
  const seen = [];
  // A photo laid the same way in another reading was taken from the same place.
  const known = new Map(), place = (l) => [l.k, l.w, l.hold].join();
  let again = 0; // readings in a row that came to a cube already known: the rest will too
  for (const end of ends) {
    if (seen.length >= 4 || again > 1 || end.sum > 1.3 * ends[0].sum + 0.5) break;
    if (seen.some((e) => sameLook(model, e.from, end.turns))) continue;
    let now = { ...end, cams: end.laid.map((l) => known.get(place(l))) };
    const past = new Set(); // two look-alikes can take each other's place for ever
    for (let k = 0; k < 8; k++) {
      let next = lookAgain(model, sides, now, most > 1);
      const moved = k < 3 && layAgain(model, sides, next, next.each), same = !moved && (next.turns.join() === now.turns.join() || past.has(next.turns.join()));
      past.add(now.turns.join());
      if (moved) next = lookAgain(model, sides, moved, most > 1);
      now = next;
      if (most === 1 && now.looks > FITS && k) return { ok: false, why: 'fit' };
      now.laid.forEach((l, f) => known.set(place(l), now.cams[f]));
      if ((same && k) || (k && seen.length && now.looks > 2 * seen[0].looks)) break;
    }
    if (seen.some((e) => sameLook(model, e.turns, now.turns))) again++;
    else { again = 0; seen.push({ ...now, from: end.turns }); }
  }
  seen.sort((a, b) => a.looks - b.looks);
  const [best, next] = seen, plain = plainness(model, best), about = { looks: best.looks, plain, next: next ? next.looks : null, turns: best.turns };
  if (best.looks > FITS || Math.max(...best.each) > ONE) return { ok: false, why: 'fit', ...about };
  if (next && next.looks < APART * best.looks) return { ok: false, why: 'close', ...about };
  return { ok: true, guess: plain < 0.004, ...about };
}

function solidOf(model, i, r) {
  const known = model.solids || (model.solids = new Map()), key = i * 24 + r;
  if (!known.has(key)) known.set(key, solidText(model, i, r));
  return known.get(key);
}
const solidText = (model, i, r) => model.faces[i].filter((f) => f.color).map((f) => f.color + f.points.map((p) => rot(GROUP[r], p).map((v) => (Math.round(v * 100) / 100 + 0).toFixed(2)).join()).sort().join(';')).sort().join('|');

// Which of the kinds go with which when one is odd: turning a side makes corners, middle edges, the
// centres beside corners and the spin of the middle odd together; turning an inner layer of a 5x5
// makes its wings and the centres beside the middle odd together.
function settleOn(model, orbits, parts, core) {
  const n = model.n, kindOf = (o) => {
    const h = model.cube.cubies[o.pieces[0]].home.map(Math.abs).sort((a, b) => a - b);
    return o.core ? 'middle' : h[0] === n - 1 ? 'corner' : h[1] === n - 1 ? (h[0] ? 'wing' : 'edge') : h[0] === 0 ? 'plus' : 'cross';
  };
  let best = null;
  for (const face of [0, 1]) for (const slice of [0, 1]) {
    let sum = 0;
    const turns = Array(model.cube.cubies.length);
    let ok = true;
    orbits.forEach((o, a) => {
      if (!ok) return;
      const kind = kindOf(o);
      if (kind === 'middle') {
        // The spins that add up to the parity, as cheaply as can be.
        let at = [{ cost: 0, picks: [] }, null];
        for (const list of core.picks) {
          const now = [null, null];
          at.forEach((s, t) => s && list.forEach((w) => { const to = t ^ w.odd, cost = s.cost + w.cost; if (!now[to] || cost < now[to].cost) now[to] = { cost, picks: [...s.picks, w] }; }));
          at = now;
        }
        sum += at[face].cost;
        for (const w of at[face].picks) turns[w.i] = w.r;
        return;
      }
      const odd = kind === 'wing' ? slice : kind === 'plus' ? face ^ slice : face;
      const got = n === 2 || (model.free && kind !== 'corner' && kind !== 'edge') ? parts[a].by.filter(Boolean).sort((x, y) => x.cost - y.cost)[0] : parts[a].by[odd];
      if (!got) { ok = false; return; }
      sum += got.cost;
      for (const w of got.picks) turns[w.i] = w.r;
    });
    if (ok && (!best || sum < best.sum)) best = { sum, turns };
  }
  return best;
}

export { fit, creep, tableOf, wrongness, TIMES, BACK };
