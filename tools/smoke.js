// Starts the app with --selftest, prints what it reported. Screenshots land in the same folder.
// Usage: node tools/smoke.js [path-to-exe] [--chat] [--photos=<folder>]
//   --chat sends one real message to the CLI
//   --photos drops the pictures of a folder (six faces of a mirror cube) into the chat
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import electron from 'electron';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'out', 'selftest');
fs.rmSync(out, { recursive: true, force: true });
const chat = process.argv.includes('--chat') ? ['--selftest-chat'] : [];
for (const a of process.argv) if (a.startsWith('--photos=')) chat.push('--selftest-photos=' + path.resolve(a.slice('--photos='.length)));
const exe = process.argv.slice(2).find((a) => !a.startsWith('--'));
const run = exe
  ? spawnSync(exe, ['--selftest=' + out, ...chat], { stdio: 'inherit' })
  : spawnSync(electron, [root, '--selftest=' + out, ...chat], { stdio: 'inherit' });
const file = path.join(out, 'result.json');
// The exe only starts the app and leaves: the answer comes a while after it has gone.
if (exe) {
  const until = Date.now() + 400000;
  const read = () => { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return null; } };
  while (!read() && Date.now() < until) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500);
}
if (!fs.existsSync(file)) {
  console.error('No result (exit ' + run.status + ')');
  if (fs.existsSync(path.join(out, 'console.log'))) console.error(fs.readFileSync(path.join(out, 'console.log'), 'utf8'));
  process.exit(1);
}
const result = JSON.parse(fs.readFileSync(file, 'utf8'));
console.log(JSON.stringify(result, null, 1));
// What failed, on the error stream: a log that keeps only that still says it.
if (!result.ok) {
  const bad = [];
  const walk = (value, at) => {
    if (value === false) bad.push(at.join('.'));
    else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) walk(v, [...at, k]);
  };
  const { ok, error, untranslated = {}, solved = {}, ...rest } = result;
  if (error) bad.push('error: ' + error);
  walk(rest, []);
  for (const [name, s] of Object.entries(solved)) if (!s.found || !s.solved) bad.push('solved.' + name + ' ' + JSON.stringify(s));
  for (const [lang, texts] of Object.entries(untranslated)) if (texts.length) bad.push('untranslated.' + lang + ' ' + JSON.stringify(texts));
  console.error('FAILED (or false):\n' + bad.join('\n').slice(0, 6000));
}
process.exit(result.ok ? 0 : 1);
