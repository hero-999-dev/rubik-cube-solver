// A plain 4x4 or 5x5 from photos of two opposite corners. Each photo shows three faces whole, so the two
// show every sticker: nothing is guessed, and what is not seen is not filled in (core/few.js does that for
// the 2x2 and the 3x3). Pure; runs in the solver process (core/few-ask.js).
//
// The faces of one photo stand to each other as the photo shows them. How the second photo is held beside
// the first can only be one of three ways, a third of a turn apart about the line through the two corners;
// the pieces say which.

import { findCorner } from './corner.js';
import { nameColors } from './colors.js';
import { rehold } from './few.js';
import { isValid, usualColors } from './validate.js';

export const PAIR_SIZES = [4, 5];
const LONGER = 30000; // the second look, when the first ran out of time (ms)
const SEEN = ['U', 'R', 'F'], FACES = ['U', 'R', 'F', 'D', 'L', 'B'];

// One photo: { ok, faces: { rgb, burnt } of U, R and F as the photo shows them } or { ok: false, reason }.
export function readCornerOf({ image, n, ms }) {
  let got = findCorner(image, { size: n, ms });
  if (!got.ok && got.late && !(ms > LONGER)) got = findCorner(image, { size: n, ms: LONGER }); // a slow phone, not a photo without a cube
  if (!got.ok) return { ok: false, reason: got.reason };
  if (got.faces.length < 3) return { ok: false, reason: got.late ? 'time' : 'faces' };
  if (got.hidden) return { ok: false, reason: 'hidden' };
  const at = SEEN.map((f) => got.faces.find((x) => x.face === f));
  return { ok: true, faces: at.map((f) => ({ rgb: f.cells.map((c) => c.rgb), burnt: f.cells.map((c) => c.burnt) })) };
}

// The ways to hold a cube that bring its U, R and F to the three faces that lie across from them.
function across(n) {
  const names = FACES.flatMap((f) => Array(n * n).fill(f));
  return [...Array(24).keys()].filter((k) => rehold(names, n, k).slice(0, 3 * n * n).every((f) => !SEEN.includes(f)));
}

// The cubes two photos fit: { colors: a letter for each sticker, U R F D L B, rgb: the colour seen at each }.
function waysOf(a, b, n) {
  const six = [...a.faces, ...b.faces], half = 3 * n * n;
  const read = nameColors(six.map((f) => f.rgb), six.map((f) => f.burnt));
  if (!read.ok) return [];
  const swapped = (read.doubts || []).map((d) => {
    const faces = read.faces.map((f) => f.slice()), [fa, ia] = d.a, [fb, ib] = d.b;
    [faces[fa][ia], faces[fb][ib]] = [faces[fb][ib], faces[fa][ia]];
    return faces;
  });
  const rgb = six.flatMap((f) => f.rgb), blank = Array(half).fill(null);
  for (const [i, faces] of [read.faces, ...(read.others || []).map((o) => o.faces), ...swapped].entries()) {
    const letters = faces.flat(), ways = [];
    for (const k of across(n)) {
      const joined = (list) => list.slice(0, half).concat(rehold(list.slice(half).concat(blank), n, k).slice(half));
      const colors = joined(letters);
      if (isValid(colors, n)) ways.push({ colors, rgb: joined(rgb), usual: usualColors(colors, n), doubted: i > 0 });
    }
    if (ways.length) return ways;
  }
  return [];
}

// photos: what readCornerOf gave for each. Two of them that show opposite corners are looked for.
// Returns { ok, colors, rgb, ways: how many cubes fit, usual: of them painted the usual way, doubted: two
// colours close to each other were told apart by the pieces, pair } or { ok: false }.
export function joinCorners({ photos, n }) {
  for (let i = 0; i < photos.length; i++)
    for (let j = i + 1; j < photos.length; j++) {
      const ways = waysOf(photos[i], photos[j], n).sort((a, b) => b.usual - a.usual);
      if (ways.length) return { ok: true, ...ways[0], ways: ways.length, usual: ways.filter((w) => w.usual).length, pair: [i, j] };
    }
  return { ok: false };
}
