import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { LANGS, ORDER, WORDS, t, maybe, setLang, getLang, missing, missingIn } from '../src/renderer/i18n.js';

const src = path.resolve(import.meta.dirname, '..', 'src');
const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (
  e.isDirectory() ? (e.name === 'vendor' ? [] : files(path.join(dir, e.name)))
    : /[.]c?js$/.test(e.name) && e.name !== 'i18n.js' && !isLessonWords(dir, e.name) ? [path.join(dir, e.name)] : []));
// The lessons' words are in every language in files of their own (test/lessons.test.js checks them).
function isLessonWords(dir, name) { return path.basename(dir) === 'lessons' && /^words(-[\w-]+)?[.]js$/.test(name); }

// Every 'text' written in the code, comments and "texts" left out.
const literals = (code) => code.split(/\r?\n/).flatMap((line) => {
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
const NOT_SHOWN = new Set(['5x5 küpü aç', '×', 'ı', 'ł', 'ß']); // the letters: the puzzle search reads them as i, l, ss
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

test('every text the app shows has its words in every other language', () => {
  assert.deepEqual([...shown].filter((text) => !Object.hasOwn(WORDS, text)), []);
});

test('every entry is one text per language with the parts of the Turkish one', () => {
  assert.deepEqual(ORDER, Object.keys(LANGS).filter((code) => code !== 'tr'));
  for (const [key, texts] of Object.entries(WORDS)) {
    assert.equal(texts.length, ORDER.length, key);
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
  assert.deepEqual(Object.keys(LANGS), ['tr', 'en', 'pl', 'fr', 'es', 'pt', 'it', 'de']);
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
  assert.deepEqual([...missingIn.pl], ['hiç yazılmamış bir söz']);
  missing.clear();
  delete missingIn.pl;
  const solve = { fr: 'Résoudre', es: 'Resolver', pt: 'Resolver', it: 'Risolvi', de: 'Lösen' };
  for (const [code, word] of Object.entries(solve)) {
    assert.equal(setLang(code), code);
    assert.equal(t('Çöz'), word);
    assert.equal(t('Hazır: {n} hamle.', { n: 12 }).includes('12'), true, code);
  }
  assert.equal(missing.size, 0);
  assert.equal(setLang('toString'), 'tr');
  assert.equal(setLang(null), 'tr');
  assert.equal(t('Çöz'), 'Çöz');
  assert.equal(t('constructor'), 'constructor');
});

test('each language is named in its own words, and the five later ones are not English or Polish left in place', () => {
  assert.deepEqual(LANGS, { tr: 'Türkçe', en: 'English', pl: 'Polski', fr: 'Français', es: 'Español', pt: 'Português', it: 'Italiano', de: 'Deutsch' });
  for (const [at, code] of ORDER.entries()) {
    if (code === 'en' || code === 'pl') continue;
    // Names (Pyraminx, Superflip, 3D…) may be the same everywhere; sentences may not.
    const same = Object.entries(WORDS).filter(([, texts]) => texts[at].length > 40 && (texts[at] === texts[0] || texts[at] === texts[1]));
    assert.deepEqual(same.map(([key]) => key), [], code);
  }
});
