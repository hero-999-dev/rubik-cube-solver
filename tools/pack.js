// Wraps dist/win-unpacked into dist/RubikCubeSolver.exe with tools/launcher.nsi (unpacks once per
// build, then only starts the app). Uses the makensis that electron-builder has already downloaded.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'dist', 'win-unpacked');
const out = path.join(root, 'dist', 'RubikCubeSolver.exe');
const icon = path.join(root, 'dist', '.icon-ico', 'icon.ico');
const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

function find(dir, name, depth = 4) {
  if (depth < 0 || !fs.existsSync(dir)) return null;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isFile() && entry.name.toLowerCase() === name) return full;
    if (entry.isDirectory()) {
      const hit = find(full, name, depth - 1);
      if (hit) return hit;
    }
  }
  return null;
}

const cache = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'electron-builder', 'Cache');
const makensis = find(cache, 'makensis.exe');
for (const [what, file] of [['unpacked app', path.join(src, 'Rubik Cube Solver.exe')], ['icon', icon], ['makensis', makensis]])
  if (!file || !fs.existsSync(file)) {
    console.error('pack: ' + what + ' not found' + (file ? ': ' + file : ' under ' + cache));
    process.exit(1);
  }

const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 12);
const banner = find(path.dirname(makensis), 'banner.dll') ? ['/DBANNER'] : [];
fs.rmSync(out, { force: true });
const run = spawnSync(makensis, [
  '/V2', '/INPUTCHARSET', 'UTF8', ...banner,
  '/DSRC=' + src, '/DOUT=' + out, '/DICON=' + icon, '/DBUILD=' + version + '-' + stamp, '/DVERSION=' + version,
  path.join(root, 'tools', 'launcher.nsi'),
], { stdio: 'inherit' });
if (run.status !== 0 || !fs.existsSync(out)) {
  console.error('pack: makensis failed (exit ' + run.status + ')');
  process.exit(1);
}
console.log('pack: ' + out + ' ' + (fs.statSync(out).size / 1048576).toFixed(1) + ' MB, build ' + version + '-' + stamp);
