// The photos sent in the chat: what is read by the app, what waits in the tray, and what goes to the AI
// tool. chat.js runs as it is, with a page, readers and a tool made up here.
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { aiReads, retaken, plainlyOther } from '../src/core/sending.js';
import { Cube } from '../src/core/cube.js';
import { readFace } from '../src/core/face.js';

// ---- a page as far as chat.js needs one ----
const element = () => {
  const el = {
    className: '', textContent: '', value: '', hidden: false, disabled: false, options: [], children: [], style: {}, heard: {},
    append(...more) { el.children.push(...more); },
    appendChild(child) { el.children.push(child); return child; },
    addEventListener(type, f) { el.heard[type] = f; },
    remove() { el.gone = true; for (const box of [page.messages]) if (box) box.children = box.children.filter((c) => c !== el); },
    click: () => el.heard.click && el.heard.click(),
  };
  return el;
};
const page = {};
const $ = (id) => page[id] || (page[id] = element());
$('messages');
globalThis.document = { createElement: element, createTextNode: (text) => ({ textContent: text, children: [] }) };

// ---- the modules chat.js stands on, all but the texts and the core ----
const app = globalThis.sendingApp = {
  $, asked: [], ran: [], made: {}, tool: 'Tool',
  reader: (name) => async (photos, ...more) => { app.ran.push([name, photos.slice(), ...more]); return app.made[name]; },
};
const A = 'const app = globalThis.sendingApp;\n';
const STUBS = {
  'state.js': A + `export const $ = app.$, PUZZLES = [], PUZZLE_LABEL = {}, COLOR_NAME = {}, view = {}, queue = null, lastNote = '', set = { lastNote() {} };
    export const rcs = { chat: async (m) => { app.asked.push(m); return { say: 'ok', actions: [] }; } };
    export let puzzle = '', cube = {};
    export const photoFaced = () => puzzle === 'picture' || puzzle === 'sudoku';
    app.open = (kind) => { puzzle = kind; const n = Number((/^(\\d+)x\\1$/.exec(kind) || [])[1]);
      cube = { n: n || 3, kind: n ? 'nxn' : kind, cubies: [], pasted: false, isSolved: () => false, facelets: () => Array((n || 3) ** 2 * 6).fill('W') }; };`,
  'view3d.js': 'export const cssOf = () => "";',
  'stage.js': A + 'export const setPuzzle = (kind) => app.open(kind);',
  'moves.js': A + 'export const rememberLater = 0, turn = 0, blockedText = 0, doReset = 0, doScramble = async () => { app.ran.push(["scramble"]); };',
  'solve.js': A + 'export const closeSolution = 0, solve = async (way) => { app.ran.push(["solve", way]); };',
  'tray.js': 'export const showPreview = 0, renderTray = () => {};',
  'mark.js': A + 'export const readPictures = app.reader("pictures");',
  'photos-mirror.js': A + `export const MEASURED = ['mirror', 'mirror2', 'mirrorskewb'], goOn = () => '', forgetMirror = 0, mirrorFromPhotos = app.reader('mirror'), plainPhotos = async () => null, plainLook = async () => null;
    export let mirrorSet = null, mirrorOf = '';
    app.measured = (photos, kind) => { mirrorSet = photos; mirrorOf = kind; };`,
  'photos-cube.js': A + `export const colorSet = null, colorSide = 0, forgetColors = 0, cubeFromPhotos = app.reader('cube'), sixOfMany = app.reader('many'), otherCube = () => app.like || null;
    export let why = '';
    app.because = (v) => { why = v; };`,
  'photos-few.js': A + 'export const forgetFew = 0, fewFromPhotos = app.reader("few");',
  'photos-box.js': A + 'export const boxFromPhotos = app.reader("box");',
  'photos-pair.js': A + `import { puzzle } from './state.js'; export const pairFromPhotos = app.reader('pair'), readsPair = () => ['4x4', '5x5', 'skewb'].includes(puzzle);`,
  'photos-which.js': 'export const suggestPuzzle = async () => null;',
  'photos-puzzle.js': A + `import { puzzle } from './state.js'; const FACES = { teraminx: 12, square2: 6, petaminx: 12 };
    export const readsOwn = () => FACES[puzzle] || 0, puzzleFromPhotos = app.reader('own'), facesOfMany = app.reader('faces');`,
  'settings.js': A + 'export const hasAi = async () => !!app.tool, aiName = () => app.tool, showChoice = 0;',
  'picker.js': 'export const fromPhotos = () => true;',
  'photos-clock.js': A + 'export const CLOCK_SHOTS = 2, clockFromPhotos = app.reader("clock");',
  'photos-solid.js': A + 'export const SOLID = { gear: 1, mixup: 1 }, SOLID_SHOTS = 6, solidFromPhotos = app.reader("solid");',
  'photos-shape.js': A + 'export const shapeFromPhotos = app.reader("shape");',
};
registerHooks({
  load(url, context, next) {
    const name = /\/src\/renderer\/([^/]+)$/.exec(url);
    return name && STUBS[name[1]] ? { format: 'module', source: STUBS[name[1]], shortCircuit: true } : next(url, context);
  },
});
const { send, pending } = await import('../src/renderer/chat.js');

const shots = (n, faces = '') => Array.from({ length: n }, (_v, i) => ({ url: 'u' + i, face: faces[i] || '', blob: new Blob([String(i)]) }));
const buttons = (el) => el.children.filter((c) => c.heard && c.heard.click);
const everyButton = () => $('messages').children.flatMap(buttons);
const toTool = () => everyButton().find((b) => b.textContent.startsWith('Tool aracına gönder'));
// One message sent with a puzzle open: what the readers and the tool were given.
async function sending(kind, photos, text = '', made = {}) {
  app.open(kind);
  $('composer').hidden = !app.tool;
  $('messages').children = [];
  Object.assign(app, { asked: [], ran: [], made });
  pending.splice(0, pending.length, ...photos);
  $('input').value = text;
  await send();
}
const read = () => app.ran.map(([name]) => name);

test('too few photos wait in the tray and go to no tool by themselves', async () => {
  for (const text of ['', 'what is this?'])
    for (const kind of ['mirror', 'mirror2', 'mirrorskewb', 'teraminx', 'square2', 'petaminx', '4x4', '7x7', '8x8', 'clock', 'gear']) {
      await sending(kind, shots(kind === 'clock' ? 1 : 3), text);
      assert.equal(app.asked.length, 0, kind);
      assert.equal(pending.length, kind === 'clock' ? 1 : 3, kind);
      assert.equal($('input').value, text, kind + ': what was written stays too');
      assert.deepEqual(read(), [], kind);
      assert.equal(!!toTool(), ['4x4', '7x7'].includes(kind), kind + ': offered only where a tool can read it');
    }
});

test('the button sends these photos to the tool, and only those still in the tray', async () => {
  await sending('4x4', shots(3, 'UF'), 'here they are');
  const button = toTool();
  assert.equal(button.textContent, 'Tool aracına gönder (3 fotoğraf)');
  const later = shots(1)[0];
  pending.splice(1, 1);
  pending.push(later);
  await button.click();
  assert.equal(app.asked.length, 1);
  assert.equal(app.asked[0].images.length, 2);
  assert.deepEqual(app.asked[0].marks, ['U', null]);
  assert.equal(app.asked[0].text, 'here they are');
  assert.deepEqual(pending, [later]);
});

test('the button names the tool chosen now before anything goes to it', async () => {
  await sending('4x4', shots(3));
  const button = toTool();
  app.tool = 'Other';
  await button.click();
  assert.equal(app.asked.length, 0);
  assert.equal(button.textContent, 'Other aracına gönder (3 fotoğraf)');
  app.tool = '';
  await button.click();
  assert.equal(app.asked.length, 0);
  app.tool = 'Tool';
});

test('few photos of a 3x3 that could not be read are not passed on either', async () => {
  for (const built of ['unread', false]) {
    await sending('3x3', shots(2), 'what now?', { few: built });
    assert.equal(app.asked.length, 0);
    assert.ok(!app.ran[0][2], 'the reader says why');
    assert.equal($('input').value, 'what now?');
    await toTool().click();
    assert.equal(app.asked[0].images.length, 2);
  }
});

test('six photos that could not be measured go on only with a message written to the tool', async () => {
  for (const [text, goes] of [['', false], ['çöz', false], ['please read my cube', true]]) {
    await sending('3x3', shots(6), text, { cube: false });
    assert.equal(app.ran[0][2], goes, 'quiet only when it is really passed on');
    assert.equal(app.asked.length, goes ? 1 : 0, text);
    if (goes) { assert.equal(app.asked[0].images.length, 6); continue; }
    assert.equal($('input').value, text);
    await toTool().click();
    assert.equal(app.asked[0].images.length, 6);
  }
  for (const [kind, reader] of [['mirror', 'mirror'], ['square2', 'own'], ['8x8', 'cube']]) {
    await sending(kind, shots(6), 'please read it', { [reader]: false });
    assert.equal(app.asked.length, 0, kind + ': no tool can read it');
    assert.equal($('input').value, 'please read it', kind);
    assert.ok(!toTool(), kind);
  }
});

test('what is written along with a full set of photos is answered once the puzzle is built', async () => {
  for (const [kind, n, reader] of [['clock', 2, 'clock'], ['gear', 6, 'solid'], ['mixup', 6, 'solid'], ['fisher', 6, 'shape'], ['picture', 6, 'pictures'], ['sudoku', 6, 'pictures'], ['3x3', 6, 'cube']]) {
    await sending(kind, shots(n), 'how do I go on?', { [reader]: true });
    assert.deepEqual(read(), [reader], kind);
    assert.equal(app.asked.length, 1, kind);
    assert.equal(app.asked[0].text, 'how do I go on?');
    assert.equal(app.asked[0].images.length, 0, kind + ': the photos stay here');
    assert.equal(app.asked[0].state.puzzle, kind);
    await sending(kind, shots(n), 'çöz', { [reader]: true });
    assert.deepEqual(read(), [reader, 'solve'], kind);
    assert.equal(app.asked.length, 0, kind);
    await sending(kind, shots(n), '', { [reader]: true });
    assert.equal(app.asked.length, 0, kind);
  }
  for (const [kind, n, reader, made] of [['clock', 2, 'clock', false], ['gear', 6, 'solid', false], ['picture', 6, 'pictures', false], ['picture', 6, 'pictures', undefined]]) {
    await sending(kind, shots(n), 'how do I go on?', { [reader]: made });
    assert.equal(app.asked.length, 0, kind);
    assert.equal($('input').value, 'how do I go on?', kind + ': not read, so it waits');
  }
});

test('a question without photos goes to the tool as before, and nothing does without a tool', async () => {
  await sending('3x3', [], 'hello');
  assert.equal(app.asked.length, 1);
  app.tool = '';
  await sending('3x3', shots(6), 'hello', { cube: false });
  assert.equal(app.asked.length, 0);
  assert.ok(!everyButton().some((b) => b.textContent.includes('gönder')));
  app.tool = 'Tool';
});

test('photos in plain colours are not offered as a picture cube', async () => {
  const offered = () => everyButton().map((b) => b.textContent).filter((text) => text.endsWith(' olarak oku'));
  for (const [why, kind] of [['pieces', null], ['lost', 'picture'], ['centres', 'void'], ['', null]]) {
    app.because(why);
    await sending('3x3', shots(6), '', { cube: false });
    assert.deepEqual(offered(), kind ? [kind + ' olarak oku'] : [], why);
  }
  app.because('');
});

test('photos that plainly show another cube leave the one on screen and offer it', async () => {
  app.like = '3x3';
  await sending('2x2', shots(6), '', { cube: 'other' });
  app.like = null;
  assert.deepEqual(everyButton().map((b) => b.textContent), ['3x3 olarak oku', 'Yine de 2x2 olarak oku']);
  app.made.cube = true;
  await everyButton()[1].click();
  assert.ok(app.ran.at(-1)[1].every((p) => p.sure), 'the kind chosen is read when the user insists');
});

test('a mirror cube photo taken again joins only the photos of its own kind', async () => {
  const six = shots(6, 'URFDLB');
  app.measured(six, 'mirror2');
  await sending('mirror', shots(1, 'F'));
  assert.deepEqual(read(), []);
  assert.equal(pending.length, 1);
  await sending('mirror2', shots(1, 'F'), '', { mirror: true });
  assert.deepEqual(read(), ['mirror']);
  assert.equal(app.ran[0][1].length, 6);
});

// ---- core/sending.js ----

test('a tool reads the plain cubes the chat can put on screen', () => {
  assert.deepEqual(['2x2', '3x3', '7x7', '8x8', '10x10', '2x2x3', '3x4', 'mirror', ''].filter(aiReads), ['2x2', '3x3', '7x7']);
});

test('photos taken again take the place of the same faces of the same puzzle', () => {
  const old = shots(6, 'URFDLB'), fresh = shots(2, 'FB'), kept = { photos: old, kind: '3x3' };
  assert.deepEqual(retaken(fresh, kept, '3x3'), [old[0], old[1], fresh[0], old[3], old[4], fresh[1]]);
  assert.equal(retaken(fresh, kept, '4x4'), null);
  assert.equal(retaken(shots(2, 'FF'), kept, '3x3'), null);
  assert.equal(retaken(shots(2, 'F'), kept, '3x3'), null);
  assert.equal(retaken(fresh, { photos: null, kind: '3x3' }, '3x3'), null);
  assert.equal(retaken([], kept, '3x3'), null);
});

test('five photos of six settle that another small cube is shown', () => {
  assert.equal(plainlyOther([3, 3, 3, 3, 3, 0], 2), '3x3');
  assert.equal(plainlyOther([2, 2, 2, 2, 2, 3], 3), '2x2');
  assert.equal(plainlyOther([3, 3, 3, 3, 2, 0], 2), null);
  assert.equal(plainlyOther([2, 2, 2, 2, 2, 2], 2), null);
  assert.equal(plainlyOther([0, 0, 0, 0, 0, 0], 2), null);
  assert.equal(plainlyOther([14, 14, 14, 14, 14, 14], 15), null);
  assert.equal(plainlyOther([3, 3, 3, 3, 3], 2), null);
});

test('drawn faces of a 3x3 settle it with a 2x2 chosen, those of a 2x2 do not', () => {
  const INK = { W: [212, 214, 206], Y: [214, 190, 52], R: [172, 34, 38], O: [226, 104, 36], G: [38, 142, 78], B: [30, 72, 162] };
  const drawn = (letters, n) => {
    const width = 400, height = 400, data = new Uint8ClampedArray(width * height * 4).fill(255), pitch = 280 / n;
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const u = x - 60, v = y - 60, on = u >= 0 && v >= 0 && u < 280 && v < 280;
      const lit = on && u % pitch > pitch * 0.05 && u % pitch < pitch * 0.95 && v % pitch > pitch * 0.05 && v % pitch < pitch * 0.95;
      data.set(lit ? INK[letters[Math.floor(v / pitch) * n + Math.floor(u / pitch)]] : on ? [30, 28, 28] : [228, 206, 176], (y * width + x) * 4);
    }
    return { data, width, height };
  };
  for (const [n, moves, want] of [[3, "R U F' L2 D B' R2 U' F D2", '3x3'], [2, "R U F' R2 U' F", null]]) {
    const all = new Cube(n).apply(moves).facelets();
    const sides = [0, 1, 2, 3, 4, 5].map((f) => {
      const { grid, colors } = readFace(drawn(all.slice(f * n * n, (f + 1) * n * n), n));
      return colors.ok ? colors.n : grid.ok ? Math.max(grid.rows, grid.cols) : 0; // as photos-cube.js takes it
    });
    assert.equal(plainlyOther(sides, 2), want, n + ': ' + sides);
  }
});
