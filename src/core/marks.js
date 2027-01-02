// Marks on the squares of a plain cube built from few photos: 'guess', a square no photo showed,
// 'doubt', one read with doubt, and 'place', one whose colour a photo showed while where that photo
// lies on the cube is a guess. A mark is kept on the sticker itself (sticker.mark), so it goes
// with its piece when the cube is turned, until the square is painted. Pure.
//
// The cube itself has a mark too: cube.labels, its colours were sorted by their likeness only (few-ask.js),
// so the letters W Y R O G B are labels and no names of what the cube in hand looks like. It stays as
// long as the cube is drawn from those photos: mixed, painted, undone, sent in a link (share.js).
//
// A box puzzle built from few photos (box-few.js) is marked too. Its pieces share their faces with every
// other puzzle of the kind, so there the marks are on the piece: cubie.marks, by the face's direction at
// home. They are never changed in place, only put anew: undo keeps the old ones. So are those of a mirror cube
// of four layers and more (doubts.js).

const stickers = (cube) => (cube && !cube.twisty && cube.kind === 'nxn' ? cube.cubies.flatMap((c) => c.stickers) : []);

// How many squares are marked: { guess, doubt }, 'place' among the doubted: both are to be looked at.
export function countMarks(cube) {
  const out = { guess: 0, doubt: 0 };
  for (const s of stickers(cube)) if (s.mark) out[s.mark === 'guess' ? 'guess' : 'doubt']++;
  if (cube) for (const c of cube.cubies) for (const m of Object.values(c.marks || {})) out[m === 'guess' ? 'guess' : 'doubt']++;
  return out;
}

export function clearMarks(cube) {
  for (const s of stickers(cube)) delete s.mark;
  if (cube) for (const c of cube.cubies) delete c.marks;
}

// A side of a piece by name: the piece and the way the side faces at home.
export const sideKey = (piece, normal) => piece + '/' + normal.join();
// The mark on a side of a piece of core/twisty.js or of a shape cube, or null.
export const markOn = (cubie, face) => (cubie.marks && cubie.marks[face.normal.join()]) || null;
const sides = (cubie) => cubie.faces.filter((f) => f.color);
// list: [{ piece, face: which of its coloured sides, mark }], all others clear.
export function markPieces(cube, list) {
  clearMarks(cube);
  for (const { piece, face, mark } of list) {
    const c = cube.cubies[piece];
    c.marks = { ...c.marks, [sides(c)[face].normal.join()]: mark };
  }
}
// The puzzle was painted: before, its state until then. The side that now shows the colour painted
// (piece, normal: where it is at home) is known. The other pieces that made way stand where they fit, which
// is a guess, whatever was seen there before.
export function markPainted(cube, before, piece, normal) {
  if (!cube.cubies.some((c) => c.marks)) return;
  cube.cubies.forEach((c, i) => {
    if (i !== piece && c.r !== before[i]) c.marks = Object.fromEntries(sides(c).map((f) => [f.normal.join(), 'guess']));
  });
  const own = cube.cubies[piece];
  if (own.r !== before[piece]) own.marks = Object.fromEntries(sides(own).map((f) => [f.normal.join(), 'guess']));
  if (own.marks) own.marks = Object.fromEntries(Object.entries(own.marks).filter(([n]) => n !== normal.join()));
}

// The colours in the middle of the top and the front, by which a cube is held: null when it has no such
// middles or their letters name nothing.
export function middles(cube) {
  if (cube.twisty || cube.kind !== 'nxn' || cube.n % 2 === 0 || cube.labels) return null;
  const f = cube.facelets(), a = cube.n * cube.n, mid = (a - 1) / 2;
  return { up: f[mid], front: f[2 * a + mid] };
}

// The marks as they stand now, square by square in the order of cube.facelets(), null for none.
export const marksNow = (cube) => cube.facelets('mark').map((m) => m || null);

// list: a mark or null for every square, in the same order.
export function putMarks(cube, list) {
  const all = stickers(cube);
  all.forEach((s, k) => { s.slot = k; }); // so that facelets() tells which sticker stands where
  cube.facelets('slot').forEach((k, i) => { if (list[i]) all[k].mark = list[i]; else delete all[k].mark; });
  for (const s of all) delete s.slot;
}
