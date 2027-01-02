// The readings of photos that take long enough for the page to stand still, by name: run in a worker
// (renderer/readworker.js), or in the page itself where a worker cannot start. Everything given and
// returned is plain data, so that it can be sent from one to the other.
import { photoModel, BOX_SHOTS } from './layout.js';
import { TWISTY } from './twisty.js';
import { readShot, fromReads, readBoth, readPhotos } from './shots.js';
import { readPictureCube, picturesFrom, shotFaces, handFace, markedFace, findPictureFace, cutTiles } from './picture.js';
import { sudokuReading } from './sudoku.js';
import { findGearSide, readGear } from './gear-photo.js';
import { findMixupSide, readMixup } from './mixup-photo.js';

export const SOLID = { gear: { find: findGearSide, read: readGear }, mixup: { find: findMixupSide, read: readMixup } };

// Corners set by hand are given as shares of the photo's sides, { byHand }; a face as it was found.
const inPoints = (image, mark) => (mark && mark.byHand ? mark.byHand.map(([u, v]) => [u * image.width, v * image.height]) : mark);

// The face a photo of a picture or Sudoku cube shows, set by hand or found before (mark) or looked
// for, and its tiles. strict: as in renderer/photos-puzzle.js; others: more faces seen in it before.
// Returns { face: null when there is none, others, guess: only when it was looked for, tiles: of each }.
function oneFace([image], { mark, others = [], strict }) {
  const at = inPoints(image, mark), byHand = Array.isArray(at);
  const out = { face: byHand ? (strict ? handFace(image, at) : markedFace(at)) : at, others, tiles: [] };
  if (!out.face && !strict) out.face = findPictureFace(image);
  else if (!out.face) {
    const seen = shotFaces(image);
    [out.face, ...out.others] = seen.faces;
    out.guess = seen.guess;
  }
  out.face ||= null;
  if (out.face) out.tiles = [out.face, ...out.others].map((face) => cutTiles(image, face));
  return out;
}

// Six photos of a picture cube and after them those of its solved pictures, with what is known of the
// face in each; held: see readPictureCube. What was read comes with the pictures to show on the cube.
function pictureCube(images, { shots, refs, held = null }) {
  const mixed = images.slice(0, 6), solved = images.slice(6);
  const r = readPictureCube(mixed, solved, { shots: shots.map((m, i) => inPoints(mixed[i], m)), refs: refs.map((m, i) => inPoints(solved[i], m)) }, held);
  return r.ok ? { ...r, pictures: picturesFrom(mixed, solved, r) } : r;
}

// Upright photos settle faces that look alike turned; photos taken any way are tried after (a
// box's always: turned a quarter they can pass for upright ones of another box).
function fromEach(_, { kind, reads }) {
  const model = photoModel(kind), chosen = TWISTY[kind]?.photos === 'chosen';
  if (BOX_SHOTS.includes(kind)) return readBoth(model, reads);
  const r = fromReads(model, reads, { upright: true });
  if (r.ok && r.cost <= 2 && (!chosen || r.fits)) return r;
  const free = fromReads(model, reads);
  return free.ok && (!r.ok || free.cost < r.cost || (chosen && free.fits && !r.fits)) ? free : r;
}
// A Square-1 or Square-0 in any shape, or a cube with glued pieces: found from the photos together.
function fromAll(images, { kind }) {
  const r = readPhotos(kind, images, { upright: true });
  if (r.ok && r.cost <= 2) return r;
  const free = readPhotos(kind, images);
  return (free.ok ? !r.ok || free.cost < r.cost : !r.ok && r.error !== 'faces') ? free : r;
}

const JOBS = {
  face: oneFace,
  picture: pictureCube,
  shot: ([image], { kind }) => readShot(image, photoModel(kind)),
  each: fromEach,
  all: fromAll,
  side: ([image], { kind }) => SOLID[kind].find(image),
  sides: (_, { kind, sides }) => SOLID[kind].read(sides),
};

// job: one of those above, or 'sudoku'. images: [{ data, width, height }]. Handed out in parts: every
// next() gives how far it is, where that is known, and the last the answer as its value.
export function* reading(job, images, given = {}) {
  if (job !== 'sudoku') return JOBS[job](images, given);
  return yield* sudokuReading(images, given.marks.map((m, i) => inPoints(images[i], m)), given);
}
