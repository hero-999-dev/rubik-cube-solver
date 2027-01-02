// The speedcubing timer's sums, with no page and no clock: how a time is written, what a penalty
// does to it, the averages as the WCA counts them, and the form the times are kept in on the device.
// A solve is { t: whole ms, a part of one cut off, p: '' | '+2' | 'DNF', s: scramble, d: date in ms }.

export const PENALTIES = ['', '+2', 'DNF'];
export const STORE_KEY = 'timer-times';
export const KEEP_MOST = 2000; // times kept per puzzle; the oldest go first
export const READY_MS = 300; // how long Space or a finger is held before the timer is ready
export const INSPECTION_MS = 15000; // WCA inspection: +2 after 15 s, DNF after 17 s
export const INSPECTION_DNF_MS = 17000;

// Hundredths are cut, never rounded up, as on a stackmat: 12.349 s is 12.34.
export function format(ms, clock = false) {
  if (ms == null) return clock ? '00:00.00' : '-';
  if (ms === Infinity) return 'DNF';
  const cs = Math.floor(Math.max(0, ms) / 10);
  const min = Math.floor(cs / 6000), sec = Math.floor(cs / 100) % 60, rest = cs % 100;
  const tail = String(sec).padStart(2, '0') + '.' + String(rest).padStart(2, '0');
  if (clock) return String(min).padStart(2, '0') + ':' + tail;
  return min ? min + ':' + tail : String(sec) + '.' + String(rest).padStart(2, '0');
}

// The time a solve counts for, its hundredths cut as it is written (so that five times of 10.00 average
// 10.00): +2 adds two seconds, a DNF is worse than any time.
export const value = (solve) => (solve.p === 'DNF' ? Infinity : Math.floor(solve.t / 10) * 10 + (solve.p === '+2' ? 2000 : 0));

// How a solve is written in the list: 12.34, 14.34+ for a +2, DNF(12.34) for a DNF.
export function label(solve) {
  if (solve.p === 'DNF') return solve.t ? 'DNF(' + format(solve.t) + ')' : 'DNF';
  return format(value(solve)) + (solve.p === '+2' ? '+' : '');
}

// The penalty inspection gives when the solve starts after `ms` of it.
export const inspectionPenalty = (ms) => (ms > INSPECTION_DNF_MS ? 'DNF' : ms > INSPECTION_MS ? '+2' : '');

// Average of the last n solves the WCA way: the best and the worst 5 % (at least one each) are left
// out, a DNF counts as the worst, and more DNFs than are left out make the average a DNF (Infinity).
// Rounded to the nearest hundredth, whatever its length. null while there are fewer than n solves.
export function average(solves, n) {
  if (solves.length < n) return null;
  const times = solves.slice(-n).map(value).sort((a, b) => a - b);
  const cut = Math.max(1, Math.ceil(n * 0.05));
  const kept = times.slice(cut, n - cut);
  if (kept.some((x) => x === Infinity)) return Infinity;
  return Math.round(kept.reduce((a, b) => a + b, 0) / kept.length / 10) * 10;
}

// The mean of the solves that were finished, or null when none was.
export function mean(solves) {
  const done = solves.map(value).filter((x) => x !== Infinity);
  return done.length ? Math.round(done.reduce((a, b) => a + b, 0) / done.length / 10) * 10 : null;
}

// What the session list shows above the times. best/worst null when there is nothing to say.
export function stats(solves) {
  const times = solves.map(value), done = times.filter((x) => x !== Infinity);
  return {
    count: solves.length,
    solved: done.length,
    best: done.length ? Math.min(...done) : null,
    worst: times.length ? Math.max(...times) : null,
    mean: mean(solves),
    ao5: average(solves, 5),
    ao12: average(solves, 12),
    ao100: average(solves, 100),
  };
}

// ---------- kept on the device ----------
// One text under STORE_KEY: { v: 1, puzzles: { '3x3': [solve, …], … } }, oldest first.

const goodSolve = (x) => x && Number.isFinite(x.t) && x.t >= 0 && PENALTIES.includes(x.p ?? '');

// Whatever stands under the key, read without trusting it: anything broken is left out.
export function parseStore(text) {
  let data = null;
  try { data = JSON.parse(text || 'null'); } catch { data = null; }
  const puzzles = {};
  if (data && typeof data.puzzles === 'object' && data.puzzles) {
    for (const [name, list] of Object.entries(data.puzzles)) {
      if (!Array.isArray(list)) continue;
      const kept = list.filter(goodSolve).map((x) => ({ t: Math.floor(x.t), p: x.p || '', s: String(x.s ?? ''), d: Number(x.d) || 0 }));
      if (kept.length) puzzles[name] = kept;
    }
  }
  return { v: 1, puzzles };
}
export const writeStore = (store) => JSON.stringify(store);

export const solvesOf = (store, puzzle) => store.puzzles[puzzle] || [];

export function addSolve(store, puzzle, solve) {
  const list = (store.puzzles[puzzle] ||= []);
  list.push({ t: Math.floor(solve.t), p: solve.p || '', s: solve.s || '', d: solve.d || Date.now() });
  if (list.length > KEEP_MOST) list.splice(0, list.length - KEEP_MOST);
  return store;
}

// Where a solve stands in a list (0 = the oldest), -1 when it is not there. It is known by its date, time
// and scramble, as its place changes when another window adds or deletes times; its penalty counts only
// to choose between two that are otherwise the same.
export function placeOf(list, solve) {
  const like = (x) => x.d === solve.d && x.t === solve.t && x.s === solve.s;
  const at = list.findIndex((x) => like(x) && x.p === solve.p);
  return at >= 0 ? at : list.findIndex(like);
}

export function setPenalty(store, puzzle, solve, p) {
  const list = solvesOf(store, puzzle), at = placeOf(list, solve);
  if (at >= 0 && PENALTIES.includes(p)) list[at].p = p;
  return store;
}

export function removeSolve(store, puzzle, solve) {
  const list = solvesOf(store, puzzle), at = placeOf(list, solve);
  if (at >= 0) list.splice(at, 1);
  if (!list.length) delete store.puzzles[puzzle];
  return store;
}

// Deletes the times listed ({ puzzle: [solve, …] }) and no other: one added since stays.
export function removeSolves(store, lists) {
  for (const [puzzle, list] of Object.entries(lists)) for (const solve of list) removeSolve(store, puzzle, solve);
  return store;
}

export function clearPuzzle(store, puzzle) {
  delete store.puzzles[puzzle];
  return store;
}

export function clearAll(store) {
  store.puzzles = {};
  return store;
}

// The times as they are kept, shared with every other window of the app: each change is made on what
// stands there at that moment, never on a copy read earlier. A change that cannot be written (the
// storage is full or closed) waits here and is made again with the next one.
// read() gives the text kept, write(text) keeps it; both may throw.
export function timeBook(read, write) {
  let waiting = [];
  const now = () => {
    let text = '';
    try { text = read(); } catch { /* closed: only what waits is known */ }
    const store = parseStore(text);
    for (const change of waiting) change(store);
    return store;
  };
  return {
    now,
    // change(store) alters the store it is given; the store after it is returned.
    change(change) {
      waiting.push(change);
      const store = now();
      try { write(writeStore(store)); waiting = []; } catch { /* it waits */ }
      return store;
    },
    unsaved: () => waiting.length > 0,
  };
}
