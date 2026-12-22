// How a sticker that is a guess, or was read with doubt, looks on the 3D cube: its colour with a
// question mark (a guess) or an exclamation mark (doubt) on it. One picture is drawn for each colour
// and mark, and drawn anew when the colours shown change (showColors).
import * as THREE from 'three';
import { hexOf } from './view3d.js';

const SIDE = 128;
const kept = new Map();

export const signOf = (mark) => (mark === 'guess' ? '?' : '!');
// Black or white, whichever can be read on the colour.
export const inkOn = (hex) => ((hex >> 16) * 0.3 + ((hex >> 8) & 255) * 0.59 + (hex & 255) * 0.11 > 140 ? '#111318' : '#ffffff');

export function markedMaterial(color, mark) {
  const hex = hexOf(color), key = hex + mark;
  if (kept.has(key)) return kept.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIDE;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#' + hex.toString(16).padStart(6, '0');
  ctx.fillRect(0, 0, SIDE, SIDE);
  ctx.fillStyle = inkOn(hex);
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
