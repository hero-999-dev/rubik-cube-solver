// The photos of a shape cube read away from the page (core/shape-photo.js): it takes 10 to 60 seconds.
// Asked { kind, images: [{ data, width, height }] }, it answers { step } for each photo placed and then { result }.
import { readShapePhotos } from '../core/shape-photo.js';

self.addEventListener('message', ({ data }) => {
  let result;
  try {
    result = readShapePhotos(data.kind, data.images, (step) => self.postMessage({ step }));
  } catch (err) {
    result = { ok: false, error: String(err) };
  }
  self.postMessage({ result });
});
