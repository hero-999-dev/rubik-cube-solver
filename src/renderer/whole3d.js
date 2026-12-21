// A ghost cube (shapes.js: twist) is whole only with its bottom and top layers turned a little from
// where the other layers can turn. view3d.js shows it whole while solved and at rest; here its layers
// are set, or turned on screen, between the two.
import * as THREE from 'three';
import { SHAPES, twistOf } from '../core/shapes.js';

const UP = new THREE.Vector3(0, 1, 0);

// Every piece as the model has it (k = 0), the layers turned back to the whole solid (k = 1), or
// anywhere between.
export function poseWhole(view, k) {
  const m4 = new THREE.Matrix4(), back = new THREE.Quaternion();
  const shape = SHAPES[view.cube.kind];
  view.twistK = k;
  view.cube.cubies.forEach((c, i) => {
    const m = c.m;
    m4.set(m[0], m[1], m[2], 0, m[3], m[4], m[5], 0, m[6], m[7], m[8], 0, 0, 0, 0, 1);
    view.groups[i].quaternion.setFromRotationMatrix(m4);
    if (k && shape && shape.twist) view.groups[i].quaternion.multiply(back.setFromAxisAngle(UP, -twistOf(shape, c.home) * k));
  });
}

// Turns the layers on screen to the whole solid (to = 1) or to where the others can turn (to = 0).
// The model is not touched. A later call, or view.twistRun counted on, ends this one where it is.
export function easeWhole(view, to, ms) {
  const cube = view.cube, from = view.twistK || 0, start = performance.now();
  const run = view.twistRun = (view.twistRun || 0) + 1;
  view.twistGoal = to;
  view.twistBusy = true;
  return new Promise((resolve) => {
    const step = (now) => {
      if (run !== view.twistRun || view.cube !== cube) { resolve(); return; }
      const t = ms > 0 ? Math.min(1, (now - start) / ms) : 1;
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      poseWhole(view, from + (to - from) * eased);
      if (t < 1) { requestAnimationFrame(step); return; }
      view.twistBusy = false;
      resolve();
    };
    requestAnimationFrame(step);
  });
}
