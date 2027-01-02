// three.js view of a Cube model. Each cubie is a group at the origin, turned by the cubie's matrix.
import * as THREE from 'three';
import { TrackballControls } from 'three/addons/controls/TrackballControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SHAPES, pieceFaces, inset } from '../core/shapes.js';
import { faceCell } from '../core/cube.js';
import { buildClock, alignClock, animateClock } from './clock3d.js';
import { animateGear, dragGear } from './gear3d.js';
import { markedMaterial, plateMaterial, signPlaces } from './guess3d.js';
import { markOn } from '../core/marks.js';
import { poseWhole, easeWhole } from './whole3d.js';

export const COLOR_HEX = {
  W: 0xf4f4f4, Y: 0xffd400, R: 0xc8102e, O: 0xff6a00, G: 0x00a651, B: 0x0051ba, X: 0x555a66,
  // Only on shapes with more than six faces.
  P: 0x8e44ad, K: 0xff8fc7, C: 0x35c8e0, L: 0x9bd13a, E: 0xa9aeb6, N: 0xf1dcaa,
};
// The colours a cube read from photos showed (seenColors), drawn in place of the usual ones.
const SEEN = {};
export const hexOf = (c) => SEEN[c] ?? COLOR_HEX[c] ?? COLOR_HEX.X;
export const cssOf = (c) => '#' + hexOf(c).toString(16).padStart(6, '0');
export function showColors(map) {
  for (const k of Object.keys(SEEN)) delete SEEN[k];
  if (map) Object.assign(SEEN, map);
}
export const colorsShown = () => Object.keys(SEEN).length > 0;
export const shownColors = () => (colorsShown() ? { ...SEEN } : null);

const AXES = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)];

function roundedSquare(size, radius) {
  const h = size / 2, s = new THREE.Shape();
  s.moveTo(-h + radius, -h);
  s.lineTo(h - radius, -h);
  s.quadraticCurveTo(h, -h, h, -h + radius);
  s.lineTo(h, h - radius);
  s.quadraticCurveTo(h, h, h - radius, h);
  s.lineTo(-h + radius, h);
  s.quadraticCurveTo(-h, h, -h, h - radius);
  s.lineTo(-h, -h + radius);
  s.quadraticCurveTo(-h, -h, -h + radius, -h);
  return new THREE.ShapeGeometry(s, 4);
}

// An arrow lying on a sticker (its corner points, its outward normal), a little above it. It points
// along a fixed direction of the piece projected onto the face: the next axis after a centre's own,
// or "up" for a corner, so on the solved puzzle the arrows of alike pieces point alike.
function arrowOn(points, normal, home) {
  const n = new THREE.Vector3(...normal);
  const pts = points.map((p) => new THREE.Vector3(...p));
  const c = pts.reduce((s, p) => s.add(p), new THREE.Vector3()).divideScalar(pts.length);
  const axis = home.filter((v) => v).length === 1 ? (home.findIndex((v) => v) + 1) % 3 : 1;
  let d = null;
  for (const a of [axis, (axis + 1) % 3, (axis + 2) % 3]) {
    d = AXES[a].clone().addScaledVector(n, -AXES[a].dot(n));
    if (d.length() > 0.3) break;
  }
  d.normalize();
  const side = new THREE.Vector3().crossVectors(n, d);
  // The room there is: the distance from the middle to the nearest edge of the sticker.
  let r = Infinity;
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length], e = q.clone().sub(p).normalize();
    const off = c.clone().sub(p);
    r = Math.min(r, off.sub(e.multiplyScalar(off.dot(e))).length());
  });
  const at = (along, across) => c.clone().addScaledVector(d, along * r).addScaledVector(side, across * r).addScaledVector(n, 0.009).toArray();
  return [at(0.85, 0), at(-0.55, 0.6), at(-0.2, 0), at(-0.55, -0.6)];
}

export class CubeView {
  constructor(container) {
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    // What metal mirrors is kept on the graphics card alone: drawn again when the card had to start afresh.
    const room = () => { this.scene.environment = new THREE.PMREMGenerator(this.renderer).fromScene(new RoomEnvironment(), 0.04).texture; };
    this.renderer.domElement.addEventListener('webglcontextrestored', room);
    room();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
    // The light rides on the camera, so whichever side is turned to the viewer is lit.
    const lamp = new THREE.DirectionalLight(0xffffff, 1.25);
    lamp.position.set(-2, 4, 6);
    this.camera.add(lamp);
    this.camera.add(lamp.target);
    this.scene.add(this.camera, new THREE.AmbientLight(0xffffff, 0.7));
    // A trackball goes over the top and under the bottom too, where orbit controls stop.
    this.controls = new TrackballControls(this.camera, this.renderer.domElement);
    this.controls.noPan = true;
    this.controls.rotateSpeed = 3;
    this.controls.zoomSpeed = 5;
    this.controls.staticMoving = true; // the view stops where the hand stops, no swing after it
    this.controls.keys = []; // no letter keys: they are typed into the chat

    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.groups = [];
    this.stickerMeshes = [];
    this.materials = {};
    this.body = new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.55, metalness: 0.1 });
    this.mirror = new THREE.MeshStandardMaterial({ color: 0xd9b24a, roughness: 0.16, metalness: 1 });
    this.silver = new THREE.MeshStandardMaterial({ color: 0xc9ced6, roughness: 0.2, metalness: 1 });
    // A lesson shows only the pieces that matter in a step: focus(cubie) false draws the piece grey.
    this.focus = null;
    this.dimmed = new THREE.MeshStandardMaterial({ color: 0x4b4f58, roughness: 0.8, metalness: 0, envMapIntensity: 0.2 });
    this.onStickerClick = null;
    this.onPieceClick = null; // (piece index, normal of the side at home): a side of a puzzle of another shape clicked
    this.onDragTurn = null;
    this.beforeDragTurn = null;
    this.canTurn = null;

    this.watchPointer();
    new ResizeObserver(() => this.resize()).observe(container);
    this.resize();
    const loop = () => {
      this.controls.update();
      if (this.instanced) this.placeInstances();
      this.renderer.render(this.scene, this.camera);
      requestAnimationFrame(loop);
    };
    loop();
  }

  material(color) {
    if (!this.materials[color])
      this.materials[color] = new THREE.MeshStandardMaterial({
        color: hexOf(color), roughness: 0.7, metalness: 0, envMapIntensity: 0.25,
      });
    return this.materials[color];
  }

  // After showColors: the materials made and the big cubes' stickers take the colours now shown.
  recolor() {
    for (const [c, m] of Object.entries(this.materials)) m.color.setHex(hexOf(c));
    if (this.instanced) this.instanced.sent = null;
    this.sync();
  }

  resize() {
    const w = this.container.clientWidth || 1, h = this.container.clientHeight || 1;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    // A view taller than wide (a phone held upright) keeps the side-to-side angle a square view has,
    // so the puzzle still fits across instead of growing out of the sides.
    this.baseFov ??= this.camera.fov;
    this.camera.fov = w < h ? THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(this.baseFov) / 2) * h / w)) : this.baseFov;
    this.camera.updateProjectionMatrix();
    this.controls.handleResize();
    // A canvas of another size is empty: it is drawn at once, before the page shows it.
    if (this.instanced) this.placeInstances();
    this.renderer.render(this.scene, this.camera);
  }

  // Default view: U on top, F toward the viewer, R on the right. back = the three hidden faces.
  resetCamera(back = false) {
    const shape = this.cube && (SHAPES[this.cube.kind] || this.cube.def);
    const size = shape ? shape.size : this.cube ? (this.cube.kind === 'mirror' ? 4 : this.cube.n) : 3;
    const d = size * 3.1 + 1.5;
    // A clock is looked at nearly face on; its back is the other face.
    const flat = this.cube && this.cube.clock;
    const dir = flat ? new THREE.Vector3(0.22, 0.28, 1).normalize() : new THREE.Vector3(0.62, 0.58, 0.92).normalize();
    if (back) dir.set(-dir.x, flat ? dir.y : -dir.y, -dir.z);
    this.camera.position.copy(dir.multiplyScalar(d));
    this.camera.up.set(0, 1, 0);
    this.controls.target.set(0, 0, 0);
    this.controls.minDistance = d * 0.5;
    this.controls.maxDistance = d * 2.5;
    this.controls.update();
  }

  setCube(cube) {
    // A lesson's focus was made for the puzzle shown until now: it does not fit another one's pieces.
    if (cube !== this.cube) this.focus = null;
    this.cube = cube;
    for (const g of this.groups) this.root.remove(g);
    if (this.instanced) {
      for (const mesh of [this.instanced.bodies, this.instanced.stickers]) { this.root.remove(mesh); mesh.dispose(); }
      this.instanced = null;
    }
    for (const geo of this.owned || []) geo.dispose();
    this.owned = [];
    this.groups = [];
    this.stickerMeshes = [];
    this.shapeStickers = [];
    this.plates = []; // a mirror cube's metal plates: { mesh, cubie }, grey when the piece does not matter
    // The mirror cube's layers are uneven, so its middle is not at the turning centre.
    this.root.position.set(0, 0, 0);
    this.root.quaternion.identity();
    if (cube.kind === 'mirror') {
      this.root.position.set(...cube.layers.map(([lo, mid, hi]) => (lo - hi) / 2 / mid));
      this.buildMirror(cube);
    }
    else if (SHAPES[cube.kind]) {
      this.root.position.set(...(SHAPES[cube.kind].offset || [0, 0, 0]));
      this.buildShape(cube, SHAPES[cube.kind]);
    }
    else if (cube.clock) buildClock(this, cube);
    else if (cube.twisty) this.buildShape(cube, cube.def);
    else this.buildColored(cube);
    // What a piece is made of never moves within it: only the pieces turn. Their parts' matrices are
    // worked out once, not again every frame (thousands of parts on a 15x15).
    for (const g of this.groups) for (const part of g.children) { part.updateMatrix(); part.matrixAutoUpdate = false; }
    this.sync();
    this.resetCamera();
  }

  // A 2x2 or 3x3 cut out of another solid, or a puzzle of core/twisty.js, whose pieces bring their
  // faces with them: every piece is drawn from its own flat faces, dark all
  // over, with a coloured sticker a little inside each face that lies on the outside of the solid.
  buildShape(cube, shape) {
    const flat = (polygons) => {
      const position = [], normal = [];
      for (const { points, n } of polygons)
        for (let i = 1; i < points.length - 1; i++)
          for (const p of [points[0], points[i], points[i + 1]]) { position.push(...p); normal.push(...n); }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
      this.owned.push(geo);
      return geo;
    };
    // Shapes marked (SHAPES[…].marks) carry a small dark arrow on every sticker of a centre and of a
    // corner that shows one colour only (a triangle in the middle of a face): the arrow turns with the
    // piece, so a piece left turned in place shows, as the super cube's centres do.
    const marked = (cubie, faces) => !!shape.marks
      && (cubie.home.filter((v) => v).length === 1 || (cubie.home.every((v) => v) && faces.filter((f) => f.color).length === 1));
    cube.cubies.forEach((cubie, ci) => {
      const g = new THREE.Group();
      this.root.add(g);
      this.groups.push(g);
      const faces = cubie.faces || pieceFaces(shape, cubie.home);
      if (!faces.length) return;
      const body = new THREE.Mesh(flat(faces.map((f) => ({ points: f.points, n: f.normal }))), this.body);
      g.add(body);
      if (shape.metal) {
        // One metal colour on every outer side of a dark piece: the gap round every piece and the dark
        // inside shown while a layer turns are what tell the pieces apart.
        const outer = faces.filter((f) => f.color).map((f) => {
          const points = inset(f.points, f.normal, 0.03);
          return points && { points: points.map((q) => q.map((v, i) => v + f.normal[i] * 0.004)), n: f.normal };
        }).filter(Boolean);
        const metal = shape.silver ? this.silver : this.mirror;
        const plates = outer.map((f) => new THREE.Mesh(signPlaces(flat([f]), f.points, f.n), metal));
        plates.forEach((mesh, k) => {
          mesh.userData = { piece: ci, normal: outer[k].n };
          this.plates.push({ mesh, cubie, metal });
        });
        if (plates.length) g.add(...plates);
        const all = faces.flatMap((f) => f.points);
        const middle = all.reduce((sum, q) => sum.add(new THREE.Vector3(...q)), new THREE.Vector3()).divideScalar(all.length);
        for (const m of [body, ...plates]) { m.scale.setScalar(0.96); m.position.copy(middle).multiplyScalar(0.04); }
        return;
      }
      for (const f of faces) {
        if (!f.color) continue;
        const points = f.sticker || inset(f.points, f.normal, 0.055);
        if (!points) continue;
        const lifted = points.map((p) => p.map((v, i) => v + f.normal[i] * 0.004));
        const sticker = new THREE.Mesh(signPlaces(flat([{ points: lifted, n: f.normal }]), lifted, f.normal), this.material(f.color));
        // A click on it says which piece and which side of it (see onPieceClick).
        sticker.userData = { piece: ci, normal: f.normal };
        this.shapeStickers.push({ mesh: sticker, cubie, color: f.color, face: f });
        g.add(sticker);
        if (marked(cubie, faces)) {
          const arrow = new THREE.Mesh(flat([{ points: arrowOn(points, f.normal, cubie.home), n: f.normal }]), this.body);
          arrow.userData = sticker.userData;
          g.add(arrow);
        }
      }
    });
  }

  buildColored(cube) {
    const bodyGeo = new RoundedBoxGeometry(1, 1, 1, 3, 0.09);
    const stickerGeo = roundedSquare(0.86, 0.12);
    this.owned.push(bodyGeo, stickerGeo);
    if (cube.kind === 'nxn' && cube.n >= 4) { this.buildInstanced(cube, bodyGeo, stickerGeo); return; }
    const front = new THREE.Vector3(0, 0, 1);
    // A picture cube: every sticker shows its own ninth of the picture of its face (cube.pictures, one
    // picture a face in the order U R F D L B, each { data (RGBA), width, height }), drawn as the face
    // is read: its first row at the top.
    const skins = cube.pictures && cube.pictures.map((pic) => {
      const map = new THREE.DataTexture(pic.data, pic.width, pic.height, THREE.RGBAFormat);
      map.colorSpace = THREE.SRGBColorSpace;
      map.magFilter = THREE.LinearFilter;
      map.minFilter = THREE.LinearMipmapLinearFilter;
      map.generateMipmaps = true;
      map.needsUpdate = true;
      const skin = new THREE.MeshStandardMaterial({ map, roughness: 0.7, metalness: 0, envMapIntensity: 0.25 });
      this.owned.push(map, skin);
      return skin;
    });
    const FACE_ORDER = 'URFDLB';
    const pictured = (cubie, s, at, n) => {
      const f = s.face, o = faceCell(f, 0, 0, 3);
      const right = faceCell(f, 0, 1, 3).map((v, i) => (v - o[i]) / 2), down = faceCell(f, 1, 0, 3).map((v, i) => (v - o[i]) / 2);
      let row = 0, col = 0;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (faceCell(f, r, c, 3).every((v, i) => v === cubie.home[i])) { row = r; col = c; }
      const mid = at.clone().addScaledVector(n, 0.502), h = 0.43;
      const corner = (x, y) => [0, 1, 2].map((i) => mid.getComponent(i) + right[i] * x * h + down[i] * y * h);
      // Top left, bottom left, bottom right, top right: anticlockwise seen from outside.
      const square = [[-1, -1, 0, 0], [-1, 1, 0, 1], [1, 1, 1, 1], [1, -1, 1, 0]];
      const position = [], uv = [], normal = [];
      for (const k of [0, 1, 2, 0, 2, 3]) {
        const [x, y, a, b] = square[k];
        position.push(...corner(x, y));
        uv.push((col + a) / 3, (row + b) / 3);
        normal.push(...s.normal);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      this.owned.push(geo);
      const skin = skins[FACE_ORDER.indexOf(f)];
      const mesh = new THREE.Mesh(geo, skin);
      mesh.userData.skin = skin;
      return mesh;
    };
    // A super cube's centres carry an arrow, so a centre left turned round shows.
    let arrow = null;
    if (cube.kind === 'super' && !skins) {
      const s = new THREE.Shape();
      s.moveTo(0, 0.3);
      s.lineTo(-0.22, -0.2);
      s.lineTo(0.22, -0.2);
      s.closePath();
      arrow = new THREE.ShapeGeometry(s);
      this.owned.push(arrow);
    }
    cube.cubies.forEach((cubie, ci) => {
      const g = new THREE.Group();
      this.root.add(g);
      this.groups.push(g);
      // A void cube has holes where the centre pieces would be.
      if (cube.kind === 'void' && cubie.stickers.length <= 1) return;
      const at = new THREE.Vector3(...cubie.home).multiplyScalar(0.5);
      const body = new THREE.Mesh(bodyGeo, this.body);
      body.position.copy(at);
      g.add(body);
      cubie.stickers.forEach((s, si) => {
        const n = new THREE.Vector3(...s.normal);
        const mesh = skins ? pictured(cubie, s, at, n) : new THREE.Mesh(stickerGeo, this.material(s.color));
        if (!skins) {
          mesh.position.copy(at).addScaledVector(n, 0.502);
          mesh.quaternion.setFromUnitVectors(front, n);
        }
        mesh.userData = { ...mesh.userData, ci, si };
        g.add(mesh);
        this.stickerMeshes.push(mesh);
        if (arrow && cubie.stickers.length === 1) {
          const mark = new THREE.Mesh(arrow, this.body);
          mark.position.copy(at).addScaledVector(n, 0.506);
          mark.quaternion.copy(mesh.quaternion);
          g.add(mark);
        }
      });
    });
  }

  // A plain cube of 4x4 and up: every body is one copy of a single mesh and every sticker one copy
  // of another, its colour its own, so the whole cube takes two draw calls however big it is (a
  // mesh each would be 2528 on a 15x15, too slow to turn smoothly). The pieces' groups stay empty
  // and are turned as on any puzzle; before each frame the copies are put where their groups are.
  buildInstanced(cube, bodyGeo, stickerGeo) {
    const front = new THREE.Vector3(0, 0, 1), one = new THREE.Vector3(1, 1, 1);
    const bodyAt = [], slots = [];
    cube.cubies.forEach((cubie, ci) => {
      const g = new THREE.Group();
      this.root.add(g);
      this.groups.push(g);
      const at = new THREE.Vector3(...cubie.home).multiplyScalar(0.5);
      bodyAt.push(new THREE.Matrix4().makeTranslation(at.x, at.y, at.z));
      cubie.stickers.forEach((s, si) => {
        const n = new THREE.Vector3(...s.normal);
        const local = new THREE.Matrix4().compose(at.clone().addScaledVector(n, 0.502), new THREE.Quaternion().setFromUnitVectors(front, n), one);
        slots.push({ ci, si, local });
      });
    });
    this.tinted ??= new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, metalness: 0, envMapIntensity: 0.25 });
    const bodies = new THREE.InstancedMesh(bodyGeo, this.body, bodyAt.length);
    const stickers = new THREE.InstancedMesh(stickerGeo, this.tinted, slots.length);
    for (const mesh of [bodies, stickers]) {
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false; // the copies move: a box worked out once would not hold them
      this.root.add(mesh);
    }
    this.instanced = { bodies, stickers, bodyAt, slots, color: new THREE.Color(), m: new THREE.Matrix4() };
  }

  // Each copy where its piece's group now stands.
  placeInstances() {
    const { bodies, stickers, bodyAt, slots, m } = this.instanced;
    this.groups.forEach((g, ci) => { g.updateMatrix(); bodies.setMatrixAt(ci, m.multiplyMatrices(g.matrix, bodyAt[ci])); });
    slots.forEach((slot, k) => stickers.setMatrixAt(k, m.multiplyMatrices(this.groups[slot.ci].matrix, slot.local)));
    bodies.instanceMatrix.needsUpdate = true;
    stickers.instanceMatrix.needsUpdate = true;
  }

  // A hit on a copy, told as a hit on a mesh of its own would be: its parent the piece's group, its
  // place in the world, and for a sticker which one it is.
  instanceHit(hit) {
    const { bodies, slots } = this.instanced;
    const slot = hit.object === bodies ? { ci: hit.instanceId } : slots[hit.instanceId];
    const world = new THREE.Matrix4();
    hit.object.getMatrixAt(hit.instanceId, world);
    world.premultiply(hit.object.matrixWorld);
    const userData = slot.si === undefined ? {} : { ci: slot.ci, si: slot.si };
    return { ...hit, object: { parent: this.groups[slot.ci], matrixWorld: world, userData } };
  }

  buildMirror(cube) {
    const gap = 0.035;
    cube.cubies.forEach((cubie) => {
      const g = new THREE.Group();
      const size = [], center = [];
      for (let a = 0; a < 3; a++) {
        const [lo, mid, hi] = cube.layers[a].map((v) => v / cube.layers[a][1]);
        const i = cubie.home[a] / 2;
        const from = i < 0 ? -mid / 2 - lo : i === 0 ? -mid / 2 : mid / 2;
        const len = i < 0 ? lo : i === 0 ? mid : hi;
        size.push(len - gap);
        center.push(from + len / 2);
      }
      // Like a real mirror cube: a dark plastic piece with a gold plate on each outer side, so the
      // inside shown while a layer turns, and the seams between pieces, stay dark and pieces read apart.
      const geo = new RoundedBoxGeometry(size[0], size[1], size[2], 3, 0.04);
      this.owned.push(geo);
      const mesh = new THREE.Mesh(geo, this.body);
      mesh.position.set(...center);
      g.add(mesh);
      for (let a = 0; a < 3; a++) {
        if (!cubie.home[a]) continue;
        const dims = size.map((v, k) => (k === a ? 0.02 : v - 0.07));
        const plate = new RoundedBoxGeometry(dims[0], dims[1], dims[2], 2, 0.008);
        this.owned.push(plate);
        const face = new THREE.Mesh(plate, this.mirror);
        face.position.set(...center);
        face.position.setComponent(a, center[a] + Math.sign(cubie.home[a]) * (size[a] / 2 + 0.006));
        g.add(face);
        this.plates.push({ mesh: face, cubie });
      }
      this.root.add(g);
      this.groups.push(g);
    });
  }

  // Every piece turned as the model has it. A ghost cube (shapes.js: twist) is shown whole while it is
  // solved and at rest: its top and bottom layers turned back from where the other layers can turn.
  // Before a layer turns, the pieces are set as the model has them again (animate, a drag).
  // soft: a cube that has just become whole turns its layers there on screen instead of jumping.
  align(rest = false, soft = false) {
    if (this.cube.clock) { alignClock(this, this.cube); return; }
    const shape = SHAPES[this.cube.kind];
    const was = this.whole;
    this.whole = rest && !!shape && !!shape.twist && this.cube.isSolved();
    if (this.whole && this.twistGoal === 1 && this.twistBusy) { this.pose(this.twistK); return; } // on its way
    this.twistRun = (this.twistRun || 0) + 1; // stops a turn of the layers that is still running
    this.twistBusy = false;
    if (this.whole && soft && !was) { this.pose(0); this.ease(1, 220); return; }
    this.pose(this.whole ? 1 : 0);
  }

  pose(k) { poseWhole(this, k); }
  ease(to, ms) { return easeWhole(this, to, ms); }

  // Brings meshes in line with the model: orientation of every cubie and colour of every sticker.
  sync(soft = false) {
    this.align(true, soft);
    const dim = (cubie) => !!this.focus && !this.focus(cubie);
    for (const mesh of this.stickerMeshes) {
      const { ci, si } = mesh.userData;
      const cubie = this.cube.cubies[ci], { color, mark } = cubie.stickers[si];
      mesh.material = dim(cubie) ? this.dimmed : mesh.userData.skin || (mark ? markedMaterial(color, mark) : this.material(color));
    }
    for (const { mesh, cubie, color, face } of this.shapeStickers) {
      const mark = markOn(cubie, face);
      mesh.material = dim(cubie) ? this.dimmed : mark ? markedMaterial(color, mark) : this.material(color);
    }
    for (const plate of this.plates) plate.mesh.material = dim(plate.cubie) ? this.dimmed : plateMaterial(plate, this.mirror, this.chosen);
    if (this.instanced) {
      const inst = this.instanced;
      // Big cubes draw their stickers as instances: a piece that does not matter in a lesson step is grey.
      // A move changes no sticker's colour: the colours go to the graphics card again only when one
      // differs from what was sent (a lesson step's other pieces, a sticker painted).
      const grey = this.dimmed.color.getHex();
      inst.sent ||= new Int32Array(inst.slots.length).fill(-1);
      let changed = false;
      inst.slots.forEach(({ ci, si }, k) => {
        const cubie = this.cube.cubies[ci];
        const hex = dim(cubie) ? grey : hexOf(cubie.stickers[si].color);
        if (inst.sent[k] === hex) return;
        inst.sent[k] = hex;
        inst.stickers.setColorAt(k, inst.color.setHex(hex));
        changed = true;
      });
      if (changed) inst.stickers.instanceColor.needsUpdate = true;
      this.placeInstances();
    }
  }

  // Turns the layer on screen, then applies the move to the model. ms = 0 skips the animation.
  animate(move, ms) {
    if (this.dragging) return this.dragDone.then(() => this.animate(move, ms));
    const cube = this.cube;
    if (cube.allowed && !cube.allowed(move)) return Promise.resolve(); // a Square-1's «/» across a piece
    if (!ms) {
      cube.applyParsed(move);
      this.sync();
      return Promise.resolve();
    }
    if (cube.clock || cube.gear) return (cube.clock ? animateClock : animateGear)(this, cube, move, ms);
    // A whole ghost cube first turns its layers to where the others can turn, then makes the move.
    if (this.whole || (this.twistBusy && this.twistGoal === 1)) {
      this.whole = false;
      this.turning++;
      return this.ease(0, Math.min(ms, 220)).finally(() => { this.turning--; })
        .then(() => (this.cube === cube ? this.animate(move, ms) : undefined));
    }
    // A cube's move names a layer and quarter turns; a twisty puzzle's brings its axis and angle.
    // A move may turn two layers at once, each its own way (a Square-1's (x,y)).
    const parts = (move.parts || [move]).map((part) => {
      const groups = cube.affected(part).map((c) => this.groups[cube.cubies.indexOf(c)]);
      return {
        groups, base: groups.map((g) => g.quaternion.clone()),
        total: part.dir ? part.angle : (part.turns === 3 ? -1 : part.turns) * (Math.PI / 2),
        axis: part.dir ? new THREE.Vector3(...part.dir) : AXES[part.axis],
        unit: part.turn && cube.built ? cube.turnOf(part.turn).unit : 0,
      };
    });
    const q = new THREE.Quaternion();
    const start = performance.now();
    this.turning++;
    return new Promise((resolve) => {
      const step = (now) => {
        if (this.cube !== cube) { resolve(); return; }
        const t = Math.min(1, (now - start) / ms);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        for (const p of parts) {
          q.setFromAxisAngle(p.axis, p.total * eased);
          p.groups.forEach((g, i) => g.quaternion.multiplyQuaternions(q, p.base[i]));
          this.liftGroups(p.groups, p.axis, p.total * eased, p.unit);
        }
        if (t < 1) { requestAnimationFrame(step); return; }
        cube.applyParsed(move);
        this.sync(true);
        resolve();
      };
      requestAnimationFrame(step);
    }).finally(() => { this.turning--; });
  }

  // Where a point in space lands in the window, in client pixels.
  toClient(point) {
    const r = this.renderer.domElement.getBoundingClientRect();
    const v = point.clone().project(this.camera);
    return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height };
  }

  // Left button on the cube: a drag turns the layer under the pointer, a press and release on the
  // same spot is a click on a sticker. Left button beside the cube, or the right button anywhere,
  // turns the camera round the cube.
  watchPointer() {
    const el = this.renderer.domElement;
    const ray = new THREE.Raycaster();
    this.controls.mouseButtons.RIGHT = THREE.MOUSE.ROTATE;
    this.dragging = false;
    this.turning = 0;
    this.dragDone = Promise.resolve();
    // Bodies are tested too, so a sticker hidden behind the cube is never picked through it.
    const pick = (e) => {
      const r = el.getBoundingClientRect();
      ray.setFromCamera(
        new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1),
        this.camera);
      if (this.instanced) this.instanced.bodies.computeBoundingSphere();
      const hit = ray.intersectObjects(this.root.children, true)[0] || null;
      return hit && hit.instanceId !== undefined && this.instanced ? this.instanceHit(hit) : hit;
    };
    let down = null;
    // Capture phase: this has to switch the camera controls off before they see the same press.
    el.addEventListener('pointerdown', (e) => {
      // A second finger never takes over what the first one is doing.
      if (down && !e.isPrimary && e.pointerId !== down.id) return;
      if (down && down.drag) this.endDrag(down.drag); // its end was never told
      this.controls.handleResize(); // the view may have moved on the page since the last resize
      down = { id: e.pointerId, x: e.clientX, y: e.clientY, button: e.button, hit: null, grab: false, drag: null };
      if (e.button !== 0) return;
      down.hit = pick(e);
      // The camera controls keep their own list of fingers: with one still down there (the rest of a
      // pinch) no layer is taken; a first finger means that whatever the list still holds is gone.
      const fingers = this.controls._pointers || [];
      if (e.isPrimary) fingers.length = 0;
      if (!down.hit || fingers.length || this.dragging || this.turning || (this.canTurn && !this.canTurn())) return;
      down.grab = true;
      this.controls.enabled = false;
      try { el.setPointerCapture(e.pointerId); } catch { /* synthetic pointer */ }
    }, true);
    el.addEventListener('pointermove', (e) => {
      if (!down || !down.grab || e.pointerId !== down.id) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (!down.drag) {
        if (Math.hypot(dx, dy) < 8) return;
        if (down.wait) return;
        if (this.turning) { down.grab = false; return; } // a turn began since the press
        if (this.whole || (this.twistBusy && this.twistGoal === 1)) {
          // The layers turn to where they can be pulled; the pull starts with the next movement.
          const d = down;
          this.whole = false;
          d.wait = this.ease(0, 140).then(() => { d.wait = null; });
          return;
        }
        down.drag = this.cube.twisty ? this.beginTwistyDrag(down.hit, dx, dy)
          : SHAPES[this.cube.kind] ? this.beginShapeDrag(down.hit, dx, dy) : this.beginDrag(down.hit, dx, dy);
        if (!down.drag) { down.grab = false; return; }
      }
      this.moveDrag(down.drag, dx, dy);
    });
    const release = (e) => {
      const d = down;
      if (d && e.pointerId !== d.id) return;
      down = null;
      this.controls.enabled = true;
      if (!d) return;
      // A touch the system took away (a scroll, a call) was not let go: the layer goes back.
      if (d.drag) { this.endDrag(d.drag, e.type === 'pointercancel'); return; }
      if (d.button !== 0 || !d.hit) return;
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 4) return;
      const data = d.hit.object.userData;
      if (data.ci !== undefined && this.onStickerClick) this.onStickerClick(data.ci, data.si);
      else if (data.piece !== undefined && this.onPieceClick) this.onPieceClick(data.piece, data.normal);
    };
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
  }

  // Decides which layer a drag turns. The pointer sits on a face (normal n); of the two directions
  // lying in that face, the one the drag follows on screen is t, and the layer turns about the
  // third axis a.
  beginDrag(hit, dx, dy) {
    const cube = this.cube;
    const cubie = cube.cubies[this.groups.indexOf(hit.object.parent)];
    const normal = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
    let n = 0;
    for (let i = 1; i < 3; i++) if (Math.abs(normal.getComponent(i)) > Math.abs(normal.getComponent(n))) n = i;
    const from = this.toClient(hit.point);
    let best = null;
    for (let t = 0; t < 3; t++) {
      if (t === n) continue;
      const to = this.toClient(hit.point.clone().add(AXES[t]));
      const sx = to.x - from.x, sy = to.y - from.y, len = Math.hypot(sx, sy) || 1;
      const score = Math.abs(dx * sx + dy * sy) / len;
      if (!best || score > best.score) best = { t, score, ux: sx / len, uy: sy / len, len };
    }
    const a = 3 - n - best.t;
    // A turn of θ about a carries the grabbed point by θ·arm along t, with the sign of ε(t, a, n).
    const arm = hit.point.getComponent(n) - this.root.position.getComponent(n);
    const sense = (a - best.t + 3) % 3 === 1 ? 1 : -1;
    const move = { axis: a, layers: [cube.position(cubie)[a]], turns: 0 };
    const groups = cube.affected(move).map((c) => this.groups[cube.cubies.indexOf(c)]);
    this.dragging = true;
    this.dragDone = new Promise((resolve) => { this.releaseDrag = resolve; });
    return {
      cube, move, groups, angle: 0,
      base: groups.map((g) => g.quaternion.clone()),
      ux: best.ux, uy: best.uy, perPixel: sense / (best.len * arm),
    };
  }

  // The same choice on a shape, whose faces may lie any way: a turn about axis a carries the grabbed
  // point along a × (point − centre); the axis whose path on screen the drag follows best wins.
  // Turning about the face's own normal is left out, as on a cube. Null when nothing fits.
  // Close to the axis a small pull would spin the layer round: the arm is counted as 0.75 at least.
  beginShapeDrag(hit, dx, dy) {
    const cube = this.cube;
    const cubie = cube.cubies[this.groups.indexOf(hit.object.parent)];
    const normal = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
    const arm = hit.point.clone().sub(this.root.position);
    const from = this.toClient(hit.point);
    let best = null;
    for (let a = 0; a < 3; a++) {
      if (Math.abs(normal.getComponent(a)) > 0.92) continue;
      const path = new THREE.Vector3().crossVectors(AXES[a], arm);
      const reach = path.length();
      if (reach < 0.2) continue;
      const to = this.toClient(hit.point.clone().addScaledVector(path, 1 / reach));
      const sx = to.x - from.x, sy = to.y - from.y, len = Math.hypot(sx, sy);
      if (len < 4) continue;
      const score = Math.abs(dx * sx + dy * sy) / len;
      if (!best || score > best.score) best = { a, score, ux: sx / len, uy: sy / len, perPixel: 1 / (len * Math.max(reach, 0.75)) };
    }
    if (!best) return null;
    const move = { axis: best.a, layers: [cube.position(cubie)[best.a]], turns: 0 };
    const groups = cube.affected(move).map((c) => this.groups[cube.cubies.indexOf(c)]);
    this.dragging = true;
    this.dragDone = new Promise((resolve) => { this.releaseDrag = resolve; });
    return {
      cube, move, groups, angle: 0,
      base: groups.map((g) => g.quaternion.clone()),
      ux: best.ux, uy: best.uy, perPixel: best.perPixel,
    };
  }

  // On a twisty puzzle the piece under the pointer says which turns there are (its grips); again the
  // one whose path on screen the drag follows best wins, and turning about the face's own normal is
  // left out. Two turns about one axis (a Pyraminx tip and the layers under it) tie: the smaller
  // comes first in the list and stays. Two turns that carry the point the same way tie as well:
  // there the one with the longer arm is meant.
  beginTwistyDrag(hit, dx, dy) {
    const cube = this.cube;
    const cubie = cube.cubies[this.groups.indexOf(hit.object.parent)];
    if (!cubie) return null;
    const normal = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
    const arm = hit.point.clone().sub(this.root.position);
    const from = this.toClient(hit.point);
    let best = null;
    for (const grip of cube.grips(cubie)) {
      const axis = new THREE.Vector3(...grip.dir);
      if (Math.abs(normal.dot(axis)) > 0.92) continue;
      const path = new THREE.Vector3().crossVectors(axis, arm);
      const reach = path.length();
      if (reach < 0.15) continue;
      const to = this.toClient(hit.point.clone().addScaledVector(path, 1 / reach));
      const sx = to.x - from.x, sy = to.y - from.y, len = Math.hypot(sx, sy);
      if (len < 4) continue;
      const score = Math.abs(dx * sx + dy * sy) / len;
      const tied = best && Math.abs(score - best.score) < 0.02 * Math.hypot(dx, dy);
      if (!best || (tied ? reach > best.reach + 0.05 : score > best.score))
        best = { grip, axis, score, reach, ux: sx / len, uy: sy / len, perPixel: 1 / (len * Math.max(reach, 0.75)) };
    }
    if (!best) return null;
    const groups = cube.affected({ turn: best.grip.turn }).map((c) => this.groups[cube.cubies.indexOf(c)]);
    this.dragging = true;
    this.dragDone = new Promise((resolve) => { this.releaseDrag = resolve; });
    return {
      cube, groups, angle: 0, axis: best.axis, unit: best.grip.unit, turn: best.grip.turn,
      base: groups.map((g) => g.quaternion.clone()),
      ux: best.ux, uy: best.uy, perPixel: best.perPixel,
      finish: (k) => cube.gripMove(best.grip, k),
    };
  }

  setDragAngle(drag, angle) {
    const q = new THREE.Quaternion().setFromAxisAngle(drag.axis || AXES[drag.move.axis], angle);
    if (drag.cube.gear) dragGear(this, drag, angle); else drag.groups.forEach((g, i) => g.quaternion.multiplyQuaternions(q, drag.base[i]));
    if (drag.unit) this.liftGroups(drag.groups, drag.axis, angle, drag.unit);
    drag.angle = angle;
  }

  // A puzzle whose pieces do not part along the cuts (lift in its definition) has its turning layer
  // raised along the axis while between two steps, and down again on each step.
  liftGroups(groups, axis, angle, unit) {
    const lift = this.cube.twisty && this.cube.built.def.lift;
    if (!lift || !unit) return;
    // quick: up early in the turn and down late (the root), where pieces part only well off the rest.
    const part = Math.abs(Math.sin((Math.PI * angle) / unit));
    const up = lift * (this.cube.built.def.quick ? Math.sqrt(part) : part);
    for (const g of groups) g.position.copy(axis).multiplyScalar(up);
  }

  // The pull counts from where the pointer was when the layer was caught (a press becomes a pull
  // only some pixels on): the layer starts at rest instead of jumping to that angle and lift.
  moveDrag(drag, dx, dy) {
    const raw = (dx * drag.ux + dy * drag.uy) * drag.perPixel;
    if (drag.zero === undefined) drag.zero = raw;
    this.setDragAngle(drag, raw - drag.zero);
  }

  // Lets go: the layer settles on the nearest turn it can make — a quarter on a cube, drag.unit on
  // a twisty puzzle (a clear pull of 17° or more counts as one) — and only then the model learns
  // about the move.
  endDrag(drag, back = false) {
    const quarter = drag.unit || Math.PI / 2;
    let turns = back ? 0 : Math.round(drag.angle / quarter);
    if (!back && turns === 0 && Math.abs(drag.angle) > 0.3) turns = Math.sign(drag.angle);
    const positive = ((turns % 4) + 4) % 4;
    const move = drag.finish ? drag.finish(turns) : positive ? { ...drag.move, turns: positive } : null;
    if (!move) turns = 0; // nothing to make (or not allowed now): back where it was
    const from = drag.angle, start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / 130);
      this.setDragAngle(drag, from + (turns * quarter - from) * t);
      if (t < 1) { requestAnimationFrame(step); return; }
      if (this.cube === drag.cube) {
        if (move && this.beforeDragTurn) this.beforeDragTurn(); // the cube as it was, for undo
        if (move) drag.cube.applyParsed(move);
        this.sync(true);
      }
      this.dragging = false;
      this.releaseDrag();
      if (move && this.onDragTurn) this.onDragTurn();
    };
    requestAnimationFrame(step);
  }
}
