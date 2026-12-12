// Reads the colours of a cube's stickers from photos, with no AI: any plain cube, 2x2 to 15x15.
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

const GRID = 11;   // points looked at per sticker, across and down
const INNER = 0.3; // they lie within this share of the sticker's size on each side of its middle
const BURNT = 250; // a point with red, green or blue at this or over it is burnt out by the light
const MORE = [0.1, 0.2, 0.35, 0.5, 0.75, 1, 1.5, 2, 3, 5, 8]; // how much more of a burnt-out colour there may have been, as shares of what is left of it
const GAP = [0.3, 0.7]; // the body between two stickers is looked for along this share of the way from one to the next
const ODD = 0.6;   // what was found narrower than this share of the step between stickers is no sticker
const OVER = 1.15; // nor what is wider than this share of it
const SAME = 0.07; // two middle stickers closer than this in tone are one colour
const ROUNDS = 8;  // times the kinds are shared out anew before they are taken as they stand

// The colours as a camera usually gives them, for naming the kinds found.
const USUAL = { W: [232, 232, 228], Y: [232, 200, 40], R: [190, 32, 40], O: [240, 112, 28], G: [28, 160, 80], B: [24, 84, 184] };

// image: { data (RGBA bytes), width, height }; found: what findFace (or findStickers) gave for it;
// n: how many stickers the face has along a side (when not given: as many as were found).
// What was found may have more rows or columns than the face has, something beside the cube having
// been taken for stickers: the n by n with most stickers in it is the face then. With fewer rows
// or columns than n the face is not read.
// Returns { ok: false } or { ok, n, cells: n² [r, g, b] row by row (the sticker's colour less the
// grey found on the body beside it), burnt: for each of them which of red (1), green (2) and
// blue (4) the light burnt out all over the sticker, added up, so that there was more of them
// than the picture says (0: none; a sticker burnt out in all three is white and counts as none),
// guessed: stickers the finder
// had not seen, or had taken something else for, and that were read at their place in the rows and
// columns }.
export function faceColors(image, found, n) {
  if (!found || !found.ok) return { ok: false };
  const a = found.angle * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a);
  let seen = found.cells.map((row) => row.map((c) => (Number.isFinite(c.x) && Number.isFinite(c.y)
    ? { u: c.x * cos + c.y * sin, v: -c.x * sin + c.y * cos, w: c.bw, h: c.bh } : null)));
  const size = n || seen.length;
  if (seen.length < size || seen[0].length < size) return { ok: false };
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
  const [stepU, stepV] = rough.map(stepOf);
  if (!(stepU > 0 && stepV > 0)) return { ok: false };
  const odd = (c) => c.w < ODD * stepU || c.h < ODD * stepV || c.w > OVER * stepU || c.h > OVER * stepV;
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
  for (const row of seen) row.forEach((c, i) => { if (c && odd(c)) row[i] = null; });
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
  const cells = [], burnt = [];
  let guessed = 0;
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++) {
      const at = seen[r][c] || { u: us[c], v: vs[r], w, h };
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
        const way = dc ? between(at.u, at.v, us[c + dc], at.v, 0.15 * ch) : between(at.u, at.v, at.u, vs[r + dr], 0.15 * cw);
        if (!(way[0] < total)) continue; // nothing darker than the sticker lies that way
        grey += way[1]; sides++;
      }
      grey = sides ? Math.min(grey / sides, ...color) : 0;
      cells.push(color.map((v) => v - grey));
    }
  return { ok: true, n: size, cells, burnt, guessed };
}

// How many stickers along a side the photographed cube has. found: what findFace gave for each
// photo. What most photos show is taken; of two sizes seen equally often the likely one (the cube
// on screen), else the bigger: a row is lost more easily than one too many is seen.
// Returns 0 when no photo showed a face of 2 to 15.
export function sideOf(found, likely = 0) {
  const seen = {};
  for (const f of found) {
    const n = f && f.ok ? Math.max(f.rows, f.cols) : 0;
    if (n >= 2 && n <= 15) seen[n] = (seen[n] || 0) + 1;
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
  // The tone of a sticker that lies nearest to a kind's, and how far from it that is.
  const near = ([f, i], m) => {
    let least = Infinity, at = null;
    for (const tn of all[f][i]) { const d = apart(tn, m); if (d < least) { least = d; at = tn; } }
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

  // From six tones to six kinds: the stickers are shared out by how near each is to every kind's
  // tone, the tones are taken anew from what each kind got, until nothing changes hands.
  const sort = (start) => {
    let means = start, kind = null;
    for (let round = 0; round < ROUNDS; round++) {
      const next = new Array(items.length);
      for (const members of rings.values())
        share(members.map((k) => means.map((m) => near(items[k], m).d)), room).forEach((g, j) => { next[members[j]] = g; });
      const settled = kind && next.every((g, k) => g === kind[k]);
      kind = next;
      if (settled) break;
      means = means.map((_m, g) => {
        const members = items.filter((_item, k) => kind[k] === g).map((item) => near(item, means[g]).at);
        if (mid >= 0) members.push(tones[g][mid]);
        return members[0].map((_v, d) => members.reduce((s, m) => s + m[d], 0) / members.length);
      });
    }
    return { means, kind, total: items.reduce((s, item, k) => s + near(item, means[kind[k]]).d, 0) };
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
  if (pale) return { ok: true, faces: out, doubts: pale.doubts.map(([k, l]) => ({ a: items[k], b: items[l], extra: 0 })), pale: [letters[pale.kinds[0]], letters[pale.kinds[1]]] };
  const far = items.map((item) => means.map((m) => near(item, m).d));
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
  return { ok: true, faces: out, doubts };
}
