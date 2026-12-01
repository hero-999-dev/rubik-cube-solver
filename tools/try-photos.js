// Sends the two self-test screenshots through the real CLI path and checks the cube that comes back.
// Usage: node tools/try-photos.js [tool] [model]   (tool: claude when none is named)
// Run tools/smoke.js first. Costs one CLI call.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import ai from '../src/ai.cjs';
import clis from '../src/clis.cjs';
import { Cube, FACES } from '../src/core/cube.js';
import { repair } from '../src/core/validate.js';
import { solve } from '../src/solver/solve.js';

const dir = path.resolve(import.meta.dirname, '..', 'out', 'selftest');
const expected = JSON.parse(fs.readFileSync(path.join(dir, 'result.json'), 'utf8')).photoCube;
const cli = clis.byId(process.argv[2] || 'claude');
const tool = cli && await clis.findOne(cli);
if (!tool) { console.log('no such tool on this computer: ' + (process.argv[2] || 'claude')); process.exit(1); }
const pick = clis.choose(tool, { model: process.argv[3] });
console.log(tool.name + ' ' + tool.version + ' · ' + pick.model + (pick.effort ? ' · ' + pick.effort : ''));
const started = Date.now();
const reply = await ai.ask({
  cli, launch: tool.launch, ...pick,
  cwd: path.join(os.tmpdir(), 'rcs-try'),
  text: 'küpümün fotoğrafları bunlar, kur',
  photos: [path.join(dir, 'photo-front.png'), path.join(dir, 'photo-back.png')],
  state: { puzzle: '3x3', solved: true },
});
console.log(((Date.now() - started) / 1000).toFixed(0) + ' s');
const parsed = ai.parseReply(reply.text);
console.log('say:', parsed.say);
const action = parsed.actions.find((a) => a.type === 'set_cube');
if (!action) { console.log('no set_cube'); process.exit(1); }
const faces = FACES.map((f) => [...action.faces[f].join('')]);
const read = faces.flat().join('');
const fixed = repair(faces, 3);
console.log('read    ', read);
console.log('repair  ', fixed.ok, fixed.change || fixed.problem, 'alternatives', fixed.alternatives ?? '-');

// The same cube may be described in any of 24 holdings.
const holdings = new Set();
for (const a of ['', 'x', 'x2', "x'", 'z', "z'"])
  for (const b of ['', 'y', 'y2', "y'"])
    holdings.add(new Cube(3).setFacelets([...expected]).apply((a + ' ' + b).trim() || "y y'").facelets().join(''));
const wrong = (got) => Math.min(...[...holdings].map((h) => [...h].filter((c, i) => c !== got[i]).length));
console.log('stickers wrong as read:', wrong(read), '| after repair:', wrong(fixed.colors.join('')));
if (fixed.ok) console.log('solves:', solve(fixed.colors, 3).ok);
