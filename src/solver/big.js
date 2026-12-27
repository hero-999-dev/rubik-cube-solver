// Solver for 4x4 and larger cubes. It works on the pieces themselves (which cubie sits where), so it
// needs a cube whose stickers were never repainted.
//
// 1. Corners (even sizes: as a 2x2) or corners with the middle edges (odd sizes: as a 3x3), outer turns only.
// 2. Wing edges: an inner quarter turn first where a ring of 24 wings is an odd permutation away,
//    then three-piece swaps.
// 3. Centres, with three-piece swaps: by colour, or each in its own place (exact: a shape puzzle,
//    whose centres are all cut differently; the fixed ones of a 5x5 are turned right before the wings).
//
// A three-piece swap is a commutator A B A' B' (B = X Y X') whose two halves share exactly one piece;
// it moves three pieces and nothing else. Any other three places are reached by a few turns before it
// and the same turns undone after it. The swaps and those turns are found by search for each size.
// The answer is long (hundreds of moves on a 4x4) and is checked on a model before it is returned.

import { Cube, FACES, parseMove } from '../core/cube.js';
import { solveTwo, solveThree } from './solve.js';

const tables = new Map();
const inverse = (move) => move - (move % 3) + (2 - (move % 3));

function mul(a, b) {
  const r = new Array(9);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  return r;
}
const transpose = (m) => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];
const apply = (m, v) => [
  m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
  m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
  m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
];

let rotations = null;
function allRotations() {
  if (rotations) return rotations;
  rotations = [];
  for (const tilt of ['', 'x', 'x2', "x'", 'z', "z'"])
    for (const spin of ['', 'y', 'y2', "y'"]) rotations.push(new Cube(3).apply(tilt + ' ' + spin).cubies[0].m);
  return rotations;
}

function build(n) {
  if (tables.has(n)) return tables.get(n);
  const k = n - 1;
  const coords = new Cube(n).cubies.map((c) => c.home);
  const P = coords.length;
  const index = new Map(coords.map((c, i) => [c.join(','), i]));

  // Every single layer, named from the nearer face; three amounts each: quarter, half, quarter back.
  const layerNames = [];
  for (const f of FACES) for (let d = 1; d <= Math.floor(n / 2); d++) layerNames.push(d === 1 ? f : d + f);
  if (n % 2) layerNames.push('M', 'E', 'S');
  const names = [], perms = [], layers = [];
  for (const name of layerNames) {
    const parsed = parseMove(name, n);
    layers.push({ axis: parsed.axis, v: parsed.layers[0], outer: Math.abs(parsed.layers[0]) === k });
    const cube = new Cube(n).apply(name);
    // quarter[p] = where the piece standing at place p goes.
    const quarter = Int32Array.from(cube.cubies, (c) => index.get(cube.position(c).join(',')));
    const half = quarter.map((p) => quarter[p]);
    const back = half.map((p) => quarter[p]);
    names.push(name, name + '2', name + "'");
    perms.push(quarter, half, back);
  }
  const inLayer = (p, l) => coords[p][layers[l].axis] === layers[l].v;
  const layerMembers = layers.map((_, l) => coords.map((_c, p) => p).filter((p) => inLayer(p, l)));

  // Rings of places that pieces can travel between.
  const orbitOf = new Int32Array(P).fill(-1);
  const orbits = [];
  for (let s = 0; s < P; s++) {
    if (orbitOf[s] >= 0) continue;
    const members = [s];
    orbitOf[s] = orbits.length;
    for (let h = 0; h < members.length; h++)
      for (let m = 0; m < perms.length; m += 3) {
        const t = perms[m][members[h]];
        if (orbitOf[t] < 0) { orbitOf[t] = orbits.length; members.push(t); }
      }
    const c = coords[s].map(Math.abs).sort((a, b) => a - b);
    const outer = c.filter((v) => v === k).length;
    const type = outer === 3 ? 'corner' : outer === 2 ? (c[0] === 0 ? 'mid' : 'wing')
      : (c[0] === 0 && c[1] === 0 ? 'core' : 'centre');
    orbits.push({ type, members, depth: c[0], local: new Map(members.map((p, i) => [p, i])), cycles: [] });
  }

  // Three-piece swaps: A and X Y X' share exactly one place. Such a commutator moves no piece outside
  // layer A and the places X takes into layer Y, so only those are followed through it.
  const moving = (seq, list) => {
    const moved = [], to = new Map();
    for (const p of list) {
      if (to.has(p)) continue;
      let q = p;
      for (const m of seq) q = perms[m][q];
      to.set(p, q);
      if (q !== p) moved.push(p);
    }
    return { moved, to };
  };
  for (let a = 0; a < layers.length; a++)
    for (let x = 0; x < layers.length; x++) {
      if (!layers[x].outer) continue;
      for (let xa = 0; xa < 3; xa++) {
        const px = perms[x * 3 + xa];
        for (let y = 0; y < layers.length; y++) {
          let hit = -1, count = 0;
          for (const p of layerMembers[a]) if (inLayer(px[p], y)) { hit = p; if (++count > 1) break; }
          if (count !== 1) continue;
          const orbit = orbits[orbitOf[hit]];
          if (orbit.type !== 'wing' && orbit.type !== 'centre') continue;
          const back = perms[inverse(x * 3 + xa)];
          const near = [...layerMembers[a], ...layerMembers[y].map((q) => back[q])];
          for (const aa of [0, 2])
            for (let ya = 0; ya < 3; ya++) {
              const A = a * 3 + aa, X = x * 3 + xa, Y = y * 3 + ya;
              const seq = [A, X, Y, inverse(X), inverse(A), X, inverse(Y), inverse(X)];
              const { moved, to } = moving(seq, near);
              if (moved.length !== 3 || moved.some((p) => orbitOf[p] !== orbitOf[hit])) continue;
              const p0 = moved[0];
              orbit.cycles.push({ places: [p0, to.get(p0), to.get(to.get(p0))], seq });
            }
        }
      }
    }

  // For every ordered triple of places in a ring: the turn to make first and the triple that leaves.
  for (const orbit of orbits) {
    if (!orbit.cycles.length) continue;
    const size = orbit.members.length;
    const moves = [];
    for (let m = 0; m < perms.length; m++) if (orbit.members.some((p) => perms[m][p] !== p)) moves.push(m);
    const localPerm = new Map(moves.map((m) => [m, orbit.members.map((p) => orbit.local.get(perms[m][p]))]));
    const via = new Int16Array(size * size * size).fill(-2);
    const from = new Int32Array(size * size * size);
    const queue = [];
    orbit.cycles.forEach((cycle, i) => {
      const [a, b, c] = cycle.places.map((p) => orbit.local.get(p));
      for (const [u, v, w] of [[a, b, c], [b, c, a], [c, a, b]]) {
        const key = (u * size + v) * size + w;
        if (via[key] === -2) { via[key] = -1; from[key] = i; queue.push(key); }
      }
    });
    for (let h = 0; h < queue.length; h++) {
      const key = queue[h];
      const a = Math.floor(key / (size * size)), b = Math.floor(key / size) % size, c = key % size;
      for (const m of moves) {
        const lp = localPerm.get(m);
        const next = (lp[a] * size + lp[b]) * size + lp[c];
        if (via[next] === -2) { via[next] = inverse(m); from[next] = key; queue.push(next); }
      }
    }
    orbit.via = via;
    orbit.from = from;
  }

  const table = { n, k, coords, P, index, names, perms, orbits, orbitOf };
  tables.set(n, table);
  return table;
}

// Moves that send the piece at place a to b, the one at b to c and the one at c to a; null if unknown.
function cycle3(orbit, a, b, c) {
  if (!orbit.via) return null;
  const size = orbit.members.length;
  let key = (orbit.local.get(a) * size + orbit.local.get(b)) * size + orbit.local.get(c);
  if (orbit.via[key] === -2) return null;
  const setup = [];
  while (orbit.via[key] !== -1) { setup.push(orbit.via[key]); key = orbit.from[key]; }
  return [...setup, ...orbit.cycles[orbit.from[key]].seq, ...setup.slice().reverse().map(inverse)];
}

// Joins turns of the same layer that follow each other.
function tidy(moves) {
  const out = [];
  for (const m of moves) {
    const last = out[out.length - 1];
    if (last === undefined || Math.floor(last / 3) !== Math.floor(m / 3)) { out.push(m); continue; }
    const sum = ((last % 3) + 1 + (m % 3) + 1) % 4;
    out.pop();
    if (sum) out.push(Math.floor(m / 3) * 3 + sum - 1);
  }
  return out;
}

// ms: one rotation matrix per cubie, in the order of new Cube(n).cubies.
// cores: given for an exact answer; a function that takes a 3x3 solved but for its centres and gives
// the moves that turn those right.
// Returns { ok, moves, stages: [{ label, count }] } or { ok: false, error }.
export function solveBig(n, ms, cores = null) {
  if (!Number.isInteger(n) || n < 4 || n > 21) return { ok: false, error: 'size' };
  const start = new Cube(n);
  if (!Array.isArray(ms) || ms.length !== start.cubies.length
    || ms.some((m) => !Array.isArray(m) || m.length !== 9 || m.some((v) => v !== 0 && v !== 1 && v !== -1)))
    return { ok: false, error: 'state' };
  const t = build(n);
  const { k, coords, P, index, names, perms, orbits } = t;
  start.cubies.forEach((c, i) => { c.m = ms[i].slice(); });

  // The cube stays as it is held: "solved" means every piece turned the way the reference is turned
  // now (odd sizes: the fixed centres, even sizes: the corner at down-back-left).
  const placeOf = (cube) => cube.cubies.map((c) => index.get(cube.position(c).join(',')));
  const places = placeOf(start);
  let frame = null;
  if (n % 2) {
    const up = coords[places[index.get([0, k, 0].join(','))]];
    const front = coords[places[index.get([0, 0, k].join(','))]];
    frame = allRotations().find((r) => apply(r, [0, k, 0]).join() === up.join() && apply(r, [0, 0, k]).join() === front.join());
  } else {
    frame = ms[places.indexOf(index.get([-k, -k, -k].join(',')))];
  }
  if (!frame) return { ok: false, error: 'state' };
  const back = transpose(frame);
  const cube = new Cube(n);
  start.cubies.forEach((c) => {
    cube.cubies[index.get(apply(frame, c.home).join(','))].m = mul(c.m, back);
  });

  const stages = [];
  const out = [];
  const stage = (label, moves) => {
    const clean = tidy(moves);
    if (clean.length) stages.push({ label, count: clean.length });
    out.push(...clean);
  };

  // 1. corners, and on odd sizes the middle edges
  const small = new Cube(n % 2 ? 3 : 2);
  const scale = n % 2 ? k / 2 : k;
  for (const c of small.cubies) c.m = cube.cubies[index.get(c.home.map((v) => v * scale).join(','))].m.slice();
  const text = small.facelets('face').join('');
  const first = n % 2 ? solveThree(text) : solveTwo(text);
  if (!first) return { ok: false, error: 'unreachable' };
  for (const m of first) cube.apply(m);
  stage(n % 2 ? 'Köşeler ve orta kenarlar' : 'Köşeler', first.map((m) => names.indexOf(m)));
  if (cores && n % 2) {
    // What follows turns no fixed centre for good: every face turn in it is undone again.
    const fix = cores(small.apply(first.join(' ')));
    if (!fix) return { ok: false, error: 'check' };
    for (const m of fix) cube.apply(m);
    stage('Merkezlerin yönü', fix.map((m) => names.indexOf(m)));
  }

  // From here on only places matter: at[place] = piece (its home place).
  let at = new Int32Array(P);
  placeOf(cube).forEach((place, piece) => { at[place] = piece; });
  const run = (seq, list) => {
    for (const m of seq) {
      const perm = perms[m], next = new Int32Array(P);
      for (let p = 0; p < P; p++) next[perm[p]] = at[p];
      at = next;
      list.push(m);
    }
  };

  // 2. wings
  const wings = [];
  for (const orbit of orbits) {
    if (orbit.type !== 'wing') continue;
    const seen = new Set();
    let swaps = 0;
    for (const p of orbit.members) {
      let length = 0;
      for (let q = p; !seen.has(q); q = at[q]) { seen.add(q); length++; }
      if (length) swaps += length - 1;
    }
    if (swaps % 2) run([names.indexOf(((k - orbit.depth) / 2 + 1) + 'R')], wings);
    for (let guard = 0; guard < 200; guard++) {
      const a = orbit.members.find((p) => at[p] !== p);
      if (a === undefined) break;
      const b = at[a];
      let c = at[b];
      if (c === a) c = orbit.members.find((p) => p !== a && p !== b && at[p] !== p);
      const seq = c === undefined ? null : cycle3(orbit, a, b, c);
      if (!seq) return { ok: false, error: 'search' };
      run(seq, wings);
    }
  }
  stage('Kenar parçaları', wings);

  // 3. centres
  const faceOf = (p) => { const c = coords[p]; const i = c.findIndex((v) => Math.abs(v) === k); return i * 2 + (c[i] > 0 ? 0 : 1); };
  const centres = [];
  for (const orbit of orbits) {
    if (orbit.type !== 'centre') continue;
    if (cores) {
      // With all the rest in place the shuffle is even, so three-piece swaps always finish it.
      for (let guard = 0; guard < orbit.members.length; guard++) {
        const wrong = orbit.members.filter((p) => at[p] !== p);
        if (!wrong.length) break;
        let best = null, bestScore = -1;
        for (const a of wrong) {
          const b = at[a];
          // A pair that only has to change places needs a third piece from anywhere in the ring.
          for (const c of wrong.length > 2 && at[b] === a ? wrong : [at[b], ...wrong]) {
            if (c === a || c === b) continue;
            const score = (at[b] === c ? 1 : 0) + (at[c] === a ? 1 : 0);
            if (score < bestScore) continue;
            const seq = cycle3(orbit, a, b, c);
            if (seq && (score > bestScore || seq.length < best.length)) { best = seq; bestScore = score; }
          }
        }
        if (!best) return { ok: false, error: 'search' };
        run(best, centres);
      }
      continue;
    }
    const face = (p) => faceOf(p), colour = (p) => faceOf(at[p]);
    for (let guard = 0; guard < 400; guard++) {
      const a = orbit.members.find((p) => colour(p) !== face(p));
      if (a === undefined) break;
      const f = face(a), g = colour(a);
      // The piece at a belongs on face g; a piece coloured f comes in from b; whatever stood at c goes to b.
      const cs = orbit.members.filter((p) => face(p) === g && colour(p) !== g);
      const bs = orbit.members.filter((p) => colour(p) === f && face(p) !== f);
      let best = null, bestScore = -1;
      for (const c of cs)
        for (const b of bs) {
          let seq = null, score = 0;
          if (b !== c) { seq = cycle3(orbit, b, a, c); score = 2 + (colour(c) === face(b) ? 1 : 0); }
          else {
            // Two pieces only need to change places: a third piece of colour g makes it a three-piece swap.
            const ds = orbit.members.filter((p) => p !== a && colour(p) === g);
            ds.sort((p, q) => (face(q) === g) - (face(p) === g));
            for (const d of ds) { seq = cycle3(orbit, c, a, d); if (seq) break; }
            score = 2;
          }
          if (seq && (score > bestScore || (score === bestScore && seq.length < best.length))) { best = seq; bestScore = score; }
        }
      if (!best) return { ok: false, error: 'search' };
      run(best, centres);
    }
  }
  stage('Merkezler', centres);

  const moves = out.map((m) => names[m]);
  const check = new Cube(n);
  check.cubies.forEach((c, i) => { c.m = ms[i].slice(); });
  for (const m of moves) check.apply(m);
  if (cores) return check.cubies.every((c) => c.m.join() === check.cubies[0].m.join()) ? { ok: true, moves, stages } : { ok: false, error: 'check' };
  const faces = check.facelets('face');
  for (let i = 0; i < faces.length; i++) if (faces[i] !== faces[i - (i % (n * n))]) return { ok: false, error: 'check' };
  return { ok: true, moves, stages };
}
