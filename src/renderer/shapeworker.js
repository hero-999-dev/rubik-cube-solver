// The photos of a shape cube read away from the page (core/shape-any.js): it takes 10 to 60 seconds.
// Asked { kind, images: [{ data, width, height }] }, it answers { step } for each photo placed and then { result }.
import { readWhole } from '../core/shape-any.js';

self.addEventListener('message', ({ data }) => {
  let result;
  try {
    result = readWhole(data.kind, data.images, (step) => self.postMessage({ step }));
  } catch (err) {
    result = { ok: false, error: String(err) };
  }
  self.postMessage({ result });
});
