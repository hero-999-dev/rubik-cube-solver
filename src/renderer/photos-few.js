// A plain 2x2 or 3x3 built from one to five photos. A photo of a corner shows three faces, one taken
// straight on shows one; what no photo shows is filled in with a cube that fits. That is a guess and is
// said to be one: the squares not seen are marked on the cube, and so are those read with doubt. The
// reading and the search run in the solver process (core/few-ask.js), so the window goes on meanwhile.
import { DOUBT } from '../core/corner.js';
import { countMarks, marksNow, putMarks } from '../core/marks.js';
import { getLang, t } from './i18n.js';
import { rcs, $, view, cube, queue } from './state.js';
import { setPuzzle, drawNet } from './stage.js';
import { keepOf } from './moves.js';
import { holdText } from './solve.js';
import { showColors } from './view3d.js';
import { showPalette } from './paint.js';
import { note, busy, setBusy, addMessage } from './chat.js';
import { goOn, pixels, cap } from './photos-mirror.js';
import { colorSet, colorSide, forgetColors, readGrid } from './photos-cube.js';

// What a cube was built from is kept on the cube itself (cube.few), so undo brings it back with the cube:
// { id: the same for the guesses offered one after another, photos, n, chat, based: painted squares were
// taken as known, own: its colours were sorted by likeness, the letters being labels, kinds: what they stand
// for (core/few-ask.js), look: the colours it is drawn in, touched: a square was painted since, offered: that the rest can be completed again was said }.
let chat = {}; // the chat they were added in: a new one knows nothing of them
// Photos read before that are not those of the cube on screen, the newest first: { photos, n, base, held,
// loose, newer, kinds, look }. newer: no cube was found for them and they came after the one on screen; the others are
// of a cube that made way for one built from a photo that did not agree with it. A photo taken again may
// belong to any of them.
let left = [];
const LEFT = 2; // how many of those are kept, as each takes time to compare
const setAside = (set) => {
  // The same photos put aside before, with other squares, make way for these.
  const rest = left.filter((s) => s.n !== set.n || !s.photos.every((p) => set.photos.some((q) => q.blob === p.blob)));
  left = [{ ...set, photos: set.photos.map((p) => ({ ...p })) }, ...rest].slice(0, LEFT);
};
export const dropLeft = () => { left = []; }; // the cube is mixed or put back: what comes next is another one
const fewNow = () => (cube.few && cube.few.chat === chat && cube.few.n === cube.n && cube.kind === 'nxn' ? cube.few : null);
export const forgetFew = () => { chat = {}; left = []; };
export const chatNow = () => chat;

export const wordsOf = (list) => list.map((i) => t('{n}. fotoğraf', { n: i + 1 })).join(', ');
export const buttonOn = (el, label, press) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', press);
  el.append(button);
  $('messages').scrollTop = $('messages').scrollHeight; // it came after the message was scrolled to
};

// How many cubes fit, as people write a number: whole up to a million, beyond that by its size alone.
function countText(total) {
  const value = Number(total);
  if (value < 1e6) return value.toLocaleString(getLang());
  const [m, e] = value.toExponential(1).split('e+');
  return `${Number(m).toLocaleString(getLang())} × 10` + [...e].map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
}

// The line that says work goes on, with what is being done in it; run(say) does the work.
export async function whileWaiting(run) {
  setBusy(true);
  $('send').disabled = true;
  const wait = addMessage('ai wait', ''), label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  try {
    return await run((text) => { label.textContent = text; });
  } catch (err) {
    note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    return false;
  } finally {
    wait.remove();
    setBusy(false);
    $('send').disabled = false;
  }
}

const viewOf = (p) => ({ ...p.few, face: p.face || '' });
export const ask = async (payload) => {
  const r = await rcs.few(payload);
  if (r.error) throw new Error(r.error);
  return r;
};
const complete = (payload) => ask({ step: 'complete', ...payload });

// The squares of the cube on screen that are known: all but those that are a guess, or that a photo
// showed while where it lies is one.
const known = () => { const marks = marksNow(cube); return cube.facelets().map((c, i) => (marks[i] === 'guess' || marks[i] === 'place' ? null : c)); };
const placed = () => marksNow(cube).includes('place');

// photos: one to five { blob, face }. quiet: there is an AI to pass the photos on to, so a reading
// that failed is not gone into. Returns 'built', 'part' (built, but not every photo could be read), 'unread'
// (none could) or false.
export function fewFromPhotos(photos, quiet) {
  const n = cube.n; // the size chosen, whatever is chosen while the photos are read
  return whileWaiting(async (say) => {
    await queue;
    await view.dragDone;
    const at = cube, stood = keepOf(cube).key;
    for (let i = 0; i < photos.length; i++) {
      const p = photos[i];
      if (p.few && p.few.n === n) continue;
      say(t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length }));
      const { data, width, height } = await pixels(p.blob);
      p.few = { ...await rcs.few({ step: 'read', n, image: { data, width, height } }), n };
      if (p.few.error) throw new Error(p.few.error);
    }
    const lost = photos.map((_p, i) => i).filter((i) => !photos[i].few.ok), good = photos.filter((p) => p.few.ok);
    if (!good.length) {
      if (!quiet) note(unreadText(photos, lost));
      return 'unread';
    }
    const built = await build(good, n, { say, quiet, at, stood, numbers: good.map((p) => photos.indexOf(p)), missing: lost.length ? unreadText(photos, lost) : '' });
    return built && (lost.length ? 'part' : 'built');
  });
}

// A cube from photos that were read, put on screen, or what is wrong with them said. They are taken as more
// of the same cube when they agree with photos read before; if they agree with none they are used alone
// and that is said. at, stood: the cube on screen when the work began and how it stood; numbers: which of
// the photos sent each of them was; missing: what to say of those that could not be read.
async function build(good, n, { say, quiet = false, at, stood, numbers, missing = '' }) {
  say(t('Parçalar yerleştiriliyor'));
  const now = fewNow(), few = now && now.n === n ? now : null, base = few && (few.touched || few.based) ? known() : null;
  const screen = few && { photos: few.photos, n, base, held: base && marksNow(cube), loose: placed(), screen: true, kinds: few.kinds, look: few.look };
  // As many new photos as before, or more, are the whole set taken again.
  const newer = left.filter((s) => s.newer && (good.length === 1 || good.length < s.photos.length));
  const sets = [...newer, screen, ...left.filter((s) => !s.newer)]
    .filter((s) => s && s.n === n && !s.photos.some((p) => good.some((q) => q.blob === p.blob)));
  const measured = few || (colorSet && colorSide === n && !cube.isSolved());
  const r = await ask({ step: sets.length ? 'join' : 'complete', photos: good.map(viewOf), n,
    ...(sets.length && { sets: sets.map((s) => ({ photos: s.photos.map(viewOf), base: s.base, held: s.held, kinds: s.kinds, loose: s.loose, screen: !!s.screen })) }) });
  if (!r.ok) {
    setAside({ photos: good, n, newer: true });
    if (!quiet) failed(good, r, n, numbers, missing);
    return false;
  }
  const old = sets[r.set], joined = r.how === 'added' || r.how === 'replaced', more = missing ? [missing] : [];
  if (joined) more.push(r.how === 'replaced' ? t('Yeni fotoğraf, öncekilerden uymayan birinin yerine kullanıldı.')
    : old.screen ? t('Yeni fotoğraf ekrandaki küpün fotoğraflarına eklendi.')
      : old.newer ? t('Yeni fotoğraf, daha önce kurulamayan fotoğraflarla birlikte kullanıldı.') : t('Yeni fotoğraf, önceki küpün fotoğraflarıyla birlikte kullanıldı.'));
  else if (old) more.push(r.how === 'many' ? t('Öncekilerle birlikte altıdan fazla fotoğraf oluyor; küp yalnızca yeni eklenen fotoğraflardan kuruldu.')
    : r.how === 'time' ? t('Yeni fotoğrafın öncekilere uyup uymadığı zamanında anlaşılamadı; küp yalnızca yeni fotoğraftan kuruldu.')
      : old.screen ? t('Yeni fotoğraf ekrandaki küpe uymuyor; küp yalnızca yeni fotoğraftan kuruldu.')
        : old.newer ? t('Yeni fotoğraf, daha önce kurulamayan fotoğraflara uymuyor; küp yalnızca yeni fotoğraftan kuruldu.')
          : t('Yeni fotoğraf önceki küpün fotoğraflarına uymuyor; küp yalnızca yeni fotoğraftan kuruldu.'));
  if (r.unfit) more.push(t('Boyanan kareler fotoğraflara uymadı ve kullanılmadı.'));
  const changed = cube !== at || keepOf(cube).key !== stood;
  if (changed) more.push(t('Fotoğraflar okunurken küp değişti; yerine fotoğraflardan kurulan küp geldi.'));
  if (changed || (measured && !(joined && old.screen))) more.push(t('Ekrandaki önceki küp «Geri al» ile geri gelir.'));
  // The new photo may be the one read wrong: the photos it did not agree with wait for it to be taken again.
  if (joined && r.total === '1') left = [];
  else {
    left = left.filter((s) => !joined || s !== old).map((s) => ({ ...s, newer: false }));
    if (screen && sets.includes(screen) && !(joined && old === screen)) setAside({ ...screen, screen: false, newer: false });
  }
  shown(r, { photos: joined ? [...r.used.map((i) => old.photos[i]), ...good] : good, n, base: r.based ? old.base : null, held: old && old.held, look: r.based ? old.look : null, more, numbers });
  return true;
}

function unreadText(photos, lost) {
  const size = photos.map((p) => p.few.size).find(Boolean), who = photos.length > 1 ? wordsOf(lost) : t('Fotoğraf');
  return cap(t('{photos}: küp okunamadı.', { photos: who })) + ' '
    + (size ? t('Fotoğrafta {size}x{size} bir küp görünüyor olabilir; öyleyse bulmacayı «Fotoğraftaki bulmaca» kutusundan seç.', { size })
      : t('Küpü aydınlık bir yerde, düz bir zeminde yeniden çek: ya üç yüzü görünen bir köşesinden ya da bir yüzünün tam karşısından.'));
}

const mirrorText = () => t('Fotoğraf aynadaki gibi ters çevrilmiş olabilir (ön kamera bunu yapar); öyleyse eldeki küp bu değil. Arka kamerayla yeniden çek.');

// The photo that would settle a cube whose colours may not be the usual ones (ask of complete, core/few-ask.js).
const wantedText = (ask) => t(ask === 'opposite' ? 'Küpün renkleri alışılmış renklerden farklıysa karşı köşenin fotoğrafı da gerekir.'
  : ask === 'rest' ? 'Küpün renkleri alışılmış renklerden farklıysa görünmeyen yüzlerin fotoğrafları da gerekir.'
    : 'Küpün renkleri alışılmış renklerden farklıysa altı yüzün altı fotoğrafı birlikte gerekir.');

// The photos were read, but no cube has these colours. What was read is shown, to be set right.
// numbers: which of the photos sent each of them was; missing: what to say of those not read at all.
function failed(sent, r, n, numbers, missing = '') {
  const photos = sent.map((p) => ({ ...p })); // the chat may forget what it read in them
  const tell = (text) => note(missing ? text + '\n' + missing : text);
  if (r.problem === 'odd') {
    tell(r.ask === 'rest' ? t('Bu küpün renkleri alışılmış renklerden farklı. Görünmeyen yüzlerin fotoğrafları da eklenirse okunabilir.')
      : t('Bu küpün renkleri alışılmış renklerden farklı; bu kadar az fotoğrafta hangi rengin ne olduğu anlaşılamıyor. Altı yüzün altı fotoğrafı birlikte eklenirse okunabilir.'));
    return;
  }
  if (r.problem === 'sameface') {
    tell(t('{a} ile {b}: orta kareler aynı renkte görünüyor. Aynı yüz iki kez çekilmiş olabilir.',
      { a: wordsOf([numbers[r.views[0]]]), b: wordsOf([numbers[r.views[1]]]) }));
    return;
  }
  const said = tell((r.problem === 'time' ? t('Fotoğraflara uyan küpler zamanında bulunamadı. Bir fotoğraf daha eklersen arama kısalır.')
    : t('Renkler okundu ama parçalar gerçek bir küpe uymuyor; birkaç kare yanlış okunmuş olabilir.'))
    + ' ' + t('Aşağıda her fotoğraftan okunan renkler var. Fotoğrafıyla tutmayan kareye tıkla (renk sırayla değişir), sonra «Yeniden kur»a bas; ya da o fotoğrafı yeniden çek.')
    + (r.ask ? '\n' + wantedText(r.ask) : '')
    + (r.mirrored.length ? '\n' + mirrorText() : ''));
  // A photo of a corner gives three grids, in the order its faces are read.
  const faces = r.cells.flatMap((cells, p) => Object.entries(cells).filter(([, list]) => list).map(([f, list]) => ({ p, f, list })));
  const near = (r.repairs || []).map(({ view: p, face, cell }) => faces.findIndex((x) => x.p === p && (photos[p].few.kind === 'face' || x.f === face)) + ',' + cell);
  const doubted = faces.flatMap(({ list }, k) => list.map((c, i) => (c.doubt > DOUBT ? k + ',' + i : '')).filter(Boolean));
  said.append(...readGrid(faces.map(({ p }) => wordsOf([numbers[p]])), faces.map(({ list }) => list.map((c) => c.name)), n, near.length ? near : doubted, (now) => {
    if (busy) return;
    const fixed = photos.map((p, i) => {
      const own = faces.map((x, k) => ({ ...x, k })).filter((x) => x.p === i);
      // A square left as it was is no surer than before.
      const cells = (k) => now[k].map((name, c) => (name === faces[k].list[c].name ? faces[k].list[c] : { name, doubt: 0, next: name }));
      const byHand = p.byHand || own.some(({ k, list }) => now[k].some((name, c) => name !== list[c].name));
      return { ...p, byHand, few: p.few.kind === 'face' ? { ...p.few, cells: cells(own[0].k) } : { ...p.few, faces: Object.fromEntries(own.map((x) => [x.f, cells(x.k)])) } };
    });
    whileWaiting(async (say) => {
      await queue;
      await view.dragDone;
      return build(fixed, n, { say, at: cube, stood: keepOf(cube).key, numbers });
    });
  }));
  $('messages').scrollTop = $('messages').scrollHeight; // the grids came after the message was scrolled to
}

// Puts one of the cubes that fit on screen, its squares marked. way: { colors, unseen, loose }; few: what
// it was made from.
function putGuess(way, doubt, few) {
  setPuzzle(few.n + 'x' + few.n);
  cube.few = few;
  cube.labels = few.own;
  cube.setFacelets(way.colors);
  showColors(few.look);
  view.recolor();
  showPalette();
  const guessed = new Set(way.unseen), loose = new Set(way.loose);
  putMarks(cube, way.colors.map((_c, i) => (guessed.has(i) ? 'guess' : loose.has(i) ? 'place' : i in doubt ? 'doubt' : null)));
  view.sync();
  drawNet();
  view.resetCamera();
}

// The cube found put on screen and said to be what it is. base: the squares known beforehand, held:
// the marks of the cube they are from; more: lines to say besides; numbers: which of the photos sent each
// was, when some of those could not be read; look: the colours it was drawn in, when r says none.
function shown(r, { photos, n, base = null, held = null, look = null, more = [], numbers = null }) {
  const doubt = { ...r.doubt };
  // A square doubted before stays so: nothing new was seen of it.
  if (base) held.forEach((m, i) => { if (m === 'doubt') doubt[i] ??= r.likely.colors[i]; });
  const all = 6 * n * n, hidden = r.likely.unseen.length, seen = all - hidden, d = Object.keys(doubt).length;
  // Where the photos lie otherwise next to each other the doubted squares do too, so that such a cube
  // is offered only when none is doubted.
  const ways = r.list.map((colors, i) => ({ colors, unseen: r.unseen[i], loose: r.loose[i] })).filter((_way, i) => !d || r.layout[i] === r.layout[0]);
  // Copies: the chat forgets what it read in a photo when it is read as another puzzle.
  const mine = { id: {}, photos: photos.map((p) => ({ ...p })), n, chat, based: !!base, own: !!r.own, kinds: r.kinds || null, look: r.look || (r.own ? look : null), touched: false, offered: false }, loose = ways[0].loose.length;
  putGuess(ways[0], doubt, mine);
  forgetColors(); // the photos of a set of six read earlier have nothing to do with this cube
  const total = countText(r.total), one = r.exact && r.total === '1', painted = !!base || photos.some((p) => p.byHand);
  const strange = !r.own && (r.scheme === 'other' || r.mirrored.length > 0); // the colours do not lie as on a usual cube
  // Colours sorted by likeness fit the pieces, but one that was sorted wrong may fit them too.
  const sure = !hidden && !d && one && !strange && !r.own;
  const first = sure && !painted
    ? t('Küp fotoğraflardan ölçülerek kuruldu ✔ {total} karenin hepsi fotoğraflarda görünüyor ve onlara uyan tek küp bu.', { total: all })
    : !hidden && d ? t('Küp kuruldu ama kesin değil ⚠: {total} karenin hepsi biliniyor, {d} tanesi kuşkulu okundu.', { total: all, d })
      : !hidden ? (one && strange ? t('Küp kuruldu ama kesin değil ⚠: {total} karenin hepsi biliniyor.', { total: all }) : one ? t('Küp kuruldu: {total} karenin hepsi fotoğraftan ya da boyayla biliniyor.', { total: all })
        : t('Küp kuruldu ama kesin değil ⚠: karelerin hepsi görünüyor, ama fotoğraflar {count} küpe uyuyor.', { count: total }))
        : (painted ? t('Bu bir tahmin ⚠: {seen}/{total} kare fotoğraftan ya da boyayla biliniyor, {k} kare tahmin edildi.', { seen, total: all, k: hidden })
          : r.whole ? t('Bu bir tahmin ⚠: fotoğraflar küpün her yerini gösteriyor, ama iyi okunamayan {k} kare tahmin edildi.', { k: hidden })
            : t('Bu bir tahmin ⚠: {seen}/{total} kare fotoğrafta görünüyor, {k} kare tahmin edildi.', { seen, total: all, k: hidden }))
          + ' ' + (one ? t('Okunan renklere uyan tek küp bu.') : r.exact ? t('Bilinen karelere {count} farklı küp uyuyor.', { count: total })
            : t('Bilinen karelere uyan küp sayısı en çok {count}.', { count: total }));
  const views = photos.map((p) => p.few), lines = [first, ...more];
  if (r.own) lines.push(mine.look ? t('Bu küpün renkleri alışılmış renklerden farklı: benzer renkler bir araya getirildi ve küp fotoğraflardaki renklerle gösteriliyor. Eldeki küple karşılaştır.')
    : t('Bu küpün renkleri alışılmış renklerden farklı: benzer renkler bir araya getirildi. Ekrandaki renkler fotoğraftakiler değil, yalnızca onların yerini tutuyor.'));
  if (r.ask) lines.push(wantedText(r.ask));
  if (hidden && !one) {
    lines.push(t(r.likely.rule === 'squares' || r.likely.ties > 1 ? 'Eldeki küpün hangisi olduğu fotoğraftan anlaşılmıyor; ekranda bunlardan yalnızca biri duruyor.'
      : r.likely.rule === 'solved' ? 'Uyanlar içinden bitmeye en yakın olanı seçildi; eldeki küp başka biri olabilir.'
        : 'Uyanlar içinden en az karıştırılmış olanı seçildi; eldeki küp başka biri olabilir.'));
    if (views.length === 1 && views[0].kind === 'face') lines.push(t('Tek yüz çok az şey söyler: bu tahmin büyük olasılıkla tutmaz.'));
  }
  if (hidden && d) lines.push(t('{d} kare de kuşkulu okundu; önce onlara bak.', { d }));
  if (loose) lines.push(t('Fotoğrafların küpte birbirine göre nasıl durduğu da bir tahmin. Rengi görülen ama yeri kesin olmayan kareler de ! ile işaretli: {p}.', { p: loose }));
  if (r.unmarked) lines.push(t('Seçtiğin yüzler parçalara uymadı; yüzlerin yeri parçalara göre belirlendi.'));
  if (r.mirrored.length) lines.push(mirrorText());
  else if (strange) lines.push(t('Renklerin yüzlere dizilişi alışılmış küplerdekinden farklı; bir kare yanlış okunmuş olabilir.'));
  if (n === 2 && !base && !more.length) lines.push(...r.repeats.map(([a, b]) => t('{a} ile {b} aynı yüzü gösteriyor; biri kullanıldı.', { a: wordsOf([numbers ? numbers[a] : a]), b: wordsOf([numbers ? numbers[b] : b]) })));
  if (!sure) {
    lines.push(t('Çözüm ekrandaki küpü çözer; tahmin yanlışsa ya da bir kare yanlış okunduysa eldeki küpü çözmez.'));
    if (hidden || d || loose) lines.push(t('Küpte ? tahmin, ! kuşkulu kare demek. Eldeki küple karşılaştır: alttan karenin gerçek rengini seçip kareye tıkla; işaret kalkar.'));
  }
  const corner = views.some((v) => v.kind === 'corner');
  if (hidden && !r.whole) lines.push(corner ? t('Karşı köşenin fotoğrafı eklenirse bütün kareler görünür ve tahmine gerek kalmaz; kuşkulu okunan kareler kalırsa onlara bakmak yeter.')
    : t('Karşılıklı iki köşenin birer fotoğrafı bütün küpü gösterir; o zaman tahmine gerek kalmaz.'));
  lines.push(holdText() + '. ' + goOn(sure ? 'ready' : 'same'));
  const said = note(lines.join('\n'));
  if (hidden) {
    offerOther(said, ways, 0, doubt, mine);
    // A photo added now is joined to those the cube was built from (see fewFromPhotos).
    if (corner && !r.whole) buttonOn(said, t('Karşı köşenin fotoğrafını ekle'), () => { if (!busy) $('files').click(); });
  }
}

// The other cubes that fit come one after another, each with a note of its own. They were found before
// anything was painted on the cube, so once a square is they are not shown any more.
function offerOther(el, ways, now, doubt, mine) {
  if (ways.length < 2) return;
  buttonOn(el, t('Başka tahmin ({i}/{n})', { i: now + 1, n: ways.length }), () => {
    const few = fewNow();
    if (busy || !few || few.id !== mine.id) return;
    if (few.touched) {
      note(t('Bu tahminler kareler boyanmadan önce bulundu. Boyananlar korunsun diye «Kalanını yeniden tahmin et» düğmesini kullan.'));
      return;
    }
    const next = (now + 1) % ways.length, way = ways[next];
    putGuess(way, doubt, mine);
    offerOther(note(t('Başka bir tahmin ⚠ ({i}/{n}): bilinen renklere bu küp de uyuyor. Tahmin edilen kareler: {k}.', { i: next + 1, n: ways.length, k: way.unseen.length })
      + '\n' + t('Çözüm ekrandaki küpü çözer; tahmin yanlışsa ya da bir kare yanlış okunduysa eldeki küpü çözmez.')), ways, next, doubt, mine);
  });
}

// A square was painted on a cube that is still partly a guess: the rest can be guessed anew from what
// is known now. Said once for each guess, as more squares may be painted before it is pressed.
export function offerRest() {
  const mine = fewNow();
  if (!mine) return;
  const say = !mine.offered && countMarks(cube).guess > 0;
  cube.few = { ...mine, touched: true, offered: mine.offered || say }; // another one: undo has the old one
  if (!say) return;
  buttonOn(note(t('Boyanan kare artık biliniyor sayılıyor. Bildiğin kareleri boyadıktan sonra kalanı onlara göre yeniden tahmin edilebilir.')),
    t('Kalanını yeniden tahmin et'), () => { if (!busy && fewNow() && fewNow().id === mine.id) guessRest(); });
}

async function guessRest() {
  await queue;
  await view.dragDone;
  const mine = fewNow();
  if (!mine || !countMarks(cube).guess) return false;
  return whileWaiting(async (say) => {
    say(t('Parçalar yerleştiriliyor'));
    const base = known(), held = marksNow(cube), at = cube, before = base.join();
    // Squares whose place is a guess are not known, but their photos still tell their colours.
    let r = placed() ? await complete({ photos: mine.photos.map(viewOf), base, kinds: mine.kinds, n: mine.n }) : null;
    if (!r || !r.ok) r = await complete({ base, kinds: mine.kinds, n: mine.n });
    if (cube !== at || known().join() !== before) { note(t('Bu sırada küp değişti; istersen yeniden dene.')); return false; }
    if (!r.ok) {
      note(t('Boyanan ve okunan renklerle gerçek bir küp kurulamıyor; bir kare yanlış olabilir. Küp olduğu gibi duruyor.'));
      return false;
    }
    shown(r, { photos: mine.photos, n: mine.n, base, held, look: mine.look });
    return true;
  });
}
