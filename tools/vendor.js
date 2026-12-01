// Copies the few library files the app runs with into src/vendor, so the packaged app needs no
// node_modules (electron-builder drops folders named "examples", where three keeps its addons,
// and cubejs drags a whole npm in as a dependency).
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const from = (...p) => path.join(root, 'node_modules', ...p);
const to = (...p) => path.join(root, 'src', 'vendor', ...p);
const copy = (src, dest, change) => {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (change) fs.writeFileSync(dest, change(fs.readFileSync(src, 'utf8')));
  else fs.copyFileSync(src, dest);
};

fs.rmSync(to(), { recursive: true, force: true });
for (const f of ['three.module.js', 'three.core.js']) copy(from('three', 'build', f), to('three', f));
copy(from('three', 'LICENSE'), to('three', 'LICENSE'));
for (const f of ['geometries/RoundedBoxGeometry.js', 'environments/RoomEnvironment.js'])
  copy(from('three', 'examples', 'jsm', f), to('three', 'addons', f));
// The camera controls give up a press whose pointer cannot be captured (the self-test's pointers
// cannot): the capture is tried, not needed.
copy(from('three', 'examples', 'jsm', 'controls', 'TrackballControls.js'), to('three', 'addons', 'controls', 'TrackballControls.js'), (s) => {
  const capture = 'this.domElement.setPointerCapture( event.pointerId );';
  if (s.split(capture).length !== 2) throw new Error('TrackballControls.js changed');
  return s.replace(capture, 'try { ' + capture + ' } catch { /* not a live pointer */ }');
});

// The package is "type": "module", so the CommonJS files of cubejs get the .cjs extension.
copy(from('cubejs', 'lib', 'cube.js'), to('cubejs', 'cube.cjs'));
copy(from('cubejs', 'lib', 'solve.js'), to('cubejs', 'solve.cjs'), (s) => {
  if (!s.includes("require('./cube')")) throw new Error('cubejs solve.js changed');
  return s.replace("require('./cube')", "require('./cube.cjs')");
});
copy(from('cubejs', 'LICENSE'), to('cubejs', 'LICENSE'));
console.log('vendor files written');
