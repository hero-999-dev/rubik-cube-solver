import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { qrCode } from '../src/core/qr.js';

const text = (code) => code.map((row) => row.map((on) => (on ? '1' : '0')).join('')).join('\n');

// Reads a code back: the format bits, the mask taken off, the columns walked. One block only (versions 1 to 5).
function read(code) {
  const size = code.length, version = (size - 17) / 4, bit = (x, y) => (code[y][x] ? 1 : 0);
  let format = 0;
  for (let i = 0; i < 8; i++) format |= bit(size - 1 - i, 8) << i;
  for (let i = 8; i < 15; i++) format |= bit(8, size - 15 + i) << i;
  format ^= 0x5412;
  assert.equal(format >> 13, 1, 'level L');
  const mask = (format >> 10) & 7, centre = version > 1 ? size - 7 : -9;
  const fixed = (x, y) => x === 6 || y === 6 || (x < 9 && y < 9) || (x < 9 && y >= size - 8) || (x >= size - 8 && y < 9)
    || (Math.abs(x - centre) <= 2 && Math.abs(y - centre) <= 2);
  const flips = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => ((x / 3 | 0) + (y / 2 | 0)) % 2,
    (x, y) => (x * y) % 2 + (x * y) % 3, (x, y) => ((x * y) % 2 + (x * y) % 3) % 2, (x, y) => ((x + y) % 2 + (x * y) % 3) % 2][mask];
  const bits = [];
  for (let right = size - 1, up = true; right > 0; right -= 2, up = !up) {
    if (right === 6) right = 5;
    for (let k = 0; k < size; k++) for (const x of [right, right - 1]) {
      const y = up ? size - 1 - k : k;
      if (!fixed(x, y)) bits.push(bit(x, y) ^ (flips(x, y) === 0 ? 1 : 0));
    }
  }
  const take = (from, n) => parseInt(bits.slice(from, from + n).join(''), 2);
  assert.equal(take(0, 4), 4, 'bytes');
  return new TextDecoder().decode(Uint8Array.from({ length: take(4, 8) }, (_, i) => take(12 + i * 8, 8)));
}

test('a code reads back as its text', () => {
  for (const s of ['a', 'https://example.org/', 'çözüm ▶', 'https://example.org/renderer/#s=' + 'aB3_-'.repeat(12)]) {
    assert.equal(read(qrCode(s)), s);
    for (let m = 0; m < 8; m++) assert.equal(read(qrCode(s, m)), s, 'mask ' + m);
  }
});

test('the largest code holds 367 bytes, a longer text gets none', () => {
  assert.equal(qrCode('b'.repeat(367)).length, 65);
  assert.equal(qrCode('b'.repeat(368)), null);
});

// The larger codes were compared square by square with another maker (segno 1.6.6) in every version and mask.
test('larger codes stay as they were compared', () => {
  const seen = [150, 200, 260, 310, 367].map((n) => createHash('sha256').update(text(qrCode('b'.repeat(n), 3))).digest('hex').slice(0, 12));
  assert.deepEqual(seen, ['069113722e53', 'b6deb1699ffd', '2bf979c07561', '71a35ee2f70e', 'a71c70f60ca1']);
});
