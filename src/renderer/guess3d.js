// How a sticker that is a guess, or was read with doubt, looks on the 3D cube: its colour with a
// question mark (a guess) or an exclamation mark (doubt) on it. One picture is drawn for each colour
// and mark, and drawn anew when the colours shown change (showColors).
import * as THREE from 'three';
import { hexOf } from './view3d.js';
import { markOn, sideKey } from '../core/marks.js';

const SIDE = 128;
const kept = new Map();

export const signOf = (mark) => (mark === 'guess' ? '?' : '!');
// Black or white, whichever can be read on the colour.
export const inkOn = (hex) => ((hex >> 16) * 0.3 + ((hex >> 8) & 255) * 0.59 + (hex & 255) * 0.11 > 140 ? '#111318' : '#ffffff');

// Where the sign lies on a flat sticker of any outline, drawn in triangles: in its middle, upright, as
// large as the sticker is wide.
export function signPlaces(geo, points, normal) {
  const n = new THREE.Vector3(...normal), up = Math.abs(normal[1]) > 0.9 ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(up, n).normalize(), top = new THREE.Vector3().crossVectors(n, right);
  const at = points.map((p) => new THREE.Vector3(...p)), ends = [right, top].map((a) => at.map((p) => p.dot(a)));
  const mid = ends.map((v) => (Math.max(...v) + Math.min(...v)) / 2), size = Math.max(...ends.map((v) => Math.max(...v) - Math.min(...v)));
  const from = geo.getAttribute('position'), uv = [], p = new THREE.Vector3();
  for (let i = 0; i < from.count; i++) { p.fromBufferAttribute(from, i); uv.push((p.dot(right) - mid[0]) / size, (p.dot(top) - mid[1]) / size); }
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return geo;
}

// picked: the colours the other way round, for the one chosen to change places (paint.js).
export function markedMaterial(color, mark, picked = false) { return signed(hexOf(color), mark, picked); }
// The same for a side of a mirror cube, all of one metal. (The plates of a 3x3 name no side: it has no marks.)
// chosen: the side picked, by name.
export function plateMaterial({ mesh, cubie, metal }, usual, chosen) {
  const { piece, normal } = mesh.userData, mark = normal && markOn(cubie, { normal }), own = metal || usual;
  return mark ? signed(own.color.getHex(), mark, chosen === sideKey(piece, normal)) : own;
}
function signed(hex, mark, picked) {
  const key = hex + mark + picked;
  if (kept.has(key)) return kept.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIDE;
  const ctx = canvas.getContext('2d');
  const own = '#' + hex.toString(16).padStart(6, '0');
  ctx.fillStyle = picked ? inkOn(hex) : own;
  ctx.fillRect(0, 0, SIDE, SIDE);
  ctx.fillStyle = picked ? own : inkOn(hex);
  ctx.font = '700 72px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(signOf(mark), SIDE / 2, SIDE / 2 + 4);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  // A sticker's own places run from -0.5 to 0.5 (see roundedSquare in view3d.js), a picture's from 0 to 1.
  map.offset.set(0.5, 0.5);
  const made = new THREE.MeshStandardMaterial({ map, roughness: 0.7, metalness: 0, envMapIntensity: 0.25 });
  kept.set(key, made);
  return made;
}
