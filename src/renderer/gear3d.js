// The Gear Cube (core/gear.js) turning on screen: the face goes half round while the layer behind it
// goes a quarter, and the gears between roll a sixth on their own axes. Its pieces are drawn by view3d.js.
import * as THREE from 'three';

// The pieces a turn of this face carries, with how far each goes in one clockwise step.
function carried(view, cube, turn) {
  const { axis, side, dir } = cube.turnOf(turn);
  const round = new THREE.Vector3(...dir);
  return cube.affected({ turn }).map((c) => {
    const g = view.groups[cube.cubies.indexOf(c)], face = cube.position(c)[axis] === side;
    return {
      g, base: g.quaternion.clone(), round, angle: face ? -Math.PI : -Math.PI / 2,
      own: !face && c.home.filter((v) => v).length === 2 ? new THREE.Vector3(...c.home).normalize() : null,
    };
  });
}
const q = new THREE.Quaternion(), roll = new THREE.Quaternion();
function pose(pieces, steps) {
  for (const p of pieces) {
    p.g.quaternion.multiplyQuaternions(q.setFromAxisAngle(p.round, p.angle * steps), p.base);
    if (p.own) p.g.quaternion.multiply(roll.setFromAxisAngle(p.own, (Math.PI / 3) * steps));
  }
}

export function animateGear(view, cube, move, ms) {
  const start = performance.now(), pieces = carried(view, cube, move.turn);
  // Several half turns on end take longer than one, though not that many times as long.
  const long = ms * Math.sqrt(Math.abs(move.step));
  view.turning++;
  return new Promise((resolve) => {
    const step = (now) => {
      if (view.cube !== cube) { resolve(); return; }
      const t = Math.min(1, (now - start) / long);
      pose(pieces, move.step * (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2));
      if (t < 1) { requestAnimationFrame(step); return; }
      cube.applyParsed(move);
      view.sync();
      resolve();
    };
    requestAnimationFrame(step);
  }).finally(() => { view.turning--; });
}

// A face pulled round by hand to this angle, anticlockwise seen from outside.
export function dragGear(view, drag, angle) {
  drag.pieces ||= carried(view, drag.cube, drag.turn);
  pose(drag.pieces, -angle / Math.PI);
}
