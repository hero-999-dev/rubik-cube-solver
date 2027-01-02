// The cube unfolded and laid flat: the top face above the front one, the bottom face below it, and
// left, front, right, back in a row. Every square is the sticker that stands there on the 3D cube.
import { FACES, NORMALS, faceCell, rot } from '../core/cube.js';
import { hexOf } from './view3d.js';
import { t, getLang } from './i18n.js';
import { unfolds, netOf, clockNet } from '../core/unfold.js';
import { stickersNow } from '../core/picture.js';
import { marksNow } from '../core/marks.js';
import { signOf, inkOn } from './guess3d.js';

const SVG = 'http://www.w3.org/2000/svg';
const AT = { U: [1, 0], L: [0, 1], F: [1, 1], R: [2, 1], B: [3, 1], D: [1, 2] };
const NAME = { U: 'Üst', F: 'Ön', R: 'Sağ', B: 'Arka', L: 'Sol', D: 'Alt' };
const GOLD = [217, 178, 74], SILVER = [201, 206, 214];

// Cubes with six square faces are drawn here; every other puzzle is unfolded by core/unfold.js.
const SQUARE = ['nxn', 'void', 'super', 'mirror'];
export const hasNet = (cube) => (!cube.twisty && SQUARE.includes(cube.kind)) || !!cube.clock || unfolds(cube);

// A picture cube's pictures cut into their 54 tiles, each an address an <image> can show; made once
// for a set of pictures, with a number that tells one set from another.
const tileSets = new WeakMap();
let tileSetCount = 0;
function tilesOf(pictures) {
  if (!tileSets.has(pictures)) {
    const urls = [];
    for (const pic of pictures) {
      const whole = document.createElement('canvas');
      whole.width = pic.width;
      whole.height = pic.height;
      whole.getContext('2d').putImageData(new ImageData(pic.data, pic.width, pic.height), 0, 0);
      const w = pic.width / 3, h = pic.height / 3;
      for (let j = 0; j < 9; j++) {
        const one = document.createElement('canvas');
        one.width = w;
        one.height = h;
        one.getContext('2d').drawImage(whole, (j % 3) * w, Math.floor(j / 3) * h, w, h, 0, 0, w, h);
        urls.push(one.toDataURL('image/png'));
      }
    }
    tileSets.set(pictures, { urls, id: ++tileSetCount });
  }
  return tileSets.get(pictures);
}

const axisOf = (f) => NORMALS[f].findIndex((v) => v !== 0);
const faceletIndex = (n) => {
  const index = new Map();
  let i = 0;
  for (const f of FACES)
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) index.set(faceCell(f, r, c, n).join(',') + f, i++);
  return index;
};
const INDEX3 = faceletIndex(3);

// For every facelet (in the order of cube.facelets) the sticker that shows there, as
// { ci, si } into cube.cubies[ci].stickers[si], or null where no sticker shows.
export function stickerAt(cube) {
  const index = faceletIndex(cube.n);
  const out = new Array(index.size).fill(null);
  cube.cubies.forEach((cubie, ci) => {
    const p = cube.position(cubie).join(',');
    cubie.stickers.forEach((s, si) => {
      const v = rot(cubie.m, s.normal);
      const at = index.get(p + FACES.find((f) => NORMALS[f].every((x, a) => x === v[a])));
      if (at !== undefined) out[at] = { ci, si };
    });
  });
  return out;
}

// The place on a 3x3 ("x,y,z") that a facelet belongs to.
export const slotOf = (i) => faceCell(FACES[(i / 9) | 0], ((i % 9) / 3) | 0, i % 3, 3).join(',');

// The facelets of a place on a 3x3: three for a corner, two for an edge, one for a middle. The
// three of a corner are given the same way round at every corner, so the stickers of two corners
// change places one for one without a piece turning into its mirror image. first = the facelet to
// begin the round with.
export function slotFacelets(slot, first) {
  const pos = slot.split(',').map(Number);
  const faces = FACES.filter((f) => pos[0] * NORMALS[f][0] + pos[1] * NORMALS[f][1] + pos[2] * NORMALS[f][2] === 2)
    .sort((a, b) => axisOf(a) - axisOf(b));
  if (faces.length === 3 && pos[0] * pos[1] * pos[2] < 0) faces.push(faces.splice(1, 1)[0]);
  const list = faces.map((f) => INDEX3.get(slot + f)), k = list.indexOf(first);
  return k > 0 ? [...list.slice(k), ...list.slice(0, k)] : list;
}

const hex = (n) => '#' + n.toString(16).padStart(6, '0');

export class NetView {
  constructor(svg) {
    this.svg = svg;
    this.onPick = null; // (facelet index) a square was clicked
    this.drawn = '';
    svg.addEventListener('click', (e) => {
      const i = e.target.dataset && e.target.dataset.i;
      if (i !== undefined && this.onPick) this.onPick(Number(i));
    });
  }

  // marked: facelets, or a side by name, to ring (the piece chosen). Draws only when something changed.
  draw(cube, marked = []) {
    const mirror = cube.kind === 'mirror';
    const state = cube.facelets(mirror ? 'face' : 'color');
    // A picture cube shows, in every square, the tile that stands there, turned as it stands.
    const shown = cube.pictures && cube.kind === 'super' ? stickersNow(cube) : null;
    const tiles = shown && tilesOf(cube.pictures);
    // Two marked pieces that look the same can change places: where they stand counts too, for a click names the piece.
    const marks = cube.kind === 'nxn' ? marksNow(cube) : [JSON.stringify(cube.cubies.map((c) => c.marks && [c.marks, c.m]))];
    const key = [cube.kind, cube.n, state.join(''), mirror ? cube.layers.join() : '', marked.join(), marks.join(), getLang(),
      shown ? tiles.id + shown.map((s) => s.face + s.cell + s.turn).join('') : ''].join('|');
    if (key === this.drawn) return;
    this.drawn = key;
    const parts = [];
    const el = (name, attrs, text) => {
      const node = document.createElementNS(SVG, name);
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
      if (text) node.textContent = text;
      parts.push(node);
    };
    const label = (f, x, y, size) => el('text', { x, y, 'font-size': size, class: 'face-name' }, t(NAME[f]));
    let width, height;
    if (cube.clock) {
      const flat = clockNet(cube);
      ({ width, height } = flat);
      const spin = (deg, o) => `rotate(${deg} ${o.x} ${o.y})`;
      flat.sides.forEach((s, k) => {
        const look = 'clock-' + (s.side ? 'back' : 'front');
        label(k ? 'B' : 'F', s.x - flat.radius, 9, 8.5);
        el('circle', { cx: s.x, cy: s.y, r: flat.radius, class: look });
        for (const [px, py] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) el('circle', { cx: s.x + px * 13, cy: s.y + py * 13, r: 2, class: 'clock-pin' });
        for (const d of s.dials) {
          el('circle', { cx: d.x, cy: d.y, r: flat.dial, class: look + '-dial' });
          for (let h = 0; h < 12; h++) el('rect', { x: d.x - (h ? 0.35 : 0.6), y: d.y - flat.dial + 0.5, width: h ? 0.7 : 1.2, height: h ? 1.6 : 2.4, class: h ? 'clock-hour' : 'clock-twelve', transform: spin(h * 30, d) });
          el('path', { d: `M${d.x - 1.4} ${d.y + 1.6}h2.8L${d.x + 0.7} ${d.y - 6.6}L${d.x} ${d.y - 8.4}L${d.x - 0.7} ${d.y - 6.6}Z`, class: look + '-hand', transform: spin(d.hour * 30, d) });
          el('circle', { cx: d.x, cy: d.y, r: 1.5, class: look + '-hand' });
        }
      });
    } else if (!SQUARE.includes(cube.kind) || cube.twisty) {
      const flat = netOf(cube);
      this.flat = flat; // for the app: the sticker under data-i, painted with repaint()
      ({ width, height } = flat);
      const line = (points) => points.map((p) => p.map((v) => v.toFixed(2)).join(',')).join(' ');
      if (flat.strip) {
        const [[x0, y0], [x1, y1]] = flat.strip;
        const clip = document.createElementNS(SVG, 'clipPath');
        clip.setAttribute('id', 'net-strip');
        const r = document.createElementNS(SVG, 'rect');
        for (const [k, v] of Object.entries({ x: x0, y: y0, width: x1 - x0, height: y1 - y0 })) r.setAttribute(k, v);
        clip.append(r);
        parts.push(clip);
      }
      for (const f of flat.faces) el('polygon', { points: line(f), class: 'face-box' });
      flat.stickers.forEach((st, i) => {
        const own = st.light === undefined ? hexOf(st.color) : (flat.silver ? SILVER : GOLD).reduce((sum, v) => sum * 256 + Math.round(v * st.light), 0), fill = hex(own);
        const ring = !!st.key && marked.includes(st.key);
        el('polygon', {
          points: line(st.points), fill, class: 'cell' + (st.light === undefined || st.mark ? ' piece' : '') + (st.mark ? ' ' + st.mark : '') + (ring ? ' ring' : ''), 'data-i': i,
          ...(st.clip ? { 'clip-path': 'url(#net-strip)' } : {}),
        });
        if (!st.mark) return;
        const [xs, ys] = [0, 1].map((k) => st.points.map((p) => p[k])), size = Math.min(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
        el('text', {
          x: (Math.max(...xs) + Math.min(...xs)) / 2, y: (Math.max(...ys) + Math.min(...ys)) / 2 + size * 0.24, 'text-anchor': 'middle',
          'font-size': size * 0.7, 'font-weight': 700, fill: inkOn(own), class: 'sign',
        }, signOf(st.mark));
      });
    } else if (mirror) {
      // A piece is as wide as its own layer is thick and grows outwards from the middle layer, so
      // a face of a scrambled cube has a ragged rim; the taller a piece stands, the lighter it is.
      const reach = 9.5 + Math.max(...cube.layers.flat()), pad = 13, box = 2 * reach + pad;
      const at = new Map(cube.cubies.map((c) => [cube.position(c).join(','), c]));
      const thick = (cubie, axis) => {
        const h = [0, 1, 2].find((b) => cubie.m[axis * 3 + b] !== 0);
        return cube.layers[h][cubie.home[h] / 2 + 1];
      };
      const tall = cube.layers.flat(), low = Math.min(...tall), high = Math.max(...tall);
      width = 4 * box;
      height = 3 * box + 2;
      FACES.forEach((f, k) => {
        const cx = AT[f][0] * box + box / 2, cy = AT[f][1] * box + pad + reach;
        const differs = (a, b) => [0, 1, 2].find((x) => a[x] !== b[x]);
        const col = differs(faceCell(f, 1, 0, 3), faceCell(f, 1, 2, 3)), row = differs(faceCell(f, 0, 1, 3), faceCell(f, 2, 1, 3));
        el('rect', { x: cx - reach, y: cy - reach, width: 2 * reach, height: 2 * reach, rx: 3, class: 'face-box' });
        label(f, cx - reach + 1, cy - reach - 3, 8.5);
        for (let r = 0; r < 3; r++)
          for (let c = 0; c < 3; c++) {
            const cubie = at.get(faceCell(f, r, c, 3).join(','));
            const w = thick(cubie, col), h = thick(cubie, row), up = thick(cubie, axisOf(f));
            const x = c === 0 ? -9.5 - w : c === 1 ? -9.5 : 9.5, y = r === 0 ? -9.5 - h : r === 1 ? -9.5 : 9.5;
            const light = 0.5 + 0.5 * (high > low ? (up - low) / (high - low) : 1);
            const i = k * 9 + r * 3 + c, ring = marked.includes(i);
            el('rect', {
              x: cx + x + 0.7, y: cy + y + 0.7, width: w - 1.4, height: h - 1.4, rx: 1,
              fill: 'rgb(' + GOLD.map((v) => Math.round(v * light)).join(',') + ')',
              class: 'cell' + (ring ? ' ring' : '') + (r === 1 && c === 1 ? '' : ' piece'), 'data-i': i,
            });
          }
      });
    } else {
      const n = cube.n, face = 10 * n, pad = Math.max(6, n * 1.5), box = face + pad;
      width = 4 * box;
      height = 3 * box + 2;
      FACES.forEach((f, k) => {
        const x0 = AT[f][0] * box + pad / 2, y0 = AT[f][1] * box + pad;
        label(f, x0 + 0.5, y0 - pad * 0.24, pad * 0.6);
        for (let r = 0; r < n; r++)
          for (let c = 0; c < n; c++) {
            const i = k * n * n + r * n + c, color = state[i];
            if (cube.kind === 'void' && r === 1 && c === 1) continue; // a hole where the middle would be
            if (shown) {
              const s = shown[i], x = x0 + c * 10 + 0.5, y = y0 + r * 10 + 0.5;
              el('image', {
                href: tiles.urls[FACES.indexOf(s.face) * 9 + s.cell], x, y, width: 9, height: 9, preserveAspectRatio: 'none',
                transform: 'rotate(' + s.turn * 90 + ' ' + (x + 4.5) + ' ' + (y + 4.5) + ')', class: 'cell', 'data-i': i,
              });
              continue;
            }
            el('rect', {
              x: x0 + c * 10 + 0.5, y: y0 + r * 10 + 0.5, width: 9, height: 9, rx: 1.3,
              fill: hex(hexOf(color)), class: 'cell' + (cube.kind === 'nxn' ? ' piece' : '') + (marks[i] ? ' ' + marks[i] : ''), 'data-i': i,
            });
            if (marks[i]) el('text', {
              x: x0 + c * 10 + 5, y: y0 + r * 10 + 7.2, 'text-anchor': 'middle', 'font-size': 6.4, 'font-weight': 700,
              fill: inkOn(hexOf(color)), class: 'sign',
            }, signOf(marks[i]));
          }
      });
    }
    this.svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    this.svg.replaceChildren(...parts);
  }
}
