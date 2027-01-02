// The photos waiting to be sent: the tray above the text box, turning a photo, and the big view of one.
import { t } from './i18n.js';
import { $, CORNER_SHOTS, guideWay, puzzle } from './state.js';
import { pending, FACE_TR, note, unread } from './chat.js';
import { showPhotoKind } from './picker.js';
import { drawSmall, hasFace, openMark, pasteFaces, readWhenAll, turnFaceOf } from './mark.js';
import { TOGETHER } from '../core/shots.js';
import { BOXES } from '../core/layout.js';
import { MEASURED } from './photos-mirror.js';
import { CLOCK_SHOTS } from './photos-clock.js';
import { SOLID } from './photos-solid.js';
import { readsShape } from '../core/shape-photo.js';
import { readsFaces, shotsFor } from '../core/shape-any.js';
import { readsOwn, facesWanted } from './photos-puzzle.js';

// Phone photos are far bigger than the model needs; 1568 px on the long side is plenty.
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1568 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
  bmp.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), 'image/jpeg', 0.9));
}

// Nothing measured on a photo holds once it is turned. That it is the puzzle chosen was the user's word, and stays.
function forgetRead(p) {
  const { sure } = p;
  Object.assign(unread(p), { sure, others: null, more: null, guess: null, twin: false, fault: null });
}

// A photo waiting in the tray turned by quarters: always from the photo as it came, so turning it
// round and back loses nothing. Turns are made one after the other; send waits for them.
function turnPhoto(p, quarters) {
  p.source = p.source || p.blob;
  p.turned = (((p.turned || 0) + quarters) % 4 + 4) % 4;
  // Corners set by hand turn with the photo: a quarter to the right takes the bottom left one to the top left.
  for (let n = ((quarters % 4) + 4) % 4; p.corners && n > 0; n--) p.corners = [p.corners[3], p.corners[0], p.corners[1], p.corners[2]].map(([u, v]) => [1 - v, u]);
  forgetRead(p);
  const want = p.turned;
  p.ready = (p.ready || Promise.resolve()).then(async () => {
    if (p.turned !== want) return; // a later turn will draw it
    const bmp = await createImageBitmap(p.source);
    const side = want % 2 === 1, canvas = document.createElement('canvas');
    canvas.width = side ? bmp.height : bmp.width;
    canvas.height = side ? bmp.width : bmp.height;
    const ctx = canvas.getContext('2d');
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((want * Math.PI) / 2);
    ctx.drawImage(bmp, -bmp.width / 2, -bmp.height / 2);
    bmp.close();
    const blob = want ? await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92)) : p.source;
    if (!blob || p.turned !== want) return;
    const old = p.url;
    p.blob = blob;
    forgetRead(p); // what was read of the picture before this one while it was drawn
    p.url = URL.createObjectURL(blob);
    if (pending.includes(p)) renderTray();
    if (preview && preview.list[preview.at] === p) drawPreview();
    if (p.shown) p.shown = false; // the picture that stands in a message stays
    else URL.revokeObjectURL(old);
  }).catch(() => {});
  return p.ready;
}

// A photo taken out of the tray frees its picture, unless it was sent: a message shows it then, or has
// a button that reads it again. url is '' from then on.
async function letGo(p) {
  await p.ready; // a turn still being drawn makes a new picture
  if (p.sent || pending.includes(p)) return;
  URL.revokeObjectURL(p.url);
  p.url = '';
}

// The big view of a photo: the tray's (they can be turned) or a sent message's (only looked at).
let preview = null; // { list, at, turnable }
function drawPreview() {
  const { list, at, turnable } = preview, p = list[at];
  $('preview-img').src = p.url;
  $('preview-img').alt = t('Fotoğraf {i}/{n}', { i: at + 1, n: list.length });
  $('preview-title').textContent = t('Fotoğraf {i}/{n}', { i: at + 1, n: list.length })
    + (p.face ? ' · ' + t(FACE_TR[p.face]) : '');
  $('preview-prev').hidden = $('preview-next').hidden = list.length < 2;
  $('preview-left').hidden = $('preview-right').hidden = !turnable;
}
export function showPreview(list, at, turnable) {
  if (!list.length) return;
  preview = { list, at: Math.max(0, Math.min(at, list.length - 1)), turnable };
  drawPreview();
  if (!$('preview').open) $('preview').showModal();
}
const stepPreview = (by) => {
  if (!preview || preview.list.length < 2) return;
  preview.at = (preview.at + by + preview.list.length) % preview.list.length;
  drawPreview();
};
$('preview-prev').addEventListener('click', () => stepPreview(-1));
$('preview-next').addEventListener('click', () => stepPreview(1));
$('preview-left').addEventListener('click', () => preview && turnPhoto(preview.list[preview.at], -1));
$('preview-right').addEventListener('click', () => preview && turnPhoto(preview.list[preview.at], 1));
$('preview').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); stepPreview(e.key === 'ArrowLeft' ? -1 : 1); }
});
$('preview').addEventListener('close', () => { preview = null; $('preview-img').removeAttribute('src'); });

export async function addFiles(files) {
  for (const file of files) {
    if (!file.type.startsWith('image/') && !/\.(jpe?g|png|webp|gif|bmp|heic)$/i.test(file.name)) continue;
    try {
      const blob = await shrink(file);
      // A picture cube: the first six photos are the mixed cube's faces, any after them its solved pictures.
      // auto: nobody said yet which of the two it shows.
      pending.push({ blob, url: URL.createObjectURL(blob), face: '', auto: true, solved: puzzle === 'picture' && pending.filter((p) => !p.solved).length >= 6 });
    } catch {
      note(t('“{name}” açılamadı. JPG ya da PNG olarak gönder (HEIC desteklenmiyor).', { name: file.name }));
    }
  }
  // More photos than six faces and six pictures: many photos of the mixed cube, its faces picked among them.
  if (puzzle === 'picture' && pending.length > 12) for (const p of pending) if (p.auto) p.solved = false;
  renderTray();
}

export function renderTray() {
  const tray = $('tray');
  tray.hidden = pending.length === 0;
  showPhotoKind();
  $('off-build').disabled = pending.length === 0;
  const other = readsOwn(), pictured = puzzle === 'picture', digits = puzzle === 'sudoku';
  const mixedCount = pictured ? pending.filter((p) => !p.solved).length : pending.length;
  $('off-note').textContent = !pending.length ? ''
    : puzzle === 'clock' ? t('{n}/{need} fotoğraf · iki yüzden birer tane, tam karşıdan, 12 üstte', { n: pending.length, need: CLOCK_SHOTS })
    : CORNER_SHOTS.includes(puzzle) && !guideWay.faces && pending.length <= 2 && !pending.some((p) => p.face) ? t('{n}/2 fotoğraf · karşılıklı iki köşe', { n: pending.length })
    : readsShape(puzzle) ? t('{n}/6 fotoğraf · dönen altı katmanın her birine tam karşıdan bir tane', { n: pending.length })
    : !SOLID[puzzle] && !readsFaces(puzzle) && mixedCount > (other || 6) && !MEASURED.includes(puzzle) && !TOGETHER.includes(puzzle) ? t('{n} fotoğraf · içlerinden {need} ayrı yüz seçilir', { n: mixedCount, need: other || 6 })
    : pictured ? t('{a}/6 karışık yüz · {b} çözülmüş resim (isteğe bağlı)', { a: pending.filter((p) => !p.solved).length, b: pending.filter((p) => p.solved).length })
    : digits || SOLID[puzzle] || readsFaces(puzzle) ? t('{n}/{need} fotoğraf · her yüzden bir tane, tam karşıdan', { n: pending.length, need: shotsFor(puzzle) })
    : other ? t('{n}/{need} fotoğraf · her yüzden bir tane, bulmacanın üstü yukarıda', { n: pending.length, need: other }) + (facesWanted() && ' · ' + facesWanted())
        + (BOXES.includes(puzzle) && pending.length < other ? ' · ' + t('köşesinden üç yüzü gösteren fotoğraf da olur; az fotoğrafta görünmeyen kareler tahmin edilir') : '')
      : t('{n}/6 fotoğraf, {m} yüz işaretli', { n: pending.length, m: pending.filter((p) => p.face).length })
        + ((puzzle === '2x2' || puzzle === '3x3') && pending.length < 6 ? ' · ' + t('az fotoğrafla küp tahmin edilir') : '');
  tray.replaceChildren(...pending.map((p, i) => {
    const item = document.createElement('div');
    item.className = 'item';
    const img = document.createElement('img');
    img.src = p.url;
    img.alt = t('Eklenecek fotoğraf {n}', { n: i + 1 });
    img.addEventListener('click', () => showPreview(pending, i, true));
    const x = document.createElement('button');
    x.type = 'button';
    x.textContent = '×';
    x.title = t('Çıkar');
    x.setAttribute('aria-label', t('Fotoğraf {n}: çıkar', { n: i + 1 }));
    x.addEventListener('click', () => {
      pending.splice(i, 1);
      if (preview && preview.list === pending) $('preview').close();
      renderTray();
      letGo(p);
    });
    const look = document.createElement('button');
    look.type = 'button';
    look.className = 'look';
    look.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
    look.title = t('Büyüt');
    look.setAttribute('aria-label', t('Fotoğraf {n}: büyüt', { n: i + 1 }));
    look.addEventListener('click', () => showPreview(pending, i, true));
    const turnIt = document.createElement('button');
    turnIt.type = 'button';
    turnIt.className = 'turn';
    turnIt.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>';
    turnIt.title = t('Sağa döndür');
    turnIt.setAttribute('aria-label', t('Fotoğraf {n}: sağa döndür', { n: i + 1 }));
    turnIt.addEventListener('click', () => turnPhoto(p, 1));
    // Which face the photo shows, as the user holds the cube. A face goes to one photo only: the
    // photo that had it gets the one this photo gives up.
    const face = document.createElement('select');
    face.title = t('Bu fotoğraf hangi yüz?');
    face.setAttribute('aria-label', t('Fotoğraf {n} hangi yüz', { n: i + 1 }));
    face.append(new Option(t('Yüz?'), ''), ...Object.entries(FACE_TR).map(([f, name]) => new Option(t(name), f)));
    face.value = p.face;
    face.addEventListener('change', () => {
      const other = pending.find((o) => o !== p && o.face && o.face === face.value);
      if (other) other.face = p.face;
      p.face = face.value;
      renderTray();
    });
    // A picture cube: whether the photo shows a face of the mixed cube or a picture as it looks solved.
    const what = document.createElement('select');
    what.title = t('Bu fotoğraf neyi gösteriyor?');
    what.setAttribute('aria-label', t('Fotoğraf {n} neyi gösteriyor', { n: i + 1 }));
    what.append(new Option(t('Karışık küp'), ''), new Option(t('Çözülmüş resim'), '1'));
    what.value = p.solved ? '1' : '';
    what.addEventListener('change', () => { p.solved = what.value === '1'; p.auto = false; renderTray(); });
    // A picture cube or a Sudoku cube: the corners of the face set by hand, where the photo does not show it face on.
    const markIt = document.createElement('button');
    markIt.type = 'button';
    markIt.className = p.corners ? 'mark on' : 'mark';
    markIt.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 5l13 2-2 12-12-3z"/><circle cx="6" cy="5" r="2" fill="currentColor"/><circle cx="19" cy="7" r="2" fill="currentColor"/><circle cx="17" cy="19" r="2" fill="currentColor"/><circle cx="5" cy="16" r="2" fill="currentColor"/></svg>';
    markIt.title = t(p.corners ? 'Köşeler işaretli: değiştir' : 'Yüzün köşelerini işaretle');
    markIt.setAttribute('aria-label', t('Fotoğraf {n}: yüzün köşelerini işaretle', { n: i + 1 }));
    markIt.addEventListener('click', () => {
      const had = !!p.corners;
      openMark([p], (all) => { if (all && !had && p.corners) readWhenAll(); });
    });
    // A face known in the photo turned alone, to the way it stands on the cube. A photo of more than
    // one face has a row for each, with the face itself between the two buttons.
    const several = (p.more || []).length > 0;
    const turnsOf = (more) => {
      const small = several ? Object.assign(document.createElement('canvas'), { width: 24, height: 24 }) : null;
      if (small) small.setAttribute('aria-hidden', 'true');
      const turns = document.createElement('div');
      turns.className = 'turns';
      for (const [quarters, sign, name, spoken] of [[-1, '↺', 'Yüzü sola çevir', 'Fotoğraf {n}: yüzü sola çevir'], [1, '↻', 'Yüzü sağa çevir', 'Fotoğraf {n}: yüzü sağa çevir']]) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = sign;
        b.title = t(name);
        b.setAttribute('aria-label', t(spoken, { n: i + 1 }));
        b.addEventListener('click', () => { turnFaceOf(p, quarters, more); if (small) drawSmall(small, p, more).catch(() => {}); pasteFaces().catch(() => {}); });
        turns.append(b);
      }
      if (small) { turns.firstChild.after(small); setTimeout(() => drawSmall(small, p, more).catch(() => {}), 0); }
      return turns;
    };
    item.append(img, x, look, turnIt, ...((pictured || digits) ? [...(hasFace(p) ? [turnsOf(-1)] : []), ...(p.more || []).map((_, n) => turnsOf(n))] : []), ...(pictured ? [markIt, what] : digits ? [markIt] : other || puzzle === 'clock' ? [] : [face]));
    return item;
  }));
  pasteFaces().catch(() => {});
}
