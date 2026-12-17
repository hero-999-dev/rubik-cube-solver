// More photos than the puzzle has faces: which of them show the same face, so that one photo can
// be kept for each. Two photos of a face differ by the light and by how the puzzle was turned in
// the hand, so a face is compared with another one turned every way it can lie.

// How far two colours are apart, the light left out as far as it goes: red, green and blue as
// shares of their sum, and a little of how bright they are. Stickers of two colours are 0.15 and
// more apart, a sticker in two photos mostly under 0.05.
export function colourGap(a, b) {
  const sa = a[0] + a[1] + a[2] + 1, sb = b[0] + b[1] + b[2] + 1;
  return Math.hypot(a[0] / sa - b[0] / sb, a[1] / sa - b[1] / sb, a[2] / sa - b[2] / sb) + Math.abs(sa - sb) / 765 * 0.12;
}
const APART = 0.1;   // two readings of a sticker are of one colour under this
const WRONG = 0.12;  // the share of the stickers of a face that may be read wrongly in one of two photos

// The four ways a square face of n by n cells (row by row) can lie: for each way, where every cell comes from.
export function squareTurns(n) {
  const quarter = Array.from({ length: n * n }, (_, i) => ((n - 1 - (i % n)) * n + ((i / n) | 0)));
  const ways = [quarter.map((_, i) => i)];
  for (let q = 1; q < 4; q++) ways.push(ways[q - 1].map((from) => quarter[from]));
  return ways;
}

// The ways a face of any shape can lie turned on itself, from where its stickers are (their middle
// points, [x, y]): for each way, where every sticker comes from. The face as it lies is always one.
export function slotTurns(points) {
  const n = points.length, same = [points.map((_, i) => i)];
  if (n < 2) return same;
  const cx = points.reduce((s, p) => s + p[0], 0) / n, cy = points.reduce((s, p) => s + p[1], 0) / n;
  let near = Infinity;
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) near = Math.min(near, Math.hypot(points[i][0] - points[j][0], points[i][1] - points[j][1]));
  const reach = near * 0.2, seen = new Set([same[0].join()]);
  for (const parts of [2, 3, 4, 5, 6])
    for (let k = 1; k < parts; k++) {
      const a = (2 * Math.PI * k) / parts, cos = Math.cos(a), sin = Math.sin(a);
      const way = [], taken = new Set();
      for (const [x, y] of points) {
        const px = cx + (x - cx) * cos - (y - cy) * sin, py = cy + (x - cx) * sin + (y - cy) * cos;
        const at = points.findIndex(([qx, qy], i) => !taken.has(i) && Math.hypot(qx - px, qy - py) <= reach);
        if (at < 0) break;
        taken.add(at);
        way.push(at);
      }
      if (way.length === n && !seen.has(way.join())) { seen.add(way.join()); same.push(way); }
    }
  return same;
}

// Whether two lists of colours ([r, g, b], null where nothing was seen) are one face, lying one of
// the ways given. Nearly all the stickers seen in both must be of one colour, and most must be seen in both.
export function sameFace(a, b, ways) {
  if (a.length !== b.length) return false;
  return ways.some((way) => {
    let both = 0, off = 0;
    for (let i = 0; i < a.length; i++) {
      const x = a[i], y = b[way[i]];
      if (!x || !y) continue;
      both++;
      if (colourGap(x, y) > APART) off++;
    }
    return both >= a.length * 0.6 && off <= Math.floor(both * WRONG);
  });
}

// How alike two pictures are: tiles (lists of numbers, all as long) taken as one row of numbers
// each, the mean taken off, and the cosine between them (1: the same picture, about 0: two pictures).
export function alike(a, b) {
  let ma = 0, mb = 0, n = 0;
  for (let t = 0; t < a.length; t++) for (let i = 0; i < a[t].length; i++) { ma += a[t][i]; mb += b[t][i]; n++; }
  ma /= n; mb /= n;
  let ab = 0, aa = 0, bb = 0;
  for (let t = 0; t < a.length; t++)
    for (let i = 0; i < a[t].length; i++) {
      const x = a[t][i] - ma, y = b[t][i] - mb;
      ab += x * y; aa += x * x; bb += y * y;
    }
  return aa > 0 && bb > 0 ? ab / Math.sqrt(aa * bb) : 0;
}

// The items that are the same, put together: lists of their numbers, each list in rising order
// and the lists by their first. same(a, b): whether two items are one.
export function groupsOf(items, same) {
  const head = items.map((_, i) => i);
  const top = (i) => { while (head[i] !== i) i = head[i] = head[head[i]]; return i; };
  for (let i = 0; i < items.length; i++)
    for (let j = i + 1; j < items.length; j++)
      if (top(i) !== top(j) && same(items[i], items[j])) head[top(j)] = top(i);
  const groups = new Map();
  items.forEach((_, i) => { const k = top(i); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(i); });
  return [...groups.values()];
}

// A square face of tiles lying each of the four ways: its tiles in their new places, each turned as
// far (turn: one tile a quarter turn clockwise).
export function tilesTurned(tiles, turn) {
  return squareTurns(Math.round(Math.sqrt(tiles.length))).map((way, q) => way.map((from) => {
    let tile = tiles[from];
    for (let k = 0; k < q; k++) tile = turn(tile);
    return tile;
  }));
}
// Whether two faces cut into tiles show one picture, the second lying any of the four ways.
// turned: tilesTurned of the first; both faces levelled (below) with all the others. Two photos of a
// face are then 0.85 and more alike, two faces of a cube under 0.5.
export const ONE_PICTURE = 0.6;
export const samePicture = (turned, tiles) => turned.some((way) => alike(way, tiles) > ONE_PICTURE);

// Faces whose tiles all look much alike (digits on paper: a seven-bar 8 and a 0 differ by one bar)
// are told apart by what is left of a tile when the tile they have in common is taken off. Each
// face is first brought to one light (mean 0, spread 1 over its tiles); the common tile is the mean
// of all tiles lying all four ways, so that taking it off a tile and turning the tile come to the same.
// faces: lists of tiles, all tiles as long. Returns the lists with new tiles.
export function levelled(faces, turn) {
  const evened = faces.map((tiles) => {
    let sum = 0, n = 0;
    for (const tile of tiles) for (const v of tile) { sum += v; n++; }
    const mean = sum / n;
    let spread = 0;
    for (const tile of tiles) for (const v of tile) spread += (v - mean) ** 2;
    const by = 1 / (Math.sqrt(spread / n) || 1);
    return tiles.map((tile) => Float32Array.from(tile, (v) => (v - mean) * by));
  });
  if (!evened.length) return evened;
  const common = new Float32Array(evened[0][0].length);
  let count = 0;
  for (const tiles of evened)
    for (let tile of tiles)
      for (let q = 0; q < 4; q++) {
        for (let i = 0; i < common.length; i++) common[i] += tile[i];
        count++;
        tile = turn(tile);
      }
  for (let i = 0; i < common.length; i++) common[i] /= count;
  return evened.map((tiles) => tiles.map((tile) => tile.map((v, i) => v - common[i])));
}
