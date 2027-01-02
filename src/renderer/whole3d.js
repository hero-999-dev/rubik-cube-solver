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

// How many pixels at the bottom of the view lie under the 3D/Net switch: none where it is not shown
// (timer, lessons) or stands over the net instead (both views on a phone).
export function roomBelow(container) {
  const views = document.getElementById('views');
  if (!views || !views.offsetParent) return 0;
  const a = container.getBoundingClientRect(), b = views.getBoundingClientRect();
  return b.top >= a.bottom || b.bottom <= a.top || b.left >= a.right || b.right <= a.left ? 0 : a.bottom - b.top + 4;
}

// The camera's lens for a view w x h. In a low view the puzzle, which takes 82% of its room, stands
// above the switch, `room` pixels up, as long as that leaves it 70% of the view. A view taller than
// wide (a phone held upright) keeps the side-to-side angle a square view has, so the puzzle still fits across.
export function fitLens(camera, fov, w, h, room) {
  const low = (room - 0.09 * h) / 0.91;
  const tall = room ? Math.max(0.7 * h, h - Math.max(0, h - low <= w ? low : 2 * room - h + 0.82 * w)) : h;
  const { degToRad, radToDeg } = THREE.MathUtils;
  camera.aspect = w / tall;
  camera.fov = w < tall ? radToDeg(2 * Math.atan(Math.tan(degToRad(fov) / 2) * tall / w)) : fov;
  camera.setViewOffset(w, tall, 0, 0, w, h); // sets the lens anew as well
}
