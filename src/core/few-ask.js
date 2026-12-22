// What the solver process does for a cube built from one to five photos: reads one photo (step
// 'read'), completes a cube from what was read (step 'complete'), or does so with more photos of a cube
// worked on before (step 'join'). The desktop's and the browser's worker both call fewFrom, so that they
// answer alike. Pure: a photo comes as its pixels.

import { findFace } from './stickers.js';
import { faceColors } from './colors.js';
import { findCorner, nameCorner, DOUBT } from './corner.js';
import { fewPhotos, faceView, cornerView, cubeView, rehold } from './few.js';

const NAMES = ['W', 'Y', 'R', 'O', 'G', 'B'];
const USUAL = [[232, 232, 228], [232, 200, 40], [190, 32, 40], [240, 112, 28], [28, 160, 80], [24, 84, 184]];
const SPREAD = 0.09;  // how far a sticker's tone usually lies from that of its colour
const TRUST = 3;      // the usual tone of a colour weighs as much as this many stickers of the cube's own
const BURNT_OUT = 0.3; // the least doubt of a white that may be another colour burnt out by the light
const ROUNDS = 4;
const FAR = [0.15, 0.3]; // a tone this far from the usual one of its name begins to be doubted; so much further, for certain
const ODD = 0.2;      // the stickers lie so far from the usual colours as a rule: a cube in other colours (pastel, greys)
const LOST = 0.6; // a square doubted more than this is as good as not read

// Which of red, green and blue a colour leans to and how far from grey it is, as a point on the
// colour wheel: the same in bright light and in shadow (tone in colors.js).
function tone([r, g, b]) {
  const max = Math.max(r, g, b) + 12;
  return [(r - (g + b) / 2) / max, 0.866 * (g - b) / max];
}

// Names the stickers of photos taken face on when there are not six of them. colors.js shares the
// stickers out into six kinds of equally many, which takes all six faces; here each goes to the
// colour its tone is nearest to, the colours moving towards the cube's own as its stickers are named.
// faces: per photo, the colours faceColors gave. burnt: per photo, what the light burnt out (or null).
// Returns { cells: per photo, its cells as { name, doubt, next }, odd: the cube's colours are not the
// usual ones, so that names given one by one mean nothing }.
export function nameFlat(faces, burnt = []) {
  const usual = USUAL.map(tone), all = faces.flatMap((cells, p) => cells.map((rgb, i) => ({ p, i, at: tone(rgb), burnt: !!(burnt[p] && burnt[p][i]) })));
  let kinds = usual.map((v) => v.slice());
  const odds = (at) => {
    const cost = kinds.map((k) => ((at[0] - k[0]) ** 2 + (at[1] - k[1]) ** 2) / (2 * SPREAD * SPREAD)), least = Math.min(...cost);
    const share = cost.map((c) => Math.exp(least - c)), sum = share.reduce((a, b) => a + b, 0);
    return share.map((v) => v / sum);
  };
  for (let round = 0; round < ROUNDS; round++) {
    const sum = usual.map((k) => [k[0] * TRUST, k[1] * TRUST, TRUST]);
    for (const c of all) odds(c.at).forEach((v, k) => { sum[k][0] += v * c.at[0]; sum[k][1] += v * c.at[1]; sum[k][2] += v; });
    kinds = sum.map((s) => [s[0] / s[2], s[1] / s[2]]);
  }
  const out = faces.map(() => []), offs = [];
  for (const c of all) {
    const share = odds(c.at), order = NAMES.map((_n, k) => k).sort((a, b) => share[b] - share[a]);
    let doubt = 1 - share[order[0]];
    // A colour that is far from all six says little, however much nearer it is to one of them.
    const off = Math.hypot(c.at[0] - usual[order[0]][0], c.at[1] - usual[order[0]][1]);
    doubt = Math.max(doubt, Math.min(1, (off - FAR[0]) / FAR[1]));
    offs.push(off);
    // White is also what any colour looks like where the light burnt it out.
    if (order[0] === 0 && c.burnt && Math.hypot(...c.at) > 0.08) doubt = Math.max(doubt, BURNT_OUT);
    out[c.p][c.i] = { name: NAMES[order[0]], doubt, next: NAMES[order[1]] };
  }
  offs.sort((a, b) => a - b);
  return { cells: out, odd: offs.length > 0 && offs[offs.length >> 1] > ODD };
}

// One photo read as a cube of side n. A photo of a corner shows three faces (or two, along an edge),
// one taken straight on shows one; which it is, the photo itself says. A corner is looked for first: a
// face of an angled photo is often found as if it were taken straight on, hardly ever the reverse. Returns
// { ok, kind: 'corner', faces: { U, R, F: [{ name, doubt, next }] }, touch, scheme, forced, sure } or
// { ok, kind: 'face', rgb, burnt } (its colours are named together with the other photos', see
// nameFlat) or { ok: false, reason, size: the size it showed when that is another }.
export function readPhoto({ image, n }) {
  const found = findCorner(image, { size: n }), named = found.ok && found.n === n ? nameCorner(found) : { ok: false };
  if (named.ok) {
    const faces = {};
    for (const { face, cells } of found.faces) faces[face] = cells.map((c) => ({ name: c.name, doubt: c.hidden ? 1 : c.doubt, next: c.next }));
    return { ok: true, kind: 'corner', faces, scheme: named.scheme, forced: named.forced, sure: named.sure, partial: !!found.partial };
  }
  // A part of a larger cube seen at an angle often looks like a face of the size chosen, so the cube is
  // looked for once more with no size said before a face is believed.
  const free = found.reason === 'size' ? findCorner(image) : { ok: false };
  if (free.ok && free.n !== n) return { ok: false, reason: 'size', size: free.n };
  // A face is believed when it has the size chosen.
  const grid = findFace(image), side = grid.ok ? Math.max(grid.rows, grid.cols) : 0;
  if (side === n) {
    const flat = faceColors(image, grid, n);
    if (flat.ok && flat.n === n) return { ok: true, kind: 'face', rgb: flat.cells, burnt: flat.burnt || null };
  }
  return { ok: false, reason: found.reason || 'noCube', size: side !== n ? side : 0 };
}

const spread = (cells, n) => ['U', 'R', 'F', 'D', 'L', 'B'].flatMap((f) => cells[f] || new Array(n * n).fill(null));

const allMarked = (photos) => photos.length > 0 && photos.every((p) => p.kind === 'face' && p.face);
// The views a set of photos gives: what they show, with the squares that are as good as unread left
// open, and which squares are doubted. photos: what readPhoto gave, the face-on ones with cells and,
// when the user marked it, face. marked: whether those marks are gone by.
function viewsOf(photos, strict, marked) {
  const read = (cells) => cells.map((c) => (c && c.doubt <= (strict ? DOUBT : LOST) ? c.name : null));
  const named = marked && allMarked(photos);
  return photos.map((p) => {
    if (p.kind === 'corner') return cornerView(...['U', 'R', 'F'].map((f) => (p.faces[f] ? read(p.faces[f]) : null)));
    return faceView(read(p.cells), named ? p.face : undefined);
  });
}

// The cube made whole. photos: see viewsOf. base: 54 (24) colours of a cube already worked on, null
// where open; it comes first, so the cube stays the way it is held. Returns what fewPhotos gives, the
// numbers of cubes as text, and besides:
// seen: per square of the likely cube, whether a photo (or base) showed it; doubt: the squares whose
// colour was read with doubt, as { square: the colour it may be instead }; cells: per photo, its faces as
// they were named; unmarked: the faces the user chose did not fit and were left aside; mirrored: the
// photos (their numbers) that show a corner as in a mirror.
export function complete({ photos = [], base = null, n, options = {} }) {
  photos = photos.map((p) => ({ ...p })); // named anew each time, as one set and then in another
  const flats = photos.filter((p) => p.kind === 'face' && !p.cells); // the others were set right by hand
  if (flats.length) {
    const named = nameFlat(flats.map((p) => p.rgb), flats.map((p) => p.burnt));
    if (named.odd) return { ok: false, problem: 'odd', repairs: [] };
    named.cells.forEach((cells, i) => { flats[i].cells = cells; });
  }
  const first = base ? [cubeView(base)] : [];
  const ask = (list) => {
    const r = fewPhotos(list, n, options);
    // A cube painted another way than most is asked for by itself: it is the rarer answer.
    return !r.ok && r.painting ? fewPhotos(list, n, { ...options, anyScheme: true }) : r;
  };
  const attempt = (marked) => {
    const views = [...first, ...viewsOf(photos, false, marked)], r = ask(views);
    // The doubted squares left open: more of the cube is a guess then, but one there can be.
    if (!r.ok && r.problem !== 'time' && photos.some((p) => cellsOf(p).some((c) => c && c.doubt > DOUBT))) {
      const open = [...first, ...viewsOf(photos, true, marked)], again = ask(open);
      if (again.ok) return { views: open, r: again, opened: true };
    }
    return { views, r };
  };
  let { views, r, opened = false } = attempt(true), unmarked = false;
  // One face chosen wrong makes the colours lie as on no usual cube, or fit none at all.
  if (allMarked(photos) && (r.ok ? r.scheme === 'other' : r.problem !== 'time')) {
    const free = attempt(false);
    if (free.r.ok ? free.r.scheme === 'usual' : !r.ok && free.r.problem === 'sameface') { ({ views, r, opened = false } = free); unmarked = r.ok; }
  }
  const cells = photos.map((p) => (p.kind === 'corner' ? p.faces : { F: p.cells }));
  const mirrored = photos.flatMap((p, i) => (p.scheme === 'mirror' ? [i] : []));
  if (!r.ok) return plain({ ...r, cells, mirrored });
  const total = 6 * n * n, seen = new Array(total).fill(false), doubt = {};
  views.forEach((view, i) => {
    if (r.holds[i] === null || r.holds[i] === undefined) return;
    rehold(spread(view.cells, n), n, r.holds[i]).forEach((c, at) => { if (c) seen[at] = true; });
    if (i < first.length) return;
    const p = photos[i - first.length];
    rehold(spread(p.kind === 'corner' ? p.faces : { U: p.cells }, n), n, r.holds[i]).forEach((c, square) => {
      if (!c || !seen[square] || c.doubt <= DOUBT || (base && base[square])) return;
      doubt[square] = c.next === r.likely.colors[square] ? c.name : c.next;
    });
  });
  return plain({ ...r, seen, doubt, cells, unmarked, mirrored, opened });
}
// Which of two answers says more: the one fewer cubes fit, or else the one with more squares seen.
const unseen = (r) => r.seen.filter((s) => !s).length;
const closer = (a, b) => (BigInt(a.total) === BigInt(b.total) ? unseen(a) < unseen(b) : BigInt(a.total) < BigInt(b.total));
const cellsOf = (p) => (p.kind === 'corner' ? Object.values(p.faces).flat() : p.cells || []);

// More photos of a cube worked on before. old: the photos it had; photos: the new ones; base: the squares
// known, when some were painted, else null; loose: base leaves squares open that the old photos show.
// Returns what complete gives, and besides:
// how: 'added' to the old ones, 'replaced' one of them that did not fit, or the new photos were taken
// alone, as they did not agree ('apart'), came to more than six with the old ones ('many') or could not be
// compared in time ('time'); used: the old photos (their numbers) the cube was made from; based: whether
// the squares painted were kept, unfit: they did not fit the photos; opened: they agree only with the
// doubted squares left open.
export function join({ old, photos, base = null, loose = false, n, options = {} }) {
  let how = 'many', added = null;
  const every = old.map((_p, i) => i);
  if (old.length + photos.length <= 6) {
    if (base) {
      const r = complete({ photos: loose ? [...old, ...photos] : photos, base, n, options });
      if (r.ok) return { ...r, how: 'added', used: every, based: true, unfit: false };
    }
    const r = complete({ photos: [...old, ...photos], n, options });
    if (r.ok) added = { ...r, how: 'added', used: every, based: false, unfit: !!base };
    // Agreeing only with doubted squares left open, one of the old photos may still be the one read wrong.
    if (added && !r.opened) return added;
    how = r.problem === 'time' ? 'time' : 'apart';
  }
  // One photo taken again, as the first was read wrong: it stands where the old one stood. Of the old
  // photos the one is left out without which the fewest cubes fit; if they do agree with it, only when
  // the rest says more without it.
  let best = null;
  if (photos.length === 1 && old.length > 1) for (const out of every) {
    const used = every.filter((i) => i !== out), r = complete({ photos: [...used.map((i) => old[i]), ...photos], n, options: { repair: false, ms: 2000, ...options } });
    if (r.ok && r.scheme === 'usual' && (!best || closer(r, best)) && (!added || closer(r, added))) best = { ...r, how: 'replaced', used, based: false, unfit: !!base };
  }
  return best || added || { ...complete({ photos, n, options }), how, used: [], based: false, unfit: false };
}

// The same with more than one set of photos worked on before: sets: [{ photos, base, loose, screen }], tried in
// that order. Returns what join gives for the first set the new photos agree with as read, set being its
// number; if they agree with some only with doubted squares left open or a photo left out, for the one
// of those that says most; if with none, for the set of the cube on screen, or else the last one.
export function joinAny({ sets, photos, n, options = {} }) {
  let last = null, best = null;
  for (const [set, { photos: old, base = null, loose = false, screen }] of sets.entries()) {
    const r = { ...join({ old, photos, base, loose, n, options }), set };
    if (r.ok && (r.how === 'added' || r.how === 'replaced')) {
      if (r.how === 'added' && !r.opened) return r;
      if (!best || closer(r, best)) best = r;
    }
    if (!last || !sets[last.set].screen || screen) last = r;
  }
  return best || last;
}

// The counts are BigInts, which not every way between the processes carries.
const plain = (v) => (typeof v === 'bigint' ? String(v) : Array.isArray(v) ? v.map(plain)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plain(x)])) : v);

export function fewFrom(payload) {
  if (payload.step === 'read') return readPhoto(payload);
  if (payload.step === 'complete') return complete(payload);
  if (payload.step === 'join') return joinAny(payload);
  return { ok: false, error: 'unknown step' };
}
