// What the colours are called on screen. On a cube whose letters are labels only (cube.labels, core/marks.js)
// the usual names would name colours that are not on it, so its colours are numbered as the palette has them.
import { colorCounts } from '../core/validate.js';
import { t } from './i18n.js';

export const COLOR_NAME = { W: 'Beyaz', Y: 'Sarı', R: 'Kırmızı', O: 'Turuncu', G: 'Yeşil', B: 'Mavi' };
// The palette also has the colours of puzzles with more than six (Megaminx, Diamond, Barrel…).
export const PAINT_NAME = { ...COLOR_NAME, P: 'Mor', K: 'Pembe', C: 'Turkuaz', L: 'Açık yeşil', E: 'Gri', N: 'Krem' };

export const nameOn = (cube, letter) => (cube && cube.labels && COLOR_NAME[letter]
  ? t('Renk {n}', { n: Object.keys(COLOR_NAME).indexOf(letter) + 1 }) : t(PAINT_NAME[letter] || letter));

// Which colours of a plain cube are on too many or too few squares; empty when none is.
export function countsNote(cube) {
  const want = cube.n * cube.n, off = Object.entries(colorCounts(cube.facelets())).filter(([, k]) => k !== want);
  if (!off.length) return '';
  // A number after a number would not tell which is which.
  const list = off.map(([c, k]) => nameOn(cube, c) + (cube.labels ? ': ' : ' ') + k).join(', ');
  return t('Renk sayıları tutmuyor: {list}. Her renkten {n} kare olmalı.', { list, n: want });
}
