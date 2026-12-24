// A box puzzle (2x2x3, 2x3x3, 3x3x4, 3x4x4, 3x5x5) from as many photos as there are: taken from a corner,
// three faces in one, or straight at a face. Pure; runs in the solver process (core/few-ask.js).
//
// 1. Each photo is read on its own (readBox): the colour of every cell of the faces it shows.
// 2. The colours are named (nameColours): each face has a light of its own, and the six paints are
//    roughly known.
// 3. A photo can lie on the puzzle in eight ways. The first is laid down one way, the others beside it in
//    every way, and the pieces say which of them can be (layAll).
// 4. Which pair of colours lies on the two faces that differ from the other four is not the same on
//    every toy, so the three ways of the usual colouring are tried, and all others when none of them fits.
// 5. What no photo shows is filled in: with the pieces left over, at home as far as they can be, so that
//    turns can reach the puzzle (mend). That is a guess, but for the squares whose colour the pieces leave
//    no choice.

import { photoModel, BOXES } from './layout.js';
import { readShot, placePieces, sizeOff } from './shots.js';
import { findBox } from './box-corner.js';
import { reachable } from './reach.js';

const TRUE = ['W', 'Y', 'R', 'O', 'G', 'B'];
const PLAIN = [[232, 232, 228], [232, 200, 40], [190, 32, 40], [240, 112, 28], [28, 160, 80], [24, 84, 184]];
const FLOOR = 8;      // added before the logarithm: next to black a small step says little
const GLOW = 0.16;    // how far a sticker's brightness strays from what its paint and its face's light make it
const FINE = 0.07;    // the same for each of red, green and blue by itself
const VEIL = 12;      // light a glossy sticker throws back whatever its paint: a channel near black tells little
const LIT = 0.5;      // how far the light of a face usually is from full
const TINT = 0.14;    // and how far its tint is from white
const SHADE = 0.14;   // how far a toy's own paints lie from the usual ones
const CAP = 14;       // a cell far from a paint costs no more than about this: a finger, a glare
const HOME = 0.05;    // what a piece out of place costs, where nothing is seen: a nearly solved puzzle is the first guess
const ODD = 2.5;      // a mean cost per cell above the usual says that the colouring is another one
const CLOSE = 4;      // what costs this much more can still be
const FIRM = 12;      // squares seen this clearly are what they look like, though turns cannot make them
const BEAM = 160;     // ways of laying the photos kept
const TRIES = 40;     // and how many of them are worked out

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const carry = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-3);

// ---------- the puzzle ----------

const known = new Map();
// Its slots numbered through all faces, and how many cells lie along each axis: axis `odd` has another
// count than the two alike.
function boxOf(kind) {
  if (known.has(kind)) return known.get(kind);
  const model = photoModel(kind), slots = [], base = [];
  model.planes.forEach((pl, pi) => {
    base.push(slots.length);
    pl.slots.forEach((s) => slots.push({ mid: s.mid, plane: pi, place: s.place, face: s.face, home: model.parts[model.places[s.place].piece].faces[s.face].color }));
  });
  const half = [0, 1, 2].map((k) => Math.max(...slots.map((s) => Math.abs(s.mid[k])))), count = half.map((v) => Math.round(2 * v));
  const odd = [0, 1, 2].find((k) => count[k] !== count[(k + 1) % 3] && count[k] !== count[(k + 2) % 3]);
  const placeSlots = model.places.map((p) => p.slots.map(([pi, si]) => base[pi] + si));
  const at = (p) => slots.findIndex((s) => near(s.mid, p));
  // Where each slot goes when the whole puzzle is turned.
  const turned = model.group.map((g) => slots.map((s) => at(carry(g, s.mid))));
  const box = { kind, model, slots, half, count, odd, placeSlots, turned, at, n: [count[odd], count[(odd + 1) % 3], count[(odd + 2) % 3]] };
  // The eight ways a photo from a corner can lie: which corner is the near one. The cell (i, j) of face a
  // as findBox gives them, face after face.
  box.corners = [];
  for (let bits = 0; bits < 8; bits++) {
    const s = [0, 1, 2].map((k) => (bits >> k & 1 ? 1 : -1)); // the near corner's side on each axis
    // The axes of the box run away from the corner, right-handed: the two alike change places when
    // the odd number of them runs backwards.
    const flip = s[0] * s[1] * s[2] > 0, axis = [odd, (odd + (flip ? 2 : 1)) % 3, (odd + (flip ? 1 : 2)) % 3];
    const lay = [];
    for (let a = 0; a < 3; a++) {
      const b = (a + 1) % 3, c = (a + 2) % 3, A = axis[a], B = axis[b], C = axis[c];
      for (let i = 0; i < count[B]; i++)
        for (let j = 0; j < count[C]; j++) {
          const p = [0, 0, 0];
          p[A] = s[A] * half[A]; p[B] = s[B] * (half[B] - i - 0.5); p[C] = s[C] * (half[C] - j - 0.5);
          lay.push(at(p));
        }
    }
    box.corners.push(lay);
  }
  box.flats = model.classes.map((c) => c.spots.map((sp) => sp.perm.map((k) => base[sp.plane] + k)));
  known.set(kind, box);
  return box;
}

// ---------- 1. one photo ----------

// { ok, corner: true, faces: three lists of colours } or { ok, corner: false, cls, faces: one list }, or
// { ok: false, reason } as findBox gives it.
export function readBox(kind, image) {
  const box = boxOf(kind), found = findBox(image, box.n, BOXES.map((k) => boxOf(k).n));
  if (found.ok) return { ok: true, corner: true, faces: found.faces, score: found.score };
  const shot = readShot(image, box.model);
  if (shot.ok && shot.share >= 0.8 && sizeOff(box.model, shot) === 0) return { ok: true, corner: false, cls: shot.cls, faces: [shot.colors], score: shot.share };
  const other = found.other && BOXES.find((k) => boxOf(k).n.join() === found.other.join());
  return { ok: false, reason: found.reason, ...(other && { other }) };
}

// ---------- 2. colours ----------

const logOf = (c) => c.map((v) => Math.log(v + FLOOR));
const PAINTS = PLAIN.map(logOf);
const blurOf = (log) => log.map((v) => (VEIL / Math.exp(v)) ** 2);

function costOf(log, paint, light) {
  const d = [0, 1, 2].map((k) => log[k] - paint[k] - light[k]), w = blurOf(log).map((v) => 1 / (FINE ** 2 + v)), free = 1 / GLOW ** 2;
  const b = dot(w, d) / (w[0] + w[1] + w[2] + free);
  const v = (b * b * free + d.reduce((s, x, k) => s + w[k] * (x - b) ** 2, 0)) / 2;
  return v / (1 + v / CAP);
}
// How far a light is from a usual one.
const oddLight = (l, tint) => { const m = (l[0] + l[1] + l[2]) / 3; return (m / LIT) ** 2 / 2 + l.reduce((s, v, k) => s + ((v - m - tint[k]) / TINT) ** 2, 0) / 2; };

// The light of a face that some cells of it, each with its paint, ask for. All cells of one paint are off
// from the usual one alike, so its tint follows from how many paints there are, hardly from how many cells:
// a face of one colour must not hide that this toy's blue is a pale one, or the other colours on it are lost.
function lightFrom(pairs, tint) {
  if (!pairs.length) return [0, 0, 0];
  const by = new Map();
  let m = 0;
  for (const [log, paint] of pairs) {
    const d = [0, 1, 2].map((k) => log[k] - paint[k]), b = (d[0] + d[1] + d[2]) / 3, o = by.get(paint) || { n: 0, sum: [0, 0, 0], blur: [0, 0, 0] };
    m += b / pairs.length;
    o.n++;
    d.forEach((v, k) => { o.sum[k] += v - b; });
    blurOf(log).forEach((v, k) => { o.blur[k] += v; });
    by.set(paint, o);
  }
  const own = pairs.length / (pairs.length + (GLOW / LIT) ** 2), hue = [0, 0, 0];
  const all = [0, 0, 0].fill(1 / TINT ** 2);
  for (const o of by.values())
    o.sum.forEach((v, k) => {
      const w = 1 / (SHADE ** 2 + (2 * FINE) ** 2 / o.n + o.blur[k] / o.n);
      all[k] += w;
      hue[k] += w * (v / o.n - tint[k]);
    });
  return hue.map((v, k) => m * own + tint[k] + v / all[k]);
}

// cells: { log, face }. Returns per cell what each paint costs. taken: per cell the paint it was given
// by the pieces (-1: none), when that is known; the lights and this toy's own paints are then fitted to it.
function nameColours(cells, faces, taken = null) {
  let paints = PAINTS;
  const lights = [], none = [0, 0, 0];
  const mine = Array.from({ length: faces }, (_, f) => cells.filter((c) => c.face === f));
  const pick = (c, l) => { let best = 0, least = Infinity; paints.forEach((p, m) => { const v = costOf(c.log, p, l); if (v < least) { least = v; best = m; } }); return [best, least]; };
  if (taken) {
    for (let round = 0; round < 4; round++) {
      mine.forEach((list, f) => { lights[f] = lightFrom(list.filter((c) => taken[c.id] >= 0).map((c) => [c.log, paints[taken[c.id]]]), none); });
      paints = PAINTS.map((p, m) => {
        const own = cells.filter((c) => taken[c.id] === m);
        return p.map((v, k) => v + own.reduce((s, c) => s + c.log[k] - lights[c.face][k] - v, 0) / (own.length + 9 * (GLOW / SHADE) ** 2));
      });
    }
  } else mine.forEach((list, f) => {
    // From every brightness a face may have, the light fitted to the names it gives and back.
    let best = null;
    for (let from = -1.5; from <= 0.35; from += 0.15) {
      let l = [from, from, from], now = null;
      for (let round = 0; round < 6; round++) {
        const names = list.map((c) => pick(c, l));
        const sum = names.reduce((s, x) => s + x[1], 0) + oddLight(l, none);
        if (!now || sum < now.sum - 1e-6) now = { sum, l }; else break;
        l = lightFrom(list.map((c, i) => [c.log, paints[names[i][0]]]), none);
      }
      if (!best || now.sum < best.sum) best = now;
    }
    lights[f] = best ? best.l : none;
  });
  return cells.map((c) => paints.map((p) => costOf(c.log, p, lights[c.face])));
}

// ---------- 4. the colourings ----------

// Per letter of the model the paint a toy has there, as a place in TRUE: the usual colouring with each of
// its three pairs of faces on the axis that differs; then all others, none twice up to turning the puzzle.
function schemesOf(box) {
  const { model } = box, sides = model.planes.map((pl) => ({ n: pl.n, letter: pl.slots.length && box.slots.find((s) => s.plane === model.planes.indexOf(pl)).home }));
  const letterAt = (n) => sides.find((s) => near(s.n, n)).letter;
  const axes = [0, 1, 2].map((k) => [1, -1].map((v) => letterAt([0, 1, 2].map((i) => (i === k ? v : 0)))));
  const usual = [0, 1, 2].map((by) => Object.fromEntries(axes.flatMap((pair, k) => pair.map((l, i) => [l, TRUE.indexOf(axes[(k + by) % 3][i])]))));
  const all = [], had = new Set(), letters = axes.flat();
  // What a turn of the whole puzzle makes of the letters.
  const turns = model.group.map((g) => letters.map((l) => letterAt(carry(g, sides.find((s) => s.letter === l).n).map(Math.round))));
  const every = (list, rest) => {
    if (!rest.length) {
      const of = Object.fromEntries(letters.map((l, i) => [l, list[i]]));
      const keys = turns.map((to) => to.map((l) => of[l]).join(''));
      if (!had.has(keys[0])) { for (const k of keys) had.add(k); all.push(of); }
      return;
    }
    rest.forEach((v, i) => every([...list, v], rest.filter((_x, k) => k !== i)));
  };
  return { usual, others: () => { if (!all.length) every([], [0, 1, 2, 3, 4, 5]); return all; } };
}

// ---------- 3. where the photos lie ----------

const LETTER_COST = (row, scheme) => { const cost = {}; for (const l in scheme) cost[l] = row[scheme[l]]; return cost; };

// shots: per photo { lays: the ways it can lie (per cell its slot), ids: per cell its number or -1 }.
// costs: per cell { letter → cost }. Returns the ways to lay them all, the cheapest first.
function layAll(box, shots, costs) {
  const { model: { places }, placeSlots, slots } = box;
  const placeCost = (seen, pi) => {
    let least = Infinity;
    for (const fit of places[pi].fits) {
      let c = 0;
      placeSlots[pi].forEach((at, k) => { if (seen[at]) for (const id of seen[at]) c += costs[id][fit.colors[k]]; });
      if (c < least) least = c;
    }
    return least;
  };
  let beam = [{ cost: 0, picks: [], seen: new Array(slots.length).fill(null), by: new Float64Array(places.length) }];
  shots.forEach((shot, step) => {
    const next = [];
    for (const was of beam)
      (step ? shot.lays : shot.lays.slice(0, 1)).forEach((lay, li) => {
        const seen = was.seen.slice(), by = was.by.slice(), touched = new Set();
        lay.forEach((at, k) => {
          if (shot.ids[k] < 0) return;
          seen[at] = seen[at] ? [...seen[at], shot.ids[k]] : [shot.ids[k]];
          touched.add(slots[at].place);
        });
        let cost = was.cost;
        for (const pi of touched) { const v = placeCost(seen, pi); cost += v - by[pi]; by[pi] = v; }
        next.push({ cost, picks: [...was.picks, li], seen, by });
      });
    beam = next.sort((p, q) => p.cost - q.cost).slice(0, BEAM);
  });
  return beam;
}

// ---------- 5. the pieces ----------

// What is seen at each slot as placePieces wants it: the letter that fits best and what each costs.
function merged(seen, costs) {
  return seen.map((ids) => {
    if (!ids) return null;
    const cost = {};
    for (const id of ids) for (const l in costs[id]) cost[l] = (cost[l] || 0) + costs[id][l];
    const letter = Object.keys(cost).reduce((p, q) => (cost[q] < cost[p] ? q : p));
    return { letter, cost };
  });
}
// What makes a piece in a place no nearer to a solved puzzle: small, but for the middles, which no turn moves.
function atHome(box) {
  const { model, slots, placeSlots } = box;
  return (pi, fit) => {
    const home = placeSlots[pi].every((at, k) => slots[at].home === fit.colors[k]);
    if (!home) return model.still[fit.piece] ? 1000 : HOME;
    return fit.r || fit.piece !== model.places[pi].piece ? 1e-4 : 0;
  };
}

const canBe = (box, rs) => { const q = box.model.make(); q.setState(Array.from(rs)); return reachable(q) !== false; };

// Per place the colours, side by side, that turns can bring there at all, whatever the other pieces do. A
// piece that shows others there is the one to look at when no turns lead to a puzzle.
function canStand(box) {
  if (box.stand) return box.stand;
  const { model } = box, q = model.make(), { turns } = q.built, next = model.group.map(() => []);
  // The whole puzzle held each way: every piece has that rotation, and a turn shows what becomes of it.
  model.group.forEach((_g, r) => {
    for (const key in turns)
      for (const step of turns[key].steps) {
        q.setState(new Array(model.parts.length).fill(r));
        q.apply(q.moveText(key, step));
        next[r].push(q.state.slice());
      }
  });
  const paths = model.parts.map((_p, j) => {
    const had = new Set([0]);
    for (const r of had) for (const to of next[r]) had.add(to[j]);
    return had;
  });
  box.stand = model.places.map((p) => new Set(p.fits.filter((f) => paths[f.piece].has(f.r)).map((f) => f.colors.join())));
  return box.stand;
}

// The cheapest state near this one that turns can reach: two pieces change places, or one is turned where it
// stands, up to three times over. until: when to give up; most: what it may cost.
function mend(box, seenAt, rs, extra, until, most = Infinity) {
  if (canBe(box, rs)) return { rs, cost: 0 };
  const { model: { places, parts, group }, placeSlots } = box;
  const cost = (pi, fit) => placeSlots[pi].reduce((s, at, k) => s + (seenAt[at] ? seenAt[at].cost[fit.colors[k]] : 0), extra(pi, fit));
  // Who stands where now.
  const spot = places.map((p) => parts[p.piece].home);
  const now = places.map((_p, pi) => places[pi].fits.find((f) => f.r === rs[f.piece] && near(carry(group[f.r], parts[f.piece].home), spot[pi])));
  if (now.some((f) => !f)) return null;
  const steps = [];
  places.forEach((p, pi) => {
    const was = cost(pi, now[pi]);
    for (const f of p.fits) if (f.piece === now[pi].piece && f.r !== now[pi].r) steps.push({ on: [pi], to: [f], cost: cost(pi, f) - was });
    for (let pj = pi + 1; pj < places.length; pj++) {
      const a = p.fits.filter((f) => f.piece === now[pj].piece), b = places[pj].fits.filter((f) => f.piece === now[pi].piece), wj = cost(pj, now[pj]);
      if (!a.length || !b.length) continue;
      for (const f of a) for (const g of b) steps.push({ on: [pi, pj], to: [f, g], cost: cost(pi, f) + cost(pj, g) - was - wj });
    }
  });
  steps.sort((p, q) => p.cost - q.cost);
  // Every piece that can never stand as it does has to be among those moved, and none may come to stand so.
  const stand = canStand(box), stuck = places.map((_p, pi) => pi).filter((pi) => !stand[pi].has(now[pi].colors.join()));
  for (const s of steps) s.bad = s.on.some((pi, k) => !stand[pi].has(s.to[k].colors.join()));
  const idle = (list) => list.some((s) => s.bad) || stuck.some((pi) => !list.some((s) => s.on.includes(pi)));
  const with_ = (list) => { const out = rs.slice(); for (const s of list) for (const f of s.to) out[f.piece] = f.r; return out; };
  let best = null;
  for (const s of steps) { if (s.cost >= most) break; if (idle([s])) continue; const next = with_([s]); if (canBe(box, next)) { best = { rs: next, cost: s.cost }; break; } }
  // Two or three at once, the cheap ones first.
  const some = steps.slice(0, 400), free = (p, q) => !p.on.some((x) => q.on.includes(x));
  const pairs = [];
  for (let i = 0; i < some.length; i++) for (let j = i + 1; j < some.length; j++) if (free(some[i], some[j])) pairs.push([some[i], some[j], some[i].cost + some[j].cost]);
  pairs.sort((p, q) => p[2] - q[2]);
  for (const [p, q, c] of pairs) {
    if (c >= (best ? best.cost : most) || performance.now() > until) break;
    if (idle([p, q])) continue;
    const next = with_([p, q]);
    if (canBe(box, next)) { best = { rs: next, cost: c }; break; }
  }
  if (best) return best;
  for (const [p, q, c] of pairs.slice(0, 3000))
    for (const s of some.slice(0, 40)) {
      if (performance.now() > until) return best;
      if (c + s.cost >= most) break;
      if (!free(p, s) || !free(q, s)) continue;
      if (idle([p, q, s])) continue;
      const next = with_([p, q, s]);
      if (canBe(box, next)) return { rs: next, cost: c + s.cost };
    }
  return best;
}

// The colours the state shows, slot by slot.
function shows(box, rs) {
  const { model: { parts, group }, at } = box, out = [];
  parts.forEach((p, j) => p.faces.forEach((f) => { out[at(carry(group[rs[j]], f.mid))] = f.color; }));
  return out;
}

// The slots not seen whose colour could be another one with the same photos: per slot true or false.
function openSlots(box, seenAt, extra) {
  const { model, placeSlots, slots } = box;
  // The middles stay where they are.
  const fixed = (pi, fit) => (extra(pi, fit) >= 1000 ? 1000 : 0);
  const least = placePieces(model, seenAt, placeSlots, fixed).cost, open = new Array(slots.length).fill(false);
  const shown = shows(box, placePieces(model, seenAt, placeSlots, fixed).rs);
  slots.forEach((_s, at) => {
    if (seenAt[at] || open[at]) return;
    // The cheapest puzzle with any other colour there.
    const veto = seenAt.slice(), cost = Object.fromEntries(Object.keys(model.counts).map((l) => [l, l === shown[at] ? 500 : 0]));
    veto[at] = { letter: '', cost };
    const other = placePieces(model, veto, placeSlots, fixed);
    if (other.cost > least + CLOSE) return;
    open[at] = true;
    const now = shows(box, other.rs);
    now.forEach((c, k) => { if (c !== shown[k] && !seenAt[k]) open[k] = true; });
  });
  return open;
}

// photos: as readBox gave them, those that were read. Returns { ok: true,
// state: rotation index per piece, paints: per letter of the model the colour the toy has there, or null
// when it is that letter, marks: [{ piece, face, mark }] — 'guess' or 'doubt', the face as a place in the
// piece's coloured faces —, total, seen, guessed, doubted: how many squares, sure: nothing is a guess,
// fits: turns can make it (if not, it stands as read, the squares in question doubted), loose: the photos could lie otherwise next to each other, odd: the colours do not lie as on a usual toy }
// or { ok: false, problem: 'pieces' | 'time' }.
export function joinBox(kind, photos, { ms = 20000 } = {}) {
  const box = boxOf(kind), { model } = box, until = performance.now() + ms;
  const cells = [], shots = [];
  let faces = 0;
  // Photos of a corner first: they leave the fewest ways for the others.
  for (const p of [...photos.filter((q) => q.corner), ...photos.filter((q) => !q.corner)]) {
    const ids = [];
    for (const list of p.faces) {
      for (const rgb of list) {
        ids.push(rgb ? cells.length : -1);
        if (rgb) cells.push({ id: cells.length, log: logOf(rgb), face: faces });
      }
      faces++;
    }
    shots.push({ ids, lays: p.corner ? box.corners : box.flats[p.cls] });
  }
  const extra = atHome(box), { usual, others } = schemesOf(box);
  let rows = nameColours(cells, faces);
  const all = [];
  // The best way of laying the photos under each colouring given, by the pieces alone.
  const search = (schemes) => {
    for (const scheme of schemes) {
      if (performance.now() > until) return;
      const costs = rows.map((row) => LETTER_COST(row, scheme));
      const lays = layAll(box, shots, costs).slice(0, TRIES);
      let least = Infinity;
      for (const lay of lays) {
        if (lay.cost > least + CLOSE) break;
        const seenAt = merged(lay.seen, costs), got = placePieces(model, seenAt, box.placeSlots);
        least = Math.min(least, got.cost);
        all.push({ scheme, lay, cost: got.cost });
      }
    }
  };
  // The same ways again with the paints and lights as the best of them has them.
  const again = (t) => {
    const costs = rows.map((row) => LETTER_COST(row, t.scheme));
    const show = shows(box, placePieces(model, merged(t.lay.seen, costs), box.placeSlots).rs), taken = new Array(cells.length).fill(-1);
    t.lay.seen.forEach((ids, at) => { if (ids) for (const id of ids) taken[id] = t.scheme[show[at]]; });
    // A cell that looks nothing like what the pieces make of it tells nothing about the light.
    cells.forEach((c) => { if (taken[c.id] >= 0 && rows[c.id][taken[c.id]] > Math.min(...rows[c.id]) + CLOSE) taken[c.id] = -1; });
    return nameColours(cells, faces, taken);
  };
  const cheapest = () => all.sort((p, q) => p.cost - q.cost)[0];
  search(usual);
  let odd = false;
  for (let round = 0; round < 2 && all.length; round++) {
    const next = again(cheapest()), kept = [...new Set(all.map((t) => t.scheme))];
    rows = next;
    all.length = 0;
    search(kept);
  }
  if (all.length && cheapest().cost > ODD * cells.length) {
    const before = cheapest().cost;
    search(others());
    odd = !usual.includes(cheapest().scheme) && cheapest().cost < before - 0.5 * cells.length;
    if (!odd) all.splice(0, all.length, ...all.filter((t) => usual.includes(t.scheme)));
  }
  if (!all.length) return { ok: false, problem: 'time' };

  // Every way that costs about as little, turned as a whole each way: the one nearest to home that turns can reach.
  const least = cheapest().cost, ways = [];
  for (const t of all.filter((x) => x.cost <= least + CLOSE).slice(0, TRIES)) {
    const costs = rows.map((row) => LETTER_COST(row, t.scheme)), flat = merged(t.lay.seen, costs);
    box.turned.forEach((to) => {
      const seenAt = new Array(flat.length).fill(null);
      flat.forEach((o, at) => { seenAt[to[at]] = o; });
      const got = placePieces(model, seenAt, box.placeSlots, extra);
      if (got.cost < 900) ways.push({ ...got, t, seenAt });
    });
  }
  ways.sort((p, q) => p.cost - q.cost);
  let best = null;
  const enough = Math.min(until, performance.now() + 8000);
  for (const w of ways.slice(0, 60)) {
    if (best && w.cost >= best.cost || performance.now() > enough) break;
    const got = mend(box, w.seenAt, w.rs, extra, Math.min(enough, performance.now() + 4000), FIRM);
    if (got && (!best || w.cost + got.cost < best.cost)) best = { ...w, rs: got.rs, cost: w.cost + got.cost };
  }
  if (!ways.length) return { ok: false, problem: 'pieces' };
  // What is read clearly stands, also when no turns lead there: a piece put in the wrong way round, or a toy
  // that turns in more ways than this one. The pieces that never get to stand so are doubted; when each of them could, those
  // that the nearest puzzle turns do reach has otherwise.
  const fits = !!best && best.cost - ways[0].cost < FIRM;
  if (!fits) best = ways[0];
  const { seenAt, t, rs } = best, shown = shows(box, rs), off = new Array(seenAt.length).fill(false);
  if (!fits) {
    canStand(box).forEach((ok, pi) => { const at = box.placeSlots[pi]; if (!ok.has(at.map((k) => shown[k]).join())) for (const k of at) off[k] = true; });
    const got = off.includes(true) ? null : mend(box, seenAt, rs, extra, Math.min(until, performance.now() + 4000));
    if (got) shows(box, got.rs).forEach((c, at) => { off[at] = c !== shown[at]; });
  }
  // Cells that are not what the pieces make of them, and ones that could be read otherwise.
  let wrong = 0;
  const doubt = seenAt.map((o, at) => {
    if (!o) return false;
    if (o.letter !== shown[at]) { wrong++; return true; }
    if (off[at]) return true;
    return Object.keys(o.cost).some((l) => l !== shown[at] && o.cost[l] < o.cost[shown[at]] + 1.5);
  });
  const seen = seenAt.filter(Boolean).length;
  if (wrong > 0.12 * seen) return { ok: false, problem: 'pieces', wrong, seen };
  const open = openSlots(box, seenAt, extra);
  // The same colours seen, laid otherwise: a different puzzle, unless a turn of the whole makes them one.
  const picture = (w) => {
    const costs = rows.map((row) => LETTER_COST(row, w.scheme)), flat = merged(w.lay.seen, costs);
    return box.turned.map((to) => { const out = new Array(flat.length).fill('.'); flat.forEach((o, at) => { if (o) out[to[at]] = TRUE[w.scheme[o.letter]]; }); return out.join(''); }).sort()[0];
  };
  const mine = picture(t);
  const loose = all.some((w) => w !== t && w.cost <= least + CLOSE && picture(w) !== mine);
  // The marks go with the pieces.
  const marks = [];
  model.parts.forEach((p, j) => p.faces.forEach((f, k) => {
    const at = box.at(carry(model.group[rs[j]], f.mid));
    if (open[at]) marks.push({ piece: j, face: k, mark: 'guess' });
    else if (doubt[at]) marks.push({ piece: j, face: k, mark: 'doubt' });
  }));
  const guessed = open.filter(Boolean).length;
  return {
    ok: true, state: Array.from(rs), marks, total: seenAt.length, seen, guessed, doubted: doubt.filter(Boolean).length, wrong, loose, odd, fits,
    sure: fits && !guessed && !loose && !odd && !wrong, cost: best.cost,
    paints: Object.keys(t.scheme).every((l) => TRUE[t.scheme[l]] === l) ? null : Object.fromEntries(Object.entries(t.scheme).map(([l, m]) => [l, TRUE[m]])),
  };
}

// What the solver process is asked (core/few-ask.js).
export function boxStep(payload) {
  if (payload.step === 'boxRead') return readBox(payload.kind, payload.image);
  if (payload.step === 'boxJoin') return joinBox(payload.kind, payload.photos);
  return { ok: false, error: 'unknown step' };
}
export { boxOf };
