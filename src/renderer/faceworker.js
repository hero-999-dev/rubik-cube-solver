// One photo of a plain cube's face read away from the page (core/face.js).
// Asked { image: { data, width, height }, grid, side }, it answers { grid, colors } or { error }.
import { readFace } from '../core/face.js';

self.addEventListener('message', ({ data }) => {
  try {
    self.postMessage(readFace(data.image, data.side, data.grid));
  } catch (err) {
    self.postMessage({ error: String((err && err.message) || err) });
  }
});
