// Names the colours of the stickers corner.js found in one angled photo of a cube. Pure.
//
// One photo shows three middles at most, each face in a light of its own, so there are no six kinds
// to share out by count as colors.js does with six faces. What is known instead: roughly how the six
// colours look, that the light changes a face as a whole, and that the stickers are on real pieces
// (the corner in the middle shows three colours that meet on a cube, no edge has one colour twice or
// two that lie across from each other, no piece is there twice). All 24 ways to hold the cube are
// tried as a start; from each, the light of every face, the shades of this cube's colours and the
// names are fitted to one another in turn, and the best fit is kept. What other fits nearly as good
// say otherwise is the doubt of a sticker. Two things are doubted besides, however well they fit: a
// white that may be another colour burnt out by a glare, and a sticker that looks like one colour
// and was called another because the pieces would have it so.

import { CORNERS } from './validate.js';

const NAMES = ['W', 'Y', 'R', 'O', 'G', 'B'];
// The colours as a camera usually gives them, in the order of NAMES.
const PALETTE = [[232, 232, 228], [232, 200, 40], [190, 32, 40], [240, 112, 28], [28, 160, 80], [24, 84, 184]];
const WHITE = 0;
const FLOOR = 8;                 // light that reaches even a black place, in the values of the picture
const GLOW = 0.16, FINE = 0.055; // how much stickers of one colour on one face differ: in brightness, in each of red, green, blue
const SHADE = 0.14;              // how far a cube's own colours lie from the usual ones
const TINTED = [0.14, 0.08];     // the tint of the light: over the picture, and of one face besides
const LIT = 0.45;                // how much brighter one face is than another
const VEILS = [0, 12, 28, 50, 80]; // white light mirrored by a sticker, laid over its colour
const VEIL = 18;                 // each this much of it makes a fit one unit worse
const TEMPER = 4;                // how much worse (in units of the fit) counts as 2.7 times less likely
const ALIKE = 0.06;              // stickers of one face nearer than this to each other are taken for one colour
const UNSURE = 0.3;              // the least doubt of a white that may be a glare, and of a name the pieces forced
const FORCED = 2;                // how much worse (in units of the fit) than the colour it looks like a name must be to be called forced
const BURNT = 248;               // a value this high may have been higher: the light burnt it out
const SPOT = [0.05, 0.03];       // a glare on a sticker: more than this share of it burnt out, and more uneven than this
const PALER = 12;                // how far below the burnt-out values of a white the lowest may lie
const YELLOWER = 0.07;           // how much bluer the light must be than a white for it to be taken for a yellow perhaps
export const DOUBT = 0.1;        // a sticker doubted more than this is worth asking about

// The ways six colours can lie on a cube: what is across from what, and which way round. The usual
// one comes first, then the same seen in a mirror (many cheap cubes are made so, and so is a photo
// turned over); COMMON says how much worse (in units of the fit) the usual one may fit before
// another is believed.
const COMMON = { usual: 0, mirror: 5, other: 10 };
const SCHEMES = allSchemes();

function allSchemes() {
  const make = (D, ring, kind) => { // white is U; ring: R, F, L, B as they follow one another seen from above
    const [R, F, L, B] = ring, color = { U: WHITE, D, R, F, L, B }, across = [];
    for (const [p, q] of ['UD', 'RL', 'FB']) { across[color[p]] = color[q]; across[color[q]] = color[p]; }
    const turns = CORNERS.flatMap((name, piece) => {
      const c = [...name].map((f) => color[f]);
      return [0, 1, 2].map((t) => ({ colors: [c[t], c[(t + 1) % 3], c[(t + 2) % 3]], piece }));
    });
    return { kind, across, turns };
  };
  const out = [];
  for (const D of [1, 2, 3, 4, 5]) {
    const [first, x, y, z] = [1, 2, 3, 4, 5].filter((k) => k !== D);
    for (const order of [[x, y, z], [x, z, y], [y, x, z], [y, z, x], [z, x, y], [z, y, x]]) {
      const ring = [first, ...order], told = `${D}${ring.join('')}`;
      out.push(make(D, ring, told === '12435' ? 'usual' : told === '12534' ? 'mirror' : 'other'));
    }
  }
  return out.sort((p, q) => COMMON[p.kind] - COMMON[q.kind]);
}

// What stands together: groups of cells with the colours they may have. kind: corners and edges must
// each be different pieces. With no scheme every cell stands alone and may have any colour.
function groupsOf(three, n, scheme) {
  const last = n - 1, each = n * n, U = (r, c) => r * n + c;
  const F = (r, c) => (three ? 2 : 0) * each + r * n + c, R = (r, c) => each + r * n + c;
  const groups = [], done = new Set();
  const put = (cells, options, kind) => { groups.push({ cells, options, kind }); cells.forEach((c) => done.add(c)); };
  const singles = NAMES.map((_k, k) => ({ colors: [k], piece: -1 }));
  if (scheme) {
    const triple = scheme.turns, pair = scheme.turns.map((t) => ({ colors: t.colors.slice(0, 2), piece: t.piece }));
    const edge = [];
    for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) if (a !== b && scheme.across[a] !== b) edge.push({ colors: [a, b], piece: Math.min(a, b) * 6 + Math.max(a, b) });
    if (n % 2) {
      const m = last / 2;
      if (three) put([U(m, m), R(m, m), F(m, m)], triple, 'middle'); else put([F(m, m), R(m, m)], pair, 'middle');
    }
    if (three) {
      put([U(last, last), R(0, 0), F(0, last)], triple, 'corner');
      put([U(last, 0), F(0, 0)], pair, 'corner');
      put([R(0, last), U(0, last)], pair, 'corner');
    } else put([R(0, 0), F(0, last)], pair, 'corner');
    put([F(last, last), R(last, 0)], pair, 'corner');
    for (let k = 1; k < last; k++) {
      const kind = n === 3 ? 'edge' : 'wing';
      if (three) { put([U(last, k), F(0, k)], edge, kind); put([U(last - k, last), R(0, k)], edge, kind); }
      put([F(k, last), R(k, 0)], edge, kind);
    }
  }
  for (let c = 0; c < (three ? 3 : 2) * each; c++) if (!done.has(c)) put([c], singles, 'single');
  return groups;
}

// The cheapest choice for groups that must all be different pieces.
function choose(groups, costs) {
  const pick = new Array(groups.length).fill(0);
  for (const kind of ['corner', 'edge']) {
    const own = groups.map((_g, i) => i).filter((i) => groups[i].kind === kind);
    if (!own.length) continue;
    const sorted = own.map((i) => groups[i].options.map((o, k) => [costs[i][k], k, o.piece]).sort((a, b) => a[0] - b[0]));
    let best = Infinity, kept = null;
    const go = (d, sum, used, taken) => {
      if (sum >= best) return;
      if (d === own.length) { best = sum; kept = taken.slice(); return; }
      for (const [c, k, piece] of sorted[d]) {
        if (sum + c >= best) break;
        if (used.includes(piece)) continue;
        go(d + 1, sum + c, [...used, piece], [...taken, k]);
      }
    };
    go(0, 0, [], []);
    if (kept) own.forEach((i, d) => { pick[i] = kept[d]; });
  }
  groups.forEach((g, i) => {
    if (g.kind === 'corner' || g.kind === 'edge') return;
    let at = 0;
    costs[i].forEach((c, k) => { if (c < costs[i][at]) at = k; });
    pick[i] = at;
  });
  return pick;
}

const flat = (t) => (t[0] + t[1] + t[2]) / 3;
const blank = (count) => ({ shade: NAMES.map(() => [0, 0, 0]), light: Array.from({ length: count }, () => [0, 0, 0]), all: [0, 0, 0], gain: 0 });
const costsOf = (groups, table) => groups.map((g) => g.options.map((o) => o.colors.reduce((s, k, j) => s + table[g.cells[j]][k], 0)));
const spell = (groups, pick) => {
  const names = [];
  groups.forEach((g, i) => g.cells.forEach((c, j) => { names[c] = g.options[pick[i]].colors[j]; }));
  return names;
};

// Fits light, shades and names to the cells under one scheme (or none: every sticker for itself).
// from: names to start from besides the usual starts.
// A model m: shade: how each colour of this cube differs from PALETTE; light: that of each face;
// gain and all: how bright and of what tint the light is over the whole picture. All are logs.
function nameWith(cells, count, n, scheme, from = []) {
  const each = n * n, groups = groupsOf(count === 3, n, scheme);
  // Each sticker as it is, and as it would be without so much white light on it.
  const bare = cells.map((c) => VEILS.filter((h) => h <= Math.min(...c.rgb) + 3).map((h) => c.rgb.map((v) => Math.log(Math.max(0, v - h) + FLOOR))));
  const seen = bare.map((b) => b[0]);
  const trust = cells.map((c) => (c.hidden ? 0 : c.found ? 1 : 0.6));
  const face = cells.map((_c, i) => Math.floor(i / each));
  const base = PALETTE.map((c) => c.map((v) => Math.log(v)));
  // What a colour should look like on a face, and how far from it a sticker may be.
  const expect = (m) => m.light.map((l) => base.map((b, k) => b.map((v, c) => {
    const p = Math.exp(Math.min(v + m.shade[k][c] + l[c], 5.6)), sd = Math.hypot(FINE, 7 / (p + FLOOR + 14));
    return { at: Math.log(p + FLOOR), w: 1 / (sd * sd), slope: p / (p + FLOOR) };
  })));
  let veil = 0; // which of VEILS the last cost was reached with
  const costOf = (i, e) => {
    veil = 0;
    if (!trust[i]) return 0;
    const list = bare[i], w = 1 / (GLOW * GLOW) + e[0].w + e[1].w + e[2].w;
    let cost = Infinity;
    for (let h = 0; h < list.length && VEILS[h] / VEIL < cost; h++) {
      const s = list[h], x = s[0] - e[0].at, y = s[1] - e[1].at, z = s[2] - e[2].at;
      const b = x * e[0].w + y * e[1].w + z * e[2].w;
      const now = Math.max(0, x * x * e[0].w + y * y * e[1].w + z * z * e[2].w - b * b / w) / 2 + VEILS[h] / VEIL;
      if (now < cost) { cost = now; veil = h; }
    }
    return trust[i] * cost / (1 + cost / 40);
  };
  // Stickers of a face that look the same are the same colour: each is judged with those like it.
  const kin = cells.map((_c, i) => {
    const list = [];
    for (let j = face[i] * each; j < (face[i] + 1) * each; j++) {
      let near = 0;
      for (const [p, q] of [[i, j], [j, i]]) bare[p].forEach((s, h) => {
        const x = s[0] - seen[q][0], y = s[1] - seen[q][1], z = s[2] - seen[q][2], g = (x + y + z) / 3;
        near = Math.max(near, Math.exp(-((x - g) ** 2 + (y - g) ** 2 + (z - g) ** 2) / (2 * ALIKE ** 2) - g * g / (2 * GLOW ** 2) - VEILS[h] / VEIL / 2));
      });
      if (j === i || near * trust[j] > 0.1) list.push([j, j === i ? 1 : near]);
    }
    const sum = list.reduce((s, [, w]) => s + w, 0);
    return list.map(([j, w]) => [j, w / sum]);
  });
  // What each name would cost each sticker.
  const tableOf = (m) => {
    const e = expect(m), own = cells.map((_c, i) => NAMES.map((_k, k) => costOf(i, e[face[i]][k])));
    return own.map((o, i) => (trust[i] ? NAMES.map((_k, k) => kin[i].reduce((s, [j, w]) => s + w * own[j][k], 0)) : o));
  };
  // The light and the shades that fit the names given.
  const fit = (m, names) => {
    const pull = (x, i) => trust[i] * x.slope * x.slope / (1 / x.w + GLOW * GLOW / 3); // how much a sticker says about them
    for (let round = 0; round < 3; round++) {
      let e = expect(m);
      const use = cells.map((_c, i) => { costOf(i, e[face[i]][names[i]]); return bare[i][veil]; });
      for (let f = 0; f < count; f++) {
        const top = [0, 0, 0], low = [0, 0, 0];
        for (let i = f * each; i < (f + 1) * each; i++) for (let c = 0; c < 3; c++) {
          const x = e[f][names[i]][c], w = pull(x, i);
          top[c] += w * (use[i][c] - x.at) / Math.max(x.slope, 0.2); low[c] += w;
        }
        const want = m.light[f].map((v, c) => v + (low[c] ? top[c] / low[c] : 0));
        // Brightness first, then the tint, each drawn to what is usual.
        const sum = low[0] + low[1] + low[2] || 1e-9, p = 1 / TINTED[1] ** 2;
        const bright = want.reduce((s, v, c) => s + low[c] * (v - m.all[c]), 0);
        const gain = (bright + m.gain / LIT ** 2) / (sum + 1 / LIT ** 2);
        m.light[f] = want.map((v, c) => gain + (low[c] * (v - gain) + p * m.all[c]) / (low[c] + p));
      }
      m.gain = m.light.reduce((s, l) => s + flat(l), 0) / count;
      m.all = [0, 1, 2].map((c) => {
        const p = 1 / TINTED[1] ** 2;
        return m.light.reduce((s, l) => s + l[c] - flat(l), 0) * p / (count * p + 1 / TINTED[0] ** 2);
      });
      e = expect(m);
      for (let k = 0; k < 6; k++) for (let c = 0; c < 3; c++) {
        let top = 0, low = 0;
        for (let i = 0; i < cells.length; i++) if (names[i] === k) {
          const x = e[face[i]][k][c], w = pull(x, i);
          top += w * (use[i][c] - x.at) / Math.max(x.slope, 0.2); low += w;
        }
        const p = 1 / (SHADE ** 2 + (14 / (PALETTE[k][c] + 14)) ** 2);
        m.shade[k][c] = (low * m.shade[k][c] + top) / (low + p);
      }
    }
  };
  // How unusual the light and the shades are.
  const oddness = (m) => {
    let s = 0;
    for (const l of m.light) { const g = flat(l); s += (g - m.gain) ** 2 / LIT ** 2; for (let c = 0; c < 3; c++) s += (l[c] - g - m.all[c]) ** 2 / TINTED[1] ** 2; }
    for (let c = 0; c < 3; c++) s += m.all[c] ** 2 / TINTED[0] ** 2;
    m.shade.forEach((d, k) => d.forEach((v, c) => { s += v * v / (SHADE ** 2 + (14 / (PALETTE[k][c] + 14)) ** 2); }));
    return s / 2;
  };
  const settled = new Map();
  const settle = (m, names) => {
    let told = '';
    for (let round = 0; round < 12; round++) {
      if (names) fit(m, names);
      names = spell(groups, choose(groups, costsOf(groups, tableOf(m))));
      const now = names.join('');
      if (now === told) break;
      told = now;
    }
    fit(m, names);
    const table = tableOf(m), score = names.reduce((s, k, i) => s + table[i][k], 0) + oddness(m), old = settled.get(told);
    if (!old || old.score > score) settled.set(told, { names, score, table, m });
  };
  // A start: three cells, one a face, with colours that meet at a corner give the light of each face.
  const starts = from.map((names) => [blank(count), names]);
  const leads = count === 3 ? [[each - 1, each, 2 * each + n - 1]] : [[n - 1, each]];
  if (n % 2) leads.push(Array.from({ length: count }, (_x, f) => f * each + (each - 1) / 2));
  for (const lead of leads) for (const t of (scheme || SCHEMES[0]).turns) {
    if (lead.some((c) => !trust[c])) continue;
    const m = blank(count);
    lead.forEach((cell, j) => {
      const d = seen[cell].map((v, c) => v - Math.log(PALETTE[t.colors[j]][c] + FLOOR)), g = flat(d);
      m.light[face[cell]] = d.map((v) => g + Math.max(-0.2, Math.min(0.2, v - g)));
    });
    starts.push([m, null]);
  }
  starts.push([blank(count), null]);
  // Or each face is as bright as its brightest sticker says.
  const lit = blank(count);
  lit.light.forEach((l, f) => l.fill(Math.max(...seen.slice(f * each, (f + 1) * each).flat()) - Math.log(235)));
  starts.push([lit, null]);
  for (const [m, names] of starts) { m.gain = m.light.reduce((s, l) => s + flat(l), 0) / count; settle(m, names); }
  // From the best: colours easily taken for each other changed over, on every face or on one.
  for (let round = 0; round < 2; round++) {
    const top = [...settled.values()].sort((a, b) => a.score - b.score)[0];
    for (const [a, b] of [[2, 3], [0, 1], [1, 3], [4, 5], [0, 5], [0, 4], [1, 4], [2, 5]])
      for (let f = -1; f < count; f++)
        for (const way of [0, 1, 2]) {
          const names = top.names.map((k, i) => (f >= 0 && face[i] !== f ? k : k === a && way !== 1 ? b : k === b && way !== 2 ? a : k));
          if (names.join('') !== top.names.join('')) settle(blank(count), names);
        }
  }
  const all = [...settled.values()].sort((a, b) => a.score - b.score), best = all[0];
  // How likely each colour is for each sticker, over all the fits.
  const odds = cells.map(() => new Array(6).fill(0));
  let whole = 0;
  for (const s of all) {
    // Stickers alike err together (one glare, one light), so many of them changed at once speak as fewer.
    const off = s.names.filter((k, i) => k !== best.names[i]).length;
    const weight = Math.exp((best.score - s.score) / (TEMPER * Math.sqrt(Math.max(1, off / 2))));
    if (weight < 1e-4) break;
    whole += weight;
    costsOf(groups, s.table).forEach((costs, i) => {
      const least = Math.min(...costs), p = costs.map((c) => Math.exp((least - c) / TEMPER)), sum = p.reduce((x, y) => x + y, 0);
      // The choice made may not be the cheapest of its group: another piece took that one.
      groups[i].options.forEach((o, k) => o.colors.forEach((color, j) => { odds[groups[i].cells[j]][color] += weight * p[k] / sum; }));
    });
  }
  return { scheme, names: best.names, odds: odds.map((o) => o.map((v) => v / whole)), score: best.score, table: best.table, all: best.m.all, white: best.m.light.map((l) => l.map((v, c) => Math.exp(base[WHITE][c] + best.m.shade[WHITE][c] + v))) };
}

// Whether the pieces seen can all be on one cube: every sticker standing alone on a corner or an
// edge needs a piece of its own among those not seen.
function piecesLeft(names, count, n, scheme) {
  const groups = groupsOf(count === 3, n, scheme), corners = new Set(), edges = new Set();
  for (const g of groups) {
    const has = g.options.find((o) => o.colors.every((k, j) => k === names[g.cells[j]]));
    if (!has) return false;
    const taken = g.kind === 'corner' ? corners : g.kind === 'edge' ? edges : null;
    if (!taken) continue;
    if (taken.has(has.piece)) return false;
    taken.add(has.piece);
  }
  const share = (wants, pieces) => {
    const taken = new Map();
    const place = (w, tried) => pieces.some((p, i) => {
      if (!p.includes(wants[w]) || tried.has(i)) return false;
      tried.add(i);
      if (!taken.has(i) || place(taken.get(i), tried)) { taken.set(i, w); return true; }
      return false;
    });
    return wants.every((_w, w) => place(w, new Set()));
  };
  const last = n - 1, alone = { corner: [], edge: [] };
  for (const g of groups) if (g.kind === 'single') {
    const at = g.cells[0] % (n * n), r = Math.floor(at / n), c = at % n, outer = (r === 0 || r === last) + (c === 0 || c === last);
    if (outer === 2) alone.corner.push(names[g.cells[0]]); else if (outer === 1 && n === 3) alone.edge.push(names[g.cells[0]]);
  }
  const cornersLeft = CORNERS.map((_p, p) => p).filter((p) => !corners.has(p)).map((p) => scheme.turns[p * 3].colors);
  const edgesLeft = [];
  for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) if (scheme.across[a] !== b && !edges.has(a * 6 + b)) edgesLeft.push([a, b]);
  if (!share(alone.corner, cornersLeft) || !share(alone.edge, edgesLeft)) return false;
  return NAMES.every((_k, k) => names.filter((v) => v === k).length <= n * n);
}

// A sticker the light burnt out, or whitened, is read as white whatever its colour. What is left to
// tell it by: a glare is a spot, so the sticker is uneven where a white in strong light is not; a
// tint is left on it while other whites of the picture are burnt out altogether, or while a white on
// that face should not be burnt out at all; or it is yellower than the light is. all: the tint of
// the light over the picture; white: how a white should look on each face. Such a white is doubted,
// and what is left of its tint says which colour it may be.
function doubtGlare(faces, all, white) {
  const chroma = (rgb) => { const v = rgb.map((x) => Math.log(x + FLOOR)), g = flat(v); return v.map((x) => x - g); };
  const colours = PALETTE.map((c) => { const v = chroma(c), len = Math.hypot(...v); return v.map((x) => x / len); });
  const whites = faces.flatMap(({ cells }, f) => cells.filter((c) => c.name === 'W' && !c.hidden).map((c) => ({ c, dim: Math.max(...white[f]) < BURNT })));
  const blazing = whites.some(({ c }) => Math.min(...c.rgb) >= BURNT);
  for (const { c, dim } of whites) {
    const spot = c.burnt > SPOT[0] && c.uneven > SPOT[1];
    const tinted = Math.min(...c.rgb) < Math.max(...c.rgb) - PALER
      && (blazing && c.rgb.filter((v) => v >= BURNT).length >= 2 || dim && c.burnt > 0.5);
    const own = chroma(c.rgb), tint = own.map((v, k) => v - all[k]);
    if (!spot && !tinted && !(own[2] < -YELLOWER && tint[2] < -YELLOWER)) continue;
    c.doubt = Math.max(c.doubt, UNSURE);
    const like = colours.map((v, k) => (k === WHITE ? -Infinity : v[0] * tint[0] + v[1] * tint[1] + v[2] * tint[2]));
    c.next = NAMES[like.indexOf(Math.max(...like))];
  }
}

// Doubt is shared: when half of the stickers of one name on a face are doubted, the rest there are
// read by the same light and doubted too.
function spreadDoubt(faces) {
  for (const { cells } of faces) for (const name of NAMES) {
    const list = cells.filter((c) => c.name === name && !c.hidden), low = list.filter((c) => c.doubt > DOUBT);
    if (list.length < 3 || low.length === list.length || low.length < list.length / 2) continue;
    const mean = low.reduce((s, c) => s + c.doubt, 0) / low.length;
    for (const c of list) c.doubt = Math.max(c.doubt, Math.min(mean, 0.5));
  }
}

// The doubted stickers as questions, one for each colour of each face, the most doubted first.
function questions(faces) {
  const out = [];
  for (const { face, cells } of faces) for (const name of NAMES) {
    const own = cells.map((_c, i) => i).filter((i) => cells[i].name === name && cells[i].doubt > DOUBT);
    if (!own.length) continue;
    const sum = {};
    for (const i of own) sum[cells[i].next] = (sum[cells[i].next] || 0) + cells[i].doubt;
    out.push({
      face, name, cells: own,
      next: Object.keys(sum).sort((a, b) => sum[b] - sum[a]),
      all: own.length === cells.filter((c) => c.name === name).length,
      doubt: Math.max(...own.map((i) => cells[i].doubt)),
    });
  }
  return out.sort((a, b) => b.doubt - a.doubt);
}

// got: what findCorner gave. Writes into each cell name (W Y R O G B), doubt (0 sure to 1: how
// likely the name is wrong by what the picture shows) and next (the colour it is if not that one).
// Returns { ok, scheme, doubts, ask, forced, fits, sure }.
// scheme: 'usual' when the colours lie as on a cube sold today (white across from yellow, red from
// orange, green from blue), 'mirror' when they lie so in a mirror (another make of cube, or a photo
// turned over), 'other'.
// doubts: how many stickers are doubted. ask: the same as questions, so that a face of one colour is
// asked about once: { face, name, next: the colours it may be instead, the likeliest first, cells:
// which of the face's, all: whether those are all of that colour on the face, doubt: the largest }.
// forced: how many stickers look like one colour and were named another because no real piece has
// the colour they look like there. They are doubted; a cube put together wrongly looks so too.
// fits: the pieces as named can be on one cube.
// sure: fits, nothing doubted, and nothing left open about the cube itself either (its size, a face
// that was not read, a search cut short). The names are a best guess: whoever shows them must show
// the doubts as well.
export function nameCorner(got) {
  if (!got || !got.ok) return { ok: false };
  const { n, faces } = got, cells = faces.flatMap((f) => f.cells), count = faces.length;
  if (cells.filter((c) => !c.hidden).length < cells.length / 2) return { ok: false };
  const cost = (r) => r.score + COMMON[r.scheme.kind];
  const tried = [SCHEMES[0], SCHEMES[1]].map((s) => nameWith(cells, count, n, s));
  // The other ways are weighed by the colours as they look with no rule about pieces, and only the
  // likeliest two are gone into.
  const loose = nameWith(cells, count, n, null);
  if (loose.score + COMMON.other < Math.min(...tried.map(cost))) {
    const rough = SCHEMES.slice(2).map((scheme) => {
      const groups = groupsOf(count === 3, n, scheme), costs = costsOf(groups, loose.table), pick = choose(groups, costs);
      return { scheme, names: spell(groups, pick), sum: pick.reduce((s, k, i) => s + costs[i][k], 0) };
    }).sort((a, b) => a.sum - b.sum);
    for (const r of rough.slice(0, 2)) tried.push(nameWith(cells, count, n, r.scheme, [r.names]));
  }
  tried.sort((a, b) => cost(a) - cost(b));
  const best = tried[0], odds = cells.map(() => new Array(6).fill(0));
  let whole = 0;
  for (const r of tried) {
    const weight = Math.exp((cost(best) - cost(r)) / TEMPER);
    whole += weight;
    r.odds.forEach((o, i) => o.forEach((v, k) => { odds[i][k] += weight * v; }));
  }
  cells.forEach((c, i) => {
    const o = odds[i].map((v) => v / whole), k = best.names[i];
    c.name = NAMES[k];
    c.doubt = c.hidden ? 1 : 1 - o[k];
    c.next = NAMES[o.map((v, j) => [v, j]).filter(([, j]) => j !== k).sort((a, b) => b[0] - a[0])[0][1]];
  });
  doubtGlare(faces, best.all, best.white);
  let forced = 0;
  cells.forEach((c, i) => {
    const k = best.names[i], seen = loose.names[i];
    if (c.hidden || seen === k || loose.table[i][k] - loose.table[i][seen] < FORCED) return;
    c.doubt = Math.max(c.doubt, UNSURE);
    c.next = NAMES[seen];
    forced++;
  });
  spreadDoubt(faces);
  const ask = questions(faces), doubts = cells.filter((c) => c.doubt > DOUBT).length, fits = piecesLeft(best.names, count, n, best.scheme);
  const settled = got.sizeSure !== false && !got.partial && !got.late;
  return { ok: true, scheme: best.scheme.kind, doubts, ask, forced, fits, sure: fits && !doubts && settled };
}
