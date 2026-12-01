import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { LANGS, WORDS, t, maybe, setLang, getLang, missing } from '../src/renderer/i18n.js';

const src = path.resolve(import.meta.dirname, '..', 'src');
const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (
  e.isDirectory() ? (e.name === 'vendor' ? [] : files(path.join(dir, e.name)))
    : /[.]c?js$/.test(e.name) && e.name !== 'i18n.js' ? [path.join(dir, e.name)] : []));

// Every 'text' written in the code, comments and "texts" left out.
const literals = (code) => code.split('\n').flatMap((line) => {
  const bare = line.replace(/^\s*\/\/.*$/, '').replace(/\s\/\/ .*$/, '').replace(/"(?:[^"\\]|\\.)*"/g, '""');
  return [...bare.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1].trim());
});
const code = files(src).map((file) => fs.readFileSync(file, 'utf8'));
const written = new Set(code.flatMap(literals));
const page = fs.readFileSync(path.join(src, 'renderer', 'index.html'), 'utf8');
const ATTR = { title: 'title', aria: 'aria-label', placeholder: 'placeholder' };
const onPage = [...page.matchAll(/<[a-z0-9]+\b([^>]*\sdata-i18n="([^"]+)"[^>]*)>([^<]*)/g)].flatMap(([, tag, kinds, text]) =>
  kinds.split(' ').map((kind) => (kind === 'text' ? text.trim() : (new RegExp('\\s' + ATTR[kind] + '="([^"]*)"').exec(tag) || [])[1])));

// Texts of the self-test and word lists of the typed commands are not shown, and a sign is no word.
const NOT_SHOWN = new Set(['5x5 küpü aç', '×']);
// Turkish words that have no letter of their own to be known by, and are shown through a name.
const PLAIN = ['Beyaz', 'Turuncu', 'Mavi', 'Alt', 'Sol', 'Arka', 'Alttan', 'Soldan', 'Arkadan', 'Yok', 'En az', 'Orta', 'Oktahedron',
  'sol orta', 'sol alt', 'alt orta', 'orta', 'alt', 'arka', 'sol', 'Merkezler'];
const shown = new Set([
  ...[...written].filter((text) => /[À-ɏ]/.test(text) && !text.includes('|') && !NOT_SHOWN.has(text)),
  ...code.flatMap((text) => [...text.matchAll(/\b(?:t|maybe)\('((?:[^'\\]|\\.)*)'/g)].map((m) => m[1])),
  ...onPage, ...PLAIN,
]);
const parts = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join();

test('the page marks something, and every mark has its text', () => {
  assert.ok(onPage.length > 40);
  assert.deepEqual(onPage.filter((text) => !text), []);
});

test('every text the app shows has its English and its Polish', () => {
  assert.deepEqual([...shown].filter((text) => !Object.hasOwn(WORDS, text)), []);
});

test('every entry is two texts with the parts of the Turkish one', () => {
  for (const [key, texts] of Object.entries(WORDS)) {
    assert.equal(texts.length, 2, key);
    for (const text of texts) {
      assert.ok(typeof text === 'string' && text.trim() === text && text, key);
      assert.equal(parts(text), parts(key), key);
    }
  }
});

test('no entry is left that nothing shows', () => {
  assert.deepEqual(Object.keys(WORDS).filter((key) => !written.has(key) && !shown.has(key)), []);
});

test('t gives the text in the language chosen and fills its parts', () => {
  assert.deepEqual(Object.keys(LANGS), ['tr', 'en', 'pl']);
  assert.equal(getLang(), 'tr');
  assert.equal(t('Hazır: {n} hamle.', { n: 12 }), 'Hazır: 12 hamle.');
  assert.equal(setLang('en'), 'en');
  assert.equal(t('Çöz'), 'Solve');
  assert.equal(t('Hazır: {n} hamle.', { n: 12 }), 'Ready. Moves: 12.');
  assert.equal(t('({count} kenar ölçüsünden {fit} tanesi tuttu).', { count: 24, fit: 20 }), '(20 of 24 side measures fitted).');
  setLang('pl');
  assert.equal(t('Çöz'), 'Rozwiąż');
  assert.equal(maybe('Fıçı'), 'Beczka');
  assert.equal(maybe('Pyraminx'), 'Pyraminx');
  assert.equal(missing.size, 0);
  assert.equal(t('hiç yazılmamış bir söz'), 'hiç yazılmamış bir söz');
  assert.deepEqual([...missing], ['hiç yazılmamış bir söz']);
  missing.clear();
  assert.equal(setLang('toString'), 'tr');
  assert.equal(setLang(null), 'tr');
  assert.equal(t('Çöz'), 'Çöz');
  assert.equal(t('constructor'), 'constructor');
});
