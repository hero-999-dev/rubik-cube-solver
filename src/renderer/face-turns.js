// A picture cube read from photos: its six faces under the message, each with a button to turn it to the
// left and to the right. The reader finds out by itself which way each photo lies; where it was
// wrong, the ways set here are kept to and the pieces are matched again.
import { readPictureCube, facePicture, turnFace, picturesFrom } from '../core/picture.js';
import { FACES } from '../core/cube.js';
import { t } from './i18n.js';
import { cube, view, FACE_NAME } from './state.js';
import { setPictureSet, setPuzzle } from './stage.js';
import { remember } from './moves.js';
import { busy, setBusy, note, addMessage } from './chat.js';
import { pixels } from './photos-mirror.js';
import { buttonOn } from './photos-few.js';

// The cube r (what readPictureCube gives for these photos) put on screen.
export function showPictureCube(shots, refs, r) {
  setPictureSet(picturesFrom(shots, refs, r));
  setPuzzle('picture');
  cube.cubies.forEach((c, i) => { c.m = r.ms[i].slice(); });
  view.sync();
  view.resetCamera();
}

const SHOWN = ['F', 'U', 'R', 'D', 'L', 'B'];

// The faces of the cube r under the message said. mixed: its six photos, shown: those of its solved
// pictures. The photos are kept as they are now: one turned later on has other points.
export function faceTurns(said, r, mixed, shown) {
  const blobs = mixed.map((p) => p.blob), refBlobs = shown.map((p) => p.blob);
  const was = r.faces.map((f) => f.turn);
  let turns = was.slice();
  const box = document.createElement('details'), head = document.createElement('summary'), row = document.createElement('div');
  box.className = 'faces';
  head.textContent = t('Yönü yanlış yüz varsa çevir');
  row.className = 'row';
  box.append(head, row);
  said.append(box);
  const draw = [];
  let apply = null;
  const changed = () => { apply.disabled = turns.every((q, f) => q === was[f]); };
  for (const letter of SHOWN) {
    const f = FACES.indexOf(letter), item = document.createElement('div'), canvas = document.createElement('canvas'), name = t(FACE_NAME[letter]);
    item.className = 'one';
    canvas.width = canvas.height = 72;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', name);
    draw[f] = (image) => {
      const p = r.faces[f].photo, { data, width, height } = facePicture(image, turnFace(r.found[p], turns[f]), canvas.width / 3);
      canvas.getContext('2d').putImageData(new ImageData(data, width, height), 0, 0);
    };
    const label = document.createElement('span'), pair = document.createElement('div');
    label.textContent = name;
    pair.className = 'turns';
    for (const [quarters, sign, what] of [[3, '↺', 'Yüzü sola çevir'], [1, '↻', 'Yüzü sağa çevir']]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = sign;
      b.title = t(what);
      b.setAttribute('aria-label', name + ': ' + t(what));
      b.addEventListener('click', async () => {
        turns[f] = (turns[f] + quarters) & 3;
        changed();
        draw[f](await pixels(blobs[r.faces[f].photo]));
      });
      pair.append(b);
    }
    item.append(canvas, label, pair);
    row.append(item);
  }
  buttonOn(box, t('Küpü bu yönlerle yeniden kur'), async () => {
    if (busy) return;
    setBusy(true);
    apply.disabled = true;
    const wait = addMessage('ai wait', ''), label = document.createElement('span');
    label.className = 'dots';
    label.textContent = t('Resim parçaları eşleştiriliyor');
    wait.append(label);
    if (!document.hidden) await new Promise((resolve) => setTimeout(resolve, 30)); // time for it to be drawn
    try {
      const shots = [], refs = [];
      for (const b of blobs) shots.push(await pixels(b));
      for (const b of refBlobs) refs.push(await pixels(b));
      const held = { photo: r.faces.map((f) => f.photo), turn: turns.slice() };
      const again = readPictureCube(shots, refs, { shots: r.found, refs: r.refFound }, held);
      if (!again.ok) {
        note(t('Yüzler bu yönlerdeyken parçalar gerçek bir küp oluşturmuyor; küp olduğu gibi bırakıldı. Başka bir yüzün yönü de yanlış olabilir.'));
        return;
      }
      remember();
      showPictureCube(shots, refs, again);
      note(t('Küp, yüzlerin seçilen yönleriyle yeniden kuruldu ✔') + (again.changed ? '\n' + t('{n} parça, gerçek bir küp oluşsun diye en iyi eşleşmeden farklı yerleştirildi ⚠.', { n: again.changed }) : ''));
    } catch (err) {
      note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    } finally {
      wait.remove();
      setBusy(false);
      changed();
    }
  });
  apply = box.querySelector(':scope > button');
  changed();
  // Drawn when it is opened: most cubes are read right.
  box.addEventListener('toggle', async () => {
    if (!box.open) return;
    for (const [f, face] of r.faces.entries()) draw[f](await pixels(blobs[face.photo]));
  }, { once: true });
}
