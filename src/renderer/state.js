// What the modules of the window share: the puzzle on screen and what is being done with it, the two
// views of it, the names shown for puzzles, colours and faces. A module reads these names as they are
// (an import follows the value); to change one it calls set.<name>(value), at the end of this file.
import { SHAPES } from '../core/shapes.js';
import { TWISTY } from '../core/twisty.js';
import { CLOCK } from '../core/clock.js';
import { GEAR } from '../core/gear.js';
import { MIXUP } from '../core/mixup.js';
import { CubeView } from './view3d.js';
import { NetView } from './net.js';
import { setLang, translatePage } from './i18n.js';
import { BOXES } from '../core/layout.js';

export const rcs = window.rcs;
export const $ = (id) => document.getElementById(id);
// The language is the one chosen in the settings; until one is chosen the page
// in the browser speaks English (rcs.js marks it), the desktop app Turkish.
setLang(localStorage.getItem('lang') || (document.documentElement.classList.contains('web') ? 'en' : 'tr'));
// Dark or light, as last chosen in Settings; dark when nothing was chosen.
// Dark, warm light, and white (the first light theme).
export const THEMES = ['dark', 'light', 'white'];
export const setTheme = (theme) => { document.documentElement.dataset.theme = THEMES.includes(theme) ? theme : 'dark'; };
// The colours a puzzle has on its poster and in the window, by its place in the list: under white
// letters, on black, under black letters.
const TONES = [['#0b7a55', '#34d399', '#8fe3c0'], ['#1f4fd8', '#6f9bff', '#ffd23f'], ['#7a3fd1', '#b794ff', '#cdb8ff'], ['#b3246b', '#ff7ab6', '#ffb3d1'],
  ['#0a7285', '#3fd0e6', '#9be4ef'], ['#a34a00', '#ffb347', '#ffc98a'], ['#4a47c9', '#9d9bff', '#bcd0ff'], ['#c8340f', '#ff8a3d', '#ff9e80']];
export const tonesOf = (name) => TONES[Math.max(0, PUZZLES.indexOf(name)) % TONES.length];
export function showTones(name) {
  tonesOf(name).forEach((color, i) => document.documentElement.style.setProperty(['--tone', '--tone-night', '--tone-pale'][i], color));
}
setTheme(localStorage.getItem('theme'));
translatePage(document);
// The puzzles in the order of the list at the top left, those that are alike under one heading.
export const PUZZLE_GROUPS = [
  // The WCA's events first (as the shops list them), then the families. An event that gives a family
  // its name stands at the head of that family too.
  ['WCA', ['2x2', '3x3', '4x4', '5x5', '6x6', '7x7', 'megaminx', 'pyraminx', 'skewb', 'square1', 'clock']],
  ['NxN küpler', ['8x8', '9x9', '10x10', '11x11', '12x12', '13x13', '14x14', '15x15', '16x16', '17x17', '18x18', '19x19', '20x20', '21x21']],
  ['3x3 türleri', ['void', 'super', 'picture', 'sudoku', 'bicube', 'fused', 'bigblock', 'alcatraz', 'gear', 'mixup']],
  ['Ayna küpler', ['mirror2', 'mirror', 'mirror4', 'mirror5', 'mirror6', 'mirror7', 'mirrorskewb', 'mirrorpyra']],
  ['Şekil modları', ['fisher', 'fisher4', 'windmill', 'ghost', 'axis', 'morphix', 'morphix4', 'morphix5', 'pyramorphix', 'octa', 'barrel', 'dodeca2']],
  ['Küboidler', ['cuboid123', 'floppy', 'tower', 'cuboid224', 'domino', 'cuboid234', 'cuboid334', 'cuboid344', 'cuboid355', 'cuboid445']],
  ['Pyraminx ailesi', ['pyraminx', 'minipyraminx', 'tetraminx', 'pyraminxduo', 'masterpyraminx', 'professorpyraminx', 'pyraminx6', 'jing']],
  ['Skewb ailesi', ['skewb', 'masterskewb', 'diamond', 'ultimate']],
  ['Köşeden dönenler', ['dino', 'dino4', 'redi', 'rex', 'ivy', 'fadi', 'fto', 'helicopter', 'curvycopter']],
  ['Megaminx ailesi', ['megaminx', 'kilominx', 'gigaminx', 'teraminx', 'petaminx', 'masterkilominx', 'redidodeca', 'crystal', 'pentultimate', 'starminx1', 'starminx2']],
  ['Square-1 ailesi', ['square1', 'square0', 'square2', 'supersquare1']],
];
// A puzzle no heading names yet goes under the last one, so that none is ever missing from the list.
{
  const named = new Set(PUZZLE_GROUPS.flatMap(([, list]) => list));
  PUZZLE_GROUPS[PUZZLE_GROUPS.length - 1][1].push(...[...Object.keys(SHAPES), ...Object.keys(TWISTY)].filter((k) => !named.has(k)));
}
export const PUZZLES = [...new Set(PUZZLE_GROUPS.flatMap(([, list]) => list))]; // each one once, where it comes first
// The little pictures of them in puzzles.webp (tools/pictures.js): this many pixels each, this many in a row.
export const PICTURE = { side: 112, across: 10 };
// Built from photos of two opposite corners; the far corner of each has a picture too, after all the others.
// Whether the photo guide was set to one photo per face instead of two corners.
export const guideWay = { faces: false };
export const CORNER_SHOTS = ['2x2', '3x3', '4x4', '5x5', 'skewb', ...BOXES];
export const PUZZLE_LABEL = { mirror: 'Mirror 3x3', void: 'Void', super: 'Süper 3x3', picture: 'Resimli küp', sudoku: 'Sudoku küpü', clock: CLOCK.label, gear: GEAR.label, mixup: MIXUP.label };
for (const [name, shape] of Object.entries({ ...SHAPES, ...TWISTY })) PUZZLE_LABEL[name] = shape.label;
// Kinds of 3x3 other than the plain one; shapes bring their own size.
// A picture cube is a super cube that shows pictures (cube.pictures) in place of colours and arrows.
// A Sudoku cube is one too: its pictures are its digits.
export const KIND = { mirror: 'mirror', void: 'void', super: 'super', picture: 'super', sudoku: 'super' };
// The puzzles whose faces come from photos of the user's own cube.
export const photoFaced = () => puzzle === 'picture' || puzzle === 'sudoku';
// Puzzles whose centre pieces show which way they are turned.
// A bigger mirror cube is not one of them: its centres of one face look alike and may change places.
export const twisted = () => (cube.n === 3 && cube.kind === 'super') || (!!SHAPES[cube.kind] && !(SHAPES[cube.kind].metal && cube.n > 3));
export { COLOR_NAME, PAINT_NAME } from './names.js';
export const FACE_NAME = { U: 'Üst', D: 'Alt', R: 'Sağ', L: 'Sol', F: 'Ön', B: 'Arka' };
export const FACE_FROM = { U: 'Üstten', D: 'Alttan', R: 'Sağdan', L: 'Soldan', F: 'Önden', B: 'Arkadan' };
export const FACE_ACC = { U: 'Üst yüzü', D: 'Alt yüzü', R: 'Sağ yüzü', L: 'Sol yüzü', F: 'Ön yüzü', B: 'Arka yüzü' };

export const view = new CubeView($('view3d'));
export const net = new NetView($('net-svg'));
export let puzzle = '3x3';
export let cube = null;
export let solution = null; // { moves, stages, at, start } — at = how many moves are already on the cube; start: share.js
export let playing = false;
export let paint = null;
export let queue = Promise.resolve();
export let lastNote = '';
export let testing = false; // the self-test is running: the user's own keys and clicks are left out
export let shown = ['net', 'both'].includes(localStorage.getItem('view')) ? localStorage.getItem('view') : '3d'; // what the stage shows
export let picked = null; // mirror cube laid flat: the facelet clicked first, whose piece is the chosen one; on a larger one the side (sideKey in core/marks.js)
export let timer = null; // the speedcubing timer (timer.js); while it is open the stage shows its scrambled puzzle
export let learn = null; // the lessons (learn.js); while one is open the stage shows the lesson's puzzle

// The state above is changed from the other modules through these (an imported name cannot be assigned to).
export const set = {
  puzzle: (v) => { puzzle = v; },
  cube: (v) => { cube = v; },
  solution: (v) => { solution = v; },
  playing: (v) => { playing = v; },
  paint: (v) => { paint = v; },
  queue: (v) => { queue = v; },
  lastNote: (v) => { lastNote = v; },
  testing: (v) => { testing = v; },
  shown: (v) => { shown = v; },
  picked: (v) => { picked = v; },
  timer: (v) => { timer = v; },
  learn: (v) => { learn = v; },
};
