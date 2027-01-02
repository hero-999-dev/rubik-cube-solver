// The photo panel with no AI tool: which photos the puzzle on the left needs, shown as boxes with an
// example in each, and the tips. What the photos turn out to show is the reader's business, not this
// one's: the choice between corners and faces only changes the examples.
import { t, maybe } from './i18n.js';
import { $, CORNER_SHOTS, PUZZLE_LABEL, cube, guideWay, puzzle } from './state.js';
import { CLOCK_SHOTS } from './photos-clock.js';
import { SOLID } from './photos-solid.js';
import { readsOwn, facesWanted } from './photos-puzzle.js';
import { readsPair } from './photos-pair.js';
import { readsWhole, shotsFor } from '../core/shape-any.js';
import { readsShape } from '../core/shape-photo.js';
import { FACE_TR } from './chat.js';
import { picture } from './picker.js';

let box = null; // the guide in the chat

const make = (tag, name, text) => {
  const el = document.createElement(tag);
  if (name) el.className = name;
  if (text) el.textContent = text;
  return el;
};

// How many photos show every face of the puzzle, one each.
const facesOf = () => (puzzle === 'clock' ? CLOCK_SHOTS : SOLID[puzzle] || readsWhole(puzzle) ? shotsFor(puzzle) : readsOwn() || 6);

// A face of a cube seen straight on, in the colour it has here.
function facePicture(face) {
  const el = make('i', 'look flat'), n = Math.min(cube.n, 7);
  el.style.setProperty('--n', n);
  el.dataset.face = face;
  for (let i = 0; i < n * n; i++) el.append(make('b'));
  return el;
}

function shot(label, look) {
  const b = make('button', 'shot');
  b.type = 'button';
  look.setAttribute('aria-hidden', 'true');
  b.append(look, make('span', '', label));
  b.addEventListener('click', () => $(matchMedia('(pointer: coarse)').matches ? 'shot' : 'files').click());
  return b;
}
function puzzleLook(far) {
  const el = make('i', 'look');
  picture(el, puzzle, far);
  return el;
}

// Draws the guide again: another puzzle, another language, or a mode chosen.
export function showGuide() {
  if (!box || !box.isConnected) return;
  const corners = CORNER_SHOTS.includes(puzzle), two = corners && !guideWay.faces, clock = puzzle === 'clock';
  const layers = readsShape(puzzle); // its six turning layers are photographed: the solid may have more faces or fewer
  const need = two ? 2 : facesOf(), open = !!box.querySelector('details')?.open;
  box.setAttribute('aria-label', t('Fotoğraftan kur'));
  const plain = cube.kind === 'nxn' && !cube.pictures;
  box.replaceChildren(make('h2', '', t('Fotoğraftan kur')), make('p', '',
    two ? t('Karşılıklı iki köşeyi çek. Her fotoğrafta üç yüz görünsün.')
      : clock ? t('İki yüzü de tam karşıdan çek, 12 üstte olsun.')
        : layers ? t('Dönen altı dış katmanın her birini tam karşıdan, ayrı ayrı çek.')
          : t('Her yüzü tam karşıdan, ayrı ayrı çek.')));
  if (corners) {
    const row = make('div', 'ways');
    row.setAttribute('role', 'radiogroup');
    row.setAttribute('aria-label', t('Fotoğraf çekme yolu'));
    for (const [faces, text] of [[false, t('2 köşe')], [true, t('{n} yüz', { n: facesOf() })]]) {
      const b = make('button', '', text);
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(guideWay.faces === faces));
      b.tabIndex = guideWay.faces === faces ? 0 : -1;
      const choose = (to) => { guideWay.faces = to; showGuide(); box.querySelector('.ways [aria-checked=true]').focus(); };
      b.addEventListener('click', () => choose(faces));
      b.addEventListener('keydown', (e) => {
        if (!/^Arrow/.test(e.key)) return;
        e.preventDefault();
        e.stopPropagation(); // the arrows step through a solution elsewhere
        choose(!faces);
      });
      row.append(b);
    }
    box.append(row);
  }
  const head = make('div', 'need');
  head.append(make('b', '', maybe(PUZZLE_LABEL[puzzle] || puzzle)), make('span', '', t('{n} fotoğraf', { n: need })));
  const shots = make('div', 'shots');
  shots.dataset.n = two || clock ? 2 : plain && need === 6 ? 6 : 1;
  if (two) shots.append(shot(t('İlk köşe'), puzzleLook()), shot(t('Karşı köşe'), puzzleLook(true)));
  else if (clock) shots.append(shot(t('Ön yüz'), puzzleLook()), shot(t('Arka yüz'), puzzleLook()));
  else if (plain && need === 6) shots.append(...Object.entries(FACE_TR).map(([face, name]) => shot(t(name), facePicture(face))));
  else shots.append(shot(layers ? t('{n} fotoğraf', { n: need }) : t('{n} yüz', { n: need }), puzzleLook()));
  box.append(head, shots);

  const more = make('p', 'hint',
    puzzle === 'picture' ? t('Resimlerin çözülmüş hâli de eklenebilir (isteğe bağlı).')
      : corners && !readsPair() ? t('Daha az fotoğraf da olur: görünmeyen kareler tahmin edilir.')
        : facesWanted());
  if (more.textContent) box.append(more);
  box.append(make('p', 'hint drag', t('Dosyalar buraya sürüklenebilir ya da yapıştırılabilir (Ctrl+V).')));

  const tips = make('details'), list = make('ul');
  tips.open = open;
  for (const line of [t('Sade zemin, bol ışık; karelerde parlama olmasın.'), t('Yüzün tamamı kadraja girsin, fotoğraf net olsun.'),
    t('Bulmacanı sol üstteki listeden seç.'), t('«Küpü kur»a, sonra «Çöz»e bas.'),
    t('Yanlış renk mi var? «Açılım»a geç, «Boya»dan rengi seç, kareye tıkla.')]) list.append(make('li', '', line));
  tips.append(make('summary', '', t('Çekim ipuçları')), list);
  box.append(tips);
}

// Puts the guide at the head of the chat.
export function addGuide() {
  box = make('section');
  box.id = 'photo-guide';
  box.setAttribute('aria-live', 'off'); // drawn again with every puzzle: not news to be read out like an answer
  $('messages').prepend(box);
  showGuide();
  return box;
}
