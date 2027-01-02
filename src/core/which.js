// Which puzzle a set of photos shows, for photos that could not be read as the puzzle chosen, or were read
// as it without being certain. Nothing is switched by itself: what is found here is only offered.

import { TWISTY } from './twisty.js';
import { photoModel, canRead, BOXES } from './layout.js';
import { photoKinds, TOGETHER } from './shots.js';
import { findFace } from './stickers.js';
import { sideOf } from './colors.js';
import { findDials, readClock } from './clock-photo.js';
import { findGearSide, readGear } from './gear-photo.js';
import { findMixupSide, readMixup, wideMiddles } from './mixup-photo.js';
import { sizeSeen } from './box-corner.js';
import { boxOf } from './box-few.js';

const CUBE = 0.6;   // the least fit (photoKinds) a plain cube is offered for
const OTHER = 0.6;  // and any other puzzle: triangles and kites are found among the squares of many a cube
const MANY = 0.33;  // more than six photos are seldom of anything but a puzzle with that many faces
const FEWER = 0.7;  // while a puzzle with fewer faces than photos must fit them well
const LEAD = 0.05;  // how much better than the puzzle chosen another one must fit
const SURE = 0.9;   // a fit that leaves no doubt
const NEAR = 0.1;   // how far below the best cube the one of the size counted may fit
const isCube = (k) => !TWISTY[k];
const isSize = (k) => /^(\d+)x\1$/.test(k);
const faces = (k) => photoModel(k).planes.length;

// True when a reader of its own puts all the photos together as its puzzle.
function readBy(images, find, read) {
  const sides = [];
  for (const image of images) {
    const side = find(image);
    if (!side.ok) return false;
    sides.push(side);
  }
  return read(sides).ok;
}

// The box puzzle one to three photos show from a corner, when they all show the same one or nothing that
// can be told. The other sizes are looked for so that they are not taken for a box.
const OTHERS = [[2, 2, 2], [3, 3, 3], [4, 4, 4], [5, 5, 5], [1, 3, 3], [4, 2, 2], [5, 4, 4]];
function boxShown(images) {
  const sizes = BOXES.map((k) => boxOf(k).n), seen = new Set();
  for (const image of images) {
    const n = sizeSeen(image, [...sizes, ...OTHERS]);
    if (n) seen.add(n.join());
    if (seen.size > 1) return null;
  }
  return BOXES.find((k) => seen.has(boxOf(k).n.join())) || null;
}

// images: { data, width, height }, one per photo. chosen: the puzzle they were sent as. size: the squares along
// a side when that is a plain cube, else 0. plain: what reading them as a plain cube made of them (otherCube:
// a size, 'mirror' or null). faced: a picture or Sudoku cube is chosen, whose six flat faces of three by
// three are no reason to offer a 3x3.
// sure: only a plain cube is wanted, one that fits at least so well (0: any puzzle).
// Returns the name of a puzzle, 'mirrors' (one of the cubes of one colour, cut to unequal sizes: which of them
// cannot be told) or null. A puzzle read only when chosen (photos: 'chosen') is never the answer.
export function whichPuzzle(images, { chosen, size = 0, plain = null, faced = false, sure = 0 }) {
  const n = images.length, mirrors = /^mirror/.test(chosen) ? null : 'mirrors';
  if (plain === 'mirror') return mirrors;
  if (n === 2 && chosen !== 'clock' && readBy(images, findDials, readClock)) return 'clock';
  // A box puzzle chosen counts the layers itself (readBox).
  if (n <= 3 && !sure) return (!BOXES.includes(chosen) && boxShown(images)) || plain;
  if (n === 2) return plain;
  const cubes = n >= 6 ? ['2x2', '3x3', '4x4', '5x5'] : [];
  if (sure) {
    const best = photoKinds(images, cubes).kinds[0];
    return best && best.fit >= sure && !(chosen === 'mixup' && best.kind === '3x3' && wideMiddles(images)) ? best.kind : null;
  }
  // The hundreds of stickers of a big cube's photos are counted, not weighed: that would take long.
  const counted = n === 6 && !size ? sideOf(images.map((image) => findFace(image))) : 0;
  const readable = canRead(chosen);
  if (counted > 5) return photoKinds(images, []).mirror ? mirrors : counted + 'x' + counted;
  if (n === 6 && parseInt(plain, 10) > 5) return photoKinds(images, []).mirror && mirrors ? mirrors : plain;
  if (n >= 6 && isCube(chosen) && readable) cubes.push(chosen); // void and super
  if (n >= 6 && size > 5) cubes.push(chosen);
  const kinds = [...Object.keys(TWISTY).filter((k) => canRead(k) && (k === chosen || TWISTY[k].photos !== 'chosen')
    && (faces(k) === n || (n > 6 && !TOGETHER.includes(k) && faces(k) < n))), ...cubes];
  // Too few photos of the puzzle chosen are still photos of it: it is weighed by those there are.
  const part = readable && faces(chosen) > n ? chosen : '';
  if (part) kinds.push(part);
  if (n !== 4 && !kinds.some((k) => k !== chosen)) return plain;
  // A big cube chosen that the photos fit well: weighing every puzzle against the hundreds of
  // stickers such photos show would take long, and find nothing better.
  if (n === 6 && size > 5 && photoKinds(images, [chosen]).kinds[0].fit >= OTHER) return plain;
  const r = photoKinds(images, kinds, n > 6, part);
  const least = (k) => (isCube(k) ? CUBE : n <= 6 ? OTHER : faces(k) === n ? MANY : FEWER);
  const best = r.kinds.find((x) => x.fit >= least(x.kind));
  const fit = (k) => (r.kinds.find((x) => x.kind === k) || { fit: -Infinity }).fit;
  if (r.mirror) {
    if (n === 4) return mirrors;
    return (n === 6 && !faced && mirrors) || plain;
  }
  // The readers of the Gear and the Mixup Cube accept nothing but their own, so they have the say.
  if (n === 6 && !(best && best.fit >= SURE)) {
    if (chosen !== 'gear' && readBy(images, findGearSide, readGear)) return 'gear';
    if (chosen !== 'mixup' && (!best || best.fit < OTHER) && readBy(images, findMixupSide, readMixup)) return 'mixup';
  }
  if (!best) return null;
  if (isCube(best.kind)) {
    // A cube: its size is counted, else the size that fits best. The cube chosen was read already.
    if (size || faced) return plain && plain !== chosen && fit(plain) >= fit(chosen) ? plain : null;
    const top = r.kinds.find((x) => isSize(x.kind)), own = Number((/^(?:void|super)(\d*)$/.exec(chosen) || [])[1] || 3);
    const side = counted && top && fit(counted + 'x' + counted) >= top.fit - NEAR ? counted : 0;
    // A void or a super cube looks like a plain cube of its own size: only another size is offered.
    if (isCube(chosen) && readable && (!side || side === own)) return null;
    return side ? side + 'x' + side : top ? top.kind : null;
  }
  const here = Math.max(-Infinity, ...r.kinds.filter((x) => (isCube(chosen) ? isCube(x.kind) : x.kind === chosen))
    .filter((x) => n <= 6 || x.fit >= least(x.kind)).map((x) => x.fit));
  // The big faces of a 3x4x4 are a 4x4's own, so it leads that cube by less; so does any puzzle a cube whose
  // rows the photos did not show when they were read as one.
  return best.kind !== chosen && best.fit > here + (BOXES.includes(best.kind) || (size && !plain) ? 0.03 : LEAD) ? best.kind : plain;
}
