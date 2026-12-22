// The built-in check, the part for a cube built from fewer photos than it has faces: drawn photos of
// a corner and of single faces go the way dropped photos go.
import { Cube, FACES, scramble, faceCell } from '../core/cube.js';
import { isValid } from '../core/validate.js';
import { countMarks, marksNow } from '../core/marks.js';
import { rehold } from '../core/few.js';
import { COLOR_HEX } from './view3d.js';
import { $, puzzle, cube, solution, set, queue } from './state.js';
import { setPuzzle, setView } from './stage.js';
import { undo, turn } from './moves.js';
import { solve, stepForward } from './solve.js';
import { pending, send } from './chat.js';
import { renderTray } from './tray.js';
import { settings, showChoice } from './settings.js';
import { guessWarning } from './guess.js';

const SIDE = 600;
const NORMAL = { U: [1, 1], R: [0, 1], F: [2, 1], D: [1, -1], L: [0, -1], B: [2, -1] }; // the axis a face looks along, and which way
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (v) => v.map((x) => x / Math.hypot(...v));
const css = (letter, light) => {
  const hex = COLOR_HEX[letter];
  return 'rgb(' + [hex >> 16, (hex >> 8) & 255, hex & 255].map((v) => Math.round(v * light)).join(', ') + ')';
};

async function drawn(draw) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIDE;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgb(122, 118, 112)';
  ctx.fillRect(0, 0, SIDE, SIDE);
  draw(ctx);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  pending.push({ blob, url: URL.createObjectURL(blob), face: '' });
}

// The three faces at one corner, seen from outside it. way: 1 for the corner of U, R and F, -1 for the
// one opposite.
const corner = (colors, n, way) => drawn((ctx) => {
  const from = unit([1, 1.05, 1.1].map((v) => v * way)), eye = from.map((v) => v * 6.8 * n), ahead = from.map((v) => -v);
  const right = unit(cross(ahead, [0, 1, 0])), up = cross(right, ahead), zoom = 0.27 * SIDE * 3.4;
  const spot = (p) => {
    const d = p.map((v, k) => v - eye[k]), dot = (a) => a[0] * d[0] + a[1] * d[1] + a[2] * d[2], z = dot(ahead);
    return [SIDE / 2 + zoom * dot(right) / z, SIDE / 2 - zoom * dot(up) / z];
  };
  const patch = (axis, at, middle, half, fill) => {
    const [a, b] = [0, 1, 2].filter((k) => k !== axis);
    ctx.fillStyle = fill;
    ctx.beginPath();
    for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const p = [0, 0, 0];
      p[axis] = at;
      p[a] = middle[a] + u * half;
      p[b] = middle[b] + v * half;
      ctx.lineTo(...spot(p));
    }
    ctx.fill();
  };
  (way > 0 ? ['U', 'R', 'F'] : ['D', 'L', 'B']).forEach((f, k) => {
    const [axis, side] = NORMAL[f];
    patch(axis, side * n, [0, 0, 0], n, 'rgb(20, 20, 22)');
    for (let i = 0; i < n * n; i++) patch(axis, side * n, faceCell(f, Math.floor(i / n), i % n, n), 0.84, css(colors[FACES.indexOf(f) * n * n + i], [1, 0.62, 0.8][k]));
  });
});

const face = (colors, n, f) => drawn((ctx) => {
  const pitch = 420 / n;
  ctx.fillStyle = 'rgb(20, 20, 22)';
  ctx.fillRect(84, 84, 432, 432);
  for (let i = 0; i < n * n; i++) {
    ctx.fillStyle = css(colors[f * n * n + i], 0.95 - 0.05 * f);
    ctx.fillRect(96 + pitch * (i % n), 96 + pitch * Math.floor(i / n), pitch * 0.9, pitch * 0.9);
  }
});

const said = () => $('messages').lastElementChild;
const buttons = () => said().querySelectorAll(':scope > button').length;
const go = async () => { renderTray(); await send(); await queue; };
const same = (a, b, n) => Array.from({ length: 24 }, (_v, k) => rehold(a, n, k).join('')).includes(b.join(''));

export async function fewSelfTest() {
  const real = settings, out = {}, truth = new Cube(3).apply(scramble(3, 25).join(' ')).facelets();
  showChoice({ ...settings, cli: '' });
  setView('both'); // squares are clicked on the net
  setPuzzle('3x3');

  // One corner: half the squares are seen, the others are a guess and say so.
  await corner(truth, 3, 1);
  await go();
  let marks = countMarks(cube);
  out.corner = isValid(cube.facelets(), 3) && marks.guess === 27 && !$('guess-note').hidden;
  out.warned = said().textContent.includes('tahmin ⚠') && !said().textContent.includes('✔') && buttons() > 0;
  // Clicked with the colour it has, a guessed square is known; undo makes it a guess again.
  const at = marksNow(cube).indexOf('guess'), colors = cube.facelets();
  set.paint(colors[at]);
  $('net-svg').querySelector('rect[data-i="' + at + '"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await queue;
  out.confirmed = countMarks(cube).guess === 26 && cube.facelets().join('') === colors.join('') && buttons() === 1;
  await undo('back');
  out.undone = countMarks(cube).guess === 27;
  turn('R');
  await queue;
  out.turned = countMarks(cube).guess === 27;
  const found = await solve();
  out.repeated = !!found && !!guessWarning();
  if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  out.solved = !!found && cube.isSolved();
  $('reset').click();
  await queue;
  out.cleared = !countMarks(cube).guess && $('guess-note').hidden;

  // Two opposite corners: the cube itself, whichever way it is held.
  await corner(truth, 3, 1);
  await corner(truth, 3, -1);
  await go();
  out.opposite = !countMarks(cube).guess && same(truth, cube.facelets(), 3);

  // The opposite corner read wrong at first: taken again, it still goes with the photo before it. The
  // reading stays with the cube when the chat forgets what it read in the photo.
  setPuzzle('3x3');
  await corner(truth, 3, 1);
  const first = pending[0];
  await go();
  first.few = null;
  const wrong = [...truth];
  wrong[27] = truth.find((c) => c !== truth[27] && c !== truth[31] && c !== truth[35]);
  await corner(wrong, 3, -1);
  await go();
  out.misread = countMarks(cube).guess > 0 || said().querySelectorAll('button').length > 0;
  await corner(truth, 3, -1);
  await go();
  out.retaken = !countMarks(cube).guess && same(truth, cube.facelets(), 3);

  setPuzzle('3x3');
  for (const f of [0, 1, 2]) await face(truth, 3, f);
  await go();
  marks = countMarks(cube);
  out.faces = marks.guess === 27 && isValid(cube.facelets(), 3);

  // Nothing to read in it: the cube on screen stays, and nothing is claimed.
  const before = cube.facelets().join('');
  await drawn(() => {});
  await go();
  out.unreadable = cube.facelets().join('') === before && !said().textContent.includes('tahmin ⚠') && pending.length === 1;
  pending.splice(0, pending.length); // it waits in the tray, to be tried as another puzzle

  // A bigger cube still needs all its faces: the photos wait.
  setPuzzle('4x4');
  for (const f of [0, 1, 2]) await face(new Cube(4).facelets(), 4, f);
  await go();
  out.bigger = pending.length === 3 && puzzle === '4x4' && cube.isSolved();
  pending.splice(0, pending.length);
  renderTray();
  setPuzzle('3x3');
  showChoice(real);
  return out;
}
