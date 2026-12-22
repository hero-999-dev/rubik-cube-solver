// Marks on the squares of a plain cube built from few photos: 'guess', a square no photo showed,
// 'doubt', one read with doubt, and 'place', one whose colour a photo showed while where that photo
// lies on the cube is a guess. A mark is kept on the sticker itself (sticker.mark), so it goes
// with its piece when the cube is turned, until the square is painted. Pure.

const stickers = (cube) => (cube && !cube.twisty && cube.kind === 'nxn' ? cube.cubies.flatMap((c) => c.stickers) : []);

// How many squares are marked: { guess, doubt }, 'place' among the doubted: both are to be looked at.
export function countMarks(cube) {
  const out = { guess: 0, doubt: 0 };
  for (const s of stickers(cube)) if (s.mark) out[s.mark === 'guess' ? 'guess' : 'doubt']++;
  return out;
}

export function clearMarks(cube) {
  for (const s of stickers(cube)) delete s.mark;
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
