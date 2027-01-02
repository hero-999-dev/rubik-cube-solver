// What becomes of the photos sent in the chat, as far as it is decided without the page (renderer/chat.js).

// The puzzles an AI tool can put on screen from photos: the plain cubes the chat takes the faces of.
export const aiReads = (kind) => /^([2-7])x\1$/.test(kind || '');

// Photos taken again take the place of the ones marked as the same faces among the six last read.
// kept: { photos, kind: the puzzle they were read as }. Returns the six, or null when these photos
// are not for that set: faces of two puzzles never make one.
export function retaken(photos, kept, kind) {
  if (!kept || !kept.photos || kept.kind !== kind || !photos.length || photos.length >= 6) return null;
  if (new Set(photos.map((p) => p.face)).size !== photos.length) return null;
  if (!photos.every((p) => p.face && kept.photos.some((old) => old.face === p.face))) return null;
  return kept.photos.map((old) => photos.find((p) => p.face === old.face) || old);
}

// The cube six photos plainly show when it is not the one of side n: five of them at least showed the
// same other size. sides: the size each showed, 0 for none. Asked for the small cubes only: faces of a
// bigger one read as those can pass for a real cube, and a big cube's own rows are easily miscounted.
export function plainlyOther(sides, n) {
  if (n > 3 || sides.length !== 6) return null;
  const side = sides.find((s) => s >= 2 && s !== n && sides.filter((x) => x === s).length >= 5);
  return side ? side + 'x' + side : null;
}
