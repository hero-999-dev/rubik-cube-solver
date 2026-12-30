// What the readers of the Gear Cube and the Mixup Cube share: their pieces stand out of the faces, so
// what a photo shows at a point of a face is worked out from the pieces themselves.
import { lab, apart } from './shots.js';

export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const carry = (m, v) => [0, 1, 2].map((r) => m[r * 3] * v[0] + m[r * 3 + 1] * v[1] + m[r * 3 + 2] * v[2]);

export const LETTERS = ['W', 'Y', 'R', 'O', 'G', 'B'], DARK = 1 << 6; // a set of colours is a number, one bit each

// The faces as a photo shows them: x to the right, y down.
export const FACES = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0], [-1, 0, 0], [0, 0, -1]].map((n) => {
  const right = n[1] ? [1, 0, 0] : cross([0, 1, 0], n);
  return { n, right, down: cross(right, n) };
});

// A square of a face, as shots.js lays patterns.
export const square = ([x, y], wide, high = wide) => (
  { xy: [x, y], area: wide * high, poly: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + (a * wide) / 2, y + (b * high) / 2]) });

const inside = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

// The colours a piece shows on a face near a point, as a set: at the point itself and so far to each side of it.
export function seenOn(cubie, { n, right, down }) {
  const flat = (points) => points.map((p) => { const q = carry(cubie.m, p); return [dot(q, right), dot(q, down)]; });
  const drawn = cubie.faces.flatMap((face) => {
    const up = carry(cubie.m, face.normal);
    if (dot(up, n) < 0.01) return [];
    const p = dot(up, carry(cubie.m, face.points[0]));
    return [{ color: face.color, poly: flat(face.points), sticker: face.color && flat(face.sticker || face.points), high: (x, y) => (p - x * dot(up, right) - y * dot(up, down)) / dot(up, n) }];
  });
  return (x, y, by = 0) => {
    let set = 0;
    for (const [dx, dy] of by ? [[0, 0], [by, 0], [-by, 0], [0, by], [0, -by]] : [[0, 0]]) {
      let top = null, least = -Infinity;
      for (const d of drawn) {
        if (!inside(d.poly, x + dx, y + dy)) continue;
        const high = d.high(x + dx, y + dy);
        if (high > least) { least = high; top = d; }
      }
      set |= top?.color && inside(top.sticker, x + dx, y + dy) ? 1 << LETTERS.indexOf(top.color) : DARK;
    }
    return set;
  };
}

// The six colours as these photos show them, from squares whose colour is known, and the dark body last.
export function paintsOf(letters, colors) {
  const labs = colors.map(lab);
  return [...LETTERS.map((l) => {
    const mine = labs.filter((_, i) => letters[i] === l);
    return [0, 1, 2].map((k) => mine.map((c) => c[k]).sort((a, b) => a - b)[mine.length >> 1]);
  }), [10, 0, 0]];
}
// How far each colour seen is from each of those, next to the nearest: nought for that one, never more than far.
export const costsOf = (colors, paints, far) => colors.map((c) => {
  const seen = lab(c), d = paints.map((p) => apart(seen, p)), least = Math.min(...d);
  return d.map((v) => Math.min(far, (v - least) / 20));
});
