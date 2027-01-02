// Finds the stickers of one face of a cube in a photo and measures them. Pure: takes pixels,
// knows nothing about files or the DOM. Made for the mirror cube, where the size of every sticker
// is what there is to read (findStickers: nine stickers, three by three); findFace finds the
// stickers of a cube of any size, where only their places are asked for.
//
// How: a sticker is a patch of even brightness with a darker rim (the plastic of its piece) all
// round it. So the picture is cut along the lines where brightness changes fast, the patches that
// are left are kept when they are rectangles with a dark rim, and the stickers are those of them
// that stand three by three round a square one. Light and shadow may differ from sticker to
// sticker: only the change at a sticker's own rim is looked at. The colour of the stickers is not
// asked for, but a patch whose colour is far from that of the others is left out.

const WORK = 1600;  // the longer side of the picture the search runs on
const THIN = 3;     // patches are worn down by this many pixels, so thin bridges between them break
const STEEP = [0.035, 0.05, 0.07, 0.1]; // changes of brightness (per pixel, as a share) tried as "fast"
const VALLEY = [0.4, 0.3]; // the body between stickers: at most this share as bright as what lies beside it
const REACH = 4;    // "beside": within this many pixels
const FLOOR = 0.005; // the share of a picture's pixels that lie under its black
const HUE = 0.06;   // a change of tone (per pixel) taken as "fast" when the stickers are told from the body by colour
const OTHER = 0.2;  // a tone this far from a patch's is something else beside it
const HALVES = 0.25; // two finds whose tones lie further apart than this are not the halves of one sticker
const DIM = 60;     // a place no brighter than this (of 255) has no tone of its own, only grain

// Averages blocks of pixels down to the working size.
function shrink({ data, width, height }) {
  const f = Math.max(1, Math.ceil(Math.max(width, height) / WORK));
  const w = Math.floor(width / f), h = Math.floor(height / f);
  const rgb = new Float32Array(w * h * 3);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let r = 0, g = 0, b = 0;
      for (let dy = 0; dy < f; dy++)
        for (let dx = 0; dx < f; dx++) {
          const i = ((y * f + dy) * width + x * f + dx) * 4;
          r += data[i]; g += data[i + 1]; b += data[i + 2];
        }
      const o = (y * w + x) * 3, k = 1 / (f * f);
      rgb[o] = r * k; rgb[o + 1] = g * k; rgb[o + 2] = b * k;
    }
  return { rgb, w, h, f };
}

// Brightness of every pixel, its logarithm smoothed over three by three, and how fast that changes.
function relief(rgb, w, h, shown = rgb) {
  const n = w * h;
  const value = new Float32Array(n), raw = new Float32Array(n), row = new Float32Array(n), log = new Float32Array(n), steep = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    value[i] = Math.max(rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]);
    raw[i] = Math.log(value[i] + 12);
  }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      row[i] = (raw[x > 0 ? i - 1 : i] + raw[i] + raw[x < w - 1 ? i + 1 : i]) / 3;
    }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      log[i] = (row[y > 0 ? i - w : i] + row[i] + row[y < h - 1 ? i + w : i]) / 3;
    }
  for (let y = 1; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      steep[i] = Math.hypot(log[i + 1] - log[i - 1], log[i + w] - log[i - w]) / 2;
    }
  // Tone (as colors.js has it: which of red, green and blue a pixel leans to, however bright) and
  // how fast it changes. A cube with a white or grey body shows its stickers by colour more than by
  // brightness: a yellow sticker on a white body is about as bright as the body round it. The tone
  // is taken from the picture as it was shown (`shown`), before its black was taken off: a dim
  // sticker left with little brightness would have a tone made mostly of grain.
  const tx = new Float32Array(n), ty = new Float32Array(n), hue = new Float32Array(n);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      let r = 0, g = 0, b = 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const k = (Math.min(h - 1, Math.max(0, y + dy)) * w + Math.min(w - 1, Math.max(0, x + dx))) * 3;
          r += shown[k]; g += shown[k + 1]; b += shown[k + 2];
        }
      const max = Math.max(r, g, b) / 9 + 12;
      tx[i] = (r - (g + b) / 2) / 9 / max;
      ty[i] = 0.866 * (g - b) / 9 / max;
    }
  for (let y = 1; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      hue[i] = Math.hypot(tx[i + 1] - tx[i - 1], ty[i + 1] - ty[i - 1], tx[i + w] - tx[i - w], ty[i + w] - ty[i - w]) / 2;
    }
  return { value, log, steep, tx, ty, hue };
}

// Takes the picture's black off it: a flat or hazy picture has nothing darker than some grey, and
// the body of the cube is then not much darker than a dim sticker. What the darkest pixels have of
// brightness is taken from red, green and blue alike.
function deepen(rgb, n) {
  const counts = new Uint32Array(256);
  for (let i = 0; i < n; i++) counts[Math.min(255, Math.round(Math.max(rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2])))]++;
  let floor = 0;
  for (let below = counts[0]; floor < 255 && below < n * FLOOR; below += counts[++floor]);
  floor *= 0.9;
  if (floor < 1) return;
  for (let i = 0; i < n * 3; i++) rgb[i] = Math.max(0, rgb[i] - floor);
}

// The largest value within `by` pixels of every pixel, across and down.
function brightest(field, w, h, by) {
  const across = new Float32Array(w * h), out = new Float32Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let top = -Infinity;
      for (let k = Math.max(0, x - by), to = Math.min(w - 1, x + by); k <= to; k++) if (field[y * w + k] > top) top = field[y * w + k];
      across[y * w + x] = top;
    }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let top = -Infinity;
      for (let k = Math.max(0, y - by), to = Math.min(h - 1, y + by); k <= to; k++) if (across[k * w + x] > top) top = across[k * w + x];
      out[y * w + x] = top;
    }
  return out;
}

// Wears a mask down: a pixel stays when all pixels within `by` of it, across and down, are set.
function wear(mask, w, h, by) {
  const across = new Uint8Array(w * h), out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    let run = 0;
    for (let x = 0; x < w; x++) {
      run = mask[y * w + x] ? run + 1 : 0;
      if (run > 2 * by) across[y * w + x - by] = 1;
    }
  }
  for (let x = 0; x < w; x++) {
    let run = 0;
    for (let y = 0; y < h; y++) {
      run = across[y * w + x] ? run + 1 : 0;
      if (run > 2 * by) out[(y - by) * w + x] = 1;
    }
  }
  return out;
}

// Patches of a mask (pixels joined side to side) that could be a sticker: not a speck, not a large
// part of the picture, not running off its edge.
function patches(mask, w, h) {
  const seen = new Uint8Array(w * h);
  const out = [];
  const stack = new Int32Array(w * h);
  const least = w * h * 0.00015, most = w * h * 0.15;
  for (let start = 0; start < w * h; start++) {
    if (!mask[start] || seen[start]) continue;
    let top = 0, edge = false;
    const pixels = [];
    stack[top++] = start; seen[start] = 1;
    while (top) {
      const p = stack[--top];
      pixels.push(p);
      const x = p % w, y = (p - x) / w;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) edge = true;
      if (x > 0 && mask[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[top++] = p - 1; }
      if (x < w - 1 && mask[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[top++] = p + 1; }
      if (y > 0 && mask[p - w] && !seen[p - w]) { seen[p - w] = 1; stack[top++] = p - w; }
      if (y < h - 1 && mask[p + w] && !seen[p + w]) { seen[p + w] = 1; stack[top++] = p + w; }
    }
    if (!edge && pixels.length >= least && pixels.length <= most) out.push(pixels);
  }
  return out;
}

// How much of a patch's outline has something clearly darker just outside it: the share of its
// outline pixels from which, a few pixels further out, the brightness falls by a third or more.
// other ({ tx, ty }): something clearly brighter, or of another tone, counts as well, as the body of
// a white or grey cube is round its stickers.
function rim(pixels, mask, value, w, h, other = null) {
  let outline = 0, dark = 0;
  const step = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (const p of pixels) {
    const x = p % w, y = (p - x) / w;
    for (const [dx, dy] of step) {
      if (mask[p + dx + dy * w]) continue;
      outline++;
      let low = Infinity, high = -Infinity, apart = 0;
      for (const far of [THIN + 3, THIN + 5, THIN + 7, THIN + 10]) {
        const ox = x + dx * far, oy = y + dy * far;
        if (ox < 0 || oy < 0 || ox >= w || oy >= h) break;
        const o = oy * w + ox;
        low = Math.min(low, value[o]);
        if (other) {
          high = Math.max(high, value[o]);
          apart = Math.max(apart, Math.hypot(other.tx[o] - other.tx[p], other.ty[o] - other.ty[p]));
        }
      }
      if (low < value[p] * 0.68 || (other && (high * 0.68 > value[p] || apart > OTHER))) dark++;
    }
  }
  return dark / Math.max(1, outline);
}

// Measures a patch along the directions (cos, sin) and (−sin, cos): where it starts and ends is
// taken where its rows are at least half as full as its fullest ones, so a thin tail or a chipped
// corner does not count.
function measure(pixels, w, cos, sin) {
  const us = new Float32Array(pixels.length), vs = new Float32Array(pixels.length);
  let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
  for (let i = 0; i < pixels.length; i++) {
    const x = pixels[i] % w, y = (pixels[i] - x) / w;
    const u = x * cos + y * sin, v = -x * sin + y * cos;
    us[i] = u; vs[i] = v;
    if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v;
  }
  const span = (vals, lo, hi) => {
    const bins = new Float32Array(Math.ceil(hi - lo) + 1);
    for (let i = 0; i < vals.length; i++) bins[Math.floor(vals[i] - lo)]++;
    const sorted = Array.from(bins).sort((a, b) => b - a);
    const full = sorted[Math.floor(sorted.length * 0.3)] || 1;
    let a = 0, b = bins.length - 1;
    while (a < b && bins[a] < full * 0.5) a++;
    while (b > a && bins[b] < full * 0.5) b--;
    // Where the half-full line is crossed, between two bins.
    const edge = (i, j) => (bins[j] === undefined || bins[i] === bins[j] ? 0 : Math.min(1, Math.max(0, (bins[i] - full * 0.5) / (bins[i] - bins[j]))));
    return { from: lo + a - edge(a, a - 1) + 0.5, to: lo + b + edge(b, b + 1) + 0.5 };
  };
  const su = span(us, u0, u1), sv = span(vs, v0, v1);
  const width = su.to - su.from, height = sv.to - sv.from;
  let inside = 0;
  for (let i = 0; i < pixels.length; i++)
    if (us[i] >= su.from && us[i] <= su.to && vs[i] >= sv.from && vs[i] <= sv.to) inside++;
  return {
    w: width, h: height, u: (su.from + su.to) / 2, v: (sv.from + sv.to) / 2,
    fill: inside / Math.max(1, width * height), kept: inside / pixels.length,
  };
}

// The angle (within ±45°) at which the patches lie straightest: their boxes are then smallest.
function tilt(list, w) {
  let best = 0, least = Infinity;
  const total = (deg) => {
    const a = deg * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a);
    let sum = 0;
    for (const pixels of list) {
      const skip = Math.max(1, Math.floor(pixels.length / 1500));
      let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
      for (let i = 0; i < pixels.length; i += skip) {
        const x = pixels[i] % w, y = (pixels[i] - x) / w;
        const u = x * cos + y * sin, v = -x * sin + y * cos;
        if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v;
      }
      sum += (u1 - u0) * (v1 - v0) / pixels.length;
    }
    return sum;
  };
  for (let deg = -44; deg <= 45; deg += 2) { const t = total(deg); if (t < least) { least = t; best = deg; } }
  for (let deg = best - 1.5, to = best + 1.5; deg <= to; deg += 0.5) { const t = total(deg); if (t < least) { least = t; best = deg; } }
  return best;
}

// Boxes that came out the same in several tries are one sticker seen again and again: they are
// put together, each side at its middle value.
function gather(tries) {
  const groups = [];
  tries.forEach((boxes, t) => {
    for (const b of boxes) {
      const sides = [b.u - b.w / 2, b.u + b.w / 2, b.v - b.h / 2, b.v + b.h / 2];
      const slack = 4 + 0.05 * Math.min(b.w, b.h);
      let group = groups.find((g) => g.sides.every((v, i) => Math.abs(v - sides[i]) < slack));
      if (!group) groups.push(group = { sides, all: [], tries: new Set(), fill: 0, rim: 0, tone: b.tone });
      group.all.push(sides);
      group.tries.add(t);
      if (b.fill * b.rim > group.fill * group.rim) { group.fill = b.fill; group.rim = b.rim; group.tone = b.tone; }
      const middle = (i) => group.all.map((x) => x[i]).sort((x, y) => x - y)[group.all.length >> 1];
      group.sides = [middle(0), middle(1), middle(2), middle(3)];
    }
  });
  return groups.map((g) => ({ sides: g.sides, seen: g.tries.size, fill: g.fill, rim: g.rim, tone: g.tone }));
}

// Moves each side of a box to where the brightness falls fastest going outward, within a few
// pixels: that is the sticker's own border, wherever the wearing down and the tries had left it.
function settle(sides, log, w, h, cos, sin) {
  const at = (u, v) => {
    const x = Math.round(u * cos - v * sin), y = Math.round(u * sin + v * cos);
    return x < 0 || y < 0 || x >= w || y >= h ? NaN : log[y * w + x];
  };
  const out = sides.slice();
  // side: 0 left, 1 right (along u), 2 top, 3 bottom (along v)
  for (let side = 0; side < 4; side++) {
    const alongU = side < 2, sign = side % 2 ? 1 : -1;
    const from = alongU ? sides[2] : sides[0], to = alongU ? sides[3] : sides[1];
    const pad = (to - from) * 0.15;
    const falls = [];
    for (let d = -5; d <= 10; d++) {
      let sum = 0, count = 0;
      for (let s = from + pad; s <= to - pad; s += 2) {
        const here = sides[side] + sign * d;
        const inner = alongU ? at(here - sign * 2, s) : at(s, here - sign * 2);
        const outer = alongU ? at(here + sign * 2, s) : at(s, here + sign * 2);
        if (Number.isFinite(inner) && Number.isFinite(outer)) { sum += inner - outer; count++; }
      }
      falls.push(count ? sum / count : -Infinity);
    }
    let best = 0;
    for (let i = 1; i < falls.length; i++) if (falls[i] > falls[best]) best = i;
    if (falls[best] < 0.08) continue; // no border to be seen there
    let d = best - 5;
    if (best > 0 && best < falls.length - 1 && Number.isFinite(falls[best - 1]) && Number.isFinite(falls[best + 1])) {
      const bend = falls[best - 1] - 2 * falls[best] + falls[best + 1];
      if (bend < 0) d += 0.5 * (falls[best - 1] - falls[best + 1]) / bend;
    }
    out[side] = sides[side] + sign * d;
  }
  return out;
}

// How sure a box is a sticker, 0 to 1.
const weight = (b) => Math.min(b.seen, 3) / 3 * b.fill * b.rim;

// Which of the three columns (or rows) a box stands in, seen from the middle box: the middle one
// when half of it lies within the middle box's span, else the side its centre is on.
function place(at, extent, mid, span) {
  const shared = Math.min(at + extent / 2, mid + span / 2) - Math.max(at - extent / 2, mid - span / 2);
  return shared > 0.5 * Math.min(extent, span) ? 1 : at < mid ? 0 : 2;
}

// The boxes standing three by three around a square one, or null. Stickers may be missing (lost
// in shadow, hidden behind a taller piece): their sizes are then NaN. Every box is tried as the
// middle; the one wins around which most boxes find a place and fewest are left over.
// A sticker with a shadow across it comes out as two boxes side by side: they are joined again.
function grid(boxes) {
  let best = null;
  // The middle sticker may itself lie in shadow. The stickers above and below it are as wide as it
  // and those beside it as high, so a pair of them says where it must be.
  const guessed = [];
  for (const a of boxes)
    for (const b of boxes) {
      if (a === b || Math.abs(Math.log(a.w / b.h)) > 0.25) continue;
      const du = Math.abs(b.u - a.u) - (a.w + b.w) / 2, dv = Math.abs(a.v - b.v) - (a.h + b.h) / 2;
      if (du < -0.1 * a.w || dv < -0.1 * b.h || du > 0.6 * a.w || dv > 0.6 * b.h) continue;
      guessed.push({ u: a.u, v: b.v, w: a.w, h: b.h, guessed: true });
    }
  for (const mid of [...boxes, ...guessed]) {
    if (Math.abs(Math.log(mid.w / mid.h)) > 0.25) continue;
    const size = (mid.w + mid.h) / 2;
    const cells = [0, 1, 2].map(() => [0, 1, 2].map(() => []));
    let over = 0; // boxes near the middle one that fit nowhere
    for (const b of boxes) {
      if (b === mid) continue;
      const gapU = Math.abs(b.u - mid.u) - (b.w + mid.w) / 2, gapV = Math.abs(b.v - mid.v) - (b.h + mid.h) / 2;
      if (gapU > size * 2.6 || gapV > size * 2.6) continue; // far away: not of this face at all
      const col = place(b.u, b.w, mid.u, mid.w), row = place(b.v, b.h, mid.v, mid.h);
      const fits = !(row === 1 && col === 1)
        && (col === 1 || (gapU < size * 1.2 && gapU > -size * 0.3)) && (row === 1 || (gapV < size * 1.2 && gapV > -size * 0.3))
        && b.w < size * 2.2 && b.h < size * 2.2 && b.w > size * 0.12 && b.h > size * 0.12;
      if (fits) cells[row][col].push(b); else over += weight(b);
    }
    // One box per cell: the surest, joined with those that continue it.
    const close = size * 0.06 + 2, even = size * 0.1 + 3;
    const one = cells.map((r, row) => r.map((list, col) => {
      if (row === 1 && col === 1) return { ...mid, sure: mid.guessed ? 0 : weight(mid) };
      if (!list.length) return null;
      list.sort((x, y) => weight(y) - weight(x));
      let s = [list[0].u - list[0].w / 2, list[0].u + list[0].w / 2, list[0].v - list[0].h / 2, list[0].v + list[0].h / 2];
      const rest = list.slice(1);
      for (let again = true; again;) {
        again = false;
        for (const b of rest) {
          if (b.used) continue;
          const t = [b.u - b.w / 2, b.u + b.w / 2, b.v - b.h / 2, b.v + b.h / 2];
          const beside = Math.abs(t[2] - s[2]) < even && Math.abs(t[3] - s[3]) < even && Math.max(t[0] - s[1], s[0] - t[1]) < close;
          const above = Math.abs(t[0] - s[0]) < even && Math.abs(t[1] - s[1]) < even && Math.max(t[2] - s[3], s[2] - t[3]) < close;
          if (!beside && !above) continue;
          s = beside ? [Math.min(s[0], t[0]), Math.max(s[1], t[1]), s[2], s[3]] : [s[0], s[1], Math.min(s[2], t[2]), Math.max(s[3], t[3])];
          b.used = true;
          again = true;
        }
      }
      for (const b of rest) { if (!b.used) over += weight(b) * 0.5; delete b.used; }
      return { u: (s[0] + s[1]) / 2, v: (s[2] + s[3]) / 2, w: s[1] - s[0], h: s[3] - s[2], sure: weight(list[0]) };
    }));
    const found = one.flat().filter((c) => c && !c.guessed);
    if (found.length < 5) continue;
    let score = -over - (mid.guessed ? 0.5 : 0);
    one.forEach((r, row) => r.forEach((c, col) => {
      if (!c) return;
      score += c.sure;
      // A sticker between two corners is as wide as the middle one and stands in line with it.
      if (row === 1 && col !== 1 && Math.abs(Math.log(c.h / mid.h)) < 0.2 && Math.abs(c.v - mid.v) < size * 0.15) score += 0.5;
      if (col === 1 && row !== 1 && Math.abs(Math.log(c.w / mid.w)) < 0.2 && Math.abs(c.u - mid.u) < size * 0.15) score += 0.5;
    }));
    if (!best || score > best.score) best = { one, mid, size, score, missing: 9 - found.length };
  }
  if (!best) return null;
  const { one, mid, size } = best;
  // Gaps between each box and the middle layer, along u (columns 0 and 2) and v (rows 0 and 2).
  const gaps = [];
  one.forEach((r, row) => r.forEach((c, col) => {
    if (!c) return;
    if (col !== 1) gaps.push(Math.abs(c.u - mid.u) - (c.w + mid.w) / 2);
    if (row !== 1) gaps.push(Math.abs(c.v - mid.v) - (c.h + mid.h) / 2);
  }));
  gaps.sort((x, y) => x - y);
  const usual = gaps[Math.floor(gaps.length * 0.35)];
  let cut = 0;
  const cells = one.map((r, row) => r.map((c, col) => {
    if (!c) return { u: NaN, v: NaN, w: NaN, h: NaN };
    if (c.guessed) return { u: c.u, v: c.v, w: NaN, h: NaN, bw: c.w, bh: c.h };
    let { u, v, w: bw, h: bh } = c;
    const gu = Math.abs(u - mid.u) - (bw + mid.w) / 2, gv = Math.abs(v - mid.v) - (bh + mid.h) / 2;
    // Every piece starts at the middle layer. A box that stops well short of it shows a part of
    // its sticker only (the rest is in shadow or hidden): that side says nothing.
    if (col !== 1 && (gu > usual + size * 0.36 || bw < mid.w * 0.3)) { bw = NaN; cut++; }
    if (row !== 1 && (gv > usual + size * 0.36 || bh < mid.h * 0.3)) { bh = NaN; cut++; }
    // The side of a sticker between two corners that runs along the middle layer is as long as
    // the middle one; when it is clearly shorter, it was cut as well.
    if (col === 1 && row !== 1 && (bw < mid.w * 0.86 || bw > mid.w * 1.3)) { bw = NaN; cut++; }
    if (row === 1 && col !== 1 && (bh < mid.h * 0.86 || bh > mid.h * 1.3)) { bh = NaN; cut++; }
    return { u, v, w: bw, h: bh, bw: c.w, bh: c.h };
  }));
  return { cells, score: best.score, cut, missing: best.missing };
}

// What the search leaves of a picture: the boxes that could be stickers, in the frame turned by
// `angle`, at the working size (one pixel of it is f pixels of the picture). fewest: how many
// patches a try must have left for the angle to be taken from it. Null when nothing is seen.
// shaded: the picture may be flat, and the edge of a shadow may run across the stickers. Its black
// is taken off first, and besides the cuts along fast changes the picture is also cut where it is
// far darker than what lies beside it: the body between the stickers is, the shaded half of a
// sticker is not, so a sticker with a shadow's edge across it stays one patch.
function boxesOf(image, fewest, shaded = false) {
  return boxesIn(cutUp(image, shaded, shaded), fewest);
}

// The patches every cut of the picture leaves, a list for each; the last ones, cut by tone, only with colour.
function cutUp(image, shaded, colour) {
  const { rgb, w, h, f } = shrink(image);
  const n = w * h;
  const shown = shaded ? rgb.slice() : rgb;
  if (shaded) deepen(rgb, n);
  const { value, log, steep, tx, ty, hue } = relief(rgb, w, h, shown);
  const flat = new Uint8Array(n);
  const lists = [];
  const cuts = STEEP.map((limit) => (i) => steep[i] < limit);
  if (shaded) {
    const top = brightest(log, w, h, REACH);
    for (const share of VALLEY) { const fall = Math.log(share); cuts.push((i) => log[i] - top[i] > fall); }
  }
  // Their stickers are taken from the picture as shown: a sticker hardly brighter than a grey body
  // has little left once the picture's black is taken off, and grain wears the rest away.
  const lit = (i) => Math.max(shown[i * 3], shown[i * 3 + 1], shown[i * 3 + 2]);
  // Cuts where the tone changes fast as well, for a body that is not darker than the stickers. The
  // tone of a black sticker is the grain of the picture: there only how steep it is counts.
  const plain = cuts.length;
  if (colour) for (const limit of STEEP.slice(1)) cuts.push((i) => steep[i] < limit && (hue[i] < HUE || lit(i) < DIM));
  for (const [at, keep] of cuts.entries()) {
    for (let i = 0; i < n; i++) flat[i] = keep(i) && (at < plain ? value[i] : lit(i)) > 18 ? 1 : 0;
    const worn = wear(flat, w, h, THIN);
    const list = [];
    for (const pixels of patches(worn, w, h)) {
      const edge = rim(pixels, worn, value, w, h, at < plain ? null : { tx, ty });
      if (edge < 0.55) continue;
      let r = 0, g = 0, b = 0;
      for (const p of pixels) { r += rgb[p * 3]; g += rgb[p * 3 + 1]; b += rgb[p * 3 + 2]; }
      const sum = r + g + b + pixels.length;
      list.push({ pixels, rim: edge, tone: [(r - g) / sum, (r + g - 2 * b) / sum, Math.max(r, g, b) / pixels.length] });
    }
    lists.push(list);
  }
  return { lists, plain, log, f, rgb, w, h };
}

// The boxes in what the picture was cut up into. colour: the cuts by tone count as well.
function boxesIn({ lists: every, plain, log, f, rgb, w, h }, fewest, colour = true) {
  const lists = colour ? every : every.slice(0, plain);
  const angles = lists.filter((l) => l.length >= fewest).map((l) => tilt(l.map((c) => c.pixels).sort((a, b) => b.length - a.length).slice(0, 12), w)).sort((a, b) => a - b);
  if (!angles.length) return null;
  const angle = angles[angles.length >> 1];
  const a = angle * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a);
  const tries = lists.map((list) => list.map((c) => {
    const m = measure(c.pixels, w, cos, sin);
    return { ...m, w: m.w + 2 * THIN, h: m.h + 2 * THIN, rim: c.rim, tone: c.tone };
  }).filter((b) => b.fill > 0.8 && b.kept > 0.7));
  const boxes = gather(tries).map((g) => {
    const s = settle(g.sides, log, w, h, cos, sin);
    return { u: (s[0] + s[1]) / 2, v: (s[2] + s[3]) / 2, w: s[1] - s[0], h: s[3] - s[2], seen: g.seen, fill: g.fill, rim: g.rim, tone: g.tone };
  }).filter((b) => b.w > 0 && b.h > 0); // sides that settled on one line, or past each other, are no find
  return { boxes, angle, cos, sin, f, rgb, w, h };
}

// image: { data (RGBA bytes), width, height }.
// Returns { ok: false } when no face is seen, or { ok, angle: degrees the face is turned,
// missing: stickers not found, cut: sides left out, cells: 3 rows of 3 { x, y: the middle of the
// sticker in the picture, w, h: its sizes in pixels of the picture (NaN where it was not found or
// the side shows a part of the sticker only), bw, bh: the box as it was seen } }.
export function findStickers(image) {
  const seen = boxesOf(image, 4);
  const best = seen && grid(seen.boxes);
  if (!best) return { ok: false };
  const { angle, cos, sin, f } = seen;
  return {
    ok: true,
    angle,
    cut: best.cut,
    missing: best.missing,
    cells: best.cells.map((row) => row.map((c) => ({
      w: c.w * f, h: c.h * f,
      x: (c.u * cos - c.v * sin) * f, y: (c.u * sin + c.v * cos) * f,
      bw: c.bw * f, bh: c.bh * f,
    }))),
  };
}

// The four stickers of a 2x2 mirror cube, two by two round the point where its cuts cross, given as
// findStickers gives nine. Every sticker has a corner at that point, whatever its size.
export function findFour(image) {
  const seen = boxesOf(image, 3);
  if (!seen) return { ok: false };
  const boxes = seen.boxes.slice().sort((a, b) => b.w * b.h - a.w * a.h).slice(0, 14);
  let best = null;
  for (const a of boxes) // top left
    for (const d of boxes) { // bottom right
      if (d.u <= a.u || d.v <= a.v) continue;
      const x = (a.u + a.w / 2 + d.u - d.w / 2) / 2, y = (a.v + a.h / 2 + d.v - d.h / 2) / 2;
      const size = Math.min(a.w, a.h, d.w, d.h), far = (px, py) => Math.hypot(px - x, py - y) / size;
      if (far(a.u + a.w / 2, a.v + a.h / 2) > 0.35) continue;
      const pick = (right) => boxes.filter((b) => (right ? b.u > x && b.v < y : b.u < x && b.v > y))
        .map((b) => ({ b, off: right ? far(b.u - b.w / 2, b.v + b.h / 2) : far(b.u + b.w / 2, b.v - b.h / 2) })).sort((p, q) => p.off - q.off)[0];
      const b = pick(true), c = pick(false);
      if (!b || !c || Math.max(b.off, c.off) > 0.35) continue;
      const four = [a, b.b, c.b, d], area = four.reduce((sum, f) => sum + f.w * f.h, 0);
      if (four.some((f) => Math.max(f.w, f.h) > 5 * size)) continue;
      if (!best || area > best.area) best = { area, four };
    }
  if (!best) return { ok: false };
  const { angle, cos, sin, f } = seen;
  const cells = best.four.map((c) => ({ w: c.w * f, h: c.h * f, x: (c.u * cos - c.v * sin) * f, y: (c.u * sin + c.v * cos) * f, bw: c.w * f, bh: c.h * f }));
  return { ok: true, angle, cut: 0, missing: 0, cells: [cells.slice(0, 2), cells.slice(2)] };
}

const SPECK = 0.12; // a find narrower than this share of the step from sticker to sticker is a speck
const WHOLE = 0.6;  // one at least this share of it wide is a sticker seen whole
const LARGE = 1.15; // and one wider than this share of it is several stickers run together
const MOST = 21;    // the largest cube there is to read

// The step from one sticker to the next: the middle one of the distances from every box to the
// nearest box that stands in line with it, across or down, and beside it rather than on it.
function stepOf(boxes) {
  const near = [];
  for (const a of boxes) {
    let best = Infinity;
    for (const b of boxes) {
      if (a === b) continue;
      const du = Math.abs(a.u - b.u), dv = Math.abs(a.v - b.v), far = Math.max(du, dv);
      const room = du > dv ? (a.w + b.w) / 2 : (a.h + b.h) / 2;
      if (Math.min(du, dv) < 0.25 * far && far > 0.8 * room && far < best) best = far;
    }
    if (best < Infinity) near.push(best);
  }
  near.sort((x, y) => x - y);
  return near.length ? near[near.length >> 1] : NaN;
}

// Whether two finds can be the halves of one sticker by their tones. Shade leaves a sticker its tone; a glare on
// one half makes that half paler: the tone keeps its direction and comes nearer to white, by half at most.
function oneTone(a, b) {
  if (Math.hypot(a[0] - b[0], a[1] - b[1]) <= HALVES) return true;
  const la = Math.hypot(a[0], a[1]), lb = Math.hypot(b[0], b[1]), long = Math.max(la, lb);
  return a[0] * b[0] + a[1] * b[1] > 0 && Math.min(la, lb) >= long / 2
    && Math.abs(a[0] * b[1] - a[1] * b[0]) / long <= HALVES / 2;
}

// What lies on a sticker is not another sticker: a glint, a logo, the lit and the shaded half of a
// sticker a shadow's edge runs across. The stickers of a plain cube are squares of one size, so the
// size that the largest area of square finds agrees on is theirs, and what has its middle inside a
// find of that size is left out. Two halves that were found without their whole (a glare had hidden
// the body beside them from the cut that keeps a shaded sticker in one piece) are put together
// first, when they lie edge to edge and make a sticker of that size.
function offStickers(boxes) {
  const size = (b) => Math.sqrt(b.w * b.h);
  const square = boxes.filter((b) => Math.abs(Math.log(b.w / b.h)) < 0.25);
  let most = 0, like = [];
  for (const a of square) {
    const near = square.filter((b) => Math.abs(Math.log(size(b) / size(a))) < 0.15);
    const area = near.reduce((sum, b) => sum + b.w * b.h, 0);
    if (area > most) { most = area; like = near; }
  }
  const whole = new Set(like);
  if (like.length) {
    const side = Math.sqrt(most / like.length), slack = 0.1 * side + 3;
    const fits = (length) => Math.abs(Math.log(length / side)) < 0.15;
    const sides = (b) => [b.u - b.w / 2, b.u + b.w / 2, b.v - b.h / 2, b.v + b.h / 2];
    const joined = [];
    for (const a of boxes)
      for (const b of boxes) {
        if (a === b || whole.has(a) || whole.has(b)) continue;
        const s = sides(a), t = sides(b);
        // b under a, or b to the right of a: the same two sides, and the other two meeting.
        const under = Math.abs(s[0] - t[0]) < slack && Math.abs(s[1] - t[1]) < slack && b.v > a.v && Math.abs(t[2] - s[3]) < slack;
        const right = Math.abs(s[2] - t[2]) < slack && Math.abs(s[3] - t[3]) < slack && b.u > a.u && Math.abs(t[0] - s[1]) < slack;
        if (!under && !right) continue;
        const all = [Math.min(s[0], t[0]), Math.max(s[1], t[1]), Math.min(s[2], t[2]), Math.max(s[3], t[3])];
        if (!fits(all[1] - all[0]) || !fits(all[3] - all[2])) continue;
        if (!oneTone(a.tone, b.tone)) continue;
        joined.push({ u: (all[0] + all[1]) / 2, v: (all[2] + all[3]) / 2, w: all[1] - all[0], h: all[3] - all[2],
          seen: Math.max(a.seen, b.seen), fill: Math.min(a.fill, b.fill), rim: (a.rim + b.rim) / 2, tone: a.tone });
      }
    for (const j of joined) { like.push(j); whole.add(j); boxes = [...boxes, j]; }
  }
  return boxes.filter((b) => whole.has(b) || !like.some((a) => Math.abs(b.u - a.u) < a.w / 2 && Math.abs(b.v - a.v) < a.h / 2));
}

// Sorts values into lines: values less than half a step apart stand on one line, and a line lies
// as many places after the one before it as steps fit between the two.
// Returns the line of every value and how many lines there are.
function lines(values, step) {
  const order = values.map((_v, i) => i).sort((a, b) => values[a] - values[b]);
  const groups = [];
  for (const i of order) {
    const last = groups[groups.length - 1];
    if (last && values[i] - values[last[last.length - 1]] <= step / 2) last.push(i); else groups.push([i]);
  }
  const of = new Array(values.length);
  let line = 0, before = null;
  for (const g of groups) {
    const at = values[g[g.length >> 1]];
    if (before !== null) line += Math.max(1, Math.round((at - before) / step));
    before = at;
    for (const i of g) of[i] = line;
  }
  return { of, count: line + 1 };
}

// The face itself among what was found: its stickers stand side by side, a step or two apart in
// line with each other, while what lies round the cube (the holes of a frame, a pattern on the
// table, things on a shelf) mostly stands elsewhere or out of line. The finds are joined to those
// that stand so beside them, and the group that covers most area is the face.
const squarish = (b) => Math.abs(Math.log(b.w / b.h)) < 0.4;

function face(boxes, step) {
  if (boxes.length < 3) return boxes;
  const group = boxes.map((_b, i) => i);
  const root = (i) => (group[i] === i ? i : (group[i] = root(group[i])));
  for (let i = 0; i < boxes.length; i++)
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j];
      // Stickers are squares of one size; a bar of the frame lying in line with them is not one.
      if (!squarish(a) || !squarish(b) || Math.abs(Math.log((a.w * a.h) / (b.w * b.h))) > 0.8) continue;
      const du = Math.abs(a.u - b.u), dv = Math.abs(a.v - b.v), far = Math.max(du, dv), off = Math.min(du, dv);
      if (off > 0.3 * step || far < 0.7 * step || far > 2.3 * step) continue;
      if (Math.abs(far / step - Math.round(far / step)) > 0.3) continue;
      group[root(i)] = root(j);
    }
  const area = new Map();
  boxes.forEach((b, i) => area.set(root(i), (area.get(root(i)) || 0) + b.w * b.h));
  let best = -1, most = -1;
  for (const [g, sum] of area) if (sum > most) { most = sum; best = g; }
  return boxes.filter((_b, i) => root(i) === best && (squarish(boxes[i]) || area.get(best) === boxes[i].w * boxes[i].h));
}

const FULL = 0.8; // the share of an n by n window that must hold finds for it to be taken as the face
const DARK = 0.45; // a place with no find is a black sticker when at most this share as bright as the dimmest find
const BLACKS = 0.4; // the least share of a window, looked at for black stickers, that must hold finds
const SOME = 0.6; // the least share of a window, looked at for dim stickers, that must hold finds
const EDGED = 0.75; // the body round a dim sticker is at most this share as bright as the sticker
const BENT = 0.4; // in a face of three rows, stickers off the straight line of theirs by this share of a step are another puzzle's

// The face in the rows and columns found: the largest square of them at least FULL filled. What
// stands in line beside the cube (a part of the frame, the edge of the table) adds a row or column
// that is mostly empty, or one that makes the found rectangle longer than wide; either way the
// square of the face is what is left. Null when no square of two or more is so filled.
// dark(window): whether the places of an n by n window (rows of finds or null) that hold no find
// are black stickers; given, a window at least BLACKS full, with a find in each of its rows and
// columns, is taken as the face when they are, and before a smaller one (see findFace).
function square(cells, dark) {
  const rows = cells.length, cols = cells[0].length;
  for (let n = Math.min(rows, cols, MOST); n >= 2; n--) {
    if (dark) {
      const windows = [];
      for (let r = 0; r + n <= rows; r++)
        for (let c = 0; c + n <= cols; c++) {
          const part = cells.slice(r, r + n).map((line) => line.slice(c, c + n));
          const count = part.flat().filter(Boolean).length;
          if (count === n * n || count < n * n * BLACKS) continue;
          if (part.some((line) => !line.some(Boolean)) || part[0].some((_b, j) => !part.some((line) => line[j]))) continue;
          windows.push({ part, count });
        }
      windows.sort((a, b) => b.count - a.count);
      const hit = windows.find((x) => dark(x.part));
      if (hit) return hit.part;
      continue;
    }
    let best = null, most = -1, bestArea = 0;
    for (let r = 0; r + n <= rows; r++)
      for (let c = 0; c + n <= cols; c++) {
        let count = 0, area = 0;
        for (let i = 0; i < n; i++)
          for (let j = 0; j < n; j++) {
            const b = cells[r + i][c + j];
            if (b) { count++; area += b.w * b.h; }
          }
        // Of two windows as full, the one with the larger finds: stickers rather than frame.
        if (count > most || (count === most && area > bestArea)) { most = count; best = [r, c]; bestArea = area; }
      }
    if (most >= FULL * n * n) return cells.slice(best[0], best[0] + n).map((line) => line.slice(best[1], best[1] + n));
  }
  return null;
}

// The steps worth trying: that of all finds, and that of the finds of each size (finds within a
// quarter of each other's size, three of them at least).
function stepsOf(boxes) {
  const out = [stepOf(boxes)];
  const size = (b) => Math.sqrt(b.w * b.h);
  const sorted = boxes.slice().sort((a, b) => size(a) - size(b));
  for (let i = 0; i < sorted.length;) {
    let j = i + 1;
    while (j < sorted.length && size(sorted[j]) < size(sorted[i]) * 1.25) j++;
    if (j - i >= 3) out.push(stepOf(sorted.slice(i, j)));
    i = j;
  }
  return out.filter((s, k) => s > 0 && out.findIndex((t) => Math.abs(t / s - 1) < 0.05) === k);
}

// The face's square of finds when the step from sticker to sticker is about `step`, or null.
function faceAt(all, step, dark) {
  const whole = (b) => b.w > WHOLE * step && b.h > WHOLE * step && b.w < LARGE * step && b.h < LARGE * step;
  // Glints and logos stand a step apart too, but not exactly: the stickers seen whole say it best.
  const sure = all.filter(whole);
  if (sure.length >= 3) {
    const better = stepOf(sure);
    if (better > 0) step = better;
  }
  const fair = all.filter((b) => b.w > SPECK * step && b.h > SPECK * step && b.w < LARGE * step && b.h < LARGE * step);
  const boxes = face(fair, step);
  if (boxes.length < 3) return null;
  // Looking for black stickers: a sticker with black ones all round it stands too far from the
  // others to be joined to them. One of their size in line with a sticker of the face, whole steps
  // away, is taken in (the window then has to be dark wherever nothing was found).
  if (dark) {
    const size = boxes.map((b) => b.w * b.h).sort((a, b) => a - b)[boxes.length >> 1];
    for (let more = true; more;) {
      more = false;
      for (const b of fair) {
        if (boxes.includes(b) || !squarish(b) || Math.abs(Math.log((b.w * b.h) / size)) > 0.8) continue;
        const near = boxes.some((a) => {
          const du = Math.abs(a.u - b.u), dv = Math.abs(a.v - b.v), far = Math.max(du, dv);
          return Math.min(du, dv) < 0.3 * step && far < MOST * step && Math.abs(far / step - Math.round(far / step)) < 0.3;
        });
        if (near) { boxes.push(b); more = true; }
      }
    }
  }
  const col = lines(boxes.map((b) => b.u), step), row = lines(boxes.map((b) => b.v), step);
  if (col.count < 2 || row.count < 2 || col.count > 2 * MOST || row.count > 2 * MOST) return null;
  const found = Array.from({ length: row.count }, () => new Array(col.count).fill(null));
  boxes.forEach((b, i) => {
    const now = found[row.of[i]][col.of[i]];
    // Two finds in one place: the whole sticker rather than a spot on it, then the surer one.
    if (!now || (whole(b) !== whole(now) ? whole(b) : weight(b) > weight(now))) found[row.of[i]][col.of[i]] = b;
  });
  return square(found, dark);
}

// ---- a face followed from sticker to sticker ----
// On most big cubes made the outer layers are wider than the inner ones, so their stickers stand in no
// even grid; and in a photo taken a little at a slant the columns of a big face lean so far that one
// column at the top stands over another at the bottom. Both are read by going from each sticker to the
// one beside it, whatever its width: across to one as high, down to one as wide.
const BESIDE = [-0.12, 0.45]; // the gap between two stickers side by side, as a share of the smaller one's side
const WIDEST = 2.6; // the widest an outer layer is taken to be, in widths of the one inside it
const WIDER = 1.12; // and from here on it counts as wider

function followed(boxes) {
  const small = (a, b) => Math.min(a.w, a.h, b.w, b.h);
  const fair = boxes.filter((b) => Math.abs(Math.log(b.w / b.h)) < Math.log(WIDEST) + 0.1);
  // The nearest box that lies beside each, to the right (across) or below, or -1.
  const next = (across) => fair.map((a) => {
    let best = -1, least = Infinity;
    fair.forEach((b, i) => {
      const far = across ? b.u - a.u : b.v - a.v, off = across ? b.v - a.v : b.u - a.u;
      if (a === b || far <= 0 || far >= least) return;
      const s = small(a, b), gap = far - (across ? a.w + b.w : a.h + b.h) / 2;
      if (Math.abs(off) > 0.3 * s || gap < BESIDE[0] * s || gap > BESIDE[1] * s) return;
      if (Math.abs(Math.log(across ? a.h / b.h : a.w / b.w)) > 0.3) return;
      best = i; least = far;
    });
    return best;
  });
  const links = fair.map(() => []);
  for (const across of [true, false])
    next(across).forEach((b, a) => {
      if (b < 0) return;
      const [r, c] = across ? [0, 1] : [1, 0];
      links[a].push([b, r, c]); links[b].push([a, -r, -c]);
    });
  const at = new Array(fair.length).fill(null);
  let best = null;
  for (let from = 0; from < fair.length; from++) {
    if (at[from]) continue;
    at[from] = [0, 0];
    const group = [from];
    for (let k = 0; k < group.length; k++)
      for (const [b, r, c] of links[group[k]]) if (!at[b]) { at[b] = [at[group[k]][0] + r, at[group[k]][1] + c]; group.push(b); }
    if (group.length < 16 * FULL || (best && group.length <= best.length)) continue;
    best = group;
  }
  if (!best) return null;
  const rs = best.map((i) => at[i][0]), cs = best.map((i) => at[i][1]);
  const r0 = Math.min(...rs), c0 = Math.min(...cs), rows = Math.max(...rs) - r0 + 1, cols = Math.max(...cs) - c0 + 1;
  if (rows < 4 || cols < 4 || rows > 2 * MOST || cols > 2 * MOST) return null;
  const found = Array.from({ length: rows }, () => new Array(cols).fill(null));
  for (const i of best) {
    const [r, c] = [at[i][0] - r0, at[i][1] - c0], now = found[r][c];
    if (!now || weight(fair[i]) > weight(now)) found[r][c] = fair[i];
  }
  const cells = square(found);
  return cells && cells.length >= 4 && outerOf(cells) ? cells : null;
}

// How many times as wide as the inner layers the outer ones of a face are: 1 when all are about as
// wide. 0 when it is not the face of such a cube: inner layers of several widths, or outer ones that
// differ from side to side (a mirror cube, something beside the cube taken for a row of it).
function outerOf(cells) {
  const mid = (list) => list.sort((x, y) => x - y)[list.length >> 1];
  const ratios = [];
  for (const line of [cells.map((row) => mid(row.filter((c) => c && c.h > 0).map((c) => c.h))),
    cells[0].map((_c, j) => mid(cells.filter((row) => row[j] && row[j].w > 0).map((row) => row[j].w)))]) {
    const n = line.length;
    if (line.some((v) => !(v > 0))) return 0;
    for (let i = 2; i < n - 1; i++) if (Math.abs(Math.log(line[i] / line[i - 1])) > 0.2) return 0;
    ratios.push(line[0] / line[1], line[n - 1] / line[n - 2]);
  }
  const mean = ratios.reduce((sum, x) => sum + x, 0) / 4;
  if (mean > WIDEST || mean < 0.85 || ratios.some((x) => Math.abs(Math.log(x / mean)) > 0.2)) return 0;
  return mean < WIDER ? 1 : mean;
}

// The stickers of one face of a cube of any size (2x2 to 21x21): what was found is sorted into the
// rows and columns it stands in, a step apart, and the largest square of them that is nearly full
// is the face, unless it is of three rows and they bend. How large it is is how large the cube looks in this photo; the
// caller compares the six photos before it believes the number.
// image: { data (RGBA bytes), width, height }.
// Returns { ok: false } when no face is seen, or { ok, angle: degrees the face is turned, rows,
// cols (rows = cols), wide: how many times as wide as the others its outer rows and columns are,
// cells: rows of { x, y: the middle of the sticker in the picture, bw, bh: its
// box in pixels of the picture; all NaN where nothing was found } }.
export function findFace(image) {
  // By brightness alone, as the stickers of a black cube stand out, and by colour as well, for a
  // white or grey body; the larger face is kept, of two as large the one with fewer places empty,
  // and of two as full the one by brightness (colour can join a sticker to what lies beside it).
  const cut = cutUp(image, true, true);
  const first = faceFrom(boxesIn(cut, 3, false));
  const second = faceFrom(boxesIn(cut, 3));
  if (!second.ok) return first;
  if (!first.ok) return second;
  const empty = (found) => found.cells.flat().filter((c) => Number.isNaN(c.bw)).length;
  return second.rows > first.rows || (second.rows === first.rows && empty(second) < empty(first)) ? second : first;
}

// How far the rows and columns of a face bend: the most that a find lies off the straight line from the
// first find of its row or column to the last, as a share of the step between finds there. Straight rows
// stay straight in a photo taken at a slant; the ten stickers round a megaminx centre stand in a ring,
// which is sorted into three rows. In a face of more rows a bend is a sticker sorted wrong or missed:
// most of that face is right, so it is kept.
function bendOf(cells) {
  let most = 0;
  for (const line of [...cells, ...cells[0].map((_c, j) => cells.map((row) => row[j]))]) {
    const at = line.map((c, i) => [c, i]).filter(([c]) => c && !Number.isNaN(c.w));
    if (at.length < 3) continue;
    const [a, i] = at[0], [b, k] = at[at.length - 1], du = b.u - a.u, dv = b.v - a.v, far = Math.hypot(du, dv);
    for (const [c] of at) most = Math.max(most, (Math.abs(du * (c.v - a.v) - dv * (c.u - a.u)) / far) * ((k - i) / far));
  }
  return most;
}

// The face in what boxesOf found (seen), as findFace gives it.
function faceFrom(seen) {
  if (!seen) return { ok: false };
  const { angle, cos, sin, f } = seen;
  const all = offStickers(seen.boxes);
  // The step is asked of all finds, and of the finds of each size on their own: a small cube's few
  // large stickers are outnumbered by what lies round it, and the step of those is not theirs.
  // The try whose square face covers most area wins.
  let best = null;
  for (const first of stepsOf(all)) {
    const cells = faceAt(all, first);
    if (!cells) continue;
    const area = cells.flat().reduce((sum, c) => sum + (c ? c.w * c.h : 0), 0);
    if (!best || area > best.area) best = { cells, area };
  }
  // A cube with black stickers: those are hardly told from the black plastic round them, and a
  // face with two or three of them is not found nearly full. The places left empty in a window of
  // finds are looked into: dark all over, much darker than the stickers found, they are stickers.
  const mid = (list) => list.sort((x, y) => x - y)[list.length >> 1];
  const places = (part) => ({
    us: part[0].map((_b, j) => mid(part.filter((line) => line[j]).map((line) => line[j].u))),
    vs: part.map((line) => mid(line.filter(Boolean).map((b) => b.v))),
  });
  const dark = (part) => {
    const finds = part.flat().filter(Boolean);
    const size = finds.map((b) => Math.min(b.w, b.h)).sort((a, b) => a - b)[finds.length >> 1];
    const glow = (u, v) => {
      const x0 = u * cos - v * sin, y0 = u * sin + v * cos, k = Math.max(1, Math.round(size * 0.2));
      let sum = 0, count = 0;
      for (let y = Math.round(y0) - k; y <= Math.round(y0) + k; y++)
        for (let x = Math.round(x0) - k; x <= Math.round(x0) + k; x++) {
          if (x < 0 || y < 0 || x >= seen.w || y >= seen.h) return Infinity;
          const o = (y * seen.w + x) * 3;
          sum += Math.max(seen.rgb[o], seen.rgb[o + 1], seen.rgb[o + 2]); count++;
        }
      return sum / count;
    };
    const { us, vs } = places(part);
    const dimmest = Math.min(...finds.map((b) => glow(b.u, b.v)));
    if (part.every((line, i) => line.every((b, j) => b || lone(part, us[j], vs[i]) || glow(us[j], vs[i]) < dimmest * DARK))) return true;
    // Dim stickers on a dark body (dark grey on black), or a sticker whose body a light made as bright as
    // itself, are lost as well: most of the face being found, each empty place is asked for itself.
    if (part.length < 3 || finds.length < part.length ** 2 * SOME) return false;
    const mean = (line) => (line[line.length - 1] - line[0]) / (line.length - 1), step = (mean(us) + mean(vs)) / 2;
    return part.every((line, i) => line.every((b, j) => b || lone(part, us[j], vs[i]) || edged(us[j], vs[i], size, step)));
  };
  // Whether a place looks like a sticker: even all over, and with something darker on each of its four
  // sides before the next sticker begins, which neither the body nor what lies round the cube has.
  const edged = (u0, v0, size, step) => {
    const light = (u, v) => {
      const x = Math.round(u * cos - v * sin), y = Math.round(u * sin + v * cos);
      if (x < 0 || y < 0 || x >= seen.w || y >= seen.h) return NaN;
      const o = (y * seen.w + x) * 3;
      return Math.max(seen.rgb[o], seen.rgb[o + 1], seen.rgb[o + 2]);
    };
    const part = size * 0.2, blocks = []; // three by three blocks of it, their grain averaged away
    for (const dv of [-part, 0, part])
      for (const du of [-part, 0, part]) {
        let sum = 0, count = 0;
        for (let v = -part / 2; v <= part / 2; v++) for (let u = -part / 2; u <= part / 2; u++) { sum += light(u0 + du + u, v0 + dv + v); count++; }
        blocks.push(sum / count);
      }
    if (blocks.some(Number.isNaN)) return false; // partly outside the picture
    blocks.sort((a, b) => a - b);
    if (!(blocks[0] > 12 && blocks[8] < blocks[0] * 1.6)) return false;
    return [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([du, dv]) => {
      const ways = [];
      for (let off = -0.25 * size; off <= 0.25 * size; off += 2) {
        let low = Infinity;
        for (let far = 0.36 * step; far <= 0.66 * step; far++) {
          let sum = 0; // five pixels along the edge, against the grain
          for (let k = -2; k <= 2; k++) sum += light(u0 + du * far + dv * (off + k), v0 + dv * far + du * (off + k));
          if (sum / 5 < low) low = sum / 5;
        }
        ways.push(low);
      }
      return mid(ways) < blocks[4] * EDGED;
    });
  };
  // A sticker found at an empty place of the window but left out of the face, standing too far
  // from the others in line with it (black stickers all round it): it is the sticker there.
  const lone = (part, u, v) => {
    const finds = part.flat().filter(Boolean);
    const size = finds.map((b) => Math.min(b.w, b.h)).sort((a, b) => a - b)[finds.length >> 1];
    return all.find((b) => Math.abs(b.u - u) < 0.3 * size && Math.abs(b.v - v) < 0.3 * size
      && Math.abs(Math.log(Math.min(b.w, b.h) / size)) < 0.4) || null;
  };
  let loose = null;
  for (const first of stepsOf(all)) {
    const cells = faceAt(all, first, dark);
    if (cells && (!loose || cells.length > loose.length)) loose = cells;
  }
  // Of two as large, the one whose finds cover more: the stickers rather than specks between them.
  const cover = (cells) => cells.flat().reduce((sum, c) => sum + (c ? c.w * c.h : 0), 0);
  if (loose && (!best || loose.length > best.cells.length || (loose.length === best.cells.length && cover(loose) > best.area))) {
    // the empty places get the middle of their row and column, as a find there would have
    const { us, vs } = places(loose);
    best = { cells: loose.map((line, i) => line.map((b, j) => b || lone(loose, us[j], vs[i]) || { u: us[j], v: vs[i], w: NaN, h: NaN })) };
  }
  // The face followed from sticker to sticker, when it is larger: rows lost for being wider, or leaning.
  // Two bars of a layer twice as wide make a square of its corner's size: asked once more with nothing joined.
  const led = [followed(all), followed(seen.boxes)].filter(Boolean).sort((x, y) => y.length - x.length)[0];
  if (led && (!best || led.length > best.cells.length)) best = { cells: led };
  if (!best || (best.cells.length === 3 && bendOf(best.cells) > BENT)) return { ok: false };
  const { cells } = best;
  return {
    ok: true,
    angle,
    rows: cells.length,
    cols: cells.length,
    wide: cells.length >= 4 ? outerOf(cells) || 1 : 1,
    cells: cells.map((line) => line.map((c) => (c
      ? { x: (c.u * cos - c.v * sin) * f, y: (c.u * sin + c.v * cos) * f, bw: c.w * f, bh: c.h * f }
      : { x: NaN, y: NaN, bw: NaN, bh: NaN }))),
  };
}

// ---------- stickers of any shape ----------
// Puzzles that are not cubes have triangles, kites and pentagons for stickers, and they do not
// stand in rows. findBlobs keeps every patch with a dark rim that is about as full as its own
// outline drawn tight round it (a convex shape), whatever that shape is, and says where it lies,
// how large it is and what colour it has; which of them are stickers is for the caller to find
// out by laying the puzzle's own pattern over them.

const SOLID = 0.82; // a patch must fill at least this share of the outline drawn tight round it

// The area inside the tightest convex outline round a list of points [x, y].
export function hullArea(points) {
  const p = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (p.length < 3) return 0;
  const turn = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [], upper = [];
  for (const q of p) { while (lower.length >= 2 && turn(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop(); lower.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (upper.length >= 2 && turn(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop(); upper.push(q); }
  const hull = lower.slice(0, -1).concat(upper.slice(0, -1));
  let area = 0;
  for (let i = 0; i < hull.length; i++) { const a = hull[i], b = hull[(i + 1) % hull.length]; area += a[0] * b[1] - a[1] * b[0]; }
  return Math.abs(area) / 2;
}

// image: { data (RGBA bytes), width, height }. Returns { w, h, f, rgb: the picture at the working
// size (one pixel of it is f pixels of the picture), blobs: [{ x, y: the middle, at the working
// size, area: in its pixels, as the sticker was before the wearing down, rgb: its colour,
// pixels: with whole, the pixels left of it after the wearing down }] }.
export function findBlobs(image, solid = 1, whole = false) {
  const { rgb, w, h, f } = shrink(image);
  const n = w * h;
  const { value, steep } = relief(rgb, w, h);
  const flat = new Uint8Array(n);
  const found = [];
  for (const limit of STEEP) {
    for (let i = 0; i < n; i++) flat[i] = steep[i] < limit && value[i] > 18 ? 1 : 0;
    const worn = wear(flat, w, h, THIN);
    for (const pixels of patches(worn, w, h)) {
      const edge = rim(pixels, worn, value, w, h);
      if (edge < 0.55) continue;
      // The outline: pixels with a neighbour outside the patch.
      const outline = [];
      let sx = 0, sy = 0, r = 0, g = 0, b = 0;
      for (const p of pixels) {
        const x = p % w, y = (p - x) / w;
        sx += x; sy += y;
        r += rgb[p * 3]; g += rgb[p * 3 + 1]; b += rgb[p * 3 + 2];
        if (!worn[p - 1] || !worn[p + 1] || !worn[p - w] || !worn[p + w]) outline.push([x, y]);
      }
      const k = pixels.length;
      const hull = hullArea(outline);
      if (!hull || k / (hull + outline.length / 2) < SOLID * Math.min(1, solid * 1.03)) continue;
      // Worn down by THIN all round: the sticker was larger by its outline times THIN, and a bit.
      const area = k + outline.length * THIN + Math.PI * THIN * THIN;
      found.push({ x: sx / k, y: sy / k, area, rim: edge, rgb: [r / k, g / k, b / k], ...(whole ? { pixels } : {}) });
    }
  }
  // The same sticker found in several tries is kept once: the find with the clearest rim.
  found.sort((a, b) => b.rim - a.rim);
  const blobs = [];
  for (const c of found) {
    const twin = blobs.find((o) => Math.hypot(o.x - c.x, o.y - c.y) < 0.35 * Math.sqrt(Math.min(o.area, c.area)) && o.area < c.area * 1.6 && c.area < o.area * 1.6);
    if (!twin) blobs.push(c);
  }
  return { w, h, f, rgb, blobs };
}
