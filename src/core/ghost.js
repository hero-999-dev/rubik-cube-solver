// The Ghost cube from six photos. Every sticker is the same silver and the cuts of the layers are
// twisted, so neither colours nor thicknesses tell the pieces apart: only the slanted outlines do.
// Each photo is laid by its cuts, then every piece that could stand in a cell is held against the
// borders between light and dark there.

import { GROUP, joinShape, orbitsOf, paintsOf, sameLook, shapeModel, small } from './shape-photo.js';
import { mul } from './cube.js';
import { findCuts } from './mirrorbig.js';
import { aim, along, bordersOf, edgesOf, offOf, turned as rot } from './outline.js';

const SIDE = 800;     // how large the photos are looked at
const FINE = 0.004;   // how far off the outlines lie when a photo is laid right
const GOOD = 0.007;   // and the most they may
const SHINY = 0.0095; // the same where the borders are found by the light alone
const PLAIN = 0.02;   // the least by which the next cube has to fit worse
const USUAL = [[10, 0, 0], [75, 0, 0]]; // dark and metal, where the photo itself does not say
const KEEP = 5;       // pieces a cell that are followed while a photo is laid

const TIMES = (a, b) => GROUP.findIndex((g) => g.join() === mul(GROUP[a], GROUP[b]).join());

export const readsGhost = (kind) => kind === 'ghost';

// The outlines of every piece in every cell as points in space: [x, y, z, x, y, z, ...].
function linesOf(model) {
  if (model.lines) return model.lines;
  return (model.lines = model.cells.map((cell) => cell.ways.map(({ i, r }) => {
    const out = [];
    for (const f of model.faces[i]) {
      if (!f.sticker || rot(GROUP[r], f.normal)[2] < 0.35) continue;
      const pts = f.sticker.map((p) => rot(GROUP[r], p));
      along(pts, out);
    }
    return Float32Array.from(out);
  })));
}

const rowsAt = (model, pic, cam) => linesOf(model).map((ways) => Float32Array.from(ways, (pts) => offOf(pic, model.level, pts, cam)));


// The photo as its cuts are looked for when colours cannot be told: what is not the table as if it were all
// sticker, but for the borders, which count as the dark between two pieces.
function linesOnly(raw, { dist }, paints) {
  const { w, h } = raw, labs = raw.labs.slice(), rim = [];
  for (let i = 0; i < 60; i++) { const x = Math.floor((i + 0.5) * w / 60), y = Math.floor((i + 0.5) * h / 60); for (const o of [w + x, (h - 2) * w + x, y * w + 1, y * w + w - 2]) rim.push([0, 1, 2].map((a) => raw.labs[o * 3 + a])); }
  const table = [0, 1, 2].map((a) => rim.map((c) => c[a]).sort((x, y) => x - y)[rim.length >> 1]);
  for (let i = 0; i < w * h; i++) if (Math.hypot(0.6 * (labs[i * 3] - table[0]), labs[i * 3 + 1] - table[1], labs[i * 3 + 2] - table[2]) > 9) labs.set(paints[dist[i] < 2 ? 0 : 1], i * 3);
  return { ...raw, labs };
}

// How a photo with its camera rates every piece in every cell, and one photo by itself: the camera and the likeliest pieces by turns.
function layGhost(model, pic, pose) {
  let best = null;
  for (const near of [0.03, 0.09]) {
    let cam = [...pose, 0, 0, near], size = 1;
    let got = aim(model, pic, cam, linesOf(model), size, 5, 3);
    for (let k = 0; k < 4; k++) {
      const rows = rowsAt(model, pic, got.cam);
      const lists = rows.map((row, j) => [...row.keys()].sort((a, b) => row[a] - row[b]).slice(0, KEEP).map((v) => linesOf(model)[j][v]));
      got = aim(model, pic, got.cam, lists, size, 14);
      size *= 0.6;
    }
    if (!best || got.least < best.least) best = got;
  }
  return best;
}

// Returns { ok, turns, off, plain: how much worse the next cube fits, guess } or { ok: false, why: 'missing' (photo) | 'fit' }.
export function readGhost(kind, images, step = () => {}) {
  const r = readBy(kind, images, step, false);
  return r.ok ? r : readBy(kind, images, () => {}, true);
}
// shiny: the borders by the light alone, for metal too bright or too dark to be told by its colour.
function readBy(kind, images, step, shiny) {
  const model = shapeModel(kind);
  orbitsOf(model);
  const pics = images.map((image) => small(image, SIDE)), paints = paintsOf(model, images.map((image) => small(image, 420))), sides = [];
  const cuts = model.edges.slice(1, -1);
  for (const [photo, raw] of pics.entries()) {
    const pic = shiny ? edgesOf(raw) : bordersOf(raw, paints);
    const starts = shiny ? findCuts(linesOnly(raw, pic, USUAL), USUAL, cuts, [1.3, model.reach]).concat(findCuts(raw, paints, cuts, [1.3, model.reach])) : findCuts(raw, paints, cuts, [1.3, model.reach]).slice(0, 1);
    if (!starts.length) return { ok: false, why: 'missing', photo };
    let best = null;
    for (const { pose } of starts) {
      const got = layGhost(model, pic, pose);
      if (!best || got.least < best.least) best = got;
      if (shiny && best.least < 9 * SHINY) break;
    }
    sides.push({ pic, ...best });
    step(photo + 1);
  }
  // The six together, then every photo laid anew by the pieces found, until nothing changes.
  const join = () => joinShape(model, sides.map((s) => ({ ways: [{}], costs: [rowsAt(model, s.pic, s.cam)] })), 1);
  let ends = join(), past = '';
  for (let k = 0; k < 5 && ends.length; k++) {
    const { turns, laid } = ends[0], now = turns.join();
    if (now === past) break;
    past = now;
    laid.forEach((l) => {
      const side = sides[l.k], lists = model.cells.map((cell, j) => [linesOf(model)[j][cell.ways.findIndex(({ i, r }) => r === TIMES(l.hold, turns[i]) && rot(GROUP[r], model.cube.cubies[i].home).join() === cell.slot.join())]]);
      let got = aim(model, side.pic, side.cam, lists, 0.4, 14);
      // A photo that fits worse than it should may have been followed the wrong way: again from other leanings.
      if (got.least > 9 * FINE) for (const a of [0.07, -0.07]) for (const b of [0.07, -0.07]) {
        const other = aim(model, side.pic, [...side.cam.slice(0, 4), a, b, 0.07], lists, 1, 20, 2);
        if (other.least < got.least) got = other;
      }
      side.cam = got.cam; side.least = got.least;
    });
    ends = join();
  }
  if (!ends.length) return { ok: false, why: 'fit' };
  const each = sides.map((s) => s.least / model.cells.length), off = Math.max(...each);
  if (off >= (shiny ? SHINY : GOOD)) return { ok: false, why: 'fit', off };
  const { turns, sum } = ends[0], next = ends.find((e) => !sameLook(model, turns, e.turns)), plain = next ? next.sum - sum : 1;
  return { ok: true, turns, off, plain, guess: shiny || plain < PLAIN };
}
