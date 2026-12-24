// A flat square face in a photo, seen askew: the photo made smaller, its light, the map from the
// face's square onto its four corners there, and where the tiles of the face begin and end. Used by
// the two ways of finding a picture cube's face (picture.js: seen face on; tilted.js: held in the hand).

const GAP = 0.012;      // half the gap between two tiles, in widths of the face, where it cannot be measured

// The photo made smaller by a whole factor: { width, height, k, rgb (three floats per point) }.
export function shrink(image, most) {
  const k = Math.max(1, Math.ceil(Math.max(image.width, image.height) / most));
  const w = Math.floor(image.width / k), h = Math.floor(image.height / k);
  const rgb = new Float32Array(w * h * 3);
  const d = image.data, W = image.width, area = k * k;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let r = 0, g = 0, b = 0;
      for (let dy = 0; dy < k; dy++) {
        let i = ((y * k + dy) * W + x * k) * 4;
        for (let dx = 0; dx < k; dx++, i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
      }
      const o = (y * w + x) * 3;
      rgb[o] = r / area; rgb[o + 1] = g / area; rgb[o + 2] = b / area;
    }
  return { width: w, height: h, k, rgb };
}

export function lightOf(s) {
  const out = new Float32Array(s.width * s.height);
  for (let i = 0, o = 0; i < out.length; i++, o += 3) out[i] = 0.299 * s.rgb[o] + 0.587 * s.rgb[o + 1] + 0.114 * s.rgb[o + 2];
  return out;
}

// The map from the unit square (u to the right, v down) onto four corners given as top left, top
// right, bottom right, bottom left.
export function squareTo(q) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = den ? (sx * dy2 - dx2 * sy) / den : 0, h = den ? (dx1 * sy - sx * dy1) / den : 0;
  const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
  return (u, v) => {
    const w = g * u + h * v + 1;
    return [(a * u + b * v + x0) / w, (d * u + e * v + y0) / w];
  };
}

export const THIRDS = [0, 1, 2].map((i) => [i / 3 + GAP, (i + 1) / 3 - GAP]);

// Where the tiles really begin and end: the lines between them are bands of some width, and the
// corners found may sit a little off. For the three columns and the three rows of the face, from
// where to where a tile runs, in widths of the face. A band that cannot be seen is taken as usual.
export function bands(light, W, H, quad, sign) {
  const to = squareTo(quad);
  const read = (u, v) => {
    const [x, y] = to(u, v);
    if (x < 0 || y < 0 || x > W - 1 || y > H - 1) return NaN;
    const xa = Math.floor(x), ya = Math.floor(y), xb = Math.min(W - 1, xa + 1), yb = Math.min(H - 1, ya + 1), fx = x - xa, fy = y - ya;
    return (light[ya * W + xa] * (1 - fx) + light[ya * W + xb] * fx) * (1 - fy) + (light[yb * W + xa] * (1 - fx) + light[yb * W + xb] * fx) * fy;
  };
  const STEP = 0.003, SPAN = 24; // the light across a line is read at 2·SPAN + 1 points, STEP apart
  return [true, false].map((upright) => {
    const edges = []; // per line: [where the band begins, where it ends]
    for (let i = 0; i < 4; i++) {
      const prof = [];
      for (let o = -SPAN; o <= SPAN; o++) {
        let sum = 0, n = 0;
        for (let m = 0; m < 45; m++) {
          const along = (m + 0.5) / 45;
          if (Math.abs(along * 3 - Math.round(along * 3)) < 0.1) continue;
          const v = upright ? read(i / 3 + o * STEP, along) : read(along, i / 3 + o * STEP);
          if (!Number.isNaN(v)) { sum += v; n++; }
        }
        prof.push(n >= 18 ? (sum / n) * sign : NaN);
      }
      // The darkest point near the line, and from it out to where the picture begins on either side.
      let low = -1;
      for (let x = SPAN - 9; x <= SPAN + 9; x++) if (!Number.isNaN(prof[x]) && (low < 0 || prof[x] < prof[low])) low = x;
      const edge = (dir) => {
        if (low < 0) return NaN;
        const flank = [];
        for (let x = SPAN + dir * 14; x >= 0 && x <= 2 * SPAN && Math.abs(x - SPAN) <= SPAN; x += dir) if (!Number.isNaN(prof[x])) flank.push(prof[x]);
        if (flank.length < 5) return NaN;
        const level = medianOf(flank);
        if (level - prof[low] < 12) return NaN;
        const half = (level + prof[low]) / 2;
        for (let x = low; x >= 1 && x < 2 * SPAN; x += dir) {
          const a = prof[x], b = prof[x + dir];
          if (Number.isNaN(b)) return NaN;
          if (b >= half) return i / 3 + (x - SPAN + (dir * (half - a)) / Math.max(1e-6, b - a)) * STEP;
        }
        return NaN;
      };
      edges.push([i > 0 ? edge(-1) : NaN, i < 3 ? edge(1) : NaN]);
    }
    return [0, 1, 2].map((c) => {
      let lo = edges[c][1], hi = edges[c + 1][0];
      if (Number.isNaN(lo) || Math.abs(lo - c / 3) > 0.05) lo = c / 3 + GAP;
      if (Number.isNaN(hi) || Math.abs(hi - (c + 1) / 3) > 0.05) hi = (c + 1) / 3 - GAP;
      return [lo, hi];
    });
  });
}

// Whether four corners are a face that can be read: taken in turn (top left, top right, bottom
// right, bottom left) they go round clockwise, no corner bends inwards and no side is shorter than
// least points.
export function faceFits(corners, least = 24) {
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = corners[i], [bx, by] = corners[(i + 1) % 4], [cx, cy] = corners[(i + 2) % 4];
    if (Math.hypot(bx - ax, by - ay) < least) return false;
    if ((bx - ax) * (cy - by) - (by - ay) * (cx - bx) <= 0) return false;
  }
  return true;
}

export const medianOf = (list) => { const s = [...list].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; };
