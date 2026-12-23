// Stickers sorted by their own likeness, for a cube in other colours than the usual ones (pastel, black
// for white, a colour of its own) of which only some faces were photographed. Nothing is known of the
// colours beforehand: a sticker is its kind of colour times the light on its face, and the sorting
// into three to six kinds is looked for that needs the least of odd light. The kinds then take letters,
// which are labels only. Whether the sorting is right the pieces have to say (few-ask.js).

import { seenColors, SEEN_APART } from './colors.js';

const GLOW = 0.12;   // how far a sticker's brightness strays from what its colour and its face's light make it
const FINE = 0.045;  // the same for each of red, green and blue by itself
const LIT = 0.45;    // how far the light of one face usually is from another's
const TINT = 0.07;   // and how far its tint is
const GRAIN = 5;     // what a dark sticker's red, green and blue stray by, however dark it is
const FLOOR = 8;     // added before the logarithm: next to black a small step says little
const KIND = 5;      // what one more kind has to be worth
const UNMET = 10;    // what a sticker costs as a kind that no other sticker is of
const CAP = 25;      // a sticker far from every kind costs no more than about this
const TEMPER = 3;    // a sorting this much worse is still about a third as likely
const SAME = [0.1, 0.045]; // two photos of one face: how far brightness and tint may stray, sticker by sticker
const HUE_LIGHT = 0.25; // and how far the tints of their lights may lie apart
const FIRM = [0.1, 0.05]; // doubts up to these are none, for the names given one by one and for the kinds
const NEAR = 0.6;    // colours that all lie this near to the usual ones are taken for those
const DULL = 0.65;   // a white less bright than this share of the yellow or orange beside it is a grey

const LETTERS = ['W', 'Y', 'R', 'O', 'G', 'B'];
const PLAIN = [[232, 232, 228], [232, 200, 40], [190, 32, 40], [240, 112, 28], [28, 160, 80], [24, 84, 184]];
const USUAL = PLAIN.map((c) => c.map((v) => Math.log(v + FLOOR)));
const SPARE = [[142, 68, 173], [255, 143, 199], [53, 200, 232], [155, 209, 58], [120, 72, 40], [30, 30, 34], [244, 244, 244], [150, 150, 156]];
const mean = (v) => (v[0] + v[1] + v[2]) / 3;
const minus = (a, b) => a.map((v, k) => v - b[k]);
const total = (list) => list.reduce((s, v) => s + v, 0);

// faces: per face its n x n stickers as { rgb, hidden }, no two of them the same face. Returns null or
// { kind: per sticker the number of its kind (-1: hidden), doubt: 0 sure to 1, next: the kind it is if not
// that one (-1: none of them), means: per kind its red, green and blue as logarithms, light: per face, added
// to those, tries: the best sortings, five at most, the one given first, each { kind, light }, refit(kind,
// light): another sorting worked out as these were }. The last two are for few-fit.js. The stickers are
// numbered through all faces.
export function sortKinds(faces, n) {
  const each = n * n, middle = n % 2 ? (each - 1) / 2 : -1, cells = faces.flat(), ids = cells.map((_c, i) => i);
  const use = cells.map((c) => !c.hidden && c.rgb.every(Number.isFinite)), shown = ids.filter((i) => use[i]);
  if (!shown.length) return null;
  const face = ids.map((i) => Math.floor(i / each)), logs = cells.map((c) => c.rgb.map((v) => Math.log(v + FLOOR))), bright = logs.map(mean);
  const weight = cells.map((c) => c.rgb.map((v) => 1 / (FINE ** 2 + (GRAIN / (v + FLOOR)) ** 2)));
  // No colour is on more than four corner squares, four edge squares and one middle.
  const ring = ids.map((i) => { const at = i % each, r = Math.floor(at / n), c = at % n; return at === middle ? 2 : n === 2 || (r !== 1 && c !== 1) ? 0 : 1; }), room = [4, 4, 1];
  const free = 1 / GLOW ** 2;
  // How badly sticker i fits kind m in the light l of its face, its own brightness being left open.
  const cost = (i, m, l) => {
    const d = [0, 1, 2].map((k) => logs[i][k] - m[k] - l[k]), w = weight[i];
    const b = (w[0] * d[0] + w[1] * d[1] + w[2] * d[2]) / (total(w) + free);
    const v = (b * b * free + w.reduce((s, q, k) => s + q * (d[k] - b) ** 2, 0)) / 2;
    return v / (1 + v / CAP);
  };
  const table = (means, light) => ids.map((i) => means.map((m) => cost(i, m, light[face[i]])));
  // The cheapest way to give every sticker a kind with room left: one by one, then by moves and swaps.
  const share = (costs, count) => {
    const kind = ids.map(() => -1);
    for (let g = 0; g < 3; g++) {
      const left = new Array(count).fill(room[g]);
      const lead = (i) => { const o = [...costs[i]].sort((a, b) => a - b); return (o[1] ?? 99) - o[0]; };
      const own = shown.filter((i) => ring[i] === g).map((i) => [i, lead(i)]).sort((a, b) => b[1] - a[1]).map(([i]) => i);
      for (const i of own) {
        let k = -1;
        for (let j = 0; j < count; j++) if (left[j] > 0 && (k < 0 || costs[i][j] < costs[i][k])) k = j;
        if (k < 0) return null;
        kind[i] = k;
        left[k]--;
      }
      for (let go = true; go;) {
        go = false;
        for (const i of own) for (let j = 0; j < count; j++) if (left[j] > 0 && costs[i][j] < costs[i][kind[i]] - 1e-9) {
          left[kind[i]]++; left[j]--;
          kind[i] = j;
          go = true;
        }
        for (const i of own) for (const j of own) {
          if (kind[i] === kind[j] || costs[i][kind[j]] + costs[j][kind[i]] >= costs[i][kind[i]] + costs[j][kind[j]] - 1e-9) continue;
          [kind[i], kind[j]] = [kind[j], kind[i]];
          go = true;
        }
      }
    }
    return kind;
  };
  // The kinds and the lights moved, step by step, to what was shared out.
  const pull = (own, off) => {
    const sum = [0, 0, 0], w = [0, 0, 0];
    for (const i of own) for (let k = 0; k < 3; k++) {
      const q = weight[i][k] / (1 + weight[i][k] * GLOW * GLOW / 3);
      sum[k] += q * (logs[i][k] - off(i)[k]);
      w[k] += q;
    }
    return [sum, w];
  };
  const settle = (kind, means, light, steps) => {
    for (let step = 0; step < steps; step++) {
      means = means.map((m, g) => { const [sum, w] = pull(shown.filter((i) => kind[i] === g), (i) => light[face[i]]); return w[0] ? sum.map((v, k) => v / w[k]) : m; });
      light = light.map((_l, f) => {
        const [sum, w] = pull(shown.filter((i) => face[i] === f), (i) => means[kind[i]]), gain = total(sum) / (total(w) + 1 / LIT ** 2);
        return sum.map((v, k) => gain + (v - w[k] * gain) / (w[k] + 1 / TINT ** 2));
      });
      const all = [0, 1, 2].map((k) => total(light.map((l) => l[k])) / faces.length);
      light = light.map((l) => minus(l, all));
    }
    return { means, light };
  };
  const worth = (kind, costs, light, count) => {
    let score = total(shown.map((i) => costs[i][kind[i]])) + KIND * count;
    for (const l of light) { const g = mean(l); score += g * g / LIT ** 2 / 2 + total(l.map((v) => (v - g) ** 2)) / TINT ** 2 / 2; }
    return score;
  };
  const results = new Map();
  // From one sticker for each kind and a light for each face: shares out, moves the kinds and the lights
  // to what was shared out, and so on until nothing changes.
  const run = (seeds, start) => {
    const count = seeds.length;
    let light = start.map((v) => v.slice()), means = seeds.map((i) => minus(logs[i], light[face[i]])), kind = null;
    for (let round = 0; round < 15; round++) {
      const next = share(table(means, light), count);
      if (!next) return;
      const still = kind && next.every((v, i) => v === kind[i]);
      kind = next;
      if (still) break;
      ({ means, light } = settle(kind, means, light, 4));
    }
    const costs = table(means, light);
    kind = share(costs, count);
    if (!kind) return;
    // The kinds are numbered in the order they come, so that one sorting found twice is one.
    const order = [...new Set(kind.filter((k) => k >= 0))], named = kind.map((k) => (k < 0 ? -1 : order.indexOf(k))), key = named.join();
    const score = worth(kind, costs, light, order.length);
    if (!(results.get(key)?.score <= score)) results.set(key, { kind: named, score, costs: costs.map((row) => order.map((k) => row[k])), means: order.map((k) => means[k]), light });
  };

  // Where to start: the lights all alike, or such that a face's brightest, middle or darker stickers are
  // as bright as another's; the kinds from the middles, or a few single stickers, and those farthest from them.
  const level = (q) => {
    const v = faces.map((_f, f) => { const own = shown.filter((i) => face[i] === f).map((i) => bright[i]).sort((a, b) => a - b); return own.length ? own[Math.min(own.length - 1, Math.floor(q * own.length))] : 0; });
    const all = total(v) / v.length;
    return v.map((x) => [x - all, x - all, x - all]);
  };
  const middles = middle < 0 ? [] : shown.filter((i) => i % each === middle);
  for (const light of [faces.map(() => [0, 0, 0]), ...[0.5, 0.99, 0.75, 0.25].map(level)]) {
    const points = shown.map((i) => { const v = minus(logs[i], light[face[i]]), g = mean(v); return { i, at: [g / GLOW / 2, ...v.map((x) => (x - g) / 0.08)] }; });
    const far = (a, b) => total(a.at.map((v, k) => (v - b.at[k]) ** 2));
    const firsts = middles.length ? [points.filter((p) => middles.includes(p.i))] : [0, 1, 2, 3].map((q) => [points[Math.floor(q * points.length / 4)]]);
    for (const first of firsts) {
      const seeds = first.slice(0, 6);
      while (seeds.length < 6) seeds.push(points.map((p) => [Math.min(...seeds.map((s) => far(p, s))), p]).reduce((a, b) => (b[0] > a[0] ? b : a))[1]);
      for (let count = Math.max(3, Math.min(6, first.length)); count <= 6; count++) run(seeds.slice(0, count).map((s) => s.i), light);
    }
  }
  // From the best two: two kinds made one, and one made two, by its darkest and its brightest sticker.
  const ranked = () => [...results.values()].sort((a, b) => a.score - b.score);
  for (let round = 0; round < 2; round++) for (const { kind, means, light } of ranked().slice(0, 2)) {
    const first = means.map((_m, k) => kind.indexOf(k)), lit = (i) => bright[i] - light[face[i]][0];
    means.forEach((_m, k) => {
      if (means.length > 3) run(first.filter((_i, j) => j !== k), light);
      const own = shown.filter((i) => kind[i] === k).sort((a, b) => lit(a) - lit(b));
      if (means.length < 6 && own.length > 1) run([...first.map((i, j) => (j === k ? own[0] : i)), own.at(-1)], light);
    });
  }
  const list = ranked(), best = list[0];
  if (!best) return null;

  // For few-fit.js: the kinds and lights as another sorting has them, what each sticker then costs as each of six
  // kinds (one no sticker is of yet: the same for all; null for a sticker not seen), and how good that sorting is.
  const refit = (kind, light) => {
    const order = [...new Set(kind.filter((k) => k >= 0))], named = kind.map((k) => (k < 0 ? -1 : order.indexOf(k)));
    const now = settle(named, order.map(() => [0, 0, 0]), light, 12), costs = table(now.means, now.light);
    return { ...now, kind: named, score: worth(named, costs, now.light, order.length), costs: costs.map((row, i) => (use[i] ? Array.from({ length: 6 }, (_, k) => row[k] ?? UNMET) : null)) };
  };

  // Doubt: what a sticker's own second best kind says, over all sortings nearly as good as the best.
  // Their kinds are matched with the best one's by the stickers they share; the last place is for the rest.
  const count = best.means.length, odds = ids.map(() => new Array(count + 1).fill(0));
  let whole = 0;
  for (const r of list.slice(0, 40)) {
    const w = Math.exp((best.score - r.score) / TEMPER);
    if (w < 1e-3) break;
    whole += w;
    const hits = r.means.flatMap((_m, a) => best.means.map((_b, b) => ({ a, b, v: shown.filter((i) => r.kind[i] === a && best.kind[i] === b).length }))).filter((x) => x.v).sort((x, y) => y.v - x.v);
    const to = r.means.map(() => count), taken = new Set();
    for (const { a, b } of hits) if (to[a] === count && !taken.has(b)) { to[a] = b; taken.add(b); }
    for (const i of shown) {
      const own = r.kind[i], p = r.costs[i].map((c, j) => (ring[i] === 2 && j !== own ? 0 : Math.exp(Math.min(0, r.costs[i][own] - c)))), sum = total(p);
      p.forEach((v, j) => { odds[i][to[j]] += w * v / sum; });
    }
  }
  const second = (i) => { let k = -1; odds[i].forEach((v, j) => { if (j !== best.kind[i] && (k < 0 || v > odds[i][k])) k = j; }); return k === count ? -1 : k; };
  return { kind: best.kind, doubt: ids.map((i) => (use[i] ? Math.max(0, 1 - odds[i][best.kind[i]] / whole) : 1)), next: ids.map((i) => (use[i] ? second(i) : -1)), means: best.means, light: best.light,
    tries: list.slice(0, 5).map((r) => ({ kind: r.kind, light: r.light })), refit };
}

// Whether face b shows the same as face a: { same, cells: which of a's squares each of b's is, open: it
// cannot be told }. Both by their stickers, the lights on them being taken out.
function sameFace(a, b, n) {
  let best = null;
  for (let q = 0, at = a.map((_c, i) => i); q < 4; q++) {
    const pairs = at.map((i, j) => [a[i], b[j]]).filter(([x, y]) => !x.hidden && !y.hidden);
    if (pairs.length > n * n / 2) {
      const off = pairs.map(([x, y]) => x.rgb.map((v, k) => Math.log(y.rgb[k] + FLOOR) - Math.log(v + FLOOR)));
      const light = [0, 1, 2].map((k) => off.map((o) => o[k]).sort((x, y) => x - y)[off.length >> 1]), g = mean(light);
      if (light.every((v) => Math.abs(v - g) < HUE_LIGHT)) {
        const rest = off.map((o) => minus(o, light)), grey = Math.sqrt(total(rest.map((o) => mean(o) ** 2)) / rest.length);
        const hue = Math.sqrt(total(rest.map((o) => total(o.map((v) => (v - mean(o)) ** 2)) / 3)) / rest.length), far = Math.max(grey / SAME[0], hue / SAME[1]);
        if (!best || far < best.far) best = { far, cells: at };
      }
    }
    at = at.map((_v, j) => at[(n - 1 - j % n) * n + Math.floor(j / n)]);
  }
  return { same: !!best && best.far < 1, open: !!best && best.far >= 1 && best.far < 1.6, cells: best && best.cells };
}

// The stickers of a few photos sorted: see sortKinds. photo: per face, the number of the photo it is from.
// A face photographed twice is sorted once and its other photo read off the first: tries and refit are null
// then, as they number the stickers of the faces sorted only. Null as well when it cannot be told whether a
// face is there twice.
export function likeKinds(faces, n, photo = faces.map((_f, i) => i)) {
  const twin = faces.map(() => null), own = [];
  for (const [i, face] of faces.entries()) {
    for (const j of own) {
      if (photo[i] === photo[j]) continue;
      const seen = sameFace(faces[j], face, n);
      if (seen.open && n === 3) return null;
      if (seen.same) { twin[i] = { j, cells: seen.cells }; break; }
    }
    if (!twin[i]) own.push(i);
  }
  const got = own.length <= 6 ? sortKinds(own.map((i) => faces[i]), n) : null;
  if (!got || own.length === faces.length) return got;
  const from = faces.flatMap((face, i) => face.map((c, k) => ({ hidden: c.hidden, at: own.indexOf(twin[i] ? twin[i].j : i) * n * n + (twin[i] ? twin[i].cells[k] : k) })));
  return { ...got, tries: null, refit: null, light: faces.map((_f, i) => got.light[own.indexOf(twin[i] ? twin[i].j : i)]),
    kind: from.map((x) => (x.hidden ? -1 : got.kind[x.at])), doubt: from.map((x) => (x.hidden ? 1 : got.doubt[x.at])), next: from.map((x) => got.next[x.at]) };
}

const orders = (list) => (list.length ? list.flatMap((v, i) => orders(list.filter((_x, j) => j !== i)).map((r) => [v, ...r])) : [[]]);
const ORDERS = orders([0, 1, 2, 3, 4, 5]);

// A letter for every kind, each used once: the ones whose usual colours lie nearest. known: the colours
// letters stood for before, { letter: red, green and blue as logarithms }, which then come first, so that a
// cube already on screen keeps its letters. Returns { letters, near: these are just the usual colours, so
// that sorting them by likeness has nothing to add }.
export function kindLetters(means, known = null) {
  const like = LETTERS.map((l, k) => (known && known[l]) || USUAL[k]);
  // The light over all photos is not known: one brightness, and a slight tint, is taken out for all kinds together.
  const fit = (order) => {
    const off = means.map((m, i) => minus(m, like[order[i]])), light = [0, 1, 2].map((k) => total(off.map((d) => d[k])) / off.length), all = mean(light);
    const lit = light.map((v) => all + Math.max(-HUE_LIGHT, Math.min(HUE_LIGHT, v - all)));
    return off.map((o) => { const d = minus(o, lit), g = mean(d); return { tint: Math.sqrt(total(d.map((v) => (v - g) ** 2))), grey: g }; });
  };
  let best = null;
  for (const order of ORDERS) {
    const off = fit(order), sum = total(off.map((d) => d.tint ** 2 + 0.25 * d.grey ** 2));
    if (!best || sum < best.sum - 1e-12) best = { sum, order, off };
  }
  return { letters: means.map((_m, i) => LETTERS[best.order[i]]), near: best.off.every((d) => Math.hypot(d.tint, 0.5 * d.grey) < NEAR) };
}

// Whether one of the kinds is a colour no usual sticker has in any light: violet, black, lime or brown. The
// names of the usual colours are then wrong for it, whatever the pieces say. Colours that are not near
// (kindLetters) do not count here: photos of usual cubes give those as well.
export function foreign(means) {
  const colors = means.map((m) => m.map((v) => Math.max(0, Math.exp(v) - FLOOR))), top = Math.max(...colors.flat());
  return colors.some(([r, g, b]) => {
    const most = Math.max(r, g, b), d = most - Math.min(r, g, b), part = d / (most || 1), lit = most / top;
    if (lit < 0.25 && part < 0.4) return true;
    if (part < 0.35) return false;
    const hue = 60 * (most === r ? ((g - b) / d + 6) % 6 : most === g ? (b - r) / d + 2 : (r - g) / d + 4);
    return (hue > 250 && hue < 325) || (hue > 76 && hue < 98) || (hue > 12 && hue < 70 && lit < 0.5);
  });
}

// Whether what passes for white is a grey. How bright a kind is by itself cannot say so: a white face in
// shadow is as dark. Only stickers of one face are compared, lying in one light: the brightest pale one with
// the dimmest yellow or orange one, on every face that has both. false when none has. faces: as sortKinds
// takes them, sorted: what it or likeKinds gave.
export function greyed(faces, sorted) {
  const about = sorted.means.map((m) => {
    const [r, g, b] = m.map((v) => Math.max(0, Math.exp(v) - FLOOR)), most = Math.max(r, g, b), d = most - Math.min(r, g, b), hue = 60 * (g - b) / (d || 1);
    return { most, pale: d < 0.35 * most, warm: d > 0.5 * most && most === r && hue > 12 };
  });
  const white = about.reduce((k, c, i) => (c.pale && (k < 0 || c.most > about[k].most) ? i : k), -1);
  if (white < 0) return false;
  let at = 0;
  const shares = faces.map((face) => {
    const pale = [], warm = [];
    for (const c of face) {
      const k = sorted.kind[at++];
      if (k === white) pale.push(Math.max(...c.rgb)); else if (k >= 0 && about[k].warm) warm.push(Math.max(...c.rgb));
    }
    return pale.length && warm.length ? Math.max(...pale) / Math.min(...warm) : null;
  }).filter((v) => v !== null);
  return shares.length > 0 && shares.every((v) => v < DULL);
}

// The colours to draw such a cube in, { letter: 0xrrggbb }, as its photos show them; null when two of them
// look too much alike to be told apart on screen. A colour no photo shows is drawn in the usual one of its
// letter, or in one that can be told from all the others. faces: their stickers; names: the letters; light:
// that on each face, as sortKinds found it.
export function kindLook(faces, names, light = null) {
  const even = (rgb, i) => (light ? rgb.map((v, k) => Math.max(0, Math.exp(Math.log(v + FLOOR) - light[i][k]) - FLOOR)) : rgb);
  const seen = seenColors(faces.map((f, i) => f.map((c) => even(c.rgb, i))), names);
  if (!seen) return null;
  const parts = (v) => [v >> 16, (v >> 8) & 255, v & 255], look = { ...seen };
  for (const l of LETTERS) {
    if (l in look) continue;
    const tries = [PLAIN[LETTERS.indexOf(l)], ...SPARE], taken = Object.values(look).map(parts);
    const c = tries.find((t) => taken.every((x) => Math.hypot(...minus(t, x)) >= 1.5 * SEEN_APART)) || tries[0];
    look[l] = (c[0] << 16) | (c[1] << 8) | c[2];
  }
  return look;
}

// The stickers both ways of reading are firm about, but sort apart differently: one name for two kinds, or
// two names for one. One of the two is wrong there. names, doubts: per sticker, as the usual colours say.
export function clashOf(names, doubts, sorted) {
  const firm = names.map((_l, i) => i).filter((i) => doubts[i] <= FIRM[0] && sorted.kind[i] >= 0 && sorted.doubt[i] < FIRM[1]), out = new Set();
  for (const [by, other] of [[names, sorted.kind], [sorted.kind, names]]) {
    const groups = new Map();
    for (const i of firm) groups.set(by[i], [...(groups.get(by[i]) || []), i]);
    for (const own of groups.values()) if (own.some((i) => other[i] !== other[own[0]])) own.forEach((i) => out.add(i));
  }
  return [...out].sort((a, b) => a - b);
}
