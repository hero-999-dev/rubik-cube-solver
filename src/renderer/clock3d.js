// Rubik's Clock in 3D (core/clock.js): a round dark frame with a light face on each side, nine dials
// with their hour marks and hands, four pins and four wheels. view3d.js builds it here, lines the hands
// up with the model and turns them.
import * as THREE from 'three';

const R = 2.35, T = 0.5, DIAL = 0.5, HOUR = Math.PI / 6;
let mats = null;
const materials = () => (mats ||= {
  front: new THREE.MeshStandardMaterial({ color: 0x6f9fd2, roughness: 0.5, metalness: 0 }),
  back: new THREE.MeshStandardMaterial({ color: 0x23304a, roughness: 0.5, metalness: 0 }),
  dialFront: new THREE.MeshStandardMaterial({ color: 0xf4f6fa, roughness: 0.4, metalness: 0 }),
  dialBack: new THREE.MeshStandardMaterial({ color: 0x0d1424, roughness: 0.4, metalness: 0 }),
  handFront: new THREE.MeshStandardMaterial({ color: 0x1a1d24, roughness: 0.4, metalness: 0.2 }),
  handBack: new THREE.MeshStandardMaterial({ color: 0xf2f4f8, roughness: 0.4, metalness: 0.2 }),
  twelve: new THREE.MeshStandardMaterial({ color: 0xd8342c, roughness: 0.5, metalness: 0 }),
  mark: new THREE.MeshStandardMaterial({ color: 0x8a93a3, roughness: 0.6, metalness: 0 }),
  pin: new THREE.MeshStandardMaterial({ color: 0xe0b23a, roughness: 0.3, metalness: 0.6 }),
  wheel: new THREE.MeshStandardMaterial({ color: 0x394050, roughness: 0.5, metalness: 0.3 }),
});

// A hand pointing up (+y) from its dial's centre, a little above the face.
function handGeometry() {
  const s = new THREE.Shape();
  s.moveTo(-0.07, -0.08);
  s.lineTo(0.07, -0.08);
  s.lineTo(0.035, 0.34);
  s.lineTo(0, 0.43);
  s.lineTo(-0.035, 0.34);
  s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false });
}

// The groups, one per cubie of the model: the eighteen hands (0..8 front, 9..17 back) and the frame.
export function buildClock(view, cube) {
  const m = materials(), own = (geo) => { view.owned.push(geo); return geo; };
  const frame = new THREE.Group();
  const body = new THREE.Mesh(own(new THREE.CylinderGeometry(R, R, T, 72)), view.body);
  body.rotation.x = Math.PI / 2;
  frame.add(body);
  const faceGeo = own(new THREE.CircleGeometry(R - 0.12, 72));
  const dialGeo = own(new THREE.CircleGeometry(DIAL, 40));
  const markGeo = own(new THREE.BoxGeometry(0.035, 0.09, 0.01)), twelveGeo = own(new THREE.BoxGeometry(0.06, 0.12, 0.012));
  const pinGeo = own(new THREE.CylinderGeometry(0.09, 0.09, 0.16, 20));
  const wheelGeo = own(new THREE.CylinderGeometry(0.42, 0.42, 0.36, 32));
  for (const side of [0, 1]) {
    const z = (side ? -1 : 1) * (T / 2 + 0.002);
    const face = new THREE.Group();
    face.position.z = z;
    if (side) face.rotation.y = Math.PI;
    face.add(new THREE.Mesh(faceGeo, side ? m.back : m.front));
    for (const c of cube.cubies.filter((q) => q.side === side)) {
      // The dials are laid out as seen from their own side: the face group turns the back round.
      const x = ((c.dial % 3) - 1) * 1.3, y = (1 - Math.floor(c.dial / 3)) * 1.3;
      const dial = new THREE.Mesh(dialGeo, side ? m.dialBack : m.dialFront);
      dial.position.set(x, y, 0.004);
      face.add(dial);
      for (let h = 0; h < 12; h++) {
        const mark = new THREE.Mesh(h ? markGeo : twelveGeo, h ? m.mark : m.twelve);
        const a = -h * HOUR;
        mark.position.set(x - Math.sin(a) * (DIAL - 0.08), y + Math.cos(a) * (DIAL - 0.08), 0.01);
        mark.rotation.z = a;
        face.add(mark);
      }
    }
    // The pins between the dials, standing up a little on the front, sunk on the back.
    for (const [px, py] of [[-0.65, 0.65], [0.65, 0.65], [-0.65, -0.65], [0.65, -0.65]]) {
      const pin = new THREE.Mesh(pinGeo, m.pin);
      pin.rotation.x = Math.PI / 2;
      pin.position.set(px, py, side ? 0.01 : 0.08);
      face.add(pin);
    }
    frame.add(face);
  }
  // The four wheels at the corners, half out of the frame.
  for (const [wx, wy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    const wheel = new THREE.Mesh(wheelGeo, m.wheel);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(wx * R * 0.66, wy * R * 0.66, 0);
    frame.add(wheel);
  }
  const handGeo = own(handGeometry());
  cube.cubies.forEach((c) => {
    const g = new THREE.Group();
    if (c.frame) g.add(frame);
    else {
      const hand = new THREE.Mesh(handGeo, c.side ? m.handBack : m.handFront);
      hand.position.z = 0.012;
      const hub = new THREE.Mesh(own(new THREE.CylinderGeometry(0.08, 0.08, 0.07, 16)), c.side ? m.handBack : m.handFront);
      hub.rotation.x = Math.PI / 2;
      hub.position.z = 0.03;
      // A hand of the back faces out of the back.
      const holder = new THREE.Group();
      holder.add(hand, hub);
      if (c.side) holder.rotation.y = Math.PI;
      g.add(holder);
    }
    view.groups.push(g);
    view.root.add(g);
  });
}

// Every hand where the model has it: on its dial (turned over with the clock) and pointing at its hour.
const m4 = new THREE.Matrix4();
export function alignClock(view, cube) {
  const over = cube.flip ? -1 : 1, z = T / 2 + 0.006;
  cube.cubies.forEach((c, i) => {
    const g = view.groups[i], m = c.m;
    m4.set(m[0], m[1], m[2], 0, m[3], m[4], m[5], 0, m[6], m[7], m[8], 0, 0, 0, 0, 1);
    g.quaternion.setFromRotationMatrix(m4);
    if (c.frame) return;
    // The dial's centre in space: as the model has it at home, turned over with the clock.
    const [x, y] = c.home;
    g.position.set(x * over, y, (c.side ? -z : z) * over);
  });
}

// The move on screen: the hands it turns go round their dials, or the whole clock is turned over.
export function animateClock(view, cube, move, ms) {
  const start = performance.now(), q = new THREE.Quaternion(), zAxis = new THREE.Vector3(0, 0, 1), yAxis = new THREE.Vector3(0, 1, 0);
  const hands = move.flip ? [] : cube.affected(move).map((c) => ({
    g: view.groups[cube.cubies.indexOf(c)], base: view.groups[cube.cubies.indexOf(c)].quaternion.clone(),
    // About the hand's own axis: its hours go clockwise as seen from its own side.
    angle: (c.side ? 1 : -1) * (c.side === cube.flip ? move.step : -move.step) * HOUR,
  }));
  view.turning++;
  return new Promise((resolve) => {
    const step = (now) => {
      if (view.cube !== cube) { resolve(); return; }
      const t = Math.min(1, (now - start) / ms);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      if (move.flip) view.root.quaternion.setFromAxisAngle(yAxis, Math.PI * eased);
      for (const h of hands) h.g.quaternion.multiplyQuaternions(h.base, q.setFromAxisAngle(zAxis, h.angle * eased));
      if (t < 1) { requestAnimationFrame(step); return; }
      view.root.quaternion.identity();
      cube.applyParsed(move);
      view.sync();
      resolve();
    };
    requestAnimationFrame(step);
  }).finally(() => { view.turning--; });
}
