// Reads the colours of a cube's stickers from photos, with no AI: any plain cube, 2x2 to 21x21.
// Pure: takes pixels and what stickers.js found in them.
//
// How: the stickers of a face stand in rows and columns, so one the finder lost is looked for where
// its row and its column cross. A sticker's colour is the middle of what lies inside it, which a
// logo or a glint does not move; where the light burnt the picture out, the points it left whole
// are read; and the grey that haze, a glare or a flat picture lay over everything is taken off,
// measured on the dark body between the stickers. The colours of all six faces are then sorted into six kinds of
// equally many: on an odd size the six middle stickers are six different colours and each starts
// a kind; on an even size the kinds start from the usual colours, and from the colours furthest
// apart, and the start that ends tighter is kept. The stickers are shared out so that every kind
// gets its number and the whole fits best. Sharing out by count is what tells orange from red when
// the light differs from photo to photo. Whether the result is a cube at all is asked of
// validate.js afterwards.

const DIM = 50;           // manyColours: darker stickers than this are left out,
const OFF_LINE = 0.03;    // a tone this far from the line is off it,
const MANY = 0.3;         // and with more than this share off it there are several colours
const LIGHT_BASE = 12;    // byLight: added to red, green and blue, so that noise in the dark weighs little
const LIGHT_BRIGHT = 0.5; // byLight: how much a step in brightness counts beside one in colour
const GRID = 11;   // points looked at per sticker, across and down
const INNER = 0.3; // they lie within this share of the sticker's size on each side of its middle
const BURNT = 250; // a point with red, green or blue at this or over it is burnt out by the light
const MORE = [0.1, 0.2, 0.35, 0.5, 0.75, 1, 1.5, 2, 3, 5, 8]; // how much more of a burnt-out colour there may have been, as shares of what is left of it
const GAP = [0.3, 0.7]; // the body between two stickers is looked for along this share of the way from one to the next
const ODD = 0.6;   // what was found narrower than this share of the step between stickers is no sticker
const OVER = 1.15; // nor what is wider than this share of it
const SAME = 0.07; // two middle stickers closer than this in tone are one colour
const ROUNDS = 8;  // times the kinds are shared out anew before they are taken as they stand
const BRIGHT = 1.5; // how much how bright a sticker is weighs against its tone, on a cube its tone cannot tell apart
const SPAN = 3;    // grey stickers this many times as bright as others: a cube in greys, not one of one metal
const TINT = 0.1;  // the most a light's colour is taken to move the tones of a photo's stickers
const SHIFT = 0.4; // how far (in BRIGHT times the log of how bright) a photo's light is looked for each round

// The colours as a camera usually gives them, for naming the kinds found.
const USUAL = { W: [232, 232, 228], Y: [232, 200, 40], R: [190, 32, 40], O: [240, 112, 28], G: [28, 160, 80], B: [24, 84, 184] };

// image: { data (RGBA bytes), width, height }; found: what findFace (or findStickers) gave for it;
// n: how many stickers the face has along a side (when not given: as many as were found).
// What was found may have more rows or columns than the face has, something beside the cube having
// been taken for stickers: the n by n with most stickers in it is the face then. With fewer rows
// or columns than n (a whole outer row of black stickers is hardly told from the black plastic),
// the rows and columns missing are looked for beside those found: a row or column added has a dark
// place at least, much darker than the stickers found (a black sticker), and at every other place
// one even colour (a sticker the finder left out beside the black ones); otherwise the face is not
// read.
// Returns { ok: false } or { ok, n, cells: n² [r, g, b] row by row (the sticker's colour less the
// grey found on the body beside it), burnt: for each of them which of red (1), green (2) and
// blue (4) the light burnt out all over the sticker, added up, so that there was more of them
// than the picture says (0: none; a sticker burnt out in all three is white and counts as none),
// guessed: stickers the finder
// had not seen, or had taken something else for, and that were read at their place in the rows and
// columns }.
// The rows (and columns) of finds `seen` made up to `size` with empty ones before or after them:
// black stickers along the edge of the face, and stickers between them. Of the ways to add them,
// the one with most dark places, then the darkest. Null when none will do or the places fall
// outside the picture.
function padded(image, seen, size, cos, sin) {
  const addRows = size - seen.length, addCols = size - seen[0].length;
  if (addRows < 0 || addCols < 0 || addRows > 2 || addCols > 2) return null;
  const finds = seen.flat().filter(Boolean);
  if (finds.length < 3) return null;
  const mid = (list) => { const s = list.filter(Number.isFinite).sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
  const us = seen[0].map((_c, j) => mid(seen.map((row) => (row[j] ? row[j].u : NaN))));
  const vs = seen.map((row) => mid(row.map((c) => (c ? c.v : NaN))));
  const fit = (line) => {
    const known = line.map((v, i) => [i, v]).filter(([, v]) => Number.isFinite(v));
    if (known.length < 2) return null;
    const mi = known.reduce((s, [i]) => s + i, 0) / known.length, mv = known.reduce((s, [, v]) => s + v, 0) / known.length;
    const slope = known.reduce((s, [i, v]) => s + (i - mi) * (v - mv), 0) / known.reduce((s, [i]) => s + (i - mi) ** 2, 0);
    return (i) => mv + slope * (i - mi);
  };
  const atU = fit(us), atV = fit(vs);
  if (!atU || !atV) return null;
  const side = mid(finds.map((c) => Math.min(c.w, c.h)));
  const k = Math.max(1, Math.round(side * 0.2));
  const { data, width, height } = image;
  // how bright a place is, and how much that changes across it
  const look = (u, v) => {
    const x0 = Math.round(u * cos - v * sin), y0 = Math.round(u * sin + v * cos);
    let sum = 0, sq = 0, count = 0;
    for (let y = y0 - k; y <= y0 + k; y++)
      for (let x = x0 - k; x <= x0 + k; x++) {
        if (x < 0 || y < 0 || x >= width || y >= height) return { glow: Infinity, spread: Infinity };
        const o = (y * width + x) * 4, m = Math.max(data[o], data[o + 1], data[o + 2]);
        sum += m; sq += m * m; count++;
      }
    const glow = sum / count;
    return { glow, spread: Math.sqrt(Math.max(0, sq / count - glow * glow)) };
  };
  const dimmest = Math.min(...finds.map((c) => look(c.u, c.v).glow));
  let best = null, most = -1, least = Infinity;
  for (let r0 = 0; r0 <= addRows; r0++)
    for (let c0 = 0; c0 <= addCols; c0++) {
      const inside = (i, j) => i >= 0 && i < seen.length && j >= 0 && j < seen[0].length;
      const added = [];
      for (let i = -r0; i < size - r0; i++) if (i < 0 || i >= seen.length) added.push(Array.from({ length: size }, (_x, j) => [i, j - c0]));
      for (let j = -c0; j < size - c0; j++) if (j < 0 || j >= seen[0].length) added.push(Array.from({ length: size }, (_x, i) => [i - r0, j]));
      let ok = true, darks = 0, sum = 0;
      for (const line of added) {
        let dark = 0;
        for (const [i, j] of line) {
          if (inside(i, j)) continue;
          const { glow, spread } = look(atU(j), atV(i));
          if (glow < dimmest * 0.55) { dark++; sum += glow; } else if (!(spread < 14)) ok = false;
        }
        if (!dark) ok = false;
        darks += dark;
      }
      if (ok && (darks > most || (darks === most && sum < least))) { most = darks; least = sum; best = [r0, c0]; }
    }
  if (!best) return null;
  const [r0, c0] = best;
  return Array.from({ length: size }, (_r, i) => Array.from({ length: size }, (_c, j) => {
    const row = seen[i - r0];
    if (row && row[j - c0]) return row[j - c0];
    // an empty place keeps where it lies, so that the lines through the face still go through it
    return null;
  }));
}

export function faceColors(image, found, n) {
  if (!found || !found.ok) return { ok: false };
  const a = found.angle * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a);
  let seen = found.cells.map((row) => row.map((c) => (Number.isFinite(c.x) && Number.isFinite(c.y)
    ? { u: c.x * cos + c.y * sin, v: -c.x * sin + c.y * cos, w: c.bw, h: c.bh } : null)));
  const size = n || seen.length;
  if (seen.length < size || seen[0].length < size) {
    seen = padded(image, seen, size, cos, sin);
    if (!seen) return { ok: false };
  }
  const middle = (list) => {
    const s = list.filter(Number.isFinite).sort((x, y) => x - y);
    return s.length ? s[s.length >> 1] : NaN;
  };
  // Where the columns and the rows lie: the middle one of their stickers' places.
  const lines = () => [seen[0].map((_c, c) => middle(seen.map((row) => (row[c] ? row[c].u : NaN)))),
    seen.map((row) => middle(row.map((c) => (c ? c.v : NaN))))];
  const stepOf = (line) => {
    const steps = [];
    for (let i = 0; i < line.length; i++)
      for (let j = i + 1; j < line.length; j++) steps.push((line[j] - line[i]) / (j - i));
    return middle(steps);
  };
  // A cube's stickers nearly fill the step from one to the next. What was found far smaller, or
  // bigger than the step, is something else: a glint on a dark sticker, a logo, two stickers run
  // together. It is read at its place in the rows and columns instead.
  let rough = lines();
  // The outer layers of many big cubes are wider than the inner ones, which then say the step.
  const wide = found.wide > 1 && seen.length === size && seen[0].length === size && found.cells.length === size ? found.wide : 1;
  const [stepU, stepV] = rough.map((line) => stepOf(wide > 1 ? line.slice(1, -1) : line));
  const layer = (i) => (i === 0 || i === size - 1 ? wide : 1);
  if (!(stepU > 0 && stepV > 0)) return { ok: false };
  const odd = (c, i = 1, j = 1) => c.w < ODD * stepU * layer(j) || c.h < ODD * stepV * layer(i)
    || c.w > OVER * stepU * layer(j) || c.h > OVER * stepV * layer(i);
  if (seen.length > size || seen[0].length > size) {
    const worth = (c) => (!c ? 0 : odd(c) ? 0.25 : 1);
    const first = (count, sum) => {
      let at = 0, most = -1;
      for (let s = 0; s + size <= count; s++) { const v = sum(s); if (v > most) { most = v; at = s; } }
      return at;
    };
    const r0 = first(seen.length, (s) => seen.slice(s, s + size).flat().reduce((sum, c) => sum + worth(c), 0));
    seen = seen.slice(r0, r0 + size);
    const c0 = first(seen[0].length, (s) => seen.reduce((sum, row) => sum + row.slice(s, s + size).reduce((x, c) => x + worth(c), 0), 0));
    seen = seen.map((row) => row.slice(c0, c0 + size));
    rough = lines();
  }
  seen.forEach((row, i) => row.forEach((c, j) => { if (c && odd(c, i, j)) row[j] = null; }));
  const stickers = seen.flat().filter(Boolean);
  if (!stickers.length) return { ok: false };
  const w = middle(stickers.map((c) => c.w)), h = middle(stickers.map((c) => c.h));
  const [us, vs] = lines();
  // A column with no sticker left lies where the straight line through the other columns puts it;
  // with one column left, where the odd finds stood, or steps away from that one.
  [us, vs].forEach((line, k) => {
    const known = line.map((v, i) => [i, v]).filter(([, v]) => Number.isFinite(v));
    if (known.length >= 2) {
      const mi = known.reduce((s, [i]) => s + i, 0) / known.length, mv = known.reduce((s, [, v]) => s + v, 0) / known.length;
      const slope = known.reduce((s, [i, v]) => s + (i - mi) * (v - mv), 0) / known.reduce((s, [i]) => s + (i - mi) ** 2, 0);
      line.forEach((v, i) => { if (!Number.isFinite(v)) line[i] = mv + slope * (i - mi); });
      return;
    }
    line.forEach((v, i) => { if (!Number.isFinite(v)) line[i] = rough[k][i]; });
    const j = line.findIndex(Number.isFinite);
    if (j >= 0) line.forEach((v, i) => { if (!Number.isFinite(v)) line[i] = line[j] + (i - j) * (k ? stepV : stepU); });
  });
  if (![...us, ...vs].every(Number.isFinite)) return { ok: false };

  // Where a sticker lies that was not found: on the straight line through the others of its row and of its
  // column, which lean in a photo taken at a slant; with few of them left, where the row and column lie.
  const leaning = (pairs, at, plain) => {
    if (pairs.length < 4) return plain;
    const ma = pairs.reduce((s, [a]) => s + a, 0) / pairs.length, mb = pairs.reduce((s, [, b]) => s + b, 0) / pairs.length;
    return mb + (at - ma) * pairs.reduce((s, [a, b]) => s + (a - ma) * (b - mb), 0) / pairs.reduce((s, [a]) => s + (a - ma) ** 2, 0);
  };
  const spot = (r, c) => seen[r][c] || {
    u: leaning(seen.flatMap((row, i) => (row[c] ? [[vs[i], row[c].u]] : [])), vs[r], us[c]),
    v: leaning(seen[r].flatMap((x, j) => (x ? [[us[j], x.v]] : [])), us[c], vs[r]),
    w, h,
  };
  const spots = seen.map((row, r) => row.map((_c, c) => spot(r, c)));

  const { data, width, height } = image;
  const pixel = (u, v) => {
    const x = Math.round(u * cos - v * sin), y = Math.round(u * sin + v * cos);
    return x < 0 || y < 0 || x >= width || y >= height ? -1 : (y * width + x) * 4;
  };
  // How grey the body is between a sticker and the next one: the darkest stretch on the way from
  // one middle to the other, on three ways side by side, the middle one of the three. The least of
  // its red, green and blue is taken: what haze, a glare or a flat picture lay over everything.
  const between = (u0, v0, u1, v1, wide) => {
    const length = Math.hypot(u1 - u0, v1 - v0);
    if (!(length > 2)) return NaN;
    const du = (u1 - u0) / length, dv = (v1 - v0) / length;
    const ways = [];
    for (const off of [-wide, 0, wide]) {
      let first = [Infinity, 0], second = [Infinity, 0];
      for (let s = GAP[0] * length; s <= GAP[1] * length; s++) {
        const p = pixel(u0 + du * s - dv * off, v0 + dv * s + du * off);
        if (p < 0) continue;
        const one = [data[p] + data[p + 1] + data[p + 2], Math.min(data[p], data[p + 1], data[p + 2])];
        if (one[0] < first[0]) { second = first; first = one; } else if (one[0] < second[0]) second = one;
      }
      if (second[0] < Infinity) ways.push([(first[0] + second[0]) / 2, (first[1] + second[1]) / 2]);
    }
    if (!ways.length) return NaN;
    ways.sort((x, y) => x[0] - y[0]);
    return ways[ways.length >> 1];
  };
  // shown: each sticker's colour as the photo shows it, before the grey round it is taken off
  const cells = [], burnt = [], shown = [];
  let guessed = 0;
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++) {
      const at = spots[r][c];
      if (!seen[r][c]) guessed++;
      const cw = at.w > 0 ? Math.min(at.w, w) : w, ch = at.h > 0 ? Math.min(at.h, h) : h;
      let points = [];
      for (let i = 0; i < GRID; i++)
        for (let j = 0; j < GRID; j++) {
          const p = pixel(at.u + (i / (GRID - 1) - 0.5) * 2 * INNER * cw, at.v + (j / (GRID - 1) - 0.5) * 2 * INNER * ch);
          if (p < 0) continue;
          points.push([data[p] + data[p + 1] + data[p + 2], data[p], data[p + 1], data[p + 2]]);
        }
      if (points.length < GRID * GRID / 2) return { ok: false }; // the face runs off the picture
      // Where the light burnt a channel out the camera has no number for the colour: the points
      // it left whole are read alone, when there are enough of them.
      const whole = points.filter((p) => p[1] < BURNT && p[2] < BURNT && p[3] < BURNT);
      let lost = 0;
      if (whole.length >= points.length / 4) points = whole;
      else {
        const over = [1, 2, 3].filter((k) => points.filter((p) => p[k] >= BURNT).length > points.length / 2);
        if (over.length < 3) for (const k of over) lost += 1 << (k - 1);
      }
      burnt.push(lost);
      points.sort((x, y) => x[0] - y[0]);
      const from = points.length >> 2, to = points.length - from;
      const sum = [0, 0, 0];
      for (let k = from; k < to; k++) for (let ch3 = 0; ch3 < 3; ch3++) sum[ch3] += points[k][ch3 + 1];
      const color = sum.map((s) => s / (to - from)), total = color[0] + color[1] + color[2];
      let grey = 0, sides = 0;
      for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (c + dc < 0 || c + dc >= size || r + dr < 0 || r + dr >= size) continue;
        const way = dc ? between(at.u, at.v, spots[r][c + dc].u, at.v, 0.15 * ch) : between(at.u, at.v, at.u, spots[r + dr][c].v, 0.15 * cw);
        if (!(way[0] < total)) continue; // nothing darker than the sticker lies that way
        grey += way[1]; sides++;
      }
      grey = sides ? Math.min(grey / sides, ...color) : 0;
      cells.push(color.map((v) => v - grey));
      shown.push(color);
    }
  return { ok: true, n: size, cells, burnt, guessed, shown };
}

// How many stickers along a side the photographed cube has. found: what findFace gave for each
// photo. What most photos show is taken; of two sizes seen equally often the likely one (the cube
// on screen), else the bigger: a row is lost more easily than one too many is seen.
// Returns 0 when no photo showed a face of 2 to 21.
export function sideOf(found, likely = 0) {
  const seen = {};
  for (const f of found) {
    const n = f && f.ok ? Math.max(f.rows, f.cols) : 0;
    if (n >= 2 && n <= 21) seen[n] = (seen[n] || 0) + 1;
  }
  let best = 0;
  for (const key of Object.keys(seen)) {
    const n = Number(key);
    if (!best || seen[n] > seen[best] || (seen[n] === seen[best] && best !== likely && (n === likely || n > best))) best = n;
  }
  return best;
}

// What tells one sticker colour from another whatever the light: which of red, green and blue it
// leans to, and how far from grey it is, as a point on the colour wheel (grey in the middle).
// A brighter or darker photo, a shadow across the sticker, more or less contrast leave the point
// where it is; how bright the sticker is says nothing here, shadows change that too freely.
function tone([r, g, b]) {
  const max = Math.max(r, g, b) + 12;
  return [(r - (g + b) / 2) / max, 0.866 * (g - b) / max];
}
// How many kinds of colour the faces read show (what faceColors gave for each): a grey one and six
// of the colour wheel, each counted when two stickers or more have it. Six faces of a plain cube
// show four or more; a mirror cube, one colour all over, a kind or two, and is mostly not read at all.
export function colourKinds(faces) {
  const count = new Map();
  for (const face of faces)
    for (const cell of face && face.ok ? face.cells : []) {
      const [x, y] = tone(cell);
      const kind = Math.hypot(x, y) < 0.25 ? 'grey' : Math.round(Math.atan2(y, x) / (Math.PI / 3) + 6) % 6;
      count.set(kind, (count.get(kind) || 0) + 1);
    }
  return [...count.values()].filter((v) => v >= 2).length;
}

// True when the stickers are bright enough for their tones to say anything: in a dark photo every
// colour looks like one metal.
export function litEnough(faces) {
  const lights = faces.flatMap((face) => (face && face.ok ? face.cells : []).map((c) => Math.max(...c))).sort((a, b) => a - b);
  return lights.length > 0 && lights[lights.length >> 1] > DIM;
}

// True when the grey stickers of the faces read (as colourKinds takes them) run from dark to
// bright: a cube in black, greys and white, as some are sold, whose colourKinds is one or two as a
// mirror cube's is. Of a mirror cube's one metal the light makes a part brighter, a part darker,
// not black beside white.
export function greyish(faces) {
  const lights = [];
  for (const face of faces)
    for (const cell of face && face.ok ? face.cells : []) {
      const [x, y] = tone(cell);
      if (Math.hypot(x, y) < 0.25) lights.push(Math.max(...cell) + 12);
    }
  if (lights.length < 12) return false;
  lights.sort((a, b) => a - b);
  return lights[Math.floor(lights.length * 0.9)] > SPAN * lights[Math.floor(lights.length * 0.1)];
}

// True when the stickers are of several colours, however weak: what tells a cube in muted colours,
// whose tones make one kind or two (colourKinds), from a mirror cube. One metal seen in light and
// shade, or with a glint of the lamp on it, gives tones along one line, from its own to the
// lamp's; colours lie to every side of any line. Each photo's own light moves all its tones, so
// they are taken from the photo's middle first. Dark stickers say nothing: their tone is noise.
export function manyColours(faces) {
  const middle = (list) => list.slice().sort((a, b) => a - b)[list.length >> 1];
  const points = [];
  for (const face of faces) {
    const tones = (face && face.ok ? face.cells : []).filter((c) => Math.max(...c) > DIM).map((c) => tone(c));
    if (tones.length < 4) continue;
    const x = middle(tones.map((p) => p[0])), y = middle(tones.map((p) => p[1]));
    for (const p of tones) points.push([p[0] - x, p[1] - y]);
  }
  if (points.length < 12) return false;
  // the line the tones lie nearest to, of those in every direction; how many lie off it
  let least = Infinity, off = 0;
  for (let deg = 0; deg < 180; deg += 3) {
    const sin = Math.sin(deg * Math.PI / 180), cos = Math.cos(deg * Math.PI / 180);
    const at = points.map((p) => p[0] * sin - p[1] * cos), m = middle(at);
    const sum = at.reduce((all, v) => all + Math.abs(v - m), 0);
    if (sum < least) { least = sum; off = at.filter((v) => Math.abs(v - m) > OFF_LINE).length; }
  }
  return off > MANY * points.length;
}

const apart = (x, y, dims = x.length) => {
  let d = 0;
  for (let i = 0; i < dims; i++) d += (x[i] - y[i]) ** 2;
  return d;
};

// Shares the items out among the kinds, kind g getting room[g] of them, so that the whole costs
// least; cost[i][g] is what item i costs as kind g. The items are taken one by one: each goes to
// the kind it is cheapest in, and where that kind is full, items are passed on from kind to kind,
// along the cheapest chain of such moves, to one that has room. What stands after every item is
// the cheapest sharing of the items so far, so the chain never runs in a ring.
function share(cost, room) {
  const kinds = room.length, left = room.slice();
  const kind = new Int32Array(cost.length).fill(-1);
  const step = Array.from({ length: kinds }, () => new Float64Array(kinds));
  const who = Array.from({ length: kinds }, () => new Int32Array(kinds));
  for (let j = 0; j < cost.length; j++) {
    // step[a][b]: the least it costs to move an item of kind a to kind b; who[a][b]: that item.
    for (let a = 0; a < kinds; a++) { step[a].fill(Infinity); who[a].fill(-1); }
    for (let i = 0; i < j; i++) {
      const a = kind[i], row = cost[i];
      for (let b = 0; b < kinds; b++) {
        const d = row[b] - row[a];
        if (b !== a && d < step[a][b]) { step[a][b] = d; who[a][b] = i; }
      }
    }
    const far = Float64Array.from(cost[j]), via = new Int32Array(kinds).fill(-1);
    for (let round = 0, moved = true; moved && round < kinds; round++) {
      moved = false;
      for (let a = 0; a < kinds; a++)
        for (let b = 0; b < kinds; b++)
          if (far[a] + step[a][b] < far[b] - 1e-12) { far[b] = far[a] + step[a][b]; via[b] = a; moved = true; }
    }
    let end = -1;
    for (let g = 0; g < kinds; g++) if (left[g] > 0 && (end < 0 || far[g] < far[end])) end = g;
    const chain = [end];
    while (via[chain[0]] >= 0 && chain.length <= kinds) chain.unshift(via[chain[0]]);
    for (let s = chain.length - 1; s > 0; s--) kind[who[chain[s - 1]][chain[s]]] = chain[s];
    kind[j] = chain[0];
    left[end]--;
  }
  return kind;
}

function* orders(items) {
  if (items.length <= 1) { yield items; return; }
  for (let i = 0; i < items.length; i++)
    for (const rest of orders([...items.slice(0, i), ...items.slice(i + 1)])) yield [items[i], ...rest];
}

// True when two photos show one face: turned the way they agree best, most of their stickers are
// of one tone.
function same(x, y) {
  const n = Math.round(Math.sqrt(x.length));
  let most = 0;
  for (let turn = 0; turn < 4; turn++) {
    let alike = 0;
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) {
        let rr = r, cc = c;
        for (let k = 0; k < turn; k++) [rr, cc] = [cc, n - 1 - rr];
        if (Math.sqrt(apart(tone(x[r * n + c]), tone(y[rr * n + cc]))) < SAME * 2) alike++;
      }
    most = Math.max(most, alike);
  }
  return most >= 0.8 * x.length;
}

// What share of a colour is red, green and blue, however bright it is.
const share3 = ([r, g, b]) => { const sum = r + g + b + 36; return [r / sum, g / sum, b / sum]; };

// Two kinds of one tone (pair: the photos whose middles they are) told apart. sorted: the stickers
// shared out among six kinds as sort gave them; between the two kinds that sharing is blind, but
// what both got together is right. Their stickers lie, by their shares of red, green and blue,
// along a line (the way they differ most); in every ring the half further along it is one kind,
// the other half the other, and each middle goes with the half on its side. sorted.kind is set
// so. Returns { kinds: the pair, mean: where along the line each lies, along(rgb): where a colour
// lies on it, doubts: [k, l] pairs of one ring, one of each kind, nearest on the line first }.
function paleSplit(faces, items, rings, sorted, pair, mid) {
  const [a, b] = pair, kind = sorted.kind;
  const members = items.flatMap((_item, k) => (kind[k] === a || kind[k] === b ? [k] : []));
  const points = [...members.map((k) => share3(faces[items[k][0]][items[k][1]])), share3(faces[a][mid]), share3(faces[b][mid])];
  const centre = [0, 1, 2].map((d) => points.reduce((s, p) => s + p[d], 0) / points.length);
  const cov = [0, 1, 2].map((i) => [0, 1, 2].map((j) => points.reduce((s, p) => s + (p[i] - centre[i]) * (p[j] - centre[j]), 0)));
  let axis = [1, 1, -2];
  for (let round = 0; round < 50; round++) {
    const next = cov.map((row) => row[0] * axis[0] + row[1] * axis[1] + row[2] * axis[2]);
    const len = Math.hypot(...next);
    if (!len) break;
    axis = next.map((v) => v / len);
  }
  const along = (rgb) => { const p = share3(rgb); return (p[0] - centre[0]) * axis[0] + (p[1] - centre[1]) * axis[1] + (p[2] - centre[2]) * axis[2]; };
  const [lo, hi] = along(faces[a][mid]) <= along(faces[b][mid]) ? [a, b] : [b, a];
  const at = new Map(members.map((k) => [k, along(faces[items[k][0]][items[k][1]])]));
  const doubts = [];
  for (const ring of rings.values()) {
    const own = ring.filter((k) => at.has(k)).sort((x, y) => at.get(x) - at.get(y));
    own.forEach((k, j) => { kind[k] = j < own.length / 2 ? lo : hi; });
    for (const k of own) for (const l of own) if (kind[k] === lo && kind[l] === hi) doubts.push([k, l, at.get(l) - at.get(k)]);
  }
  doubts.sort((x, y) => x[2] - y[2]);
  const mean = {};
  for (const g of pair) {
    const list = members.filter((k) => kind[k] === g).map((k) => at.get(k));
    mean[g] = list.reduce((s, v) => s + v, 0) / list.length;
  }
  return { kinds: [a, b], mean, along, doubts: doubts.slice(0, 12).map(([k, l]) => [k, l]) };
}

// faces: six lists of n² [r, g, b], one per photo, as faceColors gave them; burnt: its six lists
// of burnt-out colours, when there are any. Of a sticker with red, green or blue burnt out the
// picture shows the least there was of that colour: such a sticker counts as near to a kind as
// it would be with the amount more of one burnt-out colour that suits the kind best, so the stickers read whole take their
// kinds first and it gets one of the places left.
// Returns { ok: false, problem: 'centres', photos: [a, b] } when two photos of an odd size show
// the same middle colour, or { ok, faces: six lists of n² colour letters, doubts: the pairs of
// stickers most easily taken for each other, likeliest first, as { a: [photo, cell],
// b: [photo, cell], extra } }: two of one ring, as only those can change over and leave a cube.
// others: another reading, as { faces, doubts }, for when the first one makes no real cube.
export function nameColors(faces, burnt = null) {
  const size = faces[0].length, mid = size % 2 ? (size - 1) / 2 : -1;
  // Every sticker's tone; of a burnt-out one the tones it may have had, the one seen first.
  const all = faces.map((cells, f) => cells.map((c, i) => {
    const lost = burnt && burnt[f] ? burnt[f][i] : 0, list = [tone(c)];
    for (let ch = 0; ch < 3; ch++)
      if (lost >> ch & 1) for (const more of MORE) list.push(tone(c.map((v, k) => (k === ch ? v + more * (v + 12) : v))));
    return list;
  }));
  const tones = all.map((face) => face.map((list) => list[0]));
  const usual = Object.entries(USUAL).map(([letter, rgb]) => [letter, tone(rgb)]);
  const items = [];
  for (let f = 0; f < 6; f++) for (let i = 0; i < size; i++) if (i !== mid) items.push([f, i]);
  const of = ([f, i]) => tones[f][i];
  // Every photo's light has its own colour, which moves the tones of all its stickers alike: tint
  // is that move, taken off before a sticker is weighed against the kinds.
  let tint = faces.map(() => [0, 0]);
  // The tone of a sticker that lies nearest to a kind's, and how far from it that is.
  const near = ([f, i], m) => {
    let least = Infinity, at = null;
    for (const raw of all[f][i]) { const tn = [raw[0] - tint[f][0], raw[1] - tint[f][1]]; const d = apart(tn, m); if (d < least) { least = d; at = tn; } }
    return { d: least, at };
  };
  // Turning a cube moves a sticker only among the 24 that lie as it does on their faces: the four
  // places a quarter turn of its face takes it to, on each of the six. Of those 24 a cube has four
  // of every colour, so each such ring of stickers is shared out by itself.
  const side = Math.round(Math.sqrt(size)), rings = new Map(), ring = [];
  items.forEach(([, i], k) => {
    let r = Math.floor(i / side), c = i % side, least = i;
    for (let turn = 0; turn < 3; turn++) { [r, c] = [c, side - 1 - r]; least = Math.min(least, r * side + c); }
    if (!rings.has(least)) rings.set(least, []);
    rings.get(least).push(k);
    ring.push(least);
  });
  const room = [4, 4, 4, 4, 4, 4];
  // A cube in greys, or one with black stickers: the tone of a black sticker is mostly the noise of
  // the picture, and how bright it is tells it instead.
  const lights = faces.flat().map((c) => Math.max(...c) + 12).sort((a, b) => a - b);
  const blacks = lights.filter((v) => v < 0.35 * lights[lights.length >> 1]).length;
  if (colourKinds(faces.map((cells) => ({ ok: true, cells }))) <= 3 || blacks >= 0.7 * faces[0].length) {
    // Two readings: byLight tells muted colours apart too, so it comes first; the other is kept
    // for the case that the first makes no real cube.
    const old = byBrightness(faces, items, rings, ring, mid, usual);
    const fresh = byLight(faces, items, rings, ring, mid, usual, old.kind);
    return { ok: true, faces: fresh.faces, doubts: fresh.doubts, others: differ(fresh, old) };
  }

  // From six tones to six kinds: the stickers are shared out by how near each is to every kind's
  // tone, the tones are taken anew from what each kind got, until nothing changes hands.
  const sort = (start) => {
    let means = start, kind = null;
    tint = faces.map(() => [0, 0]);
    for (let round = 0; round < ROUNDS; round++) {
      const next = new Array(items.length);
      for (const members of rings.values())
        share(members.map((k) => means.map((m) => near(items[k], m).d)), room).forEach((g, j) => { next[members[j]] = g; });
      const settled = kind && next.every((g, k) => g === kind[k]);
      kind = next;
      if (settled) break;
      means = means.map((_m, g) => {
        const members = items.filter((_item, k) => kind[k] === g).map((item) => near(item, means[g]).at);
        if (mid >= 0) members.push([tones[g][mid][0] - tint[g][0], tones[g][mid][1] - tint[g][1]]);
        return members[0].map((_v, d) => members.reduce((s, m) => s + m[d], 0) / members.length);
      });
      // each photo's tint: the middle of how far its stickers' tones lie from their kinds', the
      // same for all the photos taken together, and never more than a light's colour moves a tone
      const moves = faces.map(() => [[], []]);
      items.forEach((item, k) => { const raw = near(item, means[kind[k]]).at, f = item[0]; for (let d = 0; d < 2; d++) moves[f][d].push(raw[d] + tint[f][d] - means[kind[k]][d]); });
      if (mid >= 0) for (let f = 0; f < 6; f++) for (let d = 0; d < 2; d++) moves[f][d].push(tones[f][mid][d] - means[f][d]);
      const middle = (list) => { const s = [...list].sort((x, y) => x - y), h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; };
      const moved = moves.map((m) => m.map(middle));
      for (let d = 0; d < 2; d++) { const avg = moved.reduce((s, v) => s + v[d], 0) / 6; moved.forEach((v) => { v[d] = Math.max(-TINT, Math.min(TINT, v[d] - avg)); }); }
      tint = moved;
    }
    return { means, kind, tint, total: items.reduce((s, item, k) => s + near(item, means[kind[k]]).d, 0) };
  };

  let sorted, pale = null;
  if (mid >= 0) {
    const centres = tones.map((face) => face[mid]);
    const pairs = [];
    for (let a = 0; a < 6; a++)
      for (let b = a + 1; b < 6; b++) pairs.push({ d: Math.sqrt(apart(centres[a], centres[b])), photos: [a, b] });
    pairs.sort((x, y) => x.d - y.d);
    // Two middles of one tone: mostly white and a yellow the light has washed out, which differ
    // in how bright they are and in a little blue more or less, not in tone. Of two such kinds
    // the stickers are told apart after the others, by that small difference (paleSplit).
    // Two pairs of them, or a pair as near as this to the same tone, are two photos of one face.
    if (pairs[0].d < SAME && (pairs[1].d < SAME || same(faces[pairs[0].photos[0]], faces[pairs[0].photos[1]])))
      return { ok: false, problem: 'centres', photos: pairs[0].photos };
    sorted = sort(centres);
    if (pairs[0].d < SAME) pale = paleSplit(faces, items, rings, sorted, pairs[0].photos, mid);
  } else {
    // No sticker of an even size says which colours there are. Two starts: the usual colours, and
    // six stickers each as far from the ones before as can be.
    const spread = [of(items[0])];
    while (spread.length < 6) {
      let best = null, most = -1;
      for (const item of items) {
        const d = Math.min(...spread.map((s) => apart(of(item), s)));
        if (d > most) { most = d; best = of(item); }
      }
      spread.push(best);
    }
    const a = sort(usual.map(([, tn]) => tn)), b = sort(spread);
    sorted = b.total < a.total ? b : a;
  }
  const { means, kind } = sorted;
  tint = sorted.tint;

  // Which kind is which colour: the naming that suits the usual colours best. The cube is the
  // same cube under any names; they only say how the 3D model is painted.
  let letters = null, least = Infinity;
  for (const order of orders(usual)) {
    let sum = 0;
    for (let g = 0; g < 6; g++) sum += apart(means[g], order[g][1]);
    if (sum < least) { least = sum; letters = order.map(([letter]) => letter); }
  }
  if (pale) {
    // The two kinds told apart by paleness are named by it too: of the two names they got, the
    // one whose usual colour lies further along the line goes to the kind further along it.
    const [a, b] = pale.kinds, at = (letter) => pale.along(USUAL[letter]);
    if ((at(letters[a]) > at(letters[b])) !== (pale.mean[a] > pale.mean[b])) [letters[a], letters[b]] = [letters[b], letters[a]];
  }

  const out = faces.map((_f, f) => new Array(size).fill(letters[f]));
  items.forEach(([f, i], k) => { out[f][i] = letters[kind[k]]; });
  const others = differ({ faces: out }, byLight(faces, items, rings, ring, mid, usual, kind));
  if (pale) return { ok: true, faces: out, others, doubts: pale.doubts.map(([k, l]) => ({ a: items[k], b: items[l], extra: 0 })), pale: [letters[pale.kinds[0]], letters[pale.kinds[1]]] };
  const far = items.map((item) => means.map((m) => near(item, m).d));
  return { ok: true, faces: out, others, doubts: closest(items, ring, kind, far) };
}

// nameColors for a cube whose tones tell three kinds or fewer apart: one in black, greys and white,
// or in a few colours and greys. How bright each sticker is tells the rest, as a third measure
// beside its tone. Every photo has its own light, so each photo's brightness is taken up or down
// by its own amount, found with the kinds: the middle of how much brighter its stickers are than
// the kinds they got. items, rings, ring, mid, usual: as nameColors has them.
function byBrightness(faces, items, rings, ring, mid, usual) {
  // the tone of a dark sticker weighs less: little of it is its own
  const seen = faces.map((cells) => cells.map((c) => {
    const most = Math.max(...c), sure = Math.min(1, most / 80);
    return [...tone(c).map((v) => v * sure), BRIGHT * Math.log(most + 12)];
  }));
  let off = new Float64Array(6);
  const at = ([f, i]) => { const p = seen[f][i]; return [p[0], p[1], p[2] - off[f]]; };
  // One sharing out from a start (on an even size: the six stickers furthest from each other, the
  // first given); of several starts, the one that ends tightest is kept.
  // Each photo's light, to begin with: how bright its stickers are in the middle, against the others'
  // (a face shows most of the colours, mixed).
  const start = new Float64Array(6);
  for (let f = 0; f < 6; f++) { const b = seen[f].map((p) => p[2]).sort((x, y) => x - y); start[f] = b[b.length >> 1]; }
  const level0 = start.reduce((s, v) => s + v, 0) / 6;
  for (let f = 0; f < 6; f++) start[f] -= level0;
  const attempt = (first, light) => {
  off = Float64Array.from(light);
  let means;
  if (mid >= 0) means = faces.map((_c, f) => at([f, mid]));
  else {
    means = [at(first)];
    while (means.length < 6) {
      let best = null, most = -1;
      for (const item of items) { const d = Math.min(...means.map((m) => apart(at(item), m))); if (d > most) { most = d; best = at(item); } }
      means.push(best);
    }
  }
  let kind = null;
  for (let round = 0; round < 3 * ROUNDS; round++) {
    const next = new Array(items.length);
    for (const members of rings.values())
      share(members.map((k) => means.map((m) => apart(at(items[k]), m))), [4, 4, 4, 4, 4, 4]).forEach((g, j) => { next[members[j]] = g; });
    const settled = kind && next.every((g, k) => g === kind[k]);
    kind = next;
    if (settled && round > 2) break;
    // Each photo's light: the shift near the last one that lays its stickers nearest the kinds (a
    // photo with many stickers of one colour does not pull it, as a middle of differences would).
    for (let f = 0; f < 6; f++) {
      let bestShift = off[f], lowest = Infinity;
      for (let shift = off[f] - SHIFT; shift <= off[f] + SHIFT + 1e-9; shift += SHIFT / 20) {
        let sum = 0;
        for (const p of seen[f]) {
          let near = Infinity;
          for (const m of means) { const d = (p[0] - m[0]) ** 2 + (p[1] - m[1]) ** 2 + (p[2] - shift - m[2]) ** 2; if (d < near) near = d; }
          sum += near;
        }
        if (sum < lowest) { lowest = sum; bestShift = shift; }
      }
      off[f] = bestShift;
    }
    const level = off.reduce((s, v) => s + v, 0) / 6;
    for (let f = 0; f < 6; f++) off[f] -= level;
    means = means.map((_m, g) => {
      const pts = items.filter((_item, k) => kind[k] === g).map(at);
      if (mid >= 0) pts.push(at([g, mid]));
      return [0, 1, 2].map((d) => pts.reduce((s, p) => s + p[d], 0) / pts.length);
    });
  }
  const cost = items.reduce((s, item, k) => s + apart(at(item), means[kind[k]]), 0);
  return { kind, means, off, cost };
  };
  const firsts = mid >= 0 ? [items[0]] : [];
  if (mid < 0) {
    const glow = (item) => seen[item[0]][item[1]][2];
    const order = items.slice().sort((a, b) => glow(a) - glow(b));
    for (const q of [0, 1, 0.5, 0.25, 0.75, 0.1]) firsts.push(order[Math.min(order.length - 1, Math.round(q * (order.length - 1)))]);
  }
  let won = null;
  for (const first of firsts)
    for (const light of [start, new Float64Array(6)]) { const got = attempt(first, light); if (!won || got.cost < won.cost) won = got; }
  const { kind, means } = won;
  off = won.off;
  const light = (rgb) => BRIGHT * Math.log(0.3 * rgb[0] + 0.59 * rgb[1] + 0.11 * rgb[2] + 12);
  return named(faces, items, ring, kind, means, at, usual.map(([letter, tn]) => [letter, [...tn, light(USUAL[letter])]]));
}

// The third way: a light is red, green and blue each made stronger or weaker by an amount, so in
// logarithms every photo moves all its stickers by one step, in colour and in brightness. That
// step is found with the kinds, for each photo, and what is left tells apart colours far too weak
// for the tones: a cream from a light grey, a lilac from a pink. Steps and kinds start from the
// middles as the photos show them, and once more from the reading had already (kind0); the start
// that ends tightest is kept. Returns what named does.
function byLight(faces, items, rings, ring, mid, usual, kind0) {
  const measure = (rgb) => {
    const [r, g, b] = rgb.map((v) => Math.log(Math.max(0, v) + LIGHT_BASE));
    return [r - g, g - b, LIGHT_BRIGHT * (r + g + b) / 3];
  };
  const seen = faces.map((cells) => cells.map(measure));
  const whole = mid >= 0 ? [...items, ...faces.map((_c, f) => [f, mid])] : items;
  const attempt = (means, kind) => {
    const step = faces.map(() => [0, 0, 0]);
    const at = ([f, i]) => seen[f][i].map((v, d) => v - step[f][d]);
    const suit = () => { // the steps and the kinds' middles, taken from who is of which kind
      const of = [...kind, 0, 1, 2, 3, 4, 5];
      for (let turn = 0; turn < 5; turn++) {
        means = [0, 1, 2, 3, 4, 5].map((g) => {
          const own = whole.filter((_item, k) => of[k] === g).map(at);
          return [0, 1, 2].map((d) => own.reduce((s, p) => s + p[d], 0) / own.length);
        });
        const left = faces.map(() => []);
        whole.forEach(([f, i], k) => left[f].push(seen[f][i].map((v, d) => v - means[of[k]][d])));
        for (let d = 0; d < 3; d++) {
          // the outermost stickers, wrongly shared out or in a glint, have no say; and a photo
          // is moved a little less than it asks for, or steps and middles could wander together
          left.forEach((list, f) => {
            const v = list.map((p) => p[d]).sort((a, b) => a - b), cut = Math.round(v.length / 9);
            const kept = v.slice(cut, v.length - cut);
            step[f][d] = 0.9 * kept.reduce((s, x) => s + x, 0) / kept.length;
          });
          const level = step.reduce((s, x) => s + x[d], 0) / 6;
          for (const x of step) x[d] -= level;
        }
      }
    };
    if (kind) suit();
    for (let round = 0; round < 3 * ROUNDS; round++) {
      const next = new Array(items.length);
      for (const members of rings.values())
        share(members.map((k) => { const p = at(items[k]); return means.map((m) => apart(p, m)); }), [4, 4, 4, 4, 4, 4])
          .forEach((g, j) => { next[members[j]] = g; });
      const settled = kind && next.every((g, k) => g === kind[k]);
      kind = next;
      if (settled) break;
      suit();
    }
    return { kind, means, at, cost: items.reduce((s, item, k) => s + apart(at(item), means[kind[k]]), 0) };
  };
  const starts = [];
  if (mid >= 0) starts.push(seen.map((face) => face[mid]));
  else {
    // no middles on an even size: six stickers each as far from the ones before as can be, first
    // one of the darkest, of the brightest, of those between
    const order = items.map(([f, i]) => seen[f][i]).sort((a, b) => a[2] - b[2]);
    for (const q of [0, 0.5, 1]) {
      const spread = [order[Math.round(q * (order.length - 1))]];
      while (spread.length < 6) {
        let best = null, most = -1;
        for (const p of order) { const d = Math.min(...spread.map((x) => apart(p, x))); if (d > most) { most = d; best = p; } }
        spread.push(best);
      }
      starts.push(spread);
    }
  }
  let won = attempt(null, Array.from(kind0));
  for (const start of starts) { const got = attempt(start, null); if (got.cost < won.cost) won = got; }
  return named(faces, items, ring, won.kind, won.means, won.at, usual.map(([letter]) => [letter, measure(USUAL[letter])]));
}

// The other reading in a list, or none when it says the same but for the names of the kinds.
function differ(first, other) {
  const as = new Map(), flat = other.faces.flat();
  const alike = first.faces.flat().every((c, i) => { if (!as.has(c)) as.set(c, flat[i]); return as.get(c) === flat[i]; });
  return alike ? [] : [{ faces: other.faces, doubts: other.doubts }];
}

// The kinds found by three measures, the last of them brightness, given their names and doubts as
// nameColors returns them. at: an item's measures; usual: [letter, measures], both sets of
// brightness taken about one middle.
function named(faces, items, ring, kind, means, at, usual) {
  const size = faces[0].length;
  const centre = (list) => list.reduce((s, p) => s + p[2], 0) / list.length;
  const shift = centre(means) - centre(usual.map(([, p]) => p));
  let letters = null, least = Infinity;
  for (const order of orders(usual)) {
    let sum = 0;
    for (let g = 0; g < 6; g++) { const u = order[g][1]; sum += apart(means[g], [u[0], u[1], u[2] + shift]); }
    if (sum < least) { least = sum; letters = order.map(([letter]) => letter); }
  }
  const out = faces.map((_f, f) => new Array(size).fill(letters[f]));
  items.forEach(([f, i], k) => { out[f][i] = letters[kind[k]]; });
  const far = items.map((item) => means.map((m) => apart(at(item), m)));
  return { ok: true, faces: out, kind, doubts: closest(items, ring, kind, far) };
}

// The eight pairs of stickers of one ring and two kinds that cost least to change over, the least
// first. far[k][g]: how far item k lies from kind g.
function closest(items, ring, kind, far) {
  const doubts = [];
  for (let k = 0; k < items.length; k++)
    for (let l = k + 1; l < items.length; l++) {
      if (kind[k] === kind[l] || ring[k] !== ring[l]) continue;
      const extra = far[k][kind[l]] + far[l][kind[k]] - far[k][kind[k]] - far[l][kind[l]];
      if (doubts.length === 8 && extra >= doubts[7].extra) continue;
      let at = doubts.length;
      while (at > 0 && doubts[at - 1].extra > extra) at--;
      doubts.splice(at, 0, { a: items[k], b: items[l], extra });
      if (doubts.length > 8) doubts.pop();
    }
  return doubts;
}

// The colours the photos show, one per letter, for drawing the cube as it looks instead of in the
// usual colours. cells: per photo the colours faceColors measured (its `shown` ones); faces: per photo the letters
// nameColors gave. Each letter takes the middle of what its squares measured. The light's colour is
// taken out with the brightest colour when it is near grey (most often the white stickers), then the whole is brightened so that the brightest colour comes near white. Null when a letter is missing or two letters
// would look too much alike: then the usual colours stay.
export const SEEN_APART = 40;
const SEEN_LIFT = 1.6;
const SEEN_GREY = 0.35;
export function seenColors(cells, faces) {
  const sum = (c) => c[0] + c[1] + c[2];
  const mid = (v) => v.slice().sort((a, b) => a - b)[v.length >> 1];
  const items = [];
  faces.forEach((face, p) => face.forEach((letter, i) => {
    const c = cells[p] && cells[p][i];
    if (letter && c && c.every(Number.isFinite)) items.push({ p, letter, c });
  }));
  const letters = [...new Set(items.map((x) => x.letter))];
  if (letters.length < 2) return null;
  // Each photo has a light of its own: it is brought to the others' first, each photo's stickers
  // set against the middle of their letters over all photos, twice.
  const lit = faces.map(() => 1);
  let raw;
  for (let round = 0; round < 3; round++) {
    raw = Object.fromEntries(letters.map((l) => {
      const own = items.filter((x) => x.letter === l);
      return [l, [0, 1, 2].map((k) => Math.max(0, mid(own.map((x) => x.c[k] * lit[x.p]))))];
    }));
    if (round === 2) break;
    faces.forEach((_f, p) => {
      const ratios = items.filter((x) => x.p === p && sum(x.c) > 30).map((x) => sum(raw[x.letter]) / sum(x.c));
      if (ratios.length) lit[p] = mid(ratios);
    });
  }
  const spread = (c) => (Math.max(...c) - Math.min(...c)) / (Math.max(...c) || 1);
  const brightest = raw[letters.reduce((a, b) => (sum(raw[b]) > sum(raw[a]) ? b : a))];
  const ref = spread(brightest) <= SEEN_GREY ? brightest : [1, 1, 1], most = Math.max(...ref);
  // A light only tints: a colour the plainest one barely has is not lifted more than SEEN_LIFT times.
  const balance = ref.map((v) => (most > 0 ? Math.min(most / Math.max(v, 1), SEEN_LIFT) : 1));
  const even = Object.fromEntries(letters.map((l) => [l, raw[l].map((v, k) => v * balance[k])]));
  const top = Math.max(...letters.flatMap((l) => even[l]));
  if (!(top > 0)) return null;
  const gain = Math.min(240 / top, 3);
  const out = {};
  for (const l of letters) out[l] = even[l].map((v) => Math.min(255, Math.round(v * gain)));
  for (let a = 0; a < letters.length; a++)
    for (let b = a + 1; b < letters.length; b++) {
      const x = out[letters[a]], y = out[letters[b]];
      if (Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) < SEEN_APART) return null;
    }
  return Object.fromEntries(letters.map((l) => [l, (out[l][0] << 16) | (out[l][1] << 8) | out[l][2]]));
}
