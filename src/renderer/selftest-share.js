// The built-in check of the links (selftest.js): a solution shared, opened again from its link, undone.
import { Cube } from '../core/cube.js';
import { Twisty } from '../core/twisty.js';
import { snapshot, encodeShare, decodeShare } from '../core/share.js';
import { t } from './i18n.js';
import { putMarks } from '../core/marks.js';
import { rcs, $, view, puzzle, cube, solution, queue, lastNote, set } from './state.js';
import { setPuzzle } from './stage.js';
import { turn, undo } from './moves.js';
import { solve, stepForward, closeSolution, stateKey } from './solve.js';
import { linkOf, openShared, linkInAddress } from './share.js';
import { showColors, shownColors } from './view3d.js';

const until = async (done) => { for (let i = 0; i < 100 && !done(); i++) await new Promise((r) => setTimeout(r, 50)); return done(); };
const mix = async (name, moves) => { setPuzzle(name); for (const m of moves) turn(m, 0); await queue; };

// A plain cube travels as its colours, any other as its pieces.
const how = () => (!cube.twisty && cube.kind === 'nxn' ? cube.facelets().join('') : stateKey());

export async function shareSelfTest() {
  const out = {};
  for (const [name, moves] of [['3x3', ['R', "U'", 'F2', 'M']], ['mirror', ['R', 'U', "F'"]], ['picture', ['R', 'U2']], ['sudoku', ['F', 'U2']],
    ['pyraminx', ['U', "R'"]], ['square1', ['/', '(3,0)', '/']], ['clock', ['UR3+', 'DL2-']], ['gear', ['U', "R2'"]], ['mixup', ['U', "M3'"]], ['5x5', ['R', '2U', "3Fw'"]]]) {
    await mix(name, moves);
    if (name === '3x3') { // a cube read from photos: its own colours, and squares that are a guess
      putMarks(cube, Array.from({ length: 54 }, (_, i) => (i < 4 ? 'guess' : null)));
      showColors({ W: 0xeeeeee, Y: 0xddcc11, R: 0xaa1122, O: 0xff7711, G: 0x119944, B: 0x0133aa });
    }
    const stood = how(), way = await solve('short') && solution;
    const link = way ? await linkOf(way) : '', code = link.split('#s=')[1];
    await mix('skewb', ['UFR']);
    const own = stateKey(), opened = await openShared(code);
    out[name] = opened && puzzle === name && how() === stood && view.cube === cube
      && solution.at === 0 && solution.moves.join(' ') === way.moves.join(' ') && !$('solution').hidden
      && $('chips').children.length === way.moves.length;
    if (name === '3x3') out.guess = !!shownColors() && shownColors().W === 0xeeeeee && lastNote.includes('⚠');
    if (name === 'picture' || name === 'sudoku') out[name] &&= !!cube.pictures;
    while (solution && solution.at < solution.moves.length) stepForward(0);
    await queue;
    out[name] &&= cube.isSolved();
    await undo('back');
    out[name + 'Undone'] = puzzle === 'skewb' && stateKey() === own && !solution && !shownColors() && !history.state?.shared;
  }

  // The button under the solution: the link is copied, or shown where the clipboard is not to be had.
  await mix('3x3', ['R', 'U']);
  await solve('short');
  const link = await linkOf(solution);
  $('share').click();
  const dialog = $('cards'), poster = $('cards-poster');
  await until(() => $('cards-styles').children.length);
  out.cards = dialog.open && document.fonts.check('600 20px Sora', 'a\u015f') && [...document.fonts].some((f) => f.status === 'loaded') && poster.width === 1080 && poster.height === 1440 && $('cards-watch').hidden
    && poster.getAttribute('aria-label').includes(solution.moves.length + ' ' + t('hamlede çözüldü'));
  // Each of the four styles makes another picture, and the one chosen is kept.
  {
    let kept = null, pictures = new Set();
    try { kept = localStorage.getItem('cardStyle'); } catch { /* nothing kept */ }
    const styles = [...dialog.querySelectorAll('#cards-styles input')];
    for (const input of styles) { input.click(); pictures.add(poster.toDataURL()); }
    out.styles = styles.length === 4 && pictures.size === 4 && localStorage.getItem('cardStyle') === styles[3].value;
    if (kept === null) localStorage.removeItem('cardStyle'); else localStorage.setItem('cardStyle', kept);
  }
  out.picture = !!await until(() => !$('cards-picture').disabled);
  $('cards-link').click();
  const box = await until(() => $('cards-out').textContent && $('cards-out'));
  out.button = !!box && (!box.querySelector('input') || box.querySelector('input').value === link);
  out.message = !!$('messages').lastElementChild.querySelector('button.share');
  out.address = link.startsWith('http') && link.includes('/renderer/') && (await decodeShare(link.split('#s=')[1])).moves.length === solution.moves.length;
  closeSolution();
  out.closed = !dialog.open;

  // The app already open: a link put in its address is opened, and taken out of the address.
  await mix('skewb', ['UFR']);
  location.hash = '#s=' + link.split('#s=')[1];
  out.whileOpen = !!await until(() => solution && solution.shared) && puzzle === '3x3' && !location.hash && !!history.state?.shared
    && !!await until(() => dialog.open) && !$('cards-watch').hidden;
  // One that cannot be opened leaves it on screen, and a page loaded again opens it still.
  const good = link.split('#s=')[1], shown = solution;
  for (const [name, code, busy] of [['kept', good.slice(0, -5), false], ['keptBusy', good, true]]) {
    const notes = $('messages').children.length, was = $('photo-kind').disabled;
    $('photo-kind').disabled = busy;
    location.hash = '#s=' + code;
    out[name] = !!await until(() => $('messages').children.length > notes) && solution === shown && !location.hash && history.state?.shared === shown.shared;
    $('photo-kind').disabled = was;
  }
  closeSolution();
  out.forgotten = !history.state?.shared;

  // Moves that leave a 3x3 unsolved are not called a solution.
  const cross = await encodeShare({ puzzle: '3x3', ...snapshot(new Cube(3).apply('R U')), moves: ["U'"] });
  out.part = await openShared(cross) && lastNote.includes(t('Paylaşılan {n} hamle. ▶ ile adım adım izle. Sonunda küp tümüyle çözülmüş olmaz.', { n: 1 }));
  closeSolution();

  // A link without its moves is solved where it is opened, and a change to the puzzle ends that.
  {
    const c = new Cube(4).apply("R 2U' 3Fw2 D L2 2B"), way = await rcs.solve({ n: 4, colors: c.facelets() });
    const sent = (moves) => encodeShare({ puzzle: '4x4', ...snapshot(c), moves, stages: way.stages, most: 0 });
    const code = await sent([...way.moves, ...way.moves]);
    await mix('skewb', ['UFR']);
    const own = stateKey();
    out.anew = code[0] === '2' && await openShared(code) && puzzle === '4x4' && how() === c.facelets().join('') && solution.shared === code
      && linkInAddress() === code && $('messages').lastElementChild.textContent.includes(t('Hamleler, bağlantıyı gönderenin çözümünden farklı (onunki {n} hamle): bu çözüm burada yeniden hesaplandı.', { n: way.moves.length * 2 }));
    await undo('back');
    out.anewUndone = puzzle === 'skewb' && stateKey() === own && !solution && linkInAddress() === null;
    // Mixed further, the short search takes its whole second: time enough to turn the cube meanwhile.
    c.apply("F 2R U2 3Rw' B 2F D' L 2U2 R' 3Uw F2 2L B' U 2D R2 F'");
    const waiting = openShared(await sent(way.moves));
    await until(() => $('solve').disabled);
    await turn('U', 0);
    closeSolution();
    out.anewLeft = !await waiting && !solution && !$('solve').disabled && linkInAddress() === null;
    // A broken link opened meanwhile does not take the place of the one being solved.
    const lasting = await sent(way.moves), going = openShared(lasting);
    await until(() => $('solve').disabled);
    location.hash = '#s=1rAAAA';
    out.anewKept = !!await until(() => !location.hash) && await going && solution.shared === lasting && linkInAddress() === lasting;
    closeSolution();
    // A Megaminx sent without its moves is opened too.
    const mega = new Twisty('megaminx').apply('U R'), megaLink = () => encodeShare({ puzzle: 'megaminx', ...snapshot(mega), moves: ["R'", "U'"], stages: [], most: 0 });
    out.anewTwisty = await openShared(await megaLink()) && puzzle === 'megaminx' && solution.moves.length > 0;
    closeSolution();
  }

  // A broken one changes nothing and says one thing.
  await mix('skewb', ['UFR']);
  const before = stateKey(), said = $('messages').children.length;
  out.broken = !await openShared(link.split('#s=')[1].slice(0, -5)) && puzzle === 'skewb' && stateKey() === before && $('messages').children.length === said + 1;
  set.queue(Promise.resolve());
  setPuzzle('3x3');
  return out;
}
