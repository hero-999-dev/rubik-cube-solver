// What the solver process does for a cube built from one to five photos: reads one photo (step
// 'read'), completes a cube from what was read (step 'complete'), or does so with more photos of a cube
// worked on before (step 'join'). The desktop's and the browser's worker both call fewFrom, so that they
// answer alike. Pure: a photo comes as its pixels.

import { findFace } from './stickers.js';
import { faceColors } from './colors.js';
import { findCorner, nameCorner, DOUBT } from './corner.js';
import { likeKinds, kindLetters, kindLook, clashOf, foreign, greyed } from './few-kinds.js';
import { fitKinds } from './few-fit.js';
import { fewPhotos, faceView, cornerView, cubeView, rehold } from './few.js';
import { boxStep } from './box-few.js';
import { readCornerOf, joinCorners } from './corner-pair.js';
import { readSkewbCorner, joinSkewb } from './skewb-pair.js';

const NAMES = ['W', 'Y', 'R', 'O', 'G', 'B'];
const USUAL = [[232, 232, 228], [232, 200, 40], [190, 32, 40], [240, 112, 28], [28, 160, 80], [24, 84, 184]];
const SPREAD = 0.09;  // how far a sticker's tone usually lies from that of its colour
const TRUST = 3;      // the usual tone of a colour weighs as much as this many stickers of the cube's own
const BURNT_OUT = 0.3; // the least doubt of a white that may be another colour burnt out by the light
const ROUNDS = 4;
const FAR = [0.15, 0.3]; // a tone this far from the usual one of its name begins to be doubted; so much further, for certain
const ODD = 0.2;      // the stickers lie so far from the usual colours as a rule: a cube in other colours (pastel, greys)
const LOST = 0.6; // a square doubted more than this is as good as not read
const MOST = 1 / 3; // colours sorted by likeness are believed with up to this share of the squares doubted
const SHAKY = 0.5;  // with this share doubted the names of the usual colours say little
const CLASH = 0.5;  // the doubt of a square whose name the likeness of the colours speaks against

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

const LONGER = 30000; // the second look for a corner, when the first ran out of time (ms)

// One photo read as a cube of side n. A photo of a corner shows three faces (or two, along an edge),
// one taken straight on shows one; which it is, the photo itself says. A corner is looked for first: a
// face of an angled photo is often found as if it were taken straight on, hardly ever the reverse. Returns
// { ok, kind: 'corner', faces: { U, R, F: [{ name, doubt, next, rgb, hidden }] }, touch, scheme, forced, sure } or
// { ok, kind: 'face', rgb, burnt, raw } (its colours are named together with the other photos', see
// nameFlat; raw: as the photo shows them, the grey of the cube's body not taken off) or
// { ok: false, reason (findCorner's; time: it may be read when tried again), size: the size it showed when that is another }.
// ms: how long a corner is looked for at first (findCorner's own limit when not given).
export function readPhoto({ image, n, ms }) {
  let found = findCorner(image, { size: n, ms });
  // Time ran out before a cube was found: a slow phone or a busy computer, not a photo without one. A
  // corner left there would be taken for a face, or for nothing, so it is looked for once more, longer.
  if (!found.ok && found.late && !(ms > LONGER)) { ms = LONGER; found = findCorner(image, { size: n, ms }); }
  const named = found.ok && found.n === n ? nameCorner(found) : { ok: false };
  if (named.ok) {
    const faces = {};
    for (const { face, cells } of found.faces) faces[face] = cells.map((c) => ({ name: c.name, doubt: c.hidden ? 1 : c.doubt, next: c.next, rgb: c.rgb, hidden: c.hidden }));
    return { ok: true, kind: 'corner', faces, scheme: named.scheme, forced: named.forced, sure: named.sure, partial: !!found.partial };
  }
  // A part of a larger cube seen at an angle often looks like a face of the size chosen, so the cube is
  // looked for once more with no size said before a face is believed.
  const free = found.reason === 'size' ? findCorner(image, { ms }) : { ok: false };
  if (free.ok && free.n !== n) return { ok: false, reason: 'size', size: free.n };
  // A face is believed when it has the size chosen.
  const grid = findFace(image), side = grid.ok ? Math.max(grid.rows, grid.cols) : 0;
  if (side === n) {
    const flat = faceColors(image, grid, n);
    if (flat.ok && flat.n === n) return { ok: true, kind: 'face', rgb: flat.cells, burnt: flat.burnt || null, raw: flat.shown };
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

// Lays photos with named squares together. alike: their colours were sorted by likeness, so that their
// letters say nothing about how the cube is painted. Returns { r: what fewPhotos gives, views, opened: only
// with the doubted squares left open, unmarked: the faces the user chose were left aside }.
function lay({ photos, first, n, options, alike = false }) {
  const ask = (list) => {
    if (alike) return fewPhotos(list, n, { ...options, repair: false, anyScheme: 'all' });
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
    return { views, r, opened: false };
  };
  const got = attempt(true);
  // One face chosen wrong makes the colours lie as on no usual cube, or fit none at all.
  if (allMarked(photos) && (got.r.ok ? got.r.scheme === 'other' && !alike : got.r.problem !== 'time')) {
    const free = attempt(false);
    if (free.r.ok ? free.r.scheme === 'usual' || alike : !got.r.ok && free.r.problem === 'sameface') return { ...free, unmarked: free.r.ok };
  }
  return { ...got, unmarked: false };
}

// The photos with their squares named by the usual colours. Returns { photos, odd: see nameFlat }.
function named(given) {
  // Named and doubted anew each time, as one set and then in another.
  const copy = (list) => list && list.map((c) => ({ ...c }));
  const photos = given.map((p) => (p.kind === 'corner' ? { ...p, faces: Object.fromEntries(Object.entries(p.faces).map(([f, l]) => [f, copy(l)])) } : { ...p, cells: copy(p.cells) }));
  const flats = photos.filter((p) => p.kind === 'face' && !p.cells); // the others were set right by hand
  if (flats.length) {
    const got = nameFlat(flats.map((p) => p.rgb), flats.map((p) => p.burnt));
    if (got.odd) return { photos, odd: true };
    got.cells.forEach((cells, i) => { flats[i].cells = cells; });
  }
  return { photos, odd: false };
}
// The photos read by the usual colours. Returns what lay gives and the photos with their squares named.
function byNames(given, first, n, options) {
  const { photos, odd } = named(given);
  return odd ? { photos, r: { ok: false, problem: 'odd', repairs: [] } } : { ...lay({ photos, first, n, options }), photos };
}
const namesOf = (photos, faces) => faces.flatMap(({ photo, f }) => (photos[photo].kind === 'corner' ? photos[photo].faces[f] : photos[photo].cells));

// The faces of photos, in the order their squares are numbered here, as the photos show them; null when
// that is not known of all (photos kept from an older version, squares set right by hand).
const facesOf = (p) => (p.kind === 'corner' ? Object.keys(p.faces).filter((f) => p.faces[f]) : ['F']);
function rawFaces(photos) {
  const out = photos.flatMap((p, photo) => facesOf(p).map((f) => ({ photo, f, cells: p.byHand || (p.kind === 'face' && p.cells) ? null
    : p.kind === 'corner' ? p.faces[f].map((c) => ({ rgb: c.rgb, hidden: c.hidden })) : p.raw && p.raw.map((rgb) => ({ rgb, hidden: false })) })));
  return out.length && out.every((x) => x.cells && x.cells.every((c) => Array.isArray(c.rgb))) ? out : null;
}
const sorted = (faces, n) => faces && likeKinds(faces.map((x) => x.cells), n, faces.map((x) => x.photo));

// The photos read by the likeness of their colours. kinds: what the letters of a cube worked on before
// stood for. Returns the same as byNames, and besides doubts: the share of the squares seen that are doubted,
// near: the colours are the usual ones, odd: one of them is on no usual cube, kinds, look: the colours to
// draw the cube in, or null.
function byLikeness(given, faces, got, first, n, options, kinds = null) {
  const { letters, near } = kindLetters(got.means, kinds), name = (k) => letters[k] || null;
  const photos = given.map((p) => (p.kind === 'corner' ? { ...p, faces: {} } : { ...p })), names = [];
  faces.forEach(({ photo, f, cells }, i) => {
    const list = cells.map((_c, j) => { const at = i * n * n + j; return { name: name(got.kind[at]), doubt: got.doubt[at], next: name(got.next[at]) || name(got.kind[at]) }; });
    if (photos[photo].kind === 'corner') photos[photo].faces[f] = list; else photos[photo].cells = list;
    names.push(list.map((c) => (c.doubt <= DOUBT ? c.name : null)));
  });
  const seen = got.kind.filter((k) => k >= 0).length;
  return { photos, near, doubts: got.doubt.filter((d, i) => got.kind[i] >= 0 && d > DOUBT).length / seen,
    odd: foreign(got.means) || greyed(faces.map((x) => x.cells), got), kinds: { ...kinds, ...Object.fromEntries(letters.map((l, k) => [l, got.means[k]])) },
    look: kindLook(faces.map((x) => x.cells), names, got.light), lay: () => lay({ photos, first, n, options, alike: true }) };
}

// The same for a cube that keeps the names of the usual colours, one of them being wrong: what they stand for.
function byPhotos(faces, cells, got) {
  const each = faces[0].cells.length, votes = new Map(), letters = {}, kinds = {};
  // Each kind takes the letter most of its squares have, the firm ones before the doubted.
  cells.forEach((c, i) => { const k = got.kind[i], key = k + c.name; if (k >= 0 && c.name) votes.set(key, { k, l: c.name, sum: (votes.get(key)?.sum || 0) + (c.doubt <= DOUBT ? 100 : 1) }); });
  for (const { k, l } of [...votes.values()].sort((a, b) => b.sum - a.sum)) if (!letters[k] && !kinds[l]) { letters[k] = l; kinds[l] = got.means[k]; }
  const names = cells.map((_c, i) => (got.doubt[i] <= DOUBT ? letters[got.kind[i]] || null : null));
  return { own: true, kinds, look: kindLook(faces.map((x) => x.cells), faces.map((_f, i) => names.slice(i * each, (i + 1) * each)), got.light) };
}

// Whether two cubes are one and the same but for what their colours are called and how they are held: what
// each letter of the one is on the other, or null.
function alike(a, b, n) {
  for (let k = 0; k < 24; k++) {
    const c = rehold(b, n, k), to = {}, back = {};
    if (a.every((x, i) => (to[x] ??= c[i]) === c[i] && (back[c[i]] ??= x) === x)) return to;
  }
  return null;
}

// Whether squares painted (null where open) are those of the cube made, held some way. The colours of a
// cube with unusual ones may go by other names there; a usual one's are called what they are.
const stands = (base, { likely, own }, n) => Array.from({ length: 24 }).some((_, k) => {
  const c = rehold(likely.colors, n, k), to = {}, back = {};
  return base.every((x, i) => !x || ((own || x === c[i]) && (to[x] ??= c[i]) === c[i] && (back[c[i]] ??= x) === x));
});

// The photo that would settle a cube in unusual colours: 'opposite' the other corner, 'rest' the faces not
// seen yet, 'six' nothing less than a photo of each face.
const wanted = (photos) => {
  const faces = photos.reduce((s, p) => s + facesOf(p).length, 0);
  return photos.length === 1 && faces === 3 ? 'opposite' : faces < 5 ? 'rest' : 'six';
};

// The cube made whole. photos: see viewsOf. base: 54 (24) colours of a cube already worked on, null
// where open; it comes first, so the cube stays the way it is held. kinds: for a cube whose colours were
// sorted by likeness before, what this gave as kinds; beside: photos of it that are looked at for their
// colours only (a cube with one unusual colour is named by the usual ones until enough of it is seen). Returns what fewPhotos gives, the numbers of cubes as text, and besides:
// seen: per square of the likely cube, whether a photo (or base) showed it; doubt: the squares whose
// colour was read with doubt, as { square: the colour it may be instead }; cells: per photo, its faces as
// they were named; whole: the photos show every square, those left open too; unmarked: the faces the user chose did not fit and were left aside; mirrored: the
// photos (their numbers) that show a corner as in a mirror; own: the colours are not the usual ones, the
// letters being labels only (sorted by their likeness, or named so that the pieces fit); look: the colours the photos show then,
// { letter: 0xrrggbb }, or null; shaky, other: see besides; ask: which photo would settle the cube if its colours are unusual (see wanted).
export function complete({ photos = [], base = null, kinds = null, beside = [], n, options = {} }) {
  const first = base ? [cubeView(base)] : [];
  if (kinds) {
    if (!photos.length) return told({ ...lay({ photos, first, n, options, alike: true }), photos }, { first, base, n }, { own: true, kinds });
    const all = [...photos, ...beside], faces = rawFaces(all), got = sorted(faces, n);
    if (!got) return told({ photos, r: { ok: false, problem: 'odd', repairs: [], ask: wanted(all) } }, { first, base, n });
    const like = byLikeness(all, faces, got, first, n, options, kinds);
    const mine = like.photos.slice(0, photos.length);
    return told({ ...lay({ photos: mine, first, n, options, alike: true }), photos: mine }, { first, base, n }, { own: true, kinds: like.kinds, look: like.look });
  }
  // The usual colours come first, and what they give is kept unless the colours themselves speak against it.
  const usual = byNames(photos, first, n, options);
  if (base) return told(usual, { first, base, n }, photos.length && usual.r.ok ? besides(usual, [...photos, ...beside], n, options) : {});
  const faces = rawFaces(photos), got = sorted(faces, n), one = photos.length === 1;
  const odd = usual.r.problem === 'odd';
  if (!got) return told(odd ? { ...usual, r: { ...usual.r, ask: wanted(photos) } } : usual, { first, base, n });
  const cells = odd ? [] : namesOf(usual.photos, faces);
  const clash = clashOf(cells.map((c) => c.name), cells.map((c) => c.doubt), got), shown = cells.filter((_c, i) => got.kind[i] >= 0);
  const shaky = odd || shown.filter((c) => c.doubt > DOUBT).length >= SHAKY * shown.length;
  // One photo that fits a cube keeps the usual names, however doubtful: gloss does to ordinary colours what
  // looks like others, and the pieces of three faces cannot tell. More photos can: one cube alone must
  // be left, and the same one when the usual names left one too.
  const only = usual.r.ok && usual.r.total === 1n;
  // One face alone is not worth sorting: there is nothing on it to compare with.
  const like = byLikeness(photos, faces, got, first, n, options);
  // One of the colours is on no usual cube, so that its name is wrong even where the names leave one cube.
  const odds = !one && like.odd, near = like.near && !odds;
  let laid = null;
  const sort = () => (laid ??= !near && like.doubts <= MOST && like.lay());
  // Then the names stay only if they are firm throughout; else the sorting has more to say.
  const firm = only && !clash.length && !usual.opened && usual.r.scheme === 'usual' && cells.every((c, i) => got.kind[i] < 0 || c.doubt <= DOUBT);
  if (usual.r.ok ? !one && (!only || shaky || (odds && !firm)) : usual.r.problem !== 'time' && faces.length > 1) {
    // Colours too much alike for that: in two photos that show every square the pieces may bear the sorting out.
    // Not asked where the usual names leave one usual cube: ordinary colours, faded, are no unusual ones.
    if (!near && !(only && usual.r.scheme === 'usual') && photos.length === 2 && photos.every((p) => p.kind === 'corner') && !(sort() && laid.r.ok && laid.r.total === 1n)) {
      const fit = fitKinds(n, got), whole = fit && byLikeness(photos, faces, fit, first, n, options), done = whole && whole.lay();
      if (done && done.r.ok && done.r.total === 1n && (!only || alike(usual.r.likely.colors, done.r.likely.colors, n))) {
        return told({ ...done, photos: whole.photos }, { first, base, n }, { own: true, kinds: whole.kinds, look: whole.look });
      }
    }
    if (sort() && laid.r.ok && (laid.r.total === 1n ? !only || alike(usual.r.likely.colors, laid.r.likely.colors, n) : !usual.r.ok && shaky)) {
      // As long as more than one cube fits, the pieces have not checked the sorting: all of it stays doubted.
      const open = one || laid.r.total !== 1n;
      if (open) for (const p of like.photos) for (const c of cellsOf(p)) c.doubt = Math.max(c.doubt, CLASH);
      return told({ ...laid, r: { ...laid.r, ...(open && { ask: wanted(photos) }) }, photos: like.photos }, { first, base, n }, { own: true, kinds: like.kinds, look: like.look });
    }
  }
  // The names the likeness speaks against are doubted; but where more photos than one fit a cube, only if
  // the sorting makes one too: else it is the sorting that is wrong, as gloss makes it on ordinary colours.
  // Each leaving one cube, and not the same: no square is certain then.
  const spoken = (clash.length > 0 && (usual.r.ok && !one ? odds || (sort() && laid.r.ok) : !near)) || (odds && usual.r.ok && !firm);
  const rival = spoken && only && !one && ((laid && laid.r.ok && laid.r.total === 1n && !alike(usual.r.likely.colors, laid.r.likely.colors, n)) || (odds && usual.r.scheme === 'other'));
  if (spoken) for (const i of rival ? cells.keys() : clash) cells[i].doubt = Math.max(cells[i].doubt, CLASH);
  if (usual.r.ok ? rival || (one && shaky) : odd || shaky || clash.length) return told({ ...usual, r: { ...usual.r, ask: wanted(photos) } }, { first, base, n });
  // The names of the cube stay, but it is drawn in the colours of the photos.
  return told(usual, { first, base, n }, odds && usual.r.ok && !clash.length ? byPhotos(faces, cells, got) : {});
}

// What the colours of the photos say of a cube made with squares known beforehand and the usual names (usual:
// what byNames gave), all: every photo of it. {} while they are the usual ones; else what they stand for, or, when
// the names fit badly and the photos by themselves do not give this cube for certain, shaky: every square seen is
// doubted; other: they give another one for certain. Pale colours have no hue that tells them from the usual ones,
// so a cube the names do not settle is sorted by its photos too.
function besides(usual, all, n, options) {
  const faces = all.length > 1 ? rawFaces(all) : null, got = sorted(faces, n);
  if (!got) return {};
  const strange = foreign(got.means) || greyed(faces.map((x) => x.cells), got);
  const { photos, odd } = named(all), cells = odd ? [] : namesOf(photos, faces);
  const settled = !odd && usual.r.scheme === 'usual' && usual.r.total === 1n && !usual.opened;
  if (!strange && settled && cells.every((c, i) => got.kind[i] < 0 || c.doubt <= DOUBT)) return {};
  const agree = !odd && usual.r.scheme === 'usual' && !clashOf(cells.map((c) => c.name), cells.map((c) => c.doubt), got).length;
  if (strange && settled && agree) return byPhotos(faces, cells, got);
  const alone = complete({ photos: all, n, options });
  const sure = alone.ok && !!alone.own && alone.total === '1', to = sure && alike(alone.likely.colors, usual.r.likely.colors, n);
  if (!to && !sure) return !strange ? {} : agree ? byPhotos(faces, cells, got) : { shaky: true };
  if (!to) return { shaky: true, other: true };
  const letters = (list) => list && Object.fromEntries(Object.entries(list).map(([l, v]) => [to[l] || l, v]));
  // The photos show every square for certain, and it is the same cube: none is left open by a name they gave
  // wrong, and no other cube is left either.
  const full = !alone.likely.unseen.length && !Object.keys(alone.doubt).length, { colors } = usual.r.likely;
  return { own: true, kinds: letters(alone.kinds), look: letters(alone.look),
    ...(full && { seen: alone.seen, doubt: {}, unseen: [[]], loose: [[]], likely: { ...usual.r.likely, unseen: [], rule: 'only', accidental: null, ties: 1 }, opened: false, whole: true,
      total: 1n, exact: true, ask: undefined, certain: [], odds: colors.map((c) => ({ [c]: 1 })), list: [colors], layout: [0], ways: 1, schemes: [[usual.r.schemes[0][0], 1n]] }) };
}

// What complete says of a cube laid together.
function told({ r, views, photos, opened, unmarked }, { first, base, n }, more = {}) {
  const cells = photos.map((p) => (p.kind === 'corner' ? p.faces : { F: p.cells }));
  const mirrored = more.own ? [] : photos.flatMap((p, i) => (p.scheme === 'mirror' ? [i] : []));
  if (!r.ok) return plain({ ...r, ...(r.problem !== 'odd' && { cells, mirrored }), ...more });
  const seen = new Array(6 * n * n).fill(false), taken = seen.slice(), doubt = {};
  views.forEach((view, i) => {
    if (r.holds[i] === null || r.holds[i] === undefined) return;
    rehold(spread(view.cells, n), n, r.holds[i]).forEach((c, at) => { if (c) seen[at] = true; });
    if (i < first.length) return;
    const p = photos[i - first.length];
    rehold(spread(p.kind === 'corner' ? p.faces : { U: p.cells }, n), n, r.holds[i]).forEach((c, square) => {
      if (c) taken[square] = true;
      if (!c || !seen[square] || c.doubt <= DOUBT || (base && base[square])) return;
      doubt[square] = c.next === r.likely.colors[square] ? c.name : c.next;
    });
  });
  if (more.shaky) seen.forEach((s, i) => { if (s) doubt[i] ??= r.likely.colors[i]; });
  return plain({ ...r, seen, doubt, cells, unmarked, mirrored, opened, whole: taken.every((t, i) => t || seen[i]), ...more });
}
// Which of two answers says more: the one fewer cubes fit, or else the one with more squares seen.
const unseen = (r) => r.seen.filter((s) => !s).length;
const closer = (a, b) => (BigInt(a.total) === BigInt(b.total) ? unseen(a) < unseen(b) : BigInt(a.total) < BigInt(b.total));
const cellsOf = (p) => (p.kind === 'corner' ? Object.values(p.faces).flat() : p.cells || []);

// The cube that the first two of these photos settle by themselves, sorted by likeness and with nothing left open,
// or null. More photos can leave it open again: a face seen twice keeps the pieces from bearing the sorting out.
function settledBy(photos, n, options) {
  const two = photos.slice(0, 2);
  if (two.length < 2 || two.some((p) => p.kind !== 'corner')) return null;
  const r = complete({ photos: two, n, options });
  return r.ok && r.own && r.total === '1' && !r.likely.unseen.length && !Object.keys(r.doubt).length ? r : null;
}

// More photos of a cube worked on before. old: the photos it had; photos: the new ones; base: the squares
// known, when some were painted, else null; held: their marks (marks.js), or null; kinds: see complete; loose: base leaves
// squares open that the old photos show.
// Returns what complete gives, and besides:
// how: 'added' to the old ones, 'replaced' one of them that did not fit, or the new photos were taken
// alone, as they did not agree ('apart'), came to more than six with the old ones ('many') or could not be
// compared in time ('time'); used: the old photos (their numbers) the cube was made from; based: whether
// the squares known went into it as they were; unfit: they did not, and some of them that no photo left in doubt
// are not those of the cube the photos gave; opened: they agree only with the doubted squares left open.
export function join({ old, photos, base = null, held = null, kinds = null, loose = false, n, options = {} }) {
  let how = 'many', added = null;
  // A square still marked as doubted is the photo's word, not the user's.
  const said = base && base.map((c, i) => (held && held[i] === 'doubt' ? null : c)), unfit = (r) => !!said && !stands(said, r, n);
  const every = old.map((_p, i) => i);
  if (old.length + photos.length <= 6) {
    if (base) {
      const r = complete({ photos: loose ? [...old, ...photos] : photos, base, kinds, beside: loose ? [] : old, n, options });
      // Squares painted under wrong names give way to photos that make a cube of their own.
      if (r.ok && !r.other) return { ...r, how: 'added', used: every, based: true, unfit: false };
    }
    const r = complete({ photos: [...old, ...photos], n, options });
    if (r.ok) added = { ...r, how: 'added', used: every, based: false, unfit: unfit(r) };
    // Left open, though the first two photos settled the cube: the others are laid on that one.
    if (!base && (!added || added.opened || added.total !== '1' || Object.keys(added.doubt).length)) {
      const alone = settledBy(old, n, options), rest = [...old.slice(2), ...photos];
      const more = alone && complete({ photos: rest, base: alone.likely.colors, kinds: alone.kinds, beside: old.slice(0, 2), n, options });
      if (more && more.ok) return { ...more, how: 'added', used: every, based: false, unfit: false };
    }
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
    if (r.ok && (r.own || r.scheme === 'usual') && (!best || closer(r, best)) && (!added || closer(r, added))) best = { ...r, how: 'replaced', used, based: false, unfit: unfit(r) };
  }
  return best || added || { ...complete({ photos, n, options }), how, used: [], based: false, unfit: false };
}

// The same with more than one set of photos worked on before: sets: [{ photos, base, held, kinds, loose, screen }], tried in
// that order. Returns what join gives for the first set the new photos agree with as read, set being its
// number; if they agree with some only with doubted squares left open or a photo left out, for the one
// of those that says most; if with none, for the set of the cube on screen, or else the last one.
export function joinAny({ sets, photos, n, options = {} }) {
  let last = null, best = null;
  for (const [set, { photos: old, base = null, held = null, kinds = null, loose = false, screen }] of sets.entries()) {
    const r = { ...join({ old, photos, base, held, kinds, loose, n, options }), set };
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
  if (payload.step === 'corner') return readCornerOf(payload);
  if (payload.step === 'corners') return joinCorners(payload);
  if (payload.step === 'skewb') return readSkewbCorner(payload);
  if (payload.step === 'skewbs') return joinSkewb(payload);
  if (String(payload.step).startsWith('box')) return boxStep(payload);
  return { ok: false, error: 'unknown step' };
}
