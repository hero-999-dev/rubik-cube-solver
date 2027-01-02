// The built-in check, the parts that work the net and the photos: drawn pictures go the way dropped
// photos go.
import { shapeFromPhotos } from './photos-shape.js';
import { Cube, FACES, scramble, faceCell } from '../core/cube.js';
import { rotateFace, isValid } from '../core/validate.js';
import { COLOR_HEX, colorsShown, cssOf } from './view3d.js';
import { stickerAt, slotOf, slotFacelets } from './net.js';
import { colorsOf, netStickerOf } from '../core/unfold.js';
import { reachable } from '../core/reach.js';
import { photoModel } from '../core/layout.js';
import { inset } from '../core/shapes.js';
import { Clock } from '../core/clock.js';
import { clockFromPhotos } from './photos-clock.js';
import { SOLID, solidFromPhotos } from './photos-solid.js';
import { Twisty } from '../core/twisty.js';
import { stickersNow } from '../core/picture.js';
import { t } from './i18n.js';
import { rcs, $, COLOR_NAME, view, net, puzzle, cube, solution, paint, set, queue, lastNote } from './state.js';
import { setView, setPuzzle } from './stage.js';
import { undo, turn } from './moves.js';
import { stateKey, solve, stepForward } from './solve.js';
import { pending, lastPhotos, busy, send } from './chat.js';
import { addFiles, renderTray } from './tray.js';
import { mirrorSet, mirrorFromPhotos } from './photos-mirror.js';
import { colorSet, cubeFromColors } from './photos-cube.js';
import { sudokuFromPhotos } from './photos-puzzle.js';
import { settings, showChoice, fillSettings } from './settings.js';

// The cube laid flat: it shows what the 3D cube shows, a square painted on it is painted on the
// cube, two pieces of the mirror cube change places on it, and a puzzle without one stays in 3D.
export async function netSelfTest() {
  const out = {};
  const square = (i) => $('net-svg').querySelector('rect[data-i="' + i + '"]');
  const click = (i) => square(i).dispatchEvent(new MouseEvent('click', { bubbles: true }));
  const fill = (c) => '#' + COLOR_HEX[c].toString(16).padStart(6, '0');
  setPuzzle('3x3');
  setView('both');
  for (const m of ['R', 'U', "F'", 'L2', 'D', "B'"]) turn(m, 0);
  await queue;
  const colors = cube.facelets();
  out.squares = $('net-svg').querySelectorAll('rect[data-i]').length === 54 && colors.every((c, i) => square(i).getAttribute('fill') === fill(c));
  // Every square is the sticker the 3D cube has there.
  const where = stickerAt(cube);
  out.stickers = where.every((at, i) => at && cube.cubies[at.ci].stickers[at.si].color === colors[i]);
  const was = paint;
  set.paint(colors[20] === 'R' ? 'O' : 'R');
  click(20);
  const after = cube.facelets();
  out.painted = after[20] === paint && after.filter((c, i) => c !== colors[i]).length === 1 && square(20).getAttribute('fill') === fill(paint);
  set.paint(was);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const half = $('view3d').getBoundingClientRect(), all = $('stage').getBoundingClientRect();
  out.split = Math.abs(half.width - all.width / 2) < 2 && Math.abs($('stage').querySelector('canvas').getBoundingClientRect().width - half.width) < 2;

  setPuzzle('mirror');
  const home = cube.facelets('face'), same = () => cube.facelets('face').join('') === home.join('');
  const changed = () => cube.facelets('face').filter((l, i) => l !== home[i]).length;
  click(7);
  out.ringed = $('net-svg').querySelectorAll('.ring').length === 2;
  click(5);
  await queue;
  // The top sides were clicked, so top stays top and the two front sides change places.
  out.edges = changed() === 2 && cube.facelets('face')[19] === home[10] && cube.facelets('face')[10] === home[19];
  click(5); click(7);
  await queue;
  out.edgesBack = same();
  click(7); click(7);
  await queue;
  out.flipped = changed() === 2;
  click(7); click(7);
  await queue;
  click(0); click(0);
  await queue;
  out.cornerTurned = changed() === 3;
  for (let k = 0; k < 2; k++) { click(0); click(0); await queue; }
  out.cornerRound = same();
  // Corners of both hands: across a face, along an edge, and through the cube.
  for (const [a, b] of [[0, 8], [0, 2], [0, 29]]) {
    const from = slotFacelets(slotOf(a), a), to = slotFacelets(slotOf(b), b);
    click(a); click(b);
    await queue;
    const now = cube.facelets('face');
    out['corners' + a + '-' + b] = !same() && from.every((x, k) => now[to[k]] === home[x] && now[x] === home[to[k]])
      && now.every((l, i) => l === home[i] || from.includes(i) || to.includes(i));
    click(b); click(a);
    await queue;
    out['back' + a + '-' + b] = same();
  }
  click(0); click(1);
  out.edgeAfterCorner = $('net-svg').querySelectorAll('.ring').length === 2 && same();

  setView('net');
  out.alone = getComputedStyle($('view3d')).visibility === 'hidden' && $('net').getBoundingClientRect().width > all.width - 2;
  // Every puzzle unfolds: a Pyraminx into its four faces of nine stickers.
  setPuzzle('pyraminx');
  out.pyraminx = !$('net').hidden && $('net-svg').querySelectorAll('polygon.cell').length === 36 && !$('views').children[1].disabled;
  // A sticker painted on it brings the piece with that colour there; undo takes it back.
  {
    // Not every colour can go to every place and leave the puzzle solvable: the first that can is used.
    const was = paint, start = cube.state.join(), from = net.flat.stickers[4].color;
    for (const c of colorsOf(cube).filter((c) => c !== from)) {
      set.paint(c);
      $('net-svg').querySelector('polygon.cell[data-i="4"]').dispatchEvent(new MouseEvent('click', { bubbles: true }));
      await queue;
      if (cube.state.join() !== start) break;
    }
    out.paintTwisty = net.flat.stickers[4].color === paint && cube.state.join() !== start && reachable(cube) === true
      && $('palette').querySelector('[data-color="W"]').hidden; // a Pyraminx has no white
    undo('back');
    await queue;
    out.paintUndo = cube.state.join() === start;
    // The same from the 3D view: a side of a piece clicked there.
    const ci = cube.cubies.findIndex((c) => c.faces.filter((x) => x.color).length === 2);
    const side = cube.cubies[ci].faces.find((x) => x.color);
    const place = netStickerOf(cube, ci, side.normal);
    const same = (a, b) => a.every((v, j) => Math.abs(v - b[j]) < 1e-4);
    for (const c of colorsOf(cube).filter((c) => c !== side.color)) {
      set.paint(c);
      view.onPieceClick(ci, side.normal);
      await queue;
      if (cube.state.join() !== start) break;
    }
    const spot = net.flat.stickers.find((x) => x.slot && same(x.slot, place.slot) && same(x.dir, place.dir));
    out.paint3d = cube.state.join() !== start && reachable(cube) === true && !!spot && spot.color === paint;
    undo('back');
    await queue;
    set.paint(was);
  }
  setPuzzle('void');
  out.void = !$('net').hidden && $('net-svg').querySelectorAll('rect[data-i]').length === 48;
  setView('3d');
  out.closed = $('net').hidden && getComputedStyle($('view3d')).visibility === 'visible';
  return out;
}

// Six drawn pictures of a scrambled mirror cube go the way dropped photos go; the cube built from
// them must be the scrambled one (but for the middle pieces, which a flat drawing says nothing of).
export async function mirrorSelfTest() {
  const truth = new Cube(3, 'mirror').apply(scramble(3, 25).join(' '));
  const thick = (cubie, axis) => {
    const h = [0, 1, 2].find((b) => cubie.m[axis * 3 + b] !== 0);
    return truth.layers[h][cubie.home[h] / 2 + 1];
  };
  const photos = [];
  for (const face of FACES) {
    const axis = (a, b) => [0, 1, 2].find((x) => a[x] !== b[x]);
    const col = axis(faceCell(face, 1, 0, 3), faceCell(face, 1, 2, 3)), row = axis(faceCell(face, 0, 1, 3), faceCell(face, 2, 1, 3));
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 800;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgb(228, 206, 176)';
    ctx.fillRect(0, 0, 800, 800);
    const px = 7, inset = 1.2;
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 3; c++) {
        const pos = faceCell(face, r, c, 3).join(',');
        const cubie = truth.cubies.find((x) => truth.position(x).join(',') === pos);
        const w = thick(cubie, col), h = thick(cubie, row);
        const x = c === 0 ? -9.5 - w : c === 1 ? -9.5 : 9.5, y = r === 0 ? -9.5 - h : r === 1 ? -9.5 : 9.5;
        ctx.fillStyle = 'rgb(34, 30, 28)';
        ctx.fillRect(400 + x * px, 400 + y * px, w * px, h * px);
        ctx.fillStyle = 'rgb(150, 62, 36)';
        ctx.fillRect(400 + (x + inset) * px, 400 + (y + inset) * px, (w - 2 * inset) * px, (h - 2 * inset) * px);
      }
    photos.push({ blob: await new Promise((resolve) => canvas.toBlob(resolve, 'image/png')), face });
  }
  setPuzzle('mirror');
  const built = await mirrorFromPhotos(photos);
  const mine = cube.facelets('face');
  const same = built && truth.facelets('face').every((l, i) => i % 9 === 4 || l === mine[i]);
  const found = built && await solve();
  if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  return { built, same, solved: !!found && cube.isSolved() };
}

// The same with a 2x2 mirror cube, its thin layers as thick as the app draws them.
export async function mirror2SelfTest() {
  const thin = { U: 0.7, D: 1.3, L: 0.75, R: 1.25, B: 0.9, F: 1.1 };
  const truth = new Cube(2, 'mirror2').apply(scramble(2, 14).join(' '));
  const thick = (cubie, axis) => {
    const h = [0, 1, 2].find((b) => cubie.m[axis * 3 + b] !== 0);
    return thin[FACES.find((f) => faceCell(f, 0, 0, 2)[h] === cubie.home[h] && faceCell(f, 1, 1, 2)[h] === cubie.home[h])];
  };
  const photos = [];
  for (const face of FACES) {
    const axis = (a, b) => [0, 1, 2].find((x) => a[x] !== b[x]);
    const col = axis(faceCell(face, 0, 0, 2), faceCell(face, 0, 1, 2)), row = axis(faceCell(face, 0, 0, 2), faceCell(face, 1, 0, 2));
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 800;
    const ctx = canvas.getContext('2d'), px = 220, inset = 0.03;
    ctx.fillStyle = 'rgb(228, 206, 176)';
    ctx.fillRect(0, 0, 800, 800);
    for (let r = 0; r < 2; r++)
      for (let c = 0; c < 2; c++) {
        const pos = faceCell(face, r, c, 2).join(',');
        const cubie = truth.cubies.find((x) => truth.position(x).join(',') === pos);
        const w = thick(cubie, col), h = thick(cubie, row), x = c ? 0 : -w, y = r ? 0 : -h;
        ctx.fillStyle = 'rgb(34, 30, 28)';
        ctx.fillRect(400 + x * px, 400 + y * px, w * px, h * px);
        ctx.fillStyle = 'rgb(150, 62, 36)';
        ctx.fillRect(400 + (x + inset) * px, 400 + (y + inset) * px, (w - 2 * inset) * px, (h - 2 * inset) * px);
      }
    photos.push({ blob: await new Promise((resolve) => canvas.toBlob(resolve, 'image/png')), face });
  }
  setPuzzle('mirror2');
  const built = await mirrorFromPhotos(photos);
  const same = built && cube.facelets('face').join() === truth.facelets('face').join();
  const found = built && await solve();
  if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  return { built, same, solved: !!found && cube.isSolved() };
}

// And with a Mirror Skewb, each side drawn from the puzzle's own model.
// A mixed clock pictured from both sides as the app itself draws it, read back and solved.
export async function clockSelfTest() {
  setPuzzle('clock');
  cube.setState([...new Clock().apply(new Clock().scramble().join(' ')).state.slice(0, 18), 0]);
  view.setCube(cube);
  const truth = cube.state.join(), { renderer, camera, scene } = view, photos = [];
  for (const side of [1, -1]) {
    camera.position.set(0, 0, side * camera.position.length());
    camera.up.set(0, 1, 0);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    const from = renderer.domElement, canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
    canvas.width = from.width;
    canvas.height = from.height;
    ctx.fillStyle = 'rgb(200, 186, 160)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(from, 0, 0);
    photos.push({ blob: await new Promise((resolve) => canvas.toBlob(resolve, 'image/png')), face: '' });
  }
  view.resetCamera();
  setPuzzle('3x3');
  const built = await clockFromPhotos(photos), same = built && cube.state.join() === truth;
  const found = built && await solve();
  if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  return { built, same, solved: !!found && cube.isSolved() };
}

// A mixed Gear Cube, Mixup Cube, Fisher Cube, Ghost Cube and Super Square-1 pictured from all six sides as the app draws them, read back and solved.
export async function solidSelfTest() {
  const out = {};
  for (const [kind, mix] of [['gear', "R3 U F2' L U5"], ['mixup', "M U R' E3 F S' L2 M2"], ['fisher', "R U F2 L' B D2 R'"],
    ['ghost', "R U F2 L' B D2 R'"], ['supersquare1', '(-3,2,1,4) / (-4,0,-3,0) / (-3,4,6,3) / (6,5,-4,6) / (3,1,0,6) /']]) {
    // The graphics card starting afresh (a sleep, a new driver) must not leave the metal black.
    if (kind === 'ghost') {
      const card = view.renderer.domElement, lost = card.getContext('webgl2').getExtension('WEBGL_lose_context');
      const back = new Promise((resolve) => card.addEventListener('webglcontextrestored', resolve, { once: true }));
      lost.loseContext();
      await new Promise((resolve) => setTimeout(resolve, 200));
      lost.restoreContext();
      await back;
    }
    setPuzzle(kind);
    cube.reset().apply(mix);
    view.setCube(cube);
    const photos = [], { renderer, camera, scene } = view, far = camera.position.length();
    for (const [n, up] of [[[0, 0, 1], [0, 1, 0]], [[1, 0, 0], [0, 0, 1]], [[0, 1, 0], [0, 0, -1]], [[-1, 0, 0], [0, 1, 0]], [[0, 0, -1], [1, 0, 0]], [[0, -1, 0], [0, 0, 1]]]) {
      camera.position.set(...n.map((v) => v * far));
      camera.up.set(...up);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      const from = renderer.domElement, canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
      canvas.width = from.width;
      canvas.height = from.height;
      ctx.fillStyle = 'rgb(200, 186, 160)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(from, 0, 0);
      photos.push({ blob: await new Promise((resolve) => canvas.toBlob(resolve, 'image/png')), face: '' });
    }
    camera.up.set(0, 1, 0);
    view.resetCamera();
    setPuzzle('3x3');
    out[kind] = await (SOLID[kind] ? solidFromPhotos : shapeFromPhotos)(photos, kind);
    const found = out[kind] && await solve();
    if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
    out[kind + 'Solved'] = !!found && cube.isSolved();
  }
  return out;
}

export async function mirrorSkewbSelfTest() {
  const model = photoModel('mirrorskewb'), truth = new Twisty('mirrorskewb').apply("UFR UFL' UBL UBR' UFL UFR' UBR UBL");
  const by = (m, v) => [0, 3, 6].map((r) => m[r] * v[0] + m[r + 1] * v[1] + m[r + 2] * v[2]);
  const photos = [];
  // Per side: the axis looked along and those that run to the right and up in the picture.
  for (const [axis, out, right, way, up] of [[0, 1, 2, -1, 1], [0, -1, 2, 1, 1], [1, 1, 0, 1, 2], [1, -1, 0, 1, 2], [2, 1, 0, 1, 1], [2, -1, 0, -1, 1]]) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 900;
    const ctx = canvas.getContext('2d'), rise = axis === 1 ? -out : 1, shapes = [];
    ctx.fillStyle = 'rgb(200, 186, 160)';
    ctx.fillRect(0, 0, 900, 900);
    model.parts.forEach((part, i) => {
      const m = model.group[truth.state[i]];
      for (const f of part.faces) {
        if (by(m, f.normal)[axis] * out < 0.05) continue;
        const depth = by(m, f.mid)[axis] * out, sticker = inset(f.points, f.normal, 0.055);
        shapes.push({ depth, points: f.points.map((p) => by(m, p)), fill: 'rgb(26, 24, 24)' });
        if (sticker) shapes.push({ depth: depth + 1e-4, points: sticker.map((p) => by(m, p)), fill: 'rgb(214, 188, 40)' });
      }
    });
    for (const { points, fill } of shapes.sort((a, b) => a.depth - b.depth)) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      for (const p of points) ctx.lineTo(450 + 125 * way * p[right], 450 - 125 * rise * p[up]);
      ctx.fill();
    }
    photos.push({ blob: await new Promise((resolve) => canvas.toBlob(resolve, 'image/png')), face: '' });
  }
  setPuzzle('mirrorskewb');
  const built = await mirrorFromPhotos(photos);
  const same = built && model.group.some((_, h) => cube.state.every((r, i) => model.mul[h][r] === truth.state[i]));
  const found = built && await solve();
  if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  return { built, same, solved: !!found && cube.isSolved() };
}

// Six drawn pictures of a scrambled 3x3, each turned as it happened to be held and lit a little
// differently, go the way dropped photos go, with no AI at hand. The cube built must be the
// scrambled one; unmarked and in another order it must still be a cube that solves; writing gets
// the list of what can be written; and a reading with two squares wrong must be set right by
// clicking them. Then a 4x4 and a 2x2 the same way: the size is seen in the pictures, and the 4x4,
// known by its colours alone, is solved.
export let shotPhotos = [];
const pickKind = (name) => {
  $('photo-kind').value = name;
  $('photo-kind').dispatchEvent(new Event('change'));
};
// Presses the button under the last message that reads the photos as the puzzle name; true when it was there.
async function readAs(name) {
  const last = $('messages').lastElementChild;
  const button = [...last.querySelectorAll(':scope > button')].find((b) => b.textContent === t('{name} olarak oku', { name }));
  if (!button) return false;
  const said = $('messages').children.length;
  button.click();
  await new Promise((resolve) => setTimeout(resolve, 50));
  for (let k = 0; k < 1200 && (busy || $('messages').children.length < said + 2); k++) await new Promise((resolve) => setTimeout(resolve, 50));
  return true;
}
export async function colorSelfTest() {
  const truth = new Cube(3).apply(scramble(3, 25).join(' ')).facelets();
  const shown = (f, turns, colors = truth) => rotateFace(colors.slice(f * colors.length / 6, (f + 1) * colors.length / 6), Math.sqrt(colors.length / 6), turns);
  const add = async (f, turns, light, face, colors = truth) => {
    const n = Math.sqrt(colors.length / 6), pitch = 420 / n, side = Math.round(pitch * 128 / 140);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 600;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgb(228, 206, 176)';
    ctx.fillRect(0, 0, 600, 600);
    ctx.fillStyle = 'rgb(34, 30, 28)';
    ctx.fillRect(84, 84, 432, 432);
    shown(f, turns, colors).forEach((letter, i) => {
      const hex = COLOR_HEX[letter];
      ctx.fillStyle = 'rgb(' + [hex >> 16, (hex >> 8) & 255, hex & 255].map((v) => Math.round(v * light)).join(', ') + ')';
      ctx.fillRect(96 + Math.round(pitch * (i % n)), 96 + Math.round(pitch * Math.floor(i / n)), side, side);
    });
    // Light as a room gives it, different in every photo: the edge of a shadow running across
    // the face, and a pale glare lying on it.
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.moveTo(0, 150 + 60 * f);
    ctx.lineTo(600, 40 + 60 * f);
    ctx.lineTo(600, 600);
    ctx.lineTo(0, 600);
    ctx.fill();
    const glare = ctx.createRadialGradient(180 + 50 * f, 420 - 40 * f, 0, 180 + 50 * f, 420 - 40 * f, 170);
    glare.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
    glare.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glare;
    ctx.fillRect(0, 0, 600, 600);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    pending.push({ blob, url: URL.createObjectURL(blob), face });
  };
  const real = settings;
  showChoice({ ...settings, cli: '' });
  const out = { bar: !$('offline').hidden && $('off-build').disabled };
  setPuzzle('2x2');
  for (let f = 0; f < 6; f++) await add(f, (f * 3 + 1) % 4, 0.78 + 0.04 * f, FACES[f]);
  renderTray();
  out.counted = !$('off-build').disabled && $('off-note').textContent.includes('6/6');
  shotPhotos = pending.map((p) => p.blob);
  // The box names the puzzle on screen. The photos plainly show a 3x3: it is only offered, and the 2x2
  // on screen stays as it is; taken, it is read from the same photos.
  out.box = !$('photo-kind-row').hidden && $('photo-kind').value === '2x2';
  const kept = stateKey();
  await send();
  out.strict = puzzle === '2x2' && stateKey() === kept;
  out.offered = await readAs('3x3');
  out.offeredBuilt = puzzle === '3x3' && $('photo-kind').value === '3x3' && cube.facelets().join('') === truth.join('');
  // Four faces are wanted and six photos wait: pressed twice, the button does not double them.
  pickKind('pyraminx');
  const again = $('messages').lastElementChild.querySelector(':scope > button');
  for (let k = 0; k < 2 && again; k++) {
    const said = $('messages').children.length;
    again.click();
    for (let i = 0; i < 1200 && (busy || $('messages').children.length === said); i++) await new Promise((resolve) => setTimeout(resolve, 50));
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  out.once = !!again && puzzle === 'pyraminx' && pending.length === 6;
  // Photos waiting are read afresh as the next puzzle.
  pending.forEach((p) => { p.grid = { ok: false }; });
  pickKind('picture');
  out.afresh = pending.length === 6 && pending.every((p) => !p.grid);
  pending.splice(0, pending.length);
  renderTray();
  pickKind('4x4');
  const picked = puzzle === '4x4';
  pickKind('3x3');
  out.again = picked && puzzle === '3x3' && cube.isSolved() && await readAs('3x3');
  out.marked = puzzle === '3x3' && cube.facelets().join('') === truth.join('');
  const photos = colorSet;

  for (const f of [3, 5, 0, 4, 2, 1]) await add(f, (f + 2) % 4, 0.98 - 0.03 * f, '');
  await send();
  out.unmarked = !cube.isSolved() && isValid(cube.facelets(), 3);
  const found = await solve();
  if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  out.solved = !!found && cube.isSolved();

  // With no AI there is no text box: what stands in it is not sent, and the menu does the work.
  let said = $('messages').children.length;
  $('input').value = 'merhaba';
  await send();
  $('input').value = '';
  out.noWriting = $('composer').hidden && $('messages').children.length === said;
  out.menu = !$('off-ways') && !$('off-scramble') && !$('off-reset');
  $('reset').click();
  await queue;
  const reset = cube.isSolved();
  $('scramble').click();
  await queue;
  const mixed = stateKey();
  await undo('back');
  const back = cube.isSolved();
  await undo('ahead');
  const ahead = stateKey() === mixed;
  const was = cube;
  setPuzzle('4x4');
  await undo('back');
  out.undo = reset && back && ahead && cube === was && stateKey() === mixed && !$('redo').disabled;

  const wrong = FACES.map((_face, f) => shown(f, (f * 3 + 1) % 4));
  const from = wrong[0][0];
  const p = wrong.findIndex((face, f) => f > 0 && face.some((l, i) => i !== 4 && l !== from));
  const i = wrong[p].findIndex((l, k) => k !== 4 && l !== from), to = wrong[p][i];
  wrong[0][0] = to;
  wrong[p][i] = from;
  const built = !!photos && await cubeFromColors(photos, wrong);
  const grids = $('messages').lastElementChild.querySelectorAll('.reads .face');
  const click = (cell, want) => { for (let k = 0; k < 6 && cell.title !== t(COLOR_NAME[want]); k++) cell.click(); };
  if (grids.length === 6) {
    click(grids[0].children[0], from);
    click(grids[p].children[i], to);
    said = $('messages').children.length;
    $('messages').lastElementChild.querySelector(':scope > button').click();
    for (let k = 0; k < 100 && $('messages').children.length === said; k++) await new Promise((resolve) => setTimeout(resolve, 50));
  }
  out.fixed = built === false && grids.length === 6 && cube.facelets().join('') === truth.join('');

  const big = new Cube(4).apply(scramble(4).join(' ')).facelets();
  for (let f = 0; f < 6; f++) await add(f, (f * 3 + 1) % 4, 0.78 + 0.04 * f, FACES[f], big);
  pickKind('4x4');
  await send();
  out.four = puzzle === '4x4' && cube.facelets().join('') === big.join('');
  const way = out.four && await solve();
  if (way) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  out.fourSolved = !!way && cube.isSolved();
  // The biggest cube there is: its six photos, 25 pixels a sticker, read whole.
  const huge = new Cube(15).apply(scramble(15).join(' ')).facelets();
  setPuzzle('15x15');
  for (let f = 0; f < 6; f++) await add(f, (f * 3 + 1) % 4, 0.78 + 0.04 * f, FACES[f], huge);
  await send();
  out.fifteen = puzzle === '15x15' && cube.facelets().join('') === huge.join('');
  const small = new Cube(2).apply(scramble(2).join(' ')).facelets();
  for (const f of [0, 4, 2, 5, 1, 3]) await add(f, (f + 1) % 4, 0.98 - 0.03 * f, '', small);
  pickKind('2x2');
  await send();
  out.two = puzzle === '2x2' && !cube.isSolved() && isValid(cube.facelets(), 2);
  // A 2x2 whose six faces fit two cubes: the one that was not built first is a press away.
  const twin = new Cube(2).apply("R' B2 F2 D' U2 L' B F R' F' D2").facelets();
  for (const f of [0, 4, 2, 5, 1, 3]) await add(f, f ? (f + 1) % 4 : 0, 0.98 - 0.03 * f, '', twin);
  await send();
  const first = cube.facelets().join(''), other = $('messages').lastElementChild.querySelector(':scope > button');
  if (other) other.click();
  out.twoOther = !!other && first !== twin.join('') && isValid(first.split(''), 2) && cube.facelets().join('') === twin.join('');
  // The choice made in Settings: saved as no tool and read back so, the tools found still listed,
  // then the tool chosen before is saved again.
  const tool = real.cli || (real.clis[0] && real.clis[0].id);
  if (tool) {
    if (!real.cli) showChoice(await rcs.setSettings({ cli: tool, model: '', effort: '' }));
    const had = settings;
    showChoice({ ...had, cli: '' });
    fillSettings();
    const offered = $('set-offline').checked && $('set-cli').options.length === real.clis.length && $('set-model').disabled
      && $('model-label').hidden && $('cli-label').hidden;
    const off = await rcs.setSettings({ cli: 'none', model: '', effort: '' });
    const kept = await rcs.getSettings();
    const back = await rcs.setSettings({ cli: tool, model: had.model, effort: had.effort });
    out.switched = offered && off.cli === '' && kept.cli === '' && kept.clis.length === real.clis.length
      && back.cli === tool && back.model === had.model && back.effort === had.effort;
  }
  showChoice(real);
  return out;
}

// Pictures handed to the check from a folder are dropped into the chat and sent as a user would,
// the mirror cube open. They are then put into the tray once more, marked, for the screenshot.
export async function droppedTest(list) {
  setPuzzle('mirror');
  const files = list.map((p) => new File([Uint8Array.from(atob(p.data), (ch) => ch.charCodeAt(0))], p.name, { type: p.type }));
  await addFiles(files);
  const waiting = pending.length;
  await send();
  await readAs('3x3'); // a plain cube's photos: offered, as the mirror cube was chosen
  const out = { waiting, said: $('messages').lastElementChild.textContent, kind: cube.kind, layers: cube.layers, letters: cube.facelets('face').join('') };
  out.built = !cube.isSolved();
  // A cube read from photos is drawn in the colours they show: the swatches carry them too.
  out.shown = colorsShown() && Object.fromEntries('WYROGB'.split('').map((c) => [c, cssOf(c)]));
  // One photo taken again and marked goes in the place of the one that has its face: the same
  // picture once more must give the same cube.
  if (mirrorSet) {
    const face = mirrorSet[2].face, said = $('messages').children.length;
    await addFiles([files[2]]);
    pending[0].face = face;
    await send();
    out.again = $('messages').children.length === said + 2 && mirrorSet[2].face === face && !!mirrorSet[2].found
      && lastPhotos.length === 6 && cube.facelets('face').join('') === out.letters;
  }
  out.moves = out.built && await solve() ? solution.moves.length : 0;
  await addFiles(files);
  pending.forEach((p, i) => { p.face = FACES[i % 6]; });
  renderTray();
  return out;
}

// A Sudoku cube mixed, each face drawn as a photo taken straight on would show it, the photos in
// another order than the faces and all but the first turned: read back, every square of the cube
// built shows what the same square of the mixed cube showed (off: squares that do not, worst: how
// alike the least alike square is, 0..1; exact: squares that are the same tile of the same face).
export async function sudokuSelfTest() {
  setPuzzle('sudoku');
  for (const m of ['R', 'U', "F'", 'L2', 'D', "B'", 'R2', "U'", 'F', 'L']) turn(m, 0);
  await queue;
  const before = stickersNow(cube), pics = cube.pictures;
  const canvasOf = (pic) => {
    const c = document.createElement('canvas');
    c.width = pic.width;
    c.height = pic.height;
    c.getContext('2d').putImageData(new ImageData(pic.data, pic.width, pic.height), 0, 0);
    return c;
  };
  // What each square shows: the middle of its ninth of its face, turned as it lies, 24 × 24 points of ink.
  const lookOf = (c) => {
    const whole = c.pictures.map(canvasOf), w = c.pictures[0].width / 3;
    const small = document.createElement('canvas');
    small.width = small.height = 24;
    const g = small.getContext('2d', { willReadFrequently: true });
    return stickersNow(c).map((s) => {
      g.save();
      g.translate(12, 12);
      g.rotate(s.turn * Math.PI / 2);
      g.drawImage(whole[FACES.indexOf(s.face)], (s.cell % 3 + 0.12) * w, (Math.floor(s.cell / 3) + 0.12) * w, w * 0.76, w * 0.76, -12, -12, 24, 24);
      g.restore();
      const d = g.getImageData(0, 0, 24, 24).data;
      return Float32Array.from({ length: 576 }, (_, i) => 255 - d[i * 4 + 1]);
    });
  };
  const alike = (a, b) => {
    let ab = 0, aa = 0, bb = 0;
    for (let i = 0; i < a.length; i++) { ab += a[i] * b[i]; aa += a[i] * a[i]; bb += b[i] * b[i]; }
    return ab / (Math.sqrt(aa * bb) || 1);
  };
  const was = lookOf(cube), whole = pics.map(canvasOf), w = pics[0].width / 3;
  const photos = [];
  for (const [n, f] of ['F', 'R', 'D', 'U', 'B', 'L'].entries()) {
    const c = document.createElement('canvas');
    c.width = c.height = 380;
    const g = c.getContext('2d');
    g.fillStyle = '#8a8f96';
    g.fillRect(0, 0, 380, 380);
    g.translate(190, 190);
    g.rotate([0, 1, 2, 3, 1, 2][n] * Math.PI / 2);
    g.translate(-190, -190);
    g.fillStyle = '#111';
    g.fillRect(34, 34, 312, 312);
    for (let j = 0; j < 9; j++) {
      const s = before[FACES.indexOf(f) * 9 + j];
      g.save();
      g.translate(40 + (j % 3) * 102 + 48, 40 + Math.floor(j / 3) * 102 + 48);
      g.rotate(s.turn * Math.PI / 2);
      g.drawImage(whole[FACES.indexOf(s.face)], (s.cell % 3) * w, Math.floor(s.cell / 3) * w, w, w, -48, -48, 96, 96);
      g.restore();
    }
    photos.push({ blob: await new Promise((resolve) => c.toBlob(resolve, 'image/png')), solved: false });
  }
  const started = Date.now();
  const built = await sudokuFromPhotos(photos);
  const out = { built, off: -1, worst: 0, exact: 0, ms: Date.now() - started, ownPictures: cube.pictures !== pics, note: lastNote };
  if (!built) return out;
  const now = lookOf(cube), after = stickersNow(cube);
  out.worst = 1;
  out.off = now.filter((look, i) => {
    const own = alike(look, was[i]);
    out.worst = Math.min(out.worst, own);
    return was.some((other) => alike(look, other) > own + 0.02);
  }).length;
  out.exact = before.filter((s, i) => s.face === after[i].face && s.cell === after[i].cell && s.turn === after[i].turn).length;
  return out;
}
