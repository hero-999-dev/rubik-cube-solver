// The built-in check (main runs it with --selftest): every puzzle scrambled, solved and looked at.
import { Cube, FACES, scramble } from '../core/cube.js';
import { SHAPES } from '../core/shapes.js';
import { TWISTY, Twisty, firstBlocked } from '../core/twisty.js';
import { stickersNow } from '../core/picture.js';
import { Vector3 } from 'three';
import { LANGS, setLang } from './i18n.js';
import { rcs, $, PUZZLES, view, puzzle, cube, solution, queue, lastNote, set, shown, learn } from './state.js';
import { setView, setPuzzle } from './stage.js';
import { pace, turn, undo, randomMoves } from './moves.js';
import { solve, stepForward, stepBack } from './solve.js';
import { send } from './chat.js';
import { openMark } from './mark.js';
import { pictureFromPhotos } from './photos-puzzle.js';
import { settings, showChoice, fillModels, fillSettings, relabel, ready } from './settings.js';
import { netSelfTest, mirrorSelfTest, mirror2SelfTest, mirrorSkewbSelfTest, clockSelfTest, solidSelfTest, colorSelfTest, sudokuSelfTest, droppedTest } from './selftest-photos.js';
import { fewSelfTest } from './selftest-few.js';
import { boxSelfTest } from './selftest-box.js';
import { timerSelfTest, learnSelfTest } from './selftest-tools.js';
import { shareSelfTest } from './selftest-share.js';

// ---------- built-in check (main runs it with --selftest) ----------

window.selftest = async (options = {}) => {
  set.testing(true);
  const chosen = shown;
  setView('3d');
  const report = { sizes: {}, solved: {} };
  if (options.chat) {
    await ready; // no tool is taken without being chosen: the first one found, for this message
    if (!settings.cli && settings.clis.length) showChoice(await rcs.setSettings({ cli: settings.clis[0].id, model: '', effort: '' }));
    $('input').value = '5x5 küpü aç';
    await send();
    report.chat = { puzzle, said: $('messages').lastElementChild.textContent };
  }
  for (const p of PUZZLES) {
    setPuzzle(p);
    for (const m of randomMoves(20)) turn(m, 0);
    await queue;
    report.sizes[p] = { cubies: cube.cubies.length, groups: view.groups.length, scrambled: !cube.isSolved() };
  }
  for (const p of ['2x2', '3x3', 'mirror', 'void', 'super', 'picture', 'sudoku', ...Object.keys(SHAPES), ...Object.keys(TWISTY), 'clock', 'gear', 'mixup', '4x4', '5x5', '6x6', '7x7', '8x8', '9x9', '10x10', '11x11', '12x12', '13x13', '14x14', '15x15', '16x16', '17x17', '18x18', '19x19', '20x20', '21x21']) {
    setPuzzle(p);
    const mixed = randomMoves(25);
    if (cube.n === 3) mixed.push('M', "E'", 'R', 'S2', 'U');
    for (const m of mixed) turn(m, 0);
    await queue;
    const found = await solve();
    const count = solution ? solution.moves.length : -1;
    const answer = solution ? solution.moves.join(' ') : '';
    if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
    report.solved[p] = { found, moves: count, solved: cube.isSolved() };
    // Enough to do it again by hand, and what the app said about it.
    if (!cube.isSolved()) Object.assign(report.solved[p], { mixed: mixed.join(' '), answer, note: lastNote });
  }
  // The keys of a locked puzzle: a locked one keeps the open solution and says why, one that turns is undone.
  {
    setPuzzle('bicube');
    for (const m of ['U', 'F', "R'"]) turn(m, 0);
    await queue;
    await solve();
    const press = async (text) => { [...$('turns').querySelectorAll('button')].find((b) => b.textContent === text).click(); await queue; };
    const open = !!solution, before = cube.state.join();
    const texts = cube.moves(), locked = texts.find((m) => firstBlocked(cube, [m])), free = texts.find((m) => !firstBlocked(cube, [m]));
    await press(locked);
    report.locked = { open, kept: !!solution && cube.state.join() === before, said: !$('blocked').hidden && $('blocked').textContent };
    await press(free);
    report.locked.turned = cube.state.join() !== before && !solution && $('blocked').hidden;
    await undo('back');
    report.locked.undone = cube.state.join() === before;
  }
  // A picture cube mixed, each face drawn as a photo taken straight on would show it, and read back
  // from those six photos and its six pictures as they are: the same tiles in the same places.
  {
    setPuzzle('picture');
    for (const m of ['R', 'U', "F'", 'L2', 'D', "B'", 'R2', "U'", 'F', 'L']) turn(m, 0);
    await queue;
    const before = stickersNow(cube), pics = cube.pictures;
    const whole = pics.map((pic) => {
      const c = document.createElement('canvas');
      c.width = pic.width;
      c.height = pic.height;
      c.getContext('2d').putImageData(new ImageData(pic.data, pic.width, pic.height), 0, 0);
      return c;
    });
    const photos = [];
    for (const f of ['F', 'U', 'R', 'D', 'L', 'B']) {
      const c = document.createElement('canvas');
      c.width = c.height = 380;
      const g = c.getContext('2d');
      g.fillStyle = '#8a8f96';
      g.fillRect(0, 0, 380, 380);
      g.fillStyle = '#111';
      g.fillRect(34, 34, 312, 312);
      for (let j = 0; j < 9; j++) {
        const s = before[FACES.indexOf(f) * 9 + j], w = pics[0].width / 3;
        g.save();
        g.translate(40 + (j % 3) * 102 + 48, 40 + Math.floor(j / 3) * 102 + 48);
        g.rotate(s.turn * Math.PI / 2);
        g.drawImage(whole[FACES.indexOf(s.face)], (s.cell % 3) * w, Math.floor(s.cell / 3) * w, w, w, -48, -48, 96, 96);
        g.restore();
      }
      photos.push({ blob: await new Promise((resolve) => c.toBlob(resolve, 'image/png')), solved: false });
    }
    for (const c of whole) photos.push({ blob: await new Promise((resolve) => c.toBlob(resolve, 'image/png')), solved: true });
    const built = await pictureFromPhotos(photos);
    const after = built ? stickersNow(cube) : [];
    const off = built ? before.filter((s, i) => s.cell !== 4 && (s.face !== after[i].face || s.cell !== after[i].cell || s.turn !== after[i].turn)).length : -1;
    report.picture = { built, off, middles: built ? before.filter((s, i) => s.cell === 4 && s.face === after[i].face && s.turn === after[i].turn).length : 0, ownPictures: cube.pictures !== pics, note: lastNote };
    if (built) {
      await openMark([photos[0]]);
      const open = $('mark').open, knobs = $('mark-svg').querySelectorAll('.knob').length;
      $('mark-ok').click();
      const corners = photos[0].corners ? photos[0].corners.flat().map((v) => Math.round(v * 380)) : null;
      const again = await pictureFromPhotos(photos);
      const now = again ? stickersNow(cube) : [];
      report.picture.marked = { open, knobs, set: corners, closed: !$('mark').open, built: again, note: lastNote,
        off: again ? before.filter((s, n) => s.face !== now[n].face || s.cell !== now[n].cell || s.turn !== now[n].turn).length : -1 };
    }
  }
  report.sudoku = await sudokuSelfTest();
  report.ways = {};
  for (const way of ['layers', 'cross', 'first', 'f2l', 'pattern:checker', 'pattern:spots', 'pattern:incube', 'pattern:superflip']) {
    setPuzzle('3x3');
    for (const m of scramble(3, 25)) turn(m, 0);
    await queue;
    const found = await solve(way);
    const stages = solution ? solution.stages.map((st) => st.label) : [];
    if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
    const f = cube.facelets();
    const side = (from) => [1, 2, 4, 5].every((x) => f.slice(x * 9 + from, x * 9 + 9).every((v) => v === f[x * 9 + 4]));
    const bottom = f.slice(27, 36).every((v) => v === f[31]);
    const good = way === 'layers' ? cube.isSolved()
      : way === 'cross' ? [28, 30, 32, 34].every((i) => f[i] === f[31]) && [1, 2, 4, 5].every((x) => f[x * 9 + 7] === f[x * 9 + 4])
      : way === 'first' ? bottom && side(6)
      : way === 'f2l' ? bottom && side(3)
      : way === 'pattern:checker' ? f.join('') === new Cube(3).apply('M2 E2 S2').facelets().join('')
      : way === 'pattern:superflip' ? [1, 3, 5, 7].every((i) => f[i] !== f[4]) && [0, 2, 6, 8].every((i) => f[i] === f[4])
      : !cube.isSolved() && solution.stages.some((st) => st.label.startsWith('Desen'));
    report.ways[way] = { found, good, stages: stages.length };
  }
  setPuzzle('5x5');
  for (const m of scramble(5, 30)) turn(m, 0);
  await queue;
  const drawn = await solve('pattern:checker');
  if (drawn) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  report.ways['5x5 checker'] = { found: drawn, good: cube.facelets().join('') === new Cube(5).apply('2R2 2L2 2U2 2D2 2F2 2B2').facelets().join('') };
  setPuzzle('fisher');
  for (const m of [...scramble(3, 25), 'M', 'S', ...scramble(3, 5)]) turn(m, 0);
  await queue;
  const shaped = await solve('layers');
  if (shaped) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  report.ways['fisher layers'] = { found: shaped, good: cube.isSolved() };
  setPuzzle('4x4');
  report.ways['4x4 no layers'] = { found: true, good: (await solve('layers')) === false };

  setPuzzle('3x3');
  await turn('R', 150);
  await turn("U'", 150);
  report.animated = cube.facelets().join('') === new Cube(3).apply("R U'").facelets().join('');

  // One step on and one back in a solution leaves the puzzle as it was, however it writes its turns.
  report.stepped = {};
  for (const [name, moves] of [['megaminx', "U2 R'"], ['square1', '/ (3,0) / (0,3) /'], ['clock', 'UR3+ DL2-'], ['gear', "U R'"], ['mixup', "M U'"]]) {
    setPuzzle(name);
    cube.apply(moves);
    const now = () => cube.facelets().join(' ');
    await solve();
    const before = now();
    let same = !!solution && solution.moves.length > 0;
    const n = same ? Math.min(3, solution.moves.length) : 0;
    for (let i = 0; i < n; i++) await stepForward(20);
    same = same && now() !== before;
    for (let i = 0; i < n; i++) await stepBack(20);
    report.stepped[name] = same && now() === before;
  }

  // Mouse: on the front face, right along the top row is U', up along the right column is R,
  // and on a 4x4 the pull takes the inner layer under the pointer alone.
  // second: another finger comes down on the cube while the first one pulls, and leaves before it.
  const pull = async (size, from, by, expected, second = false) => {
    setPuzzle(size);
    await new Promise((r) => setTimeout(r, 120));
    const el = $('stage').querySelector('canvas');
    // The camera is put in place as the view is drawn, which a busy computer does late: the pull starts
    // when the point to press stands still, on the canvas.
    const spot = () => view.toClient(new Vector3(...from)), on = el.getBoundingClientRect();
    for (let still = 0, was = spot(), late = performance.now() + 5000; still < 3 && performance.now() < late;) {
      await new Promise(requestAnimationFrame);
      const now = spot();
      const within = now.x > on.left && now.x < on.right && now.y > on.top && now.y < on.bottom;
      still = within && Math.hypot(now.x - was.x, now.y - was.y) < 0.5 ? still + 1 : 0;
      was = now;
    }
    const a = spot();
    const b = view.toClient(new Vector3(...from).add(new Vector3(...by)));
    const fire = (type, k, id = 7) => el.dispatchEvent(new PointerEvent(type, {
      clientX: a.x + (b.x - a.x) * k, clientY: a.y + (b.y - a.y) * k, pointerId: id, isPrimary: id === 7,
      button: 0, buttons: type === 'pointerup' ? 0 : 1, pointerType: second ? 'touch' : 'mouse', bubbles: true,
    }));
    fire('pointerdown', 0);
    for (let i = 1; i <= 10; i++) {
      fire('pointermove', i / 10);
      if (second && i === 6) fire('pointerdown', 0.2, 8);
      if (second && i === 8) fire('pointerup', 0.2, 8);
    }
    fire('pointerup', 1);
    await Promise.race([view.dragDone, new Promise((r) => setTimeout(r, 3000))]);
    if (second && view.dragging) return false;
    const fresh = cube.twisty ? new Twisty(cube.kind) : new Cube(cube.n);
    return cube.facelets().join(' ') === fresh.apply(expected).facelets().join(' ');
  };
  // The right button pulled down the view twice takes the camera over the top of the cube: it
  // ends upside down, which a camera held to a level horizon never does.
  const overTheTop = async () => {
    setPuzzle('mirror');
    await new Promise((r) => setTimeout(r, 120));
    const el = $('stage').querySelector('canvas'), box = el.getBoundingClientRect();
    const fire = (type, y, buttons) => el.dispatchEvent(new PointerEvent(type, {
      clientX: box.left + 24, clientY: box.top + y, button: 2, buttons, pointerId: 7, pointerType: 'mouse', isPrimary: true, bubbles: true,
    }));
    // How far a pull turns the view depends on the screen, so it pulls until upside down or six times.
    let up = 1;
    for (let n = 0; n < 6 && up >= -0.5; n++) {
      fire('pointerdown', 20, 2);
      for (let i = 1; i <= 10; i++) {
        fire('pointermove', 20 + i * 25, 2);
        await new Promise(requestAnimationFrame); // the controls take one move a frame
      }
      fire('pointerup', 270, 0);
      await new Promise((r) => setTimeout(r, 300));
      up = view.camera.up.y;
    }
    view.resetCamera();
    return up < -0.5;
  };
  report.overTheTop = await overTheTop();
  report.net = await netSelfTest();
  report.dragged = {
    topRowRight: await pull('3x3', [0, 1, 1.5], [1.2, 0, 0], "U'"),
    secondFinger: await pull('3x3', [1, 0, 1.5], [0, 1.2, 0], 'R', true),
    rightColumnUp: await pull('3x3', [1, 0, 1.5], [0, 1.2, 0], 'R'),
    innerLayer: await pull('4x4', [0.5, 0.5, 2], [0, 1.6, 0], '2R'),
    // The biggest cube: its pieces drawn as copies of one mesh, the fourth layer from the right still taken alone
    // (a sticker's middle on an odd size lies on a whole number; the pull is longer, the face being far out).
    biggest: await pull('15x15', [4, 0, 7.5], [0, 6, 0], '4R'),
    shortPullStays: await pull('3x3', [1, 0, 1.5], [0, 0.2, 0], ''),
    // Fisher: the top face is flat; its front strip pulled to the right is F, as on a cube.
    shapeTop: await pull('fisher', [0, 1.5, 1.1], [1, 0, 0], 'F'),
    // Octahedron: on the slanted face up-front-right, near the top, a pull to the right turns the top layer.
    shapeSlant: await pull('octa', [0.25, 1.8, 0.25], [0.55, 0, -0.55], "U'"),
    // Pyraminx, front face: the piece under the top tip pulled to the right turns the top two layers.
    pyraminxTop: await pull('pyraminx', [0, 1.2, 0.5834], [0.6, 0, 0], "U'"),
    // Skewb, top face near the front right corner, pulled towards the front left: the half round the
    // corner below carries it there.
    skewbHalf: await pull('skewb', [1, 1.5, 1], [-0.9, 0, 0.9], "DFR'"),
    // 2x2x3, front face, right column pulled up: only a half turn can be made there.
    towerHalf: await pull('tower', [0.5, 0, 1], [0, 1.6, 0], 'R2'),
  };

  const photo = new Cube(3).apply(scramble(3, 25).join(' '));
  const read = FACES.map((_, i) => photo.facelets().slice(i * 9, i * 9 + 9));
  const turned = [read[0], read[1], read[2], read[3], read[4].slice().reverse(), read[5]];
  const fixed = await rcs.repair({ n: 3, faces: turned });
  report.repair = fixed.ok && fixed.colors.join('') === photo.facelets().join('');

  // The settings dialog lists every tool found, and each tool its own models and levels of thinking.
  await ready;
  report.header = $('cli-name').textContent;
  fillSettings();
  report.tools = settings.clis.map((c) => {
    $('set-cli').value = c.id;
    fillModels();
    return { id: c.id, version: c.version, models: $('set-model').options.length, model: $('set-model').value, efforts: $('effort-label').hidden ? 0 : $('set-effort').options.length, effort: $('set-effort').value };
  });
  fillSettings();
  const speed = $('speed').value;
  report.pace = [120, 900].map((v) => { $('speed').value = v; return pace(); });
  $('speed').value = speed;
  report.mirrorPhotos = await mirrorSelfTest();
  report.mirror2Photos = await mirror2SelfTest();
  report.mirrorSkewbPhotos = await mirrorSkewbSelfTest();
  report.clockPhotos = await clockSelfTest();
  report.solidPhotos = await solidSelfTest();
  report.colorPhotos = await colorSelfTest();
  report.fewPhotos = await fewSelfTest();
  report.boxPhotos = await boxSelfTest();
  if (options.photos) report.dropped = await droppedTest(options.photos);
  report.timer = await timerSelfTest();
  report.learn = await learnSelfTest();
  report.shared = await shareSelfTest();

  report.ok = Object.values(report.sizes).every((s) => s.cubies === s.groups && s.scrambled)
    && Object.values(report.solved).every((s) => s.found && s.solved)
    && Object.values(report.ways).every((w) => w.found && w.good)
    && report.picture.built && report.picture.off === 0
    && report.sudoku.built && report.sudoku.off === 0
    && report.animated && report.overTheTop && Object.values(report.net).every(Boolean) && Object.values(report.dragged).every(Boolean) && Object.values(report.stepped).every(Boolean) && report.repair && report.mirrorPhotos.same && report.mirrorPhotos.solved && Object.values(report.mirror2Photos).every(Boolean) && Object.values(report.mirrorSkewbPhotos).every(Boolean) && Object.values(report.clockPhotos).every(Boolean) && Object.values(report.solidPhotos).every(Boolean) && Object.values(report.colorPhotos).every(Boolean) && Object.values(report.fewPhotos).every(Boolean) && Object.values(report.boxPhotos).every(Boolean) && Object.values(report.timer).every(Boolean) && Object.values(report.learn).every(Boolean) && Object.values(report.shared).every(Boolean) && (!report.chat || report.chat.puzzle === '5x5');
  // Every puzzle's buttons and lists once in each of the other languages; main asks afterwards for
  // the texts that were found without their words.
  for (const lang of Object.keys(LANGS).filter((code) => code !== 'tr')) {
    setLang(lang);
    relabel();
    for (const p of PUZZLES) setPuzzle(p);
    learn.checkWords();
  }
  setLang('tr');
  relabel();
  const moves = scramble(3, 25).join(' ');
  report.photoCube = new Cube(3).apply(moves).facelets().join('');
  setView(chosen);
  report.shots = [
    { name: 'app-settings', puzzle: '3x3', moves, dialog: 'settings' },
    { name: 'app-guide', puzzle: '3x3', moves, dialog: 'guide' },
    { name: 'app-net', puzzle: '3x3', moves, view: 'both' },
    { name: 'app-net-mirror', puzzle: 'mirror', moves: "R U F' L2 D B'", view: 'both' },
    { name: 'app-net-only', puzzle: '5x5', moves: "R U 2F' D2 2R B'", view: 'net' },
    { name: 'app-net-pyraminx', puzzle: 'pyraminx', moves: "U R' l B u", view: 'both' },
    { name: 'app-net-megaminx', puzzle: 'megaminx', moves: "R U F'", view: 'both' },
    { name: 'app-net-gigaminx', puzzle: 'gigaminx', moves: "R Uw F' DRw", view: 'both' },
    { name: 'app-gigaminx-wide', puzzle: 'gigaminx', moves: "R Uw F' DRw", wide: true },
    { name: 'app-net-square1', puzzle: 'square1', moves: '', view: 'both' },
    { name: 'app-net-square2', puzzle: 'square2', moves: '/ (1,0) / (0,2) / (-3,1)', view: 'both' },
    { name: 'app-net-barrel', puzzle: 'barrel', moves: "R U F'", view: 'net' },
    { name: 'app-net-axis-light', puzzle: 'axis', moves: "R U F'", view: 'both', theme: 'light' },
    ...(report.dropped ? [{ name: 'app-dropped', keep: true }] : []),
    { name: 'photo-front', puzzle: '3x3', moves, canvasOnly: true },
    { name: 'photo-back', puzzle: '3x3', moves, canvasOnly: true, back: true },
    { name: 'app-solution', puzzle: '3x3', moves, solve: 'layers', steps: 30 },
    { name: 'app-void', puzzle: 'void', moves: "R U F' L2 D B'" },
    { name: 'app-pyraminx', puzzle: 'pyraminx', moves: '' },
    { name: 'app-skewb', puzzle: 'skewb', moves: '' },
    { name: 'app-diamond', puzzle: 'diamond', moves: '' },
    { name: 'app-dino', puzzle: 'dino', moves: '' },
    { name: 'app-tower', puzzle: 'tower', moves: '' },
    { name: 'app-floppy', puzzle: 'floppy', moves: '' },
    { name: 'app-pyraminx-mixed', puzzle: 'pyraminx', moves: "U R' l B u", solve: 'short', steps: 2 },
    { name: 'app-skewb-mixed', puzzle: 'skewb', moves: "UFR DFR' UFL" },
    { name: 'app-dino-mixed', puzzle: 'dino', moves: "UFR DBL'" },
    { name: 'app-tower-mixed', puzzle: 'tower', moves: 'U R2 D F2' },
    { name: 'app-super', puzzle: 'super', moves: "M E M' U M E' M' U'" },
    { name: 'app-picture', puzzle: 'picture', moves: '' },
    { name: 'app-picture-mixed', puzzle: 'picture', moves: "R U F' L2 D", view: 'both' },
    { name: 'app-sudoku', puzzle: 'sudoku', moves: '' },
    { name: 'app-sudoku-mixed', puzzle: 'sudoku', moves: "R U F' L2 D", view: 'both' },
    { name: 'app-fisher', puzzle: 'fisher', moves: '' },
    { name: 'app-axis', puzzle: 'axis', moves: '' },
    { name: 'app-morphix', puzzle: 'morphix', moves: '' },
    { name: 'app-octa', puzzle: 'octa', moves: '' },
    { name: 'app-barrel', puzzle: 'barrel', moves: '' },
    { name: 'app-pyramorphix', puzzle: 'pyramorphix', moves: '' },
    { name: 'app-mirror2', puzzle: 'mirror2', moves: '' },
    // The puzzles of the last round, each with its net beside it.
    { name: 'app-minipyraminx', puzzle: 'minipyraminx', moves: "u l'", view: 'both' },
    { name: 'app-tetraminx', puzzle: 'tetraminx', moves: "U R' L", view: 'both' },
    { name: 'app-cuboid123', puzzle: 'cuboid123', moves: 'R2 F2', view: 'both' },
    { name: 'app-cuboid224', puzzle: 'cuboid224', moves: 'U R2 Uw F2', view: 'both' },
    { name: 'app-cuboid234', puzzle: 'cuboid234', moves: 'U2 R2 Uw2 F2', view: 'both' },
    { name: 'app-cuboid445', puzzle: 'cuboid445', moves: "U R2 Uw' Fw2", view: 'both' },
    { name: 'app-masterpyraminx', puzzle: 'masterpyraminx', moves: "U Lw' u", view: 'both' },
    { name: 'app-professorpyraminx', puzzle: 'professorpyraminx', moves: "U Lw' 4Rw", view: 'both' },
    { name: 'app-ultimate', puzzle: 'ultimate', moves: "UFR DFR'", view: 'both' },
    { name: 'app-dino4', puzzle: 'dino4', moves: "UFR DBL'", view: 'both' },
    { name: 'app-redi', puzzle: 'redi', moves: "UFR UBR'", view: 'both' },
    { name: 'app-ivy', puzzle: 'ivy', moves: '', view: 'both' },
    { name: 'app-pyraminxduo', puzzle: 'pyraminxduo', moves: "U L'", view: 'both' },
    { name: 'app-masterskewb', puzzle: 'masterskewb', moves: "UFR UBL'", view: 'both' },
    { name: 'app-rex', puzzle: 'rex', moves: '', view: 'both' },
    { name: 'app-rex-mixed', puzzle: 'rex', moves: "UFR DBL'", view: 'both' },
    { name: 'app-bicube', puzzle: 'bicube', moves: "U F R'", view: 'both' },
    { name: 'app-fused', puzzle: 'fused', moves: "U R' F", view: 'both' },
    { name: 'app-bigblock', puzzle: 'bigblock', moves: "U R' U", view: 'both' },
    { name: 'app-alcatraz', puzzle: 'alcatraz', moves: "U' R' U", view: 'both' },
    { name: 'app-mirrorskewb', puzzle: 'mirrorskewb', moves: "UFR DBL'", view: 'both' },
    { name: 'app-mirrorpyra', puzzle: 'mirrorpyra', moves: "U L' R", view: 'both' },
    { name: 'app-pyraminx6', puzzle: 'pyraminx6', moves: "5Uw L' 4Rw", view: 'both' },
    { name: 'app-jing', puzzle: 'jing', moves: "U L'", view: 'both' },
    { name: 'app-helicopter', puzzle: 'helicopter', moves: 'UF DR FL', view: 'both' },
    { name: 'app-petaminx', puzzle: 'petaminx', moves: "R 4Uw F' 3DRw", view: 'both' },
    { name: 'app-redidodeca', puzzle: 'redidodeca', moves: "U-F-R U-R-BR'", view: 'both' },
    { name: 'app-masterkilominx', puzzle: 'masterkilominx', moves: "Uw F DR'", view: 'both' },
    { name: 'app-pentultimate', puzzle: 'pentultimate', moves: "U F2 R'", view: 'both' },
    { name: 'app-starminx1', puzzle: 'starminx1', moves: "U-F-R U-R-BR'", view: 'both' },
    { name: 'app-starminx2', puzzle: 'starminx2', moves: "U F DR'", view: 'both' },
    { name: 'app-curvycopter', puzzle: 'curvycopter', moves: 'UF DR FL', view: 'both' },
    { name: 'app-supersquare1', puzzle: 'supersquare1', moves: '/ (3,0,0,3) /', view: 'both' },
    { name: 'app-ivy-mixed', puzzle: 'ivy', moves: "UFR DBR' UBL", view: 'both' },
    { name: 'app-clock', puzzle: 'clock', moves: '', view: 'both' },
    { name: 'app-gear', puzzle: 'gear', moves: '', view: '3d' },
    { name: 'app-mixup', puzzle: 'mixup', moves: '', view: '3d' },
    { name: 'app-mixup-mixed', puzzle: 'mixup', moves: "M U R' E3 F2 S", view: '3d' },
    { name: 'app-gear-mixed', puzzle: 'gear', moves: "U R' F3 U2", view: '3d' },
    { name: 'app-clock-mixed', puzzle: 'clock', moves: 'UR3+ DL2- U4+ y2 ALL1-', view: 'both' },
    { name: 'app-fadi', puzzle: 'fadi', moves: '', view: 'both' },
    { name: 'app-fadi-mixed', puzzle: 'fadi', moves: "UFR UBRw' DFLw", view: 'both' },
    { name: 'app-domino', puzzle: 'domino', moves: 'U R2 D F2', view: 'both' },
    { name: 'app-cuboid334', puzzle: 'cuboid334', moves: 'Uw R2 D F2', view: 'both' },
    { name: 'app-cuboid344', puzzle: 'cuboid344', moves: "R U2 L' Uw2", view: 'both' },
    { name: 'app-cuboid355', puzzle: 'cuboid355', moves: "R Uw2 L' Fw2", view: 'both' },
    { name: 'app-crystal', puzzle: 'crystal', moves: "R U F'", view: 'both' },
    { name: 'app-teraminx', puzzle: 'teraminx', moves: "R Uw F' 3DRw", view: 'both' },
    { name: 'app-square0', puzzle: 'square0', moves: "/ U' /", view: 'both' },
    { name: 'g3-learn-fadi-wings', puzzle: 'fadi', moves: '', learn: { step: 4, case: 0, made: 3 } },
    { name: 'g3-learn-teraminx-centres-en', puzzle: 'teraminx', moves: '', learn: { step: 2, case: 1, made: 1 }, lang: 'en' },
    { name: 'app-mirror4', puzzle: 'mirror4', moves: '' },
    { name: 'app-mirror4-mixed', puzzle: 'mirror4', moves: "R 2U F' L2 2R D B'" },
    { name: 'app-mirror5', puzzle: 'mirror5', moves: '' },
    { name: 'app-mirror5-mixed', puzzle: 'mirror5', moves: "R 2U F' L2 2R D B'" },
    { name: 'app-mirror6', puzzle: 'mirror6', moves: "R 2U F' L2 3R D B'" },
    { name: 'app-mirror7', puzzle: 'mirror7', moves: "R 2U F' L2 3R D B'" },
    { name: 'app-morphix4', puzzle: 'morphix4', moves: "R 2U F'", view: 'both' },
    { name: 'app-morphix5', puzzle: 'morphix5', moves: "R 2U F'", view: 'both' },
    { name: 'app-dodeca2', puzzle: 'dodeca2', moves: '' },
    { name: 'app-dodeca2-mixed', puzzle: 'dodeca2', moves: "R U F' R2 U'" },
    { name: 'app-fisher-mixed', puzzle: 'fisher', moves: "R U F' L2 D B' M", solve: 'short', steps: 4 },
    { name: 'app-fisher4', puzzle: 'fisher4', moves: '' },
    { name: 'app-fisher4-mixed', puzzle: 'fisher4', moves: "R 2U F' L2 2R D B'" },
    { name: 'app-windmill', puzzle: 'windmill', moves: '', view: 'both' },
    { name: 'app-windmill-mixed', puzzle: 'windmill', moves: "R U F' L2 D B' M" },
    { name: 'app-ghost', puzzle: 'ghost', moves: '', view: 'both' },
    { name: 'app-ghost-mixed', puzzle: 'ghost', moves: "R U F' L2 D B' M", view: 'both' },
    { name: 'app-axis-mixed', puzzle: 'axis', moves: "R U F'" },
    { name: 'app-morphix-mixed', puzzle: 'morphix', moves: "R U F'" },
    { name: 'app-octa-mixed', puzzle: 'octa', moves: "R U' F" },
    { name: 'app-4x4', puzzle: '4x4', moves: "R U 2F' D2 2R B'", solve: 'short', steps: 40 },
    { name: 'app-10x10', puzzle: '10x10', moves: "R U 3F' 5D2 2R B'" },
    { name: 'app-15x15', puzzle: '15x15', moves: "R U 3F' 7D2 2R B' 6Lw" },
    { name: 'app-21x21', puzzle: '21x21', moves: "R U 3F' 10D2 2R B' 9Lw", view: 'both' },
    { name: 'app-mirror', puzzle: 'mirror', moves: "R U F' L2 D B'" },
    { name: 'app-7x7', puzzle: '7x7', moves: "R U 2F' 3Lw D2 B'" },
    { name: 'app-floppy-mixed', puzzle: 'floppy', moves: 'R2 F2' },
    { name: 'app-offline', puzzle: '3x3', moves, offline: true },
    { name: 'app-settings-offline', puzzle: '3x3', moves, dialog: 'settings', offline: true },
    { name: 'app-offline-pl', puzzle: '3x3', moves, offline: true, lang: 'pl' },
    { name: 'app-light', puzzle: '3x3', moves, theme: 'light' },
    { name: 'app-settings-light', puzzle: '3x3', moves, dialog: 'settings', theme: 'light' },
    { name: 'app-white', puzzle: '3x3', moves, theme: 'white' },
    { name: 'app-puzzles', puzzle: '3x3', moves, puzzles: true },
    { name: 'app-puzzles-light', puzzle: '3x3', moves, puzzles: true, theme: 'light' },
    { name: 'app-puzzles-white', puzzle: '3x3', moves, puzzles: true, theme: 'white' },
    { name: 'app-4x4-light', puzzle: '4x4', moves: "R U 2F' D2 2R B'", theme: 'light' },
    { name: 'app-4x4-white', puzzle: '4x4', moves: "R U 2F' D2 2R B'", theme: 'white' },
    { name: 'app-update', puzzle: '3x3', moves, update: '0.11.0' },
    { name: 'app-update-light', puzzle: '3x3', moves, update: '0.11.0', theme: 'light' },
    { name: 'app-en', puzzle: '3x3', moves, solve: 'layers', steps: 3, view: 'both', lang: 'en' },
    { name: 'app-pl', puzzle: '3x3', moves, solve: 'layers', steps: 3, view: 'both', lang: 'pl' },
    { name: 'app-settings-en', puzzle: '3x3', moves, dialog: 'settings', lang: 'en' },
    { name: 'app-settings-pl', puzzle: '3x3', moves, dialog: 'settings', lang: 'pl' },
    { name: 'app-pl-skewb', puzzle: 'skewb', moves: "UFR DFR' UFL", solve: 'short', steps: 2, lang: 'pl' },
    { name: 'app-en-5x5', puzzle: '5x5', moves: "R U 2F' D2 2R B'", solve: 'short', steps: 5, lang: 'en' },
    // The five later languages: the page and Settings in each (main takes each again in the smallest window).
    ...['fr', 'es', 'pt', 'it', 'de'].flatMap((lang) => [
      { name: 'app-' + lang, puzzle: '3x3', moves, solve: 'layers', steps: 3, view: 'both', lang },
      { name: 'app-settings-' + lang, puzzle: '3x3', moves, dialog: 'settings', lang },
    ]),
    { name: 'app-offline-de', puzzle: '3x3', moves, offline: true, lang: 'de' },
    { name: 'app-puzzles-de', puzzle: '4x4', moves: "R U 2F' D2 2R B'", puzzles: true, lang: 'de' },
    { name: 'app-fr-megaminx', puzzle: 'megaminx', moves: "R U F'", lang: 'fr' },
    // The timer: empty, timing, asking whether the puzzle was solved, and with a list of times.
    ...['dark', 'light'].flatMap((theme) => ['idle', 'run', 'ask', 'list'].map((state) => (
      { name: 'app-timer-' + state + (theme === 'dark' ? '' : '-light'), puzzle: '3x3', moves: '', timer: state, theme }))),
    { name: 'app-timer-list-white', puzzle: '3x3', moves: '', timer: 'list', theme: 'white' },
    { name: 'app-timer-list-de', puzzle: '3x3', moves: '', timer: 'list', lang: 'de' },
    { name: 'app-timer-ask-de', puzzle: '3x3', moves: '', timer: 'ask', lang: 'de' },
    { name: 'app-timer-pl-pyraminx', puzzle: 'pyraminx', moves: '', timer: 'list', lang: 'pl' },
    // The lessons: a step with its case half played, in each theme, another language, other puzzles.
    { name: 'app-learn-cross', puzzle: '3x3', moves: '', learn: { step: 2, case: 3, made: 2 } },
    { name: 'app-learn-cross-light', puzzle: '3x3', moves: '', learn: { step: 2, case: 3, made: 2 }, theme: 'light' },
    { name: 'app-learn-middle-white', puzzle: '3x3', moves: '', learn: { step: 4, case: 0, made: 5 }, theme: 'white' },
    { name: 'app-learn-notation', puzzle: '3x3', moves: '', learn: { step: 1, case: 1, made: 0 } },
    { name: 'app-learn-ycross-de', puzzle: '3x3', moves: '', learn: { step: 5, case: 1, made: 4 }, lang: 'de' },
    { name: 'app-learn-turned-fr', puzzle: '3x3', moves: '', learn: { step: 8, case: 0, made: 99 }, lang: 'fr', theme: 'light' },
    { name: 'app-learn-2x2', puzzle: '2x2', moves: '', learn: { step: 2, case: 1, made: 3 } },
    { name: 'app-learn-super-en', puzzle: 'super', moves: '', learn: { step: 9, case: 1, made: 8 }, lang: 'en' },
    { name: 'app-learn-fisher', puzzle: 'fisher', moves: '', learn: { step: 0, case: 0, made: 0 } },
    { name: 'app-learn-morphix', puzzle: 'morphix', moves: '', learn: { step: 3, case: 0, made: 1 }, theme: 'light' },
    { name: 'app-learn-void-pl', puzzle: 'void', moves: '', learn: { step: 9, case: 0, made: 6 }, lang: 'pl' },
    // The guided solve: the scramble to copy, a step part way, a big cube's step.
    { name: 'app-learn-guided-start', puzzle: '3x3', moves: '', learn: { guided: 0, made: 6 } },
    { name: 'app-learn-guided-cross-en', puzzle: '3x3', moves: '', learn: { guided: 1, made: 3 }, lang: 'en', theme: 'light' },
    { name: 'app-learn-guided-4x4-white', puzzle: '4x4', moves: '', learn: { guided: 2, made: 5 }, theme: 'white' },
    // Big cubes: the reduction method, each size its own lesson.
    { name: 'app-learn-4x4-centre', puzzle: '4x4', moves: '', learn: { step: 2, case: 0, made: 1 } },
    { name: 'app-learn-4x4-oll-light', puzzle: '4x4', moves: '', learn: { step: 9, case: 0, made: 6 }, theme: 'light' },
    { name: 'app-learn-5x5-edges-en', puzzle: '5x5', moves: '', learn: { step: 6, case: 0, made: 1 }, lang: 'en', theme: 'white' },
    { name: 'app-learn-7x7-flip-fr', puzzle: '7x7', moves: '', learn: { step: 7, case: 2, made: 4 }, lang: 'fr', theme: 'light' },
    { name: 'app-learn-14x14-pll-de', puzzle: '14x14', moves: '', learn: { step: 10, case: 0, made: 4 }, lang: 'de' },
    { name: 'app-learn-15x15-notation', puzzle: '15x15', moves: '', learn: { step: 1, case: 6, made: 0 } },
    // Part 3: the twisty puzzles' lessons (g3-), desktop, dark and light, other languages.
    { name: 'g3-learn-megaminx-layers', puzzle: 'megaminx', moves: '', learn: { step: 4, case: 2, made: 4 } },
    { name: 'g3-learn-megaminx-co-light', puzzle: 'megaminx', moves: '', learn: { step: 8, case: 0, made: 9 }, theme: 'light' },
    { name: 'g3-learn-pyraminx-last', puzzle: 'pyraminx', moves: '', learn: { step: 5, case: 0, made: 3 } },
    { name: 'g3-learn-pyraminx-notation-en', puzzle: 'pyraminx', moves: '', learn: { step: 1, case: 2, made: 0 }, lang: 'en' },
    { name: 'g3-learn-skewb-centres-light', puzzle: 'skewb', moves: '', learn: { step: 3, case: 0, made: 4 }, theme: 'light' },
    { name: 'g3-learn-diamond-placed-de', puzzle: 'diamond', moves: '', learn: { step: 3, case: 0, made: 3 }, lang: 'de' },
    { name: 'g3-learn-dino-top-white', puzzle: 'dino', moves: '', learn: { step: 4, case: 0, made: 2 }, theme: 'white' },
    { name: 'g3-learn-tower-middle-fr', puzzle: 'tower', moves: '', learn: { step: 3, case: 1, made: 3 }, lang: 'fr', theme: 'light' },
    { name: 'g3-learn-floppy-edges', puzzle: 'floppy', moves: '', learn: { step: 3, case: 0, made: 2 } },
    { name: 'g3-learn-fto-centres-es', puzzle: 'fto', moves: '', learn: { step: 4, case: 0, made: 5 }, lang: 'es' },
    { name: 'g3-learn-kilominx-intro-pt', puzzle: 'kilominx', moves: '', learn: { step: 0, case: 2, made: 0 }, lang: 'pt' },
    { name: 'g3-learn-square1-shape', puzzle: 'square1', moves: '', learn: { step: 2, case: 1, made: 1 } },
    { name: 'g3-learn-gigaminx-centres', puzzle: 'gigaminx', moves: '', learn: { step: 2, case: 0, made: 1 } },
    { name: 'g3-learn-square2-bottom', puzzle: 'square2', moves: '', learn: { step: 3, case: 0, made: 2 } },
    { name: 'g3-learn-fisher4-centres', puzzle: 'fisher4', moves: '', learn: { step: 11, case: 0, made: 3 } },
    { name: 'g3-learn-square1-parity-it-light', puzzle: 'square1', moves: '', learn: { step: 6, case: 0, made: 10 }, lang: 'it', theme: 'light' },
    { name: 'g3-learn-skewb-layer-pl', puzzle: 'skewb', moves: '', learn: { step: 2, case: 2, made: 1 }, lang: 'pl' },
  ];
  return report;
};
