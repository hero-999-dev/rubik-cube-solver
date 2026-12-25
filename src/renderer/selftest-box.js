// The built-in check, the part for the boxes (core/layout.js BOXES): the faces of a mixed one, drawn
// one photo each, go the way dropped photos go.
import { Twisty } from '../core/twisty.js';
import { photoModel } from '../core/layout.js';
import { edgeFlips } from '../core/edge-flip.js';
import { COLOR_HEX } from './view3d.js';
import { $, view, puzzle, cube, solution, queue } from './state.js';
import { setPuzzle } from './stage.js';
import { solve, stepForward, closeSolution } from './solve.js';
import { pending, send } from './chat.js';
import { renderTray } from './tray.js';
import { settings, showChoice } from './settings.js';
import { t } from './i18n.js';

const SIDE = 600;
const carry = (m, v) => [0, 3, 6].map((i) => m[i] * v[0] + m[i + 1] * v[1] + m[i + 2] * v[2]);
const key = (v) => v.map((x) => Math.round(x * 100) + 0).join(',');

// Every sticker's place and colour, the whole puzzle turned by h.
const stuck = (model, rs, h = 0) => new Map(model.parts.flatMap((p, j) => p.faces.map((f) => [key(carry(model.group[model.mul[h][rs[j]]], f.mid)), f.color])));
const look = (model, rs, h) => [...stuck(model, rs, h)].map((x) => x.join('')).sort().join('|');
const same = (model, a, b) => model.group.some((_g, h) => look(model, a, h) === look(model, b, 0));

// A photo straight at one face, turned by so many quarters.
async function drawn(model, rs, plane, quarters, light) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIDE;
  const ctx = canvas.getContext('2d'), colors = stuck(model, rs), { slots } = model.planes[plane];
  const zoom = 210 / Math.max(...slots.flatMap((s) => s.poly.flat().map(Math.abs)));
  ctx.fillStyle = 'rgb(122, 118, 112)';
  ctx.fillRect(0, 0, SIDE, SIDE);
  ctx.translate(SIDE / 2, SIDE / 2);
  ctx.rotate((quarters * Math.PI) / 2 + 0.05);
  const [w, h] = [0, 1].map((i) => Math.max(...slots.flatMap((s) => s.poly.map((q) => Math.abs(q[i])))) * zoom + 10);
  ctx.fillStyle = 'rgb(20, 20, 22)';
  ctx.fillRect(-w, -h, 2 * w, 2 * h);
  for (const s of slots) {
    const hex = COLOR_HEX[colors.get(key(s.mid))];
    ctx.fillStyle = 'rgb(' + [hex >> 16, (hex >> 8) & 255, hex & 255].map((v) => Math.round(v * light)).join(', ') + ')';
    ctx.beginPath();
    for (const q of s.poly) ctx.lineTo(q[0] * zoom, q[1] * zoom);
    ctx.fill();
  }
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  pending.push({ blob, url: URL.createObjectURL(blob), face: '' });
}

export async function boxSelfTest() {
  const real = settings, out = {};
  showChoice({ ...settings, cli: '' });
  for (const [kind, faces] of [['domino', ['2x3', '3x3']], ['cuboid334', ['3x3', '3x4']], ['cuboid344', ['3x4', '4x4']], ['cuboid355', ['3x5', '5x5']]]) {
    const model = photoModel(kind), p = new Twisty(kind);
    p.apply(p.scramble().join(' '));
    const truth = [...p.state];
    setPuzzle(kind);
    // The 3x3x4 and the 3x5x5 from photos turned any way, the other two with the top up.
    for (const i of [3, 0, 5, 1, 4, 2]) await drawn(model, truth, i, kind === 'cuboid334' || kind === 'cuboid355' ? i % 4 : 0, 0.95 - 0.04 * i);
    renderTray();
    out[kind + 'Faces'] = faces.every((size) => $('off-note').textContent.replaceAll('×', 'x').includes(size));
    await send();
    await queue;
    // The puzzle in the photos is the one built, or one of those the button shows in turn; more than
    // one that fits is never said to be certain.
    const said = () => $('messages').lastElementChild, next = () => said().querySelector(':scope > button');
    const label = next()?.textContent || '', count = Number(/(\d+)\)$/.exec(label)?.[1] || 1);
    out[kind + 'Said'] = said().textContent.includes(count > 1 ? t('3D model bulmacana benzemiyorsa «Öbür okuma»ya bas.') : '✔') && !(count > 1 && said().textContent.includes('✔'));
    let found = puzzle === kind && same(model, cube.state, truth);
    for (let i = 1; i < count && !found; i++) {
      next().click();
      found = same(model, cube.state, truth);
    }
    out[kind] = found && !pending.length;
    const way = await solve();
    if (way) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
    out[kind + 'Solved'] = !!way && cube.isSolved();
    pending.splice(0, pending.length);
  }

  // A photo of one face twice and one face missing: nothing is claimed to be certain.
  setPuzzle('cuboid344');
  const model = photoModel('cuboid344'), p = new Twisty('cuboid344');
  p.apply(p.scramble().join(' '));
  const wide = model.classes.find((c) => c.planes.length === 2).planes;
  for (const i of model.planes.keys()) await drawn(model, p.state, i === wide[1] ? wide[0] : i, 0, 0.9);
  renderTray();
  await send();
  await queue;
  out.twice = !$('messages').lastElementChild.textContent.includes('✔');
  pending.splice(0, pending.length);
  renderTray();

  // Middle edges that stand flipped: «Çöz» puts them right with quarter turns, then solves the rest.
  setPuzzle('cuboid355');
  const long = photoModel('cuboid355'), flipped = [...cube.state];
  const edge = long.parts.findIndex((q) => q.faces.length === 2 && q.faces.every((f) => f.mid[0] === 0 && f.normal[0] === 0));
  flipped[edge] = [...long.group.keys()].find((g) => {
    if (!g) return false;
    const c = new Twisty('cuboid355').setState(cube.state.map((r, i) => (i === edge ? g : r)));
    return (edgeFlips('cuboid355', c.state) || {}).count === 1;
  });
  cube.setState(flipped);
  for (const move of ['R', 'U2', "L'"]) cube.apply(move);
  view.sync();
  const stood = cube.state.join();
  out.flipTold = await solve() && solution.stages[0].count === 12;
  // Closed half way it stays out of shape, as the one in hand does, and is solved from there.
  for (let i = 0; i < 5; i++) stepForward(0);
  await queue;
  out.flipBent = cube.bent;
  const half = cube.state.join();
  closeSolution();
  await queue;
  out.flipBack = cube.bent && cube.state.join() === half && half !== stood && await solve() && solution.stages[0].label === 'Şekil';
  if (solution) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  out.flipSolved = !!solution && cube.isSolved();
  setPuzzle('3x3');
  showChoice(real);
  return out;
}
