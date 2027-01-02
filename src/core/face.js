import { findFace } from './stickers.js';
import { faceColors } from './colors.js';

// One photo of a plain cube's face: where its stickers are and their colours. side: read with so many
// stickers along a side, else with as many as are seen. known: the face, when it was found before.
// Returns { grid: what findFace gives, colors: what faceColors gives }.
export function readFace(image, side = 0, known = null) {
  const grid = known || findFace(image);
  return { grid, colors: faceColors(image, grid, side || (grid.ok ? Math.max(grid.rows, grid.cols) : 0)) };
}
