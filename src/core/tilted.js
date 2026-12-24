// The faces of a cube held in the hand: seen from a corner, two or three in one photo, a finger over
// a tile or a corner cut off by the frame. findPictureFace (picture.js) looks for an upright square;
// here nothing is known about how a face lies, so the lines are looked for first:
//
//   1. a gap between two tiles is a dark valley, lighter on both sides. How deep each point lies in
//      such a valley is measured for lines running every way (valleys), and the straight lines most
//      points lie on are listed (lines);
//   2. two lines one way and two the other way fix where all eight lines of a face would run, as
//      three equal steps in perspective. Every such four are tried, and the eight lines they ask
//      for are looked up piece by piece (24 pieces, three a line);
//   3. the best are set finer, and faces that lie over each other are sorted out.
//
// An image is { data (RGBA bytes), width, height }, as a canvas gives it.
import { shrink, lightOf, squareTo, bands, faceFits } from './quad.js';

const SIDE = 450;      // the longer side of the photo the lines are looked for in
const WAYS = 24;       // the ways a line can run that are measured, 7.5 degrees apart…
const FINE = WAYS * 4; // …and those a line is told apart by
const DEEP = 40;       // a valley darker than its sides by this much counts as fully there
const PAD = 8;         // points at the rim of the photo where a valley cannot be measured
// How well the 24 pieces are seen. Of the photos measured, faces have 0.71 and more, the best grid
// where there is none (lines of two faces taken together, a cube behind fingers) up to 0.65.
export const SURE = 0.7;
const FLAT = 0.62;    // a face seen flatter than about one to three is left alone: its tiles are slivers
const SMALL = 0.16;   // a face takes up this share of the photo's longer side: smaller, it is a pattern inside a tile
const GUESS = 0.5;     // worth showing as a first guess, not worth reading

// The light of a photo, at most SIDE points long: { L, w, h, k (points of the photo for one here) }.
function lightAt(image) {
  const long = Math.max(image.width, image.height);
  // By a whole factor first, so that no point is left out, then the rest of the way between points.
  const most = Math.floor(long / Math.max(1, Math.floor(long / SIDE)));
  const s = shrink(image, most), l = lightOf(s);
  const by = Math.max(1, Math.max(s.width, s.height) / SIDE);
  if (by === 1) return { L: l, w: s.width, h: s.height, k: s.k };
  const w = Math.floor(s.width / by), h = Math.floor(s.height / by), L = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const py = Math.min(s.height - 1, (y + 0.5) * by - 0.5), ya = Math.floor(py), yb = Math.min(s.height - 1, ya + 1), fy = py - ya;
    for (let x = 0; x < w; x++) {
      const px = Math.min(s.width - 1, (x + 0.5) * by - 0.5), xa = Math.floor(px), xb = Math.min(s.width - 1, xa + 1), fx = px - xa;
      L[y * w + x] = (l[ya * s.width + xa] * (1 - fx) + l[ya * s.width + xb] * fx) * (1 - fy) + (l[yb * s.width + xa] * (1 - fx) + l[yb * s.width + xb] * fx) * fy;
    }
  }
  return { L, w, h, k: s.k * by };
}

// Per way a line can run: how deep each point lies in a dark valley running that way, 0 to 1. Both
// sides have to be lighter: the edge of a dark thing is not a valley.
function valleys({ L, w, h }) {
  const out = [];
  for (let o = 0; o < WAYS; o++) {
    const a = (o * Math.PI) / WAYS, sin = Math.sin(a), cos = Math.cos(a);
    const m = new Float32Array(w * h);
    // Three points along the line, at the point itself and at two distances to either side.
    const at = (d) => [0, 1, -1].map((t) => Math.round(cos * d + sin * t) * w + Math.round(-sin * d + cos * t));
    const [m0, m1, m2] = at(0), sides = [3, 5].map((d) => [...at(d), ...at(-d)]);
    for (let y = PAD - 1; y <= h - PAD; y++)
      for (let x = PAD - 1; x <= w - PAD; x++) {
        const i = y * w + x, here = L[i + m0] + L[i + m1] + L[i + m2];
        let best = 0;
        for (const s of sides) {
          const one = L[i + s[0]] + L[i + s[1]] + L[i + s[2]] - here;
          if (one <= best) continue;
          const other = L[i + s[3]] + L[i + s[4]] + L[i + s[5]] - here;
          best = Math.max(best, Math.min(one, other));
        }
        m[i] = Math.min(best / 3, DEEP) / DEEP;
      }
    out.push(m);
  }
  return out;
}

// The straight lines most valleys lie on: [{ t (which way it runs, of FINE), s, c, r }], the points
// of a line being those where c·y − s·x = r.
function linesIn(V, w, h, most = 60) {
  const reach = Math.ceil(Math.hypot(w, h)) + 2, N = reach * 2, votes = new Float32Array(FINE * N);
  const way = [...Array(FINE)].map((_, t) => ({ s: Math.sin((t * Math.PI) / FINE), c: Math.cos((t * Math.PI) / FINE) }));
  for (let o = 0; o < WAYS; o++) {
    const m = V[o], next = V[(o + 1) % WAYS], last = V[(o + WAYS - 1) % WAYS];
    for (let y = 0, i = 0; y < h; y++)
      for (let x = 0; x < w; x++, i++) {
        const v = m[i];
        if (v < 0.35 || next[i] > v || last[i] > v) continue;
        for (let d = -3; d <= 3; d++) {
          const t = (o * 4 + d + FINE) % FINE;
          votes[t * N + Math.round(way[t].c * y - way[t].s * x) + reach] += v;
        }
      }
  }
  const list = [];
  for (let t = 0; t < FINE; t++)
    for (let r = 1; r < N - 1; r++) {
      const v = votes[t * N + r] + 0.5 * (votes[t * N + r - 1] + votes[t * N + r + 1]);
      if (v > 25) list.push([v, t, r - reach]);
    }
  list.sort((a, b) => b[0] - a[0]);
  const out = [];
  for (const [, t, r] of list) {
    const known = out.some((o) => {
      const d = Math.abs(o.t - t), round = d > FINE / 2;
      return Math.min(d, FINE - d) <= 5 && Math.abs((round ? -o.r : o.r) - r) < 5;
    });
    if (known) continue;
    out.push({ t, r, ...way[t] });
    if (out.length === most) break;
  }
  return out;
}

const meet = (p, q) => {
  const den = q.s * p.c - p.s * q.c;
  return [(p.r * q.c - q.r * p.c) / den, (p.r * q.s - q.r * p.s) / den];
};
const long = ([ax, ay], [bx, by]) => Math.hypot(bx - ax, by - ay);

// Whether four corners can be a square as a camera sees it: opposite sides not too unlike, and not
// seen so flat that its tiles could not be read.
function likeSquare(q, least) {
  if (!faceFits(q, least)) return false;
  const [a, b, c, d] = q.map((p, i) => long(p, q[(i + 1) % 4]));
  if (Math.max(a, c) > Math.min(a, c) * 1.7 || Math.max(b, d) > Math.min(b, d) * 1.7) return false;
  if (Math.max(a + c, b + d) > Math.min(a + c, b + d) * 3.2) return false;
  // How flat it is seen: its narrowest width against its widest (r) gives 2r / (1 + r²).
  const area = Math.abs((q[2][0] - q[0][0]) * (q[3][1] - q[1][1]) - (q[3][0] - q[1][0]) * (q[2][1] - q[0][1])) / 2;
  return (2 * area) / (((a + c) / 2) ** 2 + ((b + d) / 2) ** 2) > FLAT;
}

// The 24 pieces of the grid's lines.
const PIECES = [0, 1, 2, 3].flatMap((i) => [1, 0].flatMap((upright) => [1, 0, 2].map((j) => ({ i, j, upright }))));

// How well each piece is seen, 0 to 1 (NaN: outside the photo). reach: how far beside its place a
// line is still taken for it.
function pieces({ V, w, h }, quad, reach) {
  const to = squareTo(quad), out = [];
  for (const { i, j, upright } of PIECES) {
    const u = i / 3, from = (j + 0.12) / 3, till = (j + 0.88) / 3;
    const [ax, ay] = upright ? to(u, from) : to(from, u), [bx, by] = upright ? to(u, till) : to(till, u);
    let a = Math.atan2(by - ay, bx - ax);
    if (a < 0) a += Math.PI;
    const m = V[Math.round((a / Math.PI) * WAYS) % WAYS], nx = -Math.sin(a), ny = Math.cos(a);
    let seen = 0, points = 0;
    for (let k = 0; k < 8; k++) {
      const x = ax + ((bx - ax) * k) / 7, y = ay + ((by - ay) * k) / 7;
      if (x < PAD || y < PAD || x > w - PAD - 1 || y > h - PAD - 1) continue;
      let best = 0;
      for (let d = -reach; d <= reach; d++) best = Math.max(best, m[Math.round(y + ny * d) * w + Math.round(x + nx * d)]);
      seen += best;
      points++;
    }
    out.push(points >= 4 ? seen / points : NaN);
  }
  return out;
}
// A first look at a grid, before its pieces are measured one by one: ten points on each of its lines,
// those between the tiles first, in the valleys made three points wide. Most places fall out here.
function maybe({ wide, w, h }, to) {
  let sum = 0, n = 0;
  for (let l = 0; l < 8; l++) {
    const u = LINE_AT[l >> 1] / 3, upright = l & 1;
    const [ax, ay] = upright ? to(u, 0.05) : to(0.05, u), [bx, by] = upright ? to(u, 0.95) : to(0.95, u);
    const dx = (bx - ax) / 9, dy = (by - ay) / 9;
    const m = wide[Math.round((Math.atan2(dy, dx) / Math.PI + 1) * WAYS) % WAYS];
    for (let k = 0; k < 10; k++) {
      const x = Math.round(ax + dx * k), y = Math.round(ay + dy * k);
      if (x < PAD || y < PAD || x >= w - PAD || y >= h - PAD) continue;
      sum += m[y * w + x];
      n++;
    }
    if ((l === 1 || l === 3 || l === 5) && sum < n * (l === 1 ? 0.35 : 0.45)) return false;
  }
  return sum >= n * GUESS;
}
const LINE_AT = [1, 2, 0, 3];

// All pieces taken together. A third of them may lie outside the photo; each that does makes the rest tell a little less.
function together(seen) {
  let sum = 0, n = 0;
  for (const v of seen) if (!Number.isNaN(v)) { sum += v; n++; }
  return n >= 16 ? (sum / n) * (1 - (24 - n) * 0.015) : 0;
}

// Whether what is not seen can be a finger or a cut corner. A grid laid over two faces of a cube, or
// one tile beside its place, misses a whole row of tiles at once: the four pieces across it. It also
// misses whole outer lines: one may be lost against a dark background, two tell against it.
const ROWS = [0, 1].flatMap((upright) => [0, 1, 2].map((j) => PIECES.flatMap((p, n) => (p.upright === upright && p.j === j ? [n] : []))));
const RIMS = [0, 1].flatMap((upright) => [0, 3].map((i) => PIECES.flatMap((p, n) => (p.upright === upright && p.i === i ? [n] : []))));
// A line between the tiles shows somewhere along it, however dark its neighbours: two rows of tiles
// taken for three put their lines across the middle of tiles, where there is nothing.
const INNER = [0, 1].flatMap((upright) => [1, 2].map((i) => PIECES.flatMap((p, n) => (p.upright === upright && p.i === i ? [n] : []))));
function judged(seen) {
  const dark = (list) => { const v = list.map((n) => seen[n]).filter((x) => !Number.isNaN(x)); return v.length > 1 && v.reduce((a, b) => a + b, 0) < v.length * 0.3; };
  const nowhere = (list) => list.some((n) => !Number.isNaN(seen[n])) && !list.some((n) => seen[n] >= 0.5);
  return ROWS.some(dark) || INNER.some(nowhere) ? 0 : together(seen) * (RIMS.filter(dark).length < 2 ? 1 : 0.9);
}

// The corners moved one by one while the lines are seen better; none further than most from where it was.
function finer(photo, quad, steps, most) {
  let q = quad;
  const eight = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]];
  // Between two points the valley is read as it is at the nearest: the mean of a few places near by has no steps.
  const worth = (c) => {
    let sum = 0;
    for (const [dx, dy] of [[0, 0], [0.35, 0.35], [-0.35, 0.35], [0.35, -0.35], [-0.35, -0.35]]) sum += together(pieces(photo, c.map(([x, y]) => [x + dx, y + dy]), 0));
    return sum / 5;
  };
  let got = worth(q);
  for (const step of steps)
    for (let round = 0, moved = true; moved && round < 10; round++) {
      moved = false;
      for (let i = 0; i < 4; i++)
        for (const [dx, dy] of eight) {
          const p = [q[i][0] + dx * step, q[i][1] + dy * step];
          if (long(p, quad[i]) > most) continue;
          const trial = q.map((old, n) => (n === i ? p : old));
          if (!likeSquare(trial, 0)) continue;
          const v = worth(trial);
          if (v > got + 1e-5) { q = trial; got = v; moved = true; }
        }
    }
  return { q, score: judged(pieces(photo, q, 1)) };
}

// Valleys made wider, for the first look: each point the deepest of the nine round it.
function widened(V, w, h) {
  const across = new Float32Array(w * h);
  return V.map((m) => {
    const out = new Float32Array(w * h);
    for (let i = 1; i < w * h - 1; i++) across[i] = Math.max(m[i - 1], m[i], m[i + 1]);
    for (let i = w; i < w * h - w; i++) out[i] = Math.max(across[i - w], across[i], across[i + w]);
    return out;
  });
}

const middle = (q) => squareTo(q)(0.5, 0.5);
const width = (q) => q.reduce((s, p, i) => s + long(p, q[(i + 1) % 4]), 0) / 4;
const within = ([x, y], q) => q.every(([ax, ay], i) => { const [bx, by] = q[(i + 1) % 4]; return (bx - ax) * (y - ay) - (by - ay) * (x - ax) >= 0; });
// The share of the smaller of two faces that lies over the other.
export function overlap(p, q) {
  if (width(p) > width(q)) [p, q] = [q, p];
  const to = squareTo(p);
  let n = 0;
  for (let i = 0; i < 64; i++) if (within(to(((i % 8) + 0.5) / 8, ((i >> 3) + 0.5) / 8), q)) n++;
  return n / 64;
}
// The corners named from the one that looks top left: the side nearest to level, on top.
export function uprightFrom(q) {
  let best = 0, least = Infinity;
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = q[i], [bx, by] = q[(i + 1) % 4], [cx, cy] = q[(i + 2) % 4], [dx, dy] = q[(i + 3) % 4];
    const lean = Math.abs(Math.atan2(by - ay + cy - dy, bx - ax + cx - dx));
    if (lean < least - 1e-6) { least = lean; best = i; }
  }
  return [0, 1, 2, 3].map((i) => q[(best + i) % 4]);
}

function lookAt(image) {
  const s = lightAt(image);
  return { ...s, V: valleys(s) };
}
const inPhoto = (photo, q) => q.map(([x, y]) => [(x + 0.5) * photo.k, (y + 0.5) * photo.k]);
const inLight = (photo, q) => q.map(([x, y]) => [x / photo.k - 0.5, y / photo.k - 0.5]);
function faceAt(photo, q, score) {
  const [cols, rows] = bands(photo.L, photo.w, photo.h, q, 1);
  return { corners: inPhoto(photo, q), score, whole: false, tilted: true, cols, rows };
}

// The faces seen in a photo, however they lie, the best seen first: { faces, guess }. A face is as
// findPictureFace gives it. guess: the best grid when no face is sure, to begin with when its
// corners are set by hand; null when nothing looks like one.
export function findFaces(image) {
  const seenAt = lookAt(image), { V, w, h } = seenAt, photo = { ...seenAt, wide: widened(V, w, h) }, found = linesIn(V, w, h), least = Math.min(w, h) * 0.07, small = Math.max(w, h) * SMALL;
  const near = ([x, y], by) => x > -by && y > -by && x < w + by && y < h + by;
  const apart = (a, b) => { const d = Math.abs(a.t - b.t); return Math.min(d, FINE - d); };
  const pairs = [];
  for (let i = 0; i < found.length; i++) for (let j = i + 1; j < found.length; j++) if (apart(found[i], found[j]) <= 12) pairs.push([found[i], found[j]]);
  // Which two of the four lines of one way a pair may be.
  const which = [[1, 2], [0, 1], [2, 3], [0, 3]];
  let list = [];
  for (let a = 0; a < pairs.length; a++)
    for (let b = a + 1; b < pairs.length; b++) {
      const [p1, p2] = pairs[a], [q1, q2] = pairs[b];
      if (apart(p1, q1) < 14 || apart(p2, q2) < 14) continue;
      let c = [meet(p1, q1), meet(p2, q1), meet(p2, q2), meet(p1, q2)];
      if (!c.every((p) => near(p, Math.min(w, h) * 0.2))) continue;
      if ((c[1][0] - c[0][0]) * (c[2][1] - c[1][1]) - (c[1][1] - c[0][1]) * (c[2][0] - c[1][0]) < 0) c = [c[0], c[3], c[2], c[1]];
      if (!faceFits(c, least)) continue;
      const to = squareTo(c);
      for (const [i1, i2] of which)
        for (const [j1, j2] of which) {
          const g = (u, v) => to((u * 3 - i1) / (i2 - i1), (v * 3 - j1) / (j2 - j1));
          const q = [g(0, 0), g(1, 0), g(1, 1), g(0, 1)];
          if (!q.every((p) => near(p, Math.min(w, h) * 0.2)) || !likeSquare(q, least * 3) || width(q) < small) continue;
          if (!maybe(photo, squareTo(q))) continue;
          const seen = pieces(photo, q, 1), score = judged(seen);
          if (score > GUESS) list.push({ score, q, mid: middle(q), size: width(q) });
        }
    }
  list.sort((a, b) => b.score - a.score);
  const kept = [];
  for (const c of list) {
    if (kept.some((o) => long(o.mid, c.mid) < c.size * 0.08 && Math.abs(o.size - c.size) < c.size * 0.12)) continue;
    kept.push(c);
    if (kept.length === 14) break;
  }
  list = kept.map((c) => ({ ...c, ...finer(photo, c.q, [2, 1, 0.5], c.size * 0.08) })).sort((a, b) => b.score - a.score);
  // Two faces of a cube share an edge at most: one lying over a better one is made of its lines. A
  // single tile with a picture of bars on it can look like a face too: the wider one is the cube's.
  const sure = list.filter((c) => c.score >= SURE);
  const faces = [];
  for (const c of sure) {
    if (sure.some((o) => o.size > c.size * 1.5 && overlap(o.q, c.q) > 0.5)) continue;
    if (!faces.some((o) => overlap(o.q, c.q) > 0.08)) faces.push(c);
  }
  const face = (c) => faceAt(photo, uprightFrom(c.q), c.score);
  return { faces: faces.map(face), guess: faces.length || !(list[0]?.score > GUESS) ? null : face(list[0]) };
}

// A face whose corners were set by hand, moved onto the lines near by: a hand is a few points off.
// The corners as given when no grid is seen there.
export function settled(image, corners) {
  const photo = lookAt(image), quad = inLight(photo, corners), most = width(quad) * 0.05;
  const first = finer(photo, quad, [most / 2, most / 4, 1, 0.5], most);
  return first.score >= SURE * 0.85 ? { ...faceAt(photo, first.q, first.score), marked: true } : null;
}
