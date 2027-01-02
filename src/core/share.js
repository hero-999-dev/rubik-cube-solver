// A solution as a short text that goes in a link, and back: the puzzle as it stood before the first
// move, its marks and measured colours, the moves and their stages. The text is the whole of it; nothing
// is kept on a server. Pure (the browser's own CompressionStream packs it, Node has the same).
//
//   text   the version, 'z' (packed, deflate-raw) or 'r' (as it is), then the bytes in base64url
//
// Version 1 holds the moves:
//   bytes  1. the puzzle's name: its length, its letters
//          2. what is in it: 1 marks, 2 measured colours, 4 pictures that came from photos,
//             8 letters that are labels only (cube.labels, marks.js). 1 is for plain cubes, 2 and 8 for
//             them and the boxes of layout.js (those came later: older readers refuse such a link)
//          3. the state, a byte each: a plain cube's squares as colours (order of facelets()), another
//             cube's pieces and a twisty puzzle's as rotation numbers, a clock's 19 numbers
//          4. [1] a byte a square: 0 none, or its place in MARKS
//          5. [2] six colours of three bytes, in the order of COLORS
//          6. the stages: how many, then for each its number in STAGES and its moves (two bytes)
//          7. the moves: how many (two bytes), then their numbers in the puzzle's list of moves
//          8. a check sum of two bytes, so a link cut short or changed on its way is known
//
// Version 2 leaves the moves of a big puzzle out, thousands on the biggest: whoever opens it has the
// puzzle solved anew. It is made only where version 1 is too long, and only for a puzzle anew() names.
//   bytes  1. and 2. as above, without 4 (pictures)
//          3. the state as above, its numbers written as one (pack): 2.6 bits a square on a plain cube
//          4. [1] the marks as above, as one number too: two bits a square
//          5. [2] as above
//          6. the pattern the cube ends in: its number in STAGES, 0 for none
//          7. the sender's moves: how many (two bytes), then a check sum of them (four bytes, movesSum).
//             Whoever opens it may get other moves: a later version of the app may solve another way, and
//             the sender's may have been the way back of the turns made on the puzzle, or have come from
//             the short search, which has a second to look. The sum tells whether they are the same.
//          8. as above
//
// Links already sent must open for good: the order of STAGES, of MARKS, of the lists of moves and of the
// rotations is part of the format (test/share.test.js keeps links made earlier). A change to any of them
// needs a version of its own, the readers of these kept.
//
// A link comes from anyone, so every value is checked before it is used.
import { Cube, FACES, QUARTER, IDENTITY, mul, parseMove } from './cube.js';
import { SHAPES } from './shapes.js';
import { TWISTY, Twisty } from './twisty.js';
import { Clock, PIN_SETS } from './clock.js';
import { Gear } from './gear.js';
import { Mixup } from './mixup.js';
import { PATTERNS } from './patterns.js';
import { marksNow, putMarks } from './marks.js';
import { isValid } from './validate.js';
import { reachable } from './reach.js';
import { undoMoves } from './rewind.js';
import { BOXES } from './layout.js';

export const MOST_TEXT = 32768; // letters in a link's text
export const MOST_BYTES = 65536; // bytes, unpacked
export const MOST_MOVES = 20000;
const COLORS = 'WYROGB';
const MARKS = [null, 'guess', 'doubt', 'place'];
// The solver's names of its stages; a pattern's by its key. New ones go at the end, none is moved.
export const STAGES = [
  'En kısa yol', 'Kısa yol', 'Kalanı (en kısa yol)', 'Alt artı', 'Alt köşeler', 'Orta katman kenarları', 'Üst artı', 'Üst yüz',
  'Üst köşelerin yeri', 'Üst kenarların yeri', 'Kenar parçaları', 'Merkezler', 'Merkezlerin yeri', 'Merkezlerin yönü',
  'Köşeler', 'Kenarlar', 'Köşeler ve orta kenarlar', 'Uçlar', 'Eşlik', 'Şekil', 'Parçalar',
  'pattern:checker', 'pattern:spots', 'pattern:incube', 'pattern:superflip',
  'Merkezler ve kenarlar',
].map((name) => (name.startsWith('pattern:') ? 'Desen: ' + PATTERNS[name.slice(8)].label : name));
const PATTERN = 'Desen: '; // how the names of the patterns' stages begin
const MOST_STAGES = 64;
const MOST_PLAYED = 400000; // squares on the cube times moves: a fifth of a second of playing them

const KIND = { mirror: 'mirror', void: 'void', super: 'super', picture: 'super', sudoku: 'super' };
const build = (name) => {
  if (name === 'clock') return new Clock();
  if (name === 'gear') return new Gear();
  if (name === 'mixup') return new Mixup();
  if (Object.hasOwn(TWISTY, name)) return new Twisty(name);
  if (Object.hasOwn(SHAPES, name)) return new Cube(SHAPES[name].n, name);
  if (Object.hasOwn(KIND, name)) return new Cube(3, KIND[name]);
  const size = /^([2-9]|1\d|2[01])x\1$/.exec(name);
  if (!size) throw new Error('puzzle');
  return new Cube(Number(size[1]));
};
const plain = (cube) => !cube.twisty && cube.kind === 'nxn';
// The puzzles drawn in colours of their own when photos showed them.
export const hasLook = (puzzle) => BOXES.includes(puzzle) || plain(build(puzzle));
// The puzzles whose moves a link may leave out: they have one way of being solved, and reachable() can
// tell whether turns solve a state (on a big twisty puzzle in seconds: the solver's process asks it). No other puzzle's answers get that long.
const anew = (cube) => (plain(cube) ? cube.n > 3 : !!cube.twisty && !cube.alone && !!cube.def.big && !cube.def.glued);

// The 24 ways a cube's piece can stand, numbered as the quarter turns reach them from the first.
const keyOf = (m) => m.map((v) => v || 0).join();
const WAYS = [IDENTITY];
for (const way of WAYS) for (const q of QUARTER) {
  const next = mul(q, way);
  if (!WAYS.some((w) => keyOf(w) === keyOf(next))) WAYS.push(next);
}
const wayAt = new Map(WAYS.map((m, i) => [keyOf(m), i]));

// Every move of the puzzle, in an order that never changes: the numbers in a link are places in it.
function movesOf(cube) {
  // A Super Square-1's move of several layers is told as one move for each of them, see oneByOne.
  if (cube.twisty && cube.def.rounds) return ['/', ...cube.def.rounds.flatMap((key) => cube.def.turns[key].steps.map((step) => cube.moveText(key, step)))];
  if (cube.twisty && cube.def.square1) {
    const out = ['/'];
    for (let x = -5; x <= 6; x++) for (let y = -5; y <= 6; y++) if (x || y) out.push(`(${x},${y})`);
    return out;
  }
  // A clock's scramble also has moves of no hours; taking it back has them too.
  if (cube.clock) return [...cube.moves(), ...Object.keys(PIN_SETS).map((key) => key + '0+')];
  // The extra ones came later: they stand after all the others.
  if (cube.twisty) return [...cube.moves(), ...cube.extraMoves()];
  const turns = [...'MESxyz', ...FACES];
  for (let d = 2; d <= cube.n; d++) turns.push(...FACES.map((f) => d + f), ...FACES.map((f) => (d > 2 ? d : '') + f + 'w'));
  return turns.flatMap((turn) => [turn, turn + "'", turn + '2']);
}
// A Super Square-1's move of several layers as one move for each layer, and such moves put together again:
// what stands between two «/» is one move.
const oneByOne = (cube, move) => (cube.twisty && cube.def.rounds ? (cube.parse(move).parts || [cube.parse(move)]).map((p) => cube.moveText(p.turn, p.step)) : [move]);
function putTogether(cube, moves) {
  if (!cube.twisty || !cube.def.rounds) return moves;
  const out = [];
  for (const m of moves) {
    const last = out[out.length - 1];
    if (m === '/' || !last || last === '/') { out.push(m); continue; }
    const more = m.slice(1, -1).split(',').map(Number);
    out[out.length - 1] = `(${last.slice(1, -1).split(',').map((v, i) => Number(v) + more[i]).join(',')})`;
  }
  return out;
}
// A move as that list writes it: «2Rw» is «Rw», «1R» and «1Rw» are «R», «R2'» is «R2»; six hours are the same both ways.
const spelt = (cube, move) => (cube.clock ? move.replace(/([06])-/, '$1+') : cube.twisty ? cube.parse(move).text ?? move
  : move.replace(/^1([URFDLB])w?/, '$1').replace(/^2(?=.w)/, '').replace(/(2'|'2)$/, '2'));

// Bytes through a (de)compressing stream. most: it is given up as soon as more than that comes out.
async function through(bytes, stream, most) {
  const reader = new Blob([bytes]).stream().pipeThrough(stream).getReader(), got = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > most) { reader.cancel().catch(() => {}); throw new Error('size'); }
    got.push(value);
  }
  const out = new Uint8Array(size);
  let at = 0;
  for (const part of got) { out.set(part, at); at += part.length; }
  return out;
}
function toText(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
const toBytes = (text) => Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
// FNV-1a, and folded to two bytes.
function fnv(bytes, end) {
  let h = 0x811c9dc5;
  for (let i = 0; i < end; i++) h = Math.imul(h ^ bytes[i], 0x01000193) >>> 0;
  return h;
}
const checkSum = (bytes, end) => { const h = fnv(bytes, end); return (h ^ (h >>> 16)) & 0xffff; };
// Of a run of moves, each spelt as the list writes it, a space between them.
function movesSum(cube, moves) {
  const text = moves.map((m) => spelt(cube, m)).join(' ');
  return fnv(Array.from(text, (c) => c.charCodeAt(0)), text.length);
}

// Numbers below base written as the digits of one number, the first the highest: its bytes, always as
// many as the biggest such number takes.
const packedSize = (count, base) => ((BigInt(base) ** BigInt(count) - 1n).toString(16).length + 1) >> 1;
function pack(values, base) {
  let all = 0n;
  for (const v of values) {
    if (!Number.isInteger(v) || v < 0 || v >= base) throw new Error('value');
    all = all * BigInt(base) + BigInt(v);
  }
  const hex = all.toString(16).padStart(packedSize(values.length, base) * 2, '0');
  return hex.match(/../g).map((two) => parseInt(two, 16));
}
function unpack(bytes, count, base) {
  let all = BigInt('0x' + bytes.map((v) => v.toString(16).padStart(2, '0')).join(''));
  const out = new Array(count);
  for (let i = count - 1; i >= 0; i--) { out[i] = Number(all % BigInt(base)); all /= BigInt(base); }
  if (all) throw new Error('range');
  return out;
}
// How many numbers a puzzle's state has, and what each is below.
const stateSize = (cube) => (plain(cube) ? 6 * cube.n * cube.n : cube.cubies.length);
// (a link without its moves holds no puzzle that is out of shape: it could not be solved anew).
const stateBase = (cube) => (plain(cube) ? COLORS.length : cube.clock ? 12 : cube.gear ? 144 : cube.mixup ? 72 : cube.twisty ? cube.built.group.length : WAYS.length);

// How the puzzle stands now: { state, marks, labels }, marks null when no square has one, labels: its
// letters name no colours.
export function snapshot(cube) {
  if (cube.twisty) return { state: cube.state, marks: null, labels: !!cube.labels };
  if (!plain(cube)) return { state: cube.cubies.map((c) => wayAt.get(keyOf(c.m))), marks: null };
  const marks = marksNow(cube);
  return { state: cube.facelets().map((c) => COLORS.indexOf(c)), marks: marks.some(Boolean) ? marks : null, labels: !!cube.labels };
}

// A new puzzle brought to such a state.
function stand(cube, state) {
  if (plain(cube)) cube.setFacelets(state.map((v) => COLORS[v]));
  else if (cube.twisty) cube.setState(state);
  else cube.cubies.forEach((piece, k) => { piece.m = WAYS[state[k]].slice(); });
  return cube;
}
// Plays moves on a puzzle and gives each as it was read; throws on a turn that is blocked.
function play(cube, moves) {
  const read = new Map();
  for (const m of moves) {
    if (!read.has(m)) read.set(m, cube.twisty ? cube.parse(m) : parseMove(m, cube.n));
    cube.applyParsed(read.get(m));
  }
  return read;
}
// On the biggest cubes playing the moves in the page takes a second.
const playable = (cube, moves) => !plain(cube) || moves.length * cube.n ** 2 <= MOST_PLAYED;

// Whether moves end with the puzzle solved that stands as snapshot() told; null: too many to look.
export function endsSolved({ puzzle, state }, moves) {
  const cube = build(puzzle);
  if (!playable(cube, moves)) return null;
  play(stand(cube, state), moves);
  return cube.isSolved();
}

// Bytes put down one after another, each checked.
function writer() {
  const out = [];
  const byte = (v) => { if (!Number.isInteger(v) || v < 0 || v > 255) throw new Error('value'); out.push(v); };
  return { out, byte, two: (v) => { byte(v >> 8); byte(v & 255); }, list: (values) => { for (const v of values) byte(v); } };
}
// The bytes with their check sum, as the text of a link of this version.
async function textOf(version, { out, two }) {
  two(checkSum(out, out.length));
  if (out.length > MOST_BYTES) throw new Error('size');
  const bytes = Uint8Array.from(out);
  const packed = typeof CompressionStream === 'function' ? await through(bytes, new CompressionStream('deflate-raw'), Infinity).catch(() => bytes) : bytes;
  const text = packed.length < bytes.length ? version + 'z' + toText(packed) : version + 'r' + toText(bytes);
  if (text.length > MOST_TEXT) throw new Error('size');
  return text;
}

// { puzzle: its name, state, marks, labels: as snapshot() gives them, look: the measured colours { W: 0xrrggbb, … } or
// null, photo: its pictures came from photos, moves, stages: [{ label, count }] } → the text of the link.
// most: how many letters it should stay within; where the moves make it longer they are left out, if
// the puzzle can be solved anew and the text gets shorter so. Throws when it does not fit.
export async function encodeShare({ puzzle, state, marks = null, look = null, photo = false, labels = false, moves, stages = [], most = MOST_TEXT }) {
  const cube = build(puzzle);
  if (moves.length > MOST_MOVES) throw new Error('moves');
  const at = new Map(movesOf(cube).map((m, i) => [m, i]));
  const numbers = moves.flatMap((m) => oneByOne(cube, m)).map((m) => {
    const i = at.get(spelt(cube, m));
    if (i === undefined) throw new Error('move');
    return i;
  });
  if ((look || labels) && !hasLook(puzzle)) throw new Error('look');
  if (look && ![...COLORS].every((c) => Number.isInteger(look[c]))) throw new Error('look');
  const colours = look && [...COLORS].flatMap((c) => [look[c] >> 16 & 255, look[c] >> 8 & 255, look[c] & 255]);
  const marked = marks && marks.map((m) => MARKS.indexOf(m || null));
  const head = (to) => {
    to.byte(puzzle.length);
    to.list([...puzzle].map((c) => c.charCodeAt(0)));
    to.byte((marks ? 1 : 0) | (look ? 2 : 0) | (photo ? 4 : 0) | (labels ? 8 : 0));
  };

  const whole = async () => {
    const to = writer(), { byte, two, list } = to;
    head(to);
    list(state);
    if (marked) list(marked);
    if (colours) list(colours);
    // A stage this table does not know leaves the stages out: the moves are what matters.
    const known = stages.length <= MOST_STAGES && stages.every((st) => STAGES.includes(st.label)) ? stages : [];
    byte(known.length);
    for (const st of known) { byte(STAGES.indexOf(st.label)); two(st.count); }
    two(numbers.length);
    // A big cube has more moves than a byte holds: the turns first, then which way each goes (that packs best too).
    if (cube.twisty) list(numbers);
    else { list(numbers.map((i) => Math.floor(i / 3))); list(numbers.map((i) => i % 3)); }
    return textOf('1', to);
  };
  const without = async () => {
    const to = writer(), { byte, two, list } = to, last = stages.at(-1);
    const pattern = last && last.label.startsWith(PATTERN) ? STAGES.indexOf(last.label) : 0;
    if (pattern < 0) throw new Error('pattern');
    head(to);
    if (state.length !== stateSize(cube)) throw new Error('value');
    list(pack(state, stateBase(cube)));
    if (marked) list(pack(marked, MARKS.length));
    if (colours) list(colours);
    byte(pattern);
    two(moves.length);
    const sum = movesSum(cube, moves);
    two(sum >>> 16);
    two(sum & 0xffff);
    return textOf('2', to);
  };

  let text = null, problem = null;
  try { text = await whole(); } catch (err) { if (err.message !== 'size') throw err; problem = err; }
  if ((!text || text.length > most) && anew(cube) && !photo) {
    const shorter = await without().catch(() => null);
    if (shorter && (!text || shorter.length < text.length)) text = shorter;
  }
  if (!text) throw problem;
  return text;
}
// Whether the text of a link holds the moves themselves.
export const holdsMoves = (text) => text[0] === '1';

// The text of a link → { puzzle, cube: as it stood before the first move, look, photo, moves, stages, solves },
// solves: whether the moves end with the puzzle solved, null when that was not looked at.
// A link without moves has moves null, and with it: pattern, the key of the pattern the cube ends in or
// '', count: how many moves the sender had, and same(moves), whether these are the sender's.
// fits: true when turns are known to solve the puzzle; null when that was not looked at: a twisty puzzle
// without its moves (solveAny looks at it when asked to check), a plain cube with them, a part of the way.
// Throws on anything that is not a whole, right link.
export async function decodeShare(text) {
  if (typeof text !== 'string' || text.length > MOST_TEXT) throw new Error('size');
  if (!/^[12][rz][\w-]+$/.test(text)) throw new Error('version');
  const whole = holdsMoves(text);
  let bytes = toBytes(text.slice(2));
  if (text[1] === 'z') bytes = await through(bytes, new DecompressionStream('deflate-raw'), MOST_BYTES);
  const end = bytes.length - 2;
  if (end < 4 || checkSum(bytes, end) !== bytes[end] * 256 + bytes[end + 1]) throw new Error('sum');
  let i = 0;
  const byte = (most = 255) => {
    if (i >= end) throw new Error('short');
    const v = bytes[i++];
    if (v > most) throw new Error('range');
    return v;
  };
  const two = () => byte() * 256 + byte();
  const list = (count, most) => {
    if (count > end - i) throw new Error('short');
    return Array.from({ length: count }, () => byte(most));
  };

  const puzzle = String.fromCharCode(...list(byte(24), 126));
  const cube = build(puzzle), flags = byte(15), squares = plain(cube);
  if (!squares && flags & 1 || flags & 10 && !hasLook(puzzle)) throw new Error('flags');
  if (flags & 4 && puzzle !== 'picture' && puzzle !== 'sudoku') throw new Error('flags');
  if (!whole && !anew(cube)) throw new Error('puzzle');
  // So many numbers below base: a byte each, or all of them as one number.
  const values = (count, base) => (whole ? list(count, base - 1) : unpack(list(packedSize(count, base)), count, base));
  const state = values(stateSize(cube), whole && cube.twisty && cube.built.full ? cube.built.full.group.length : stateBase(cube));
  stand(cube, state);
  const marks = flags & 1 ? values(state.length, MARKS.length).map((v) => MARKS[v]) : null;
  const look = flags & 2 ? Object.fromEntries([...COLORS].map((c) => [c, byte() * 65536 + byte() * 256 + byte()])) : null;
  const mark = () => { if (marks) putMarks(cube, marks); };
  cube.labels = !!(flags & 8);
  const apart = () => new Set(cube.cubies.map((c) => cube.position(c).map((v) => Math.round(v * 1000) || 0).join())).size === cube.cubies.length;

  if (!whole) {
    const last = STAGES[byte(STAGES.length - 1)], count = two(), sum = two() * 65536 + two();
    const pattern = last.startsWith(PATTERN) ? Object.keys(PATTERNS).find((key) => PATTERN + PATTERNS[key].label === last) : '';
    if (i !== end || !count || count > MOST_MOVES) throw new Error('moves');
    if (!pattern && last !== STAGES[0] || pattern && (!squares || !PATTERNS[pattern].sizes(cube.n))) throw new Error('pattern');
    // Only what is not solved yet, and no plain cube that turns cannot solve. Whether they can solve a
    // twisty one is not asked here: this runs in the page, which would stand still meanwhile.
    if ((squares ? reachable(cube) !== true : !apart()) || (!pattern && cube.isSolved())) throw new Error('state');
    if (squares) mark();
    return { puzzle, cube, look, photo: false, moves: null, stages: [], solves: null, fits: squares ? true : null, pattern, count,
      same: (moves) => moves.length === count && movesSum(cube, moves) === sum };
  }
  const stages = Array.from({ length: byte(MOST_STAGES) }, () => ({ label: STAGES[byte(STAGES.length - 1)], count: two() }));
  const count = two(), all = movesOf(cube);
  if (!count || count > MOST_MOVES) throw new Error('moves');
  let numbers = list(count, 255);
  if (!cube.twisty) { const ways = list(count, 2); numbers = numbers.map((v, k) => v * 3 + ways[k]); }
  if (i !== end || numbers.some((v) => v >= all.length)) throw new Error('moves');
  const moves = putTogether(cube, numbers.map((v) => all[v]));
  if (stages.length && stages.reduce((sum, st) => sum + st.count, 0) !== moves.length) throw new Error('stages');

  // Whether the moves end with the puzzle solved; null: not looked at.
  let solves = null;
  if (squares) {
    if (!isValid(cube.facelets(), cube.n)) throw new Error('state');
    for (const m of new Set(moves)) parseMove(m, cube.n); // throws on one this cube has not
    if (playable(cube, moves)) {
      const trial = stand(build(puzzle), state);
      play(trial, moves);
      solves = trial.isSolved();
      // Left unsolved only by a pattern, or on a 3x3 by a part of the way.
      if (!solves && cube.n !== 3 && !stages.some((st) => st.label.startsWith(PATTERN))) throw new Error('state');
    }
    mark();
  } else {
    if (!cube.clock && !apart()) throw new Error('state');
    // The moves are played on another one: each must be possible where it is made, and a puzzle they
    // solve is one that turns can reach.
    const trial = stand(build(puzzle), state), read = play(trial, moves);
    // Left unsolved only by a part of the way or a pattern, which a 3x3 alone has.
    solves = trial.isSolved();
    if (cube.bent) cube.comeFrom(trial.state, undoMoves(cube, moves.map((m) => read.get(m))));
    if (!solves && (cube.twisty || cube.n !== 3 || reachable(cube) === false)) throw new Error('state');
  }
  return { puzzle, cube, look, photo: !!(flags & 4), moves, stages, solves,
    // Solved by extra turns says nothing of the others.
    fits: !squares && solves && !(cube.twisty && !cube.clock && cube.extraMoves().some((m) => moves.includes(m))) ? true : null };
}
