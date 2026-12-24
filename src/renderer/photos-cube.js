// A plain cube of any size built from six photos: colours read, shown for checking, set right by hand.
import { FACES } from '../core/cube.js';
import { findFace } from '../core/stickers.js';
import { faceColors, nameColors, sideOf, colourKinds, greyish, manyColours, seenColors } from '../core/colors.js';
import { squareTurns, sameFace, groupsOf } from '../core/pick.js';
import { cssOf, showColors } from './view3d.js';
import { t } from './i18n.js';
import { rcs, $, COLOR_NAME, view, puzzle, cube } from './state.js';
import { setPuzzle, drawNet } from './stage.js';
import { showPalette } from './paint.js';
import { setBusy, busy, addMessage, note, pending, send } from './chat.js';
import { renderTray } from './tray.js';
import { SPOT, pixels, goOn, photoWords, cap } from './photos-mirror.js';

// ---------- a plain cube from photos ----------

export let colorSide = 0; // the size of the cube those photos were read as
export let colorSet = null; // the six photos last read, when each has its face: one taken again can take its place
export const forgetColors = () => { colorSet = null; };
const PAINT = Object.keys(COLOR_NAME);

// A plain cube of any size is read by the app itself as well, with no AI: the stickers of each
// face are found, as many along a side as the cube chosen has, their colours are sorted into six
// kinds of equally many, and the faces turned until the pieces are those of a real cube.
// photos: six { blob, face }. quiet: there is an AI to pass the photos on to, so a reading that
// failed is not gone into. True when the cube was built.
export async function cubeFromPhotos(photos, quiet) {
  setBusy(true);
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  const drawn = () => new Promise((resolve) => setTimeout(resolve, 30)); // lets the line show
  try {
    const n = cube.n; // the cube chosen, whatever is chosen while the photos are read
    for (let i = 0; i < photos.length; i++) {
      // A photo read before (the others of a set, when one was taken again) keeps its colours.
      if (photos[i].colors) continue;
      label.textContent = t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length });
      await drawn();
      const image = await pixels(photos[i].blob);
      const grid = findFace(image);
      photos[i].grid = grid;
      photos[i].colors = faceColors(image, grid, grid.ok ? Math.max(grid.rows, grid.cols) : 0);
      photos[i].side = photos[i].colors.ok ? photos[i].colors.n : grid.ok ? Math.max(grid.rows, grid.cols) : 0;
    }
    // The photos are read as the cube chosen. One that showed another size (a row lost, something
    // beside the cube taken for one) is read once more as a face of the size chosen.
    for (let i = 0; i < photos.length; i++) {
      const p = photos[i];
      if ((p.colors.ok && p.colors.n === n) || !p.grid || !p.grid.ok) continue;
      label.textContent = t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length });
      await drawn();
      p.colors = faceColors(await pixels(p.blob), p.grid, n);
    }
    label.textContent = t('Parçalar yerleştiriliyor');
    await drawn();
    return await cubeFromColors(photos, null, quiet, n);
  } catch (err) {
    note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    return false;
  } finally {
    wait.remove();
    setBusy(false);
    $('send').disabled = false;
  }
}

// The puzzle these photos, read as a plain cube, look like when it is not the cube of side n: a cube
// of the size more than half of them showed at first, a mirror cube when three faces or more were read, all in
// one colour or two (three faces of a plain cube show three colours even when it is solved; not when
// six faces' greys run from black to white: a cube in greys; nor when their tones, however weak, are
// of many colours: a cube in muted colours). Else null.
export function otherCube(photos, n) {
  const ok = photos.filter((p) => p.colors && p.colors.ok).length, colors = photos.map((p) => p.colors).filter(Boolean);
  if (ok >= 3 && photos.length === 6 && colourKinds(colors) <= 2 && !(ok === 6 && greyish(colors)) && !manyColours(colors)) return 'mirror';
  const side = sideOf(photos.map((p) => ({ ok: p.side > 0, rows: p.side, cols: p.side })), n);
  return side && side !== n && photos.filter((p) => p.side === side).length * 2 > photos.length ? side + 'x' + side : null;
}

// More than six photos of a plain cube: every photo is read, photos of the same face are told by
// their colours (the face turned every way), and one photo is kept for each face: the one the user
// gave a face, else the first. quiet: an AI will be asked when six faces are not found, so nothing
// is said then. Returns { photos: the six kept, said: what to tell about it } or null.
export async function sixOfMany(photos, quiet) {
  setBusy(true);
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  const drawn = () => new Promise((resolve) => setTimeout(resolve, 30)); // lets the line show
  try {
    const n = cube.n; // the cube chosen
    for (let i = 0; i < photos.length; i++) {
      if (photos[i].colors) continue;
      label.textContent = t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length });
      await drawn();
      const image = await pixels(photos[i].blob);
      const grid = findFace(image);
      photos[i].grid = grid;
      photos[i].colors = faceColors(image, grid, grid.ok ? Math.max(grid.rows, grid.cols) : 0);
      photos[i].side = photos[i].colors.ok ? photos[i].colors.n : grid.ok ? Math.max(grid.rows, grid.cols) : 0;
    }
    for (let i = 0; i < photos.length; i++) {
      const p = photos[i];
      if ((p.colors.ok && p.colors.n === n) || !p.grid || !p.grid.ok) continue;
      label.textContent = t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length });
      await drawn();
      p.colors = faceColors(await pixels(p.blob), p.grid, n);
    }
    const read = photos.filter((p) => p.colors.ok && p.colors.n === n);
    const ways = squareTurns(n);
    const groups = groupsOf(read, (a, b) => sameFace(a.colors.cells, b.colors.cells, ways));
    if (groups.length === 6) {
      const kept = groups.map((g) => read[g.find((i) => read[i].face) ?? g[0]]).sort((a, b) => photos.indexOf(a) - photos.indexOf(b));
      return {
        photos: kept,
        said: t('{n} fotoğraftan {need} ayrı yüz seçildi: {list}.', { n: photos.length, need: 6, list: kept.map((p) => photos.indexOf(p) + 1).join(', ') })
          + ' ' + t('Aynı yüzü gösteren ya da yüzü okunamayan fotoğraflar kullanılmadı.')
          + '\n' + t('Yukarıda yalnızca seçilen fotoğraflar duruyor; aşağıdaki numaralar onlara göre.'),
      };
    }
    if (quiet) return null;
    // Few faces read among many photos: they may show a picture cube, which is read another way.
    const pictured = read.length * 2 < photos.length;
    const el = note(t('{n} fotoğrafın {m} tanesinde yüz okundu; bunlar {k} ayrı yüz gösteriyor. Kurmak için {need} ayrı yüz gerekiyor.', { n: photos.length, m: read.length, k: groups.length, need: 6 })
      + '\n' + t(groups.length > 6 ? 'Fotoğraflar aşağıda bekliyor: fazla olanları × ile çıkar.' : 'Fotoğraflar aşağıda bekliyor: eksik yüzleri ekle.')
      + (pictured ? '\n' + t('Fotoğraflarda resimli bir küp varsa aşağıdaki düğme onları resimli küp olarak okur.') : ''));
    if (pictured) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = t('Resimli küp olarak dene');
      button.addEventListener('click', () => {
        if (busy || !pending.length) return;
        setPuzzle('picture');
        // What was read of them as a plain cube's faces is of no use to the picture cube.
        for (const p of pending) Object.assign(p, { solved: false, auto: false, grid: null, colors: null, sought: false });
        renderTray();
        send();
      });
      el.append(button);
    }
    return null;
  } catch (err) {
    if (!quiet) note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    return null;
  } finally {
    wait.remove();
    setBusy(false);
    $('send').disabled = false;
  }
}

// photos: six { face: the face it was marked as, or '', colors: what faceColors gave for it }.
// given: six lists of colour letters the user set right by hand, in place of the reading.
// n: the size of the cube the photos show.
export async function cubeFromColors(photos, given, quiet, n = Math.round(Math.sqrt(given[0].length))) {
  const marks = photos.map((p) => p.face || null);
  const marked = marks.every(Boolean) && new Set(marks).size === 6;
  const { how, again, name } = photoWords(photos, marked);
  colorSet = marked && !quiet ? photos : null;
  colorSide = n;
  const fail = (text) => (quiet ? null : note(text)); // the AI is asked next: chat.js says so
  // Colours set right by hand need no reading (the photos may have been read as another puzzle since).
  const lost = given ? [] : photos.map((p, i) => (p.colors.ok && p.colors.n === n ? -1 : i)).filter((i) => i >= 0);
  if (lost.length) {
    fail(cap(t('{photos}: küpün yüzü bulunamadı. Yüzü tam karşıdan, düz bir zeminde yeniden çek.', { photos: lost.map(name).join(', ') })) + how + again(lost.length));
    return false;
  }
  let read = given ? { ok: true, faces: given, doubts: [] } : nameColors(photos.map((p) => p.colors.cells), photos.map((p) => p.colors.burnt));
  if (!read.ok) {
    fail(cap(t('{a} ile {b}: orta kareler aynı renkte görünüyor. Aynı yüz iki kez çekilmiş olabilir.', { a: name(read.photos[0]), b: name(read.photos[1]) })) + again(1));
    return false;
  }
  // In U R F D L B order when the user said which photo is which face; else as they came.
  const at = marked ? FACES.map((f) => marks.indexOf(f)) : [0, 1, 2, 3, 4, 5];
  const spot = ([photo, cell]) => [at.indexOf(photo), cell];
  const fit = (got) => rcs.fit({ n, faces: at.map((i) => got.faces[i]), placed: marked, doubts: got.doubts.map((d) => [spot(d.a), spot(d.b)]) });
  let r = await fit(read);
  // Weak colours can be shared out in more ways than one: the one that makes a real cube is right.
  for (const other of r.ok ? [] : read.others || []) {
    const second = await fit(other);
    if (second.ok) { r = second; read = other; break; }
  }
  if (!r.ok) {
    const off = Object.entries(r.counts || {}).filter(([, v]) => v !== n * n).map(([c, v]) => (COLOR_NAME[c] ? t(COLOR_NAME[c]) : c) + ' ' + v).join(', ');
    // On a big cube the corners may fit while other pieces do not: their squares are shown.
    const doubt = r.near ? r.near.bad.map(([list, cell]) => at[list] + ',' + cell) : [];
    const el = fail((r.problem === 'counts' ? t('Her renkten {want} kare olmalı; şimdi: {off}.', { want: n * n, off })
      : t('Renkler okundu ama parçalar gerçek bir küpe uymuyor; birkaç kare yanlış okunmuş olabilir.'))
      + ' ' + t('Aşağıda her fotoğraftan okunan renkler var. Fotoğrafıyla tutmayan kareye tıkla (renk sırayla değişir), sonra «Yeniden kur»a bas; ya da o fotoğrafı yeniden çek.')
      + (doubt.length ? ' ' + t('Çerçeveli kareler birbirine uymayan parçalarda: önce onlara bak.') : ''));
    if (!quiet) el.append(...readGrid(photos.map((_p, i) => t('{n}. fotoğraf', { n: i + 1 })), read.faces, n, doubt, async (now) => {
      if (busy) return;
      setBusy(true);
      try { await cubeFromColors(photos, now); } finally { setBusy(false); }
    }));
    return false;
  }
  const shown = puzzle;
  // The cube is drawn in the colours its photos show (colours given by hand keep the usual ones).
  const look = given ? null : seenColors(photos.map((p) => p.colors.shown || p.colors.cells), read.faces);
  // The cubes the photos fit, the one built first. way: one of them, put on screen.
  const fitting = [r, ...(r.others || [])];
  const put = (way) => {
    setPuzzle(n + 'x' + n);
    cube.setFacelets(way.colors);
    showColors(look);
    view.recolor();
    showPalette();
    drawNet();
    view.resetCamera();
    // From here on every photo has a face, the one it has on the cube built.
    way.order.forEach((k, f) => { photos[at[k]].face = FACES[f]; });
    colorSet = photos;
    colorSide = n;
  };
  put(r);
  const nth = (f) => t('{n}. fotoğraf', { n: photos.findIndex((p) => p.face === f) + 1 });
  const hold = () => t('Küpünü 3D modeldeki gibi tut: {u} üstte, {f} sana bakacak (sağda {r}, arkada {b}, solda {l}, altta {d}).',
    { u: nth('U'), f: nth('F'), r: nth('R'), b: nth('B'), l: nth('L'), d: nth('D') });
  const lines = [
    t(r.ways === 1 ? 'Küp fotoğraflardan ölçülerek kuruldu ✔'
      : !r.moved && fitting.filter((way) => !way.moved).length === 1
        ? 'Küp fotoğraflardan ölçülerek kuruldu ✔ İşaretlediğin yüzlere uyan tek küp bu; bir yüz yanlış işaretlendiyse «Öbür küp» başka bir küp gösterir.'
      : r.usual === 1 ?'Küp fotoğraflardan ölçülerek kuruldu ✔ Fotoğraflar {n} küpe uyuyor; renkleri alışılmış dizilişte olan tek küp bu.'
        : 'Küp kuruldu, ama sonuç kesin değil ⚠: fotoğraflar birden fazla küpe uyuyor.', { n: r.ways }),
    hold(),
  ];
  if (shown !== puzzle) lines.push(t('Fotoğraflarda {name} küp var; o küpe geçildi.', { name: puzzle }));
  if (r.swap !== null) {
    const where = ([photo, cell]) => name(photo) + ', ' + (n === 3 ? t(SPOT[Math.floor(cell / 3)][cell % 3])
      : t('{r}. satır, {c}. sütun', { r: Math.floor(cell / n) + 1, c: cell % n + 1 }));
    lines.push(t('Birbirine çok yakın iki renk yer değiştirildi ({a} ↔ {b}); ancak böyle gerçek bir küp çıkıyor.',
      { a: where(read.doubts[r.swap].a), b: where(read.doubts[r.swap].b) }));
  }
  if (marked && r.free) lines.push(t('Seçtiğin yüzler parçalara uymadı; yüzlerin yeri parçalara göre belirlendi.'));
  else if (!marked) lines.push(t(marks.some(Boolean)
    ? 'Altı yüzün hepsi seçilmediği için seçimler kullanılmadı; yüzlerin yeri parçalara göre belirlendi.'
    : 'Yüzler seçilmediği için yerleri parçalara göre belirlendi.'));
  lines.push(t('3D modeli kendi küpünle karşılaştır; yanlış kare görürsen alttan rengi seçip karenin üstüne tıkla.') + ' ' + goOn('ready'));
  if (fitting.length > 1) lines.push(t('3D model küpüne benzemiyorsa «Öbür küp»e bas.'));
  // The other cubes the photos fit come one after another, each with a note of its own.
  let now = 0;
  const other = (el) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = t('Öbür küp ({i}/{n})', { i: now + 1, n: fitting.length });
    button.addEventListener('click', () => {
      if (busy || colorSet !== photos) return;
      now = (now + 1) % fitting.length;
      put(fitting[now]);
      other(note(t('Fotoğraflara uyan {n} küpten {i}. küp duruyor.', { i: now + 1, n: fitting.length }) + '\n'
        + (fitting[now].moved ? t('Bu küpte bazı fotoğraflar işaretlediğin yüzde değil: bir yüz yanlış işaretlendiyse doğru küp bu olabilir.') + '\n' : '') + hold()));
    });
    el.append(button);
  };
  const said = note(lines.join('\n'));
  if (fitting.length > 1) other(said);
  return true;
}

// The colours read, photo by photo and as the photos show them. A square clicked takes the next
// colour; the button builds the cube again from what stands there: rebuild(faces) does it. titles: what
// each face is called; n: squares along a side; doubt: the squares to frame, as 'face,cell'.
export function readGrid(titles, faces, n, doubt, rebuild) {
  const now = faces.map((face) => face.slice());
  const box = document.createElement('div');
  box.className = 'reads';
  now.forEach((face, p) => {
    const figure = document.createElement('figure'), title = document.createElement('figcaption'), grid = document.createElement('div');
    title.textContent = titles[p];
    grid.className = 'face';
    grid.style.setProperty('--n', n);
    grid.style.setProperty('--cell', Math.max(11, Math.min(18, Math.floor(150 / n))) + 'px');
    face.forEach((_letter, i) => {
      const cell = document.createElement('button');
      cell.type = 'button';
      const show = () => {
        cell.style.background = cssOf(face[i]);
        cell.title = t(COLOR_NAME[face[i]]);
        cell.setAttribute('aria-label', cell.title);
      };
      if (doubt.includes(p + ',' + i)) cell.classList.add('doubt');
      cell.addEventListener('click', () => {
        face[i] = PAINT[(PAINT.indexOf(face[i]) + 1) % PAINT.length];
        cell.classList.remove('doubt');
        show();
      });
      show();
      grid.append(cell);
    });
    figure.append(title, grid);
    box.append(figure);
  });
  const again = document.createElement('button');
  again.type = 'button';
  again.textContent = t('Yeniden kur');
  again.addEventListener('click', () => rebuild(now.map((face) => face.slice())));
  return [box, again];
}
