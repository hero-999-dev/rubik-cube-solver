// Draws the app icon (a cube seen from a corner) and writes it as PNG. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const SIZE = 512, SS = 3;
const px = new Float32Array(SIZE * SIZE * 4);
const project = ([x, y, z]) => [SIZE / 2 + (x - z) * 0.866 * 112, SIZE / 2 + (-y + (x + z) * 0.5) * 112];

function fill(points3, rgb) {
  const p = points3.map(project);
  const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]);
  const x0 = Math.max(0, Math.floor(Math.min(...xs))), x1 = Math.min(SIZE - 1, Math.ceil(Math.max(...xs)));
  const y0 = Math.max(0, Math.floor(Math.min(...ys))), y1 = Math.min(SIZE - 1, Math.ceil(Math.max(...ys)));
  const inside = (x, y) => {
    let sign = 0;
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length];
      const c = (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]);
      if (c !== 0) { if (sign && Math.sign(c) !== sign) return false; sign = Math.sign(c); }
    }
    return true;
  };
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      let hit = 0;
      for (let sy = 0; sy < SS; sy++) for (let sx = 0; sx < SS; sx++) if (inside(x + (sx + 0.5) / SS, y + (sy + 0.5) / SS)) hit++;
      if (!hit) continue;
      const a = hit / (SS * SS), i = (y * SIZE + x) * 4;
      for (let c = 0; c < 3; c++) px[i + c] = px[i + c] * (1 - a) + rgb[c] * a;
      px[i + 3] = px[i + 3] + (255 - px[i + 3]) * a;
    }
}

// point(u, v) maps a face's own square [-1, 1]² into space.
const faces = [
  { point: (u, v) => [u, 1, v], color: [244, 244, 244] },
  { point: (u, v) => [u, -v, 1], color: [0, 166, 81] },
  { point: (u, v) => [1, -v, -u], color: [200, 16, 46] },
];
for (const f of faces) fill([f.point(-1, -1), f.point(1, -1), f.point(1, 1), f.point(-1, 1)], [14, 14, 16]);
for (const f of faces)
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {
      const m = 0.07, u0 = -1 + (c * 2) / 3 + m, u1 = -1 + ((c + 1) * 2) / 3 - m;
      const v0 = -1 + (r * 2) / 3 + m, v1 = -1 + ((r + 1) * 2) / 3 - m;
      fill([f.point(u0, v0), f.point(u1, v0), f.point(u1, v1), f.point(u0, v1)], f.color);
    }

const raw = Buffer.alloc(SIZE * (SIZE * 4 + 1));
for (let y = 0; y < SIZE; y++)
  for (let x = 0; x < SIZE * 4; x++) raw[y * (SIZE * 4 + 1) + 1 + x] = Math.round(px[y * SIZE * 4 + x]);
const table = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (buf) => { let c = 0xffffffff; for (const b of buf) c = table[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const sum = Buffer.alloc(4); sum.writeUInt32BE(crc(body));
  return Buffer.concat([len, body, sum]);
};
const head = Buffer.alloc(13);
head.writeUInt32BE(SIZE, 0); head.writeUInt32BE(SIZE, 4); head[8] = 8; head[9] = 6;
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
]);
const root = path.resolve(import.meta.dirname, '..');
for (const file of ['build/icon.png', 'src/icon.png']) {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), png);
}
console.log('icon written');
