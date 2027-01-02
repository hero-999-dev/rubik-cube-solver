// The line under the photos waiting: what it promises is what sending does (test/sending.test.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { BOXES, BOX_SHOTS } from '../src/core/layout.js';

const element = () => ({ textContent: '', append() {}, appendChild() {}, replaceChildren() {}, addEventListener() {}, setAttribute() {} });
const page = {};
const app = globalThis.trayApp = { $: (id) => page[id] || (page[id] = element()), pending: [], corners: ['4x4', ...BOXES], way: { faces: true } };
globalThis.document = { createElement: element };
globalThis.Option = class {};
const A = 'const app = globalThis.trayApp;\n';
const STUBS = {
  'state.js': A + 'export const $ = app.$; export let puzzle = ""; app.open = (kind) => { puzzle = kind; }; export const CORNER_SHOTS = app.corners, guideWay = app.way;',
  'chat.js': A + 'export const pending = app.pending, FACE_TR = {}, note = 0, unread = (p) => p;',
  'picker.js': 'export const showPhotoKind = () => {};',
  'mark.js': 'export const drawSmall = () => {}, hasFace = () => false, openMark = hasFace, pasteFaces = async () => {}, readWhenAll = pasteFaces, turnFaceOf = hasFace;',
  'photos-mirror.js': 'export const MEASURED = [];',
  'photos-clock.js': 'export const CLOCK_SHOTS = 2;',
  'photos-solid.js': 'export const SOLID = {};',
  'photos-puzzle.js': 'export const readsOwn = () => 6, facesWanted = () => "sizes";',
};
registerHooks({
  load(url, context, next) {
    const name = /\/src\/renderer\/([^/]+)$/.exec(url);
    return name && STUBS[name[1]] ? { format: 'module', source: STUBS[name[1]], shortCircuit: true } : next(url, context);
  },
});
const { renderTray } = await import('../src/renderer/tray.js');

test('photos of a corner are promised to do only for the boxes read from them', () => {
  app.pending.push({ url: 'a', face: '' }, { url: 'b', face: '' });
  for (const kind of BOX_SHOTS) {
    app.open(kind);
    renderTray();
    assert.equal(page['off-note'].textContent.includes('köşesinden üç yüzü gösteren'), BOXES.includes(kind), kind);
  }
});

test('two photos are counted as two corners only where corners are read and faces were not asked for', () => {
  const note = () => { renderTray(); return page['off-note'].textContent; };
  const says = 'karşılıklı iki köşe';
  app.way.faces = false;
  for (const kind of ['4x4', ...BOX_SHOTS]) {
    app.open(kind);
    assert.equal(note().includes(says), app.corners.includes(kind), kind);
  }
  app.open('4x4');
  app.pending[0].face = 'F';
  assert.ok(!note().includes(says), 'a face was marked');
  app.pending[0].face = '';
  app.pending.push({ url: 'c', face: '' });
  assert.ok(!note().includes(says), 'a third photo');
  app.pending.pop();
  app.way.faces = true;
  assert.ok(!note().includes(says), 'faces were asked for');
});
