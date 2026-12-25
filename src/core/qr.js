// A QR code of a short text, made on the device: byte mode, error level L, versions 1 to 12 (65 modules
// wide, 367 bytes). A longer text gets none: on a card its squares would be too small for a camera.
const CHECK = [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24]; // check bytes of a block, by version
const BLOCKS = [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4];

// Arithmetic of the check bytes: GF(256) over x^8 + x^4 + x^3 + x^2 + 1.
const EXP = [], LOG = [];
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x = (x << 1) ^ (x & 128 ? 0x11d : 0); }
const times = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);

function checkBytes(data, n) {
  let by = [1]; // the product of (x - 2^i), highest power first
  for (let i = 0; i < n; i++) by = [...by, 0].map((v, k) => v ^ (k ? times(by[k - 1], EXP[i]) : 0));
  const rest = [...data, ...Array(n).fill(0)];
  for (let i = 0; i < data.length; i++) { const lead = rest[i]; by.forEach((v, k) => { rest[i + k] ^= times(v, lead); }); }
  return rest.slice(data.length);
}

// Where the small position marks stand along a side.
function marks(version, size) {
  if (version === 1) return [];
  const n = Math.floor(version / 7) + 2, step = Math.ceil((version * 4 + 4) / (n * 2 - 2)) * 2;
  return [6, ...Array.from({ length: n - 1 }, (_, i) => size - 7 - i * step).reverse()];
}

const MASKS = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2,
  (x, y) => ((x * y) % 2) + ((x * y) % 3), (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2];

// Rows of true (dark) and false, or null for a text too long. mask: 0 to 7, else the one easiest to read.
export function qrCode(text, mask = null) {
  const bytes = [...new TextEncoder().encode(text)];
  for (let version = 1; version <= CHECK.length; version++) {
    const size = version * 4 + 17, at = marks(version, size), fixed = [], dark = [];
    for (let y = 0; y < size; y++) { fixed.push(Array(size).fill(false)); dark.push(Array(size).fill(false)); }
    const put = (x, y, on) => { if (x >= 0 && y >= 0 && x < size && y < size) { fixed[y][x] = true; dark[y][x] = !!on; } };
    for (let i = 0; i < size; i++) { put(6, i, i % 2 === 0); put(i, 6, i % 2 === 0); }
    for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) {
      for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const r = Math.max(Math.abs(x), Math.abs(y)); put(cx + x, cy + y, r !== 2 && r !== 4); }
    }
    for (const cx of at) for (const cy of at) {
      if ((cx === 6 && cy === 6) || (cx === 6 && cy === size - 7) || (cx === size - 7 && cy === 6)) continue;
      for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) put(cx + x, cy + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
    }
    if (version > 6) {
      let rest = version;
      for (let i = 0; i < 12; i++) rest = (rest << 1) ^ ((rest >> 11) * 0x1f25);
      const bits = (version << 12) | rest;
      for (let i = 0; i < 18; i++) { const a = size - 11 + (i % 3), b = Math.floor(i / 3); put(a, b, (bits >> i) & 1); put(b, a, (bits >> i) & 1); }
    }
    const format = (m) => {
      const data = (1 << 3) | m; // 01: level L
      let rest = data;
      for (let i = 0; i < 10; i++) rest = (rest << 1) ^ ((rest >> 9) * 0x537);
      const bits = ((data << 10) | rest) ^ 0x5412, bit = (i) => (bits >> i) & 1;
      for (let i = 0; i < 6; i++) put(8, i, bit(i));
      put(8, 7, bit(6)); put(8, 8, bit(7)); put(7, 8, bit(8));
      for (let i = 9; i < 15; i++) put(14 - i, 8, bit(i));
      for (let i = 0; i < 8; i++) put(size - 1 - i, 8, bit(i));
      for (let i = 8; i < 15; i++) put(8, size - 15 + i, bit(i));
      put(8, size - 8, true);
    };
    format(0);

    const free = fixed.flat().filter((v) => !v).length, whole = free >> 3, check = CHECK[version - 1], blocks = BLOCKS[version - 1];
    const room = whole - check * blocks, head = version < 10 ? 12 : 20;
    if (bytes.length * 8 + head > room * 8) continue;
    // The text as bytes: its kind, its length, itself, an end, then filling.
    const bits = [];
    const add = (value, n) => { for (let i = n - 1; i >= 0; i--) bits.push((value >> i) & 1); };
    add(4, 4);
    add(bytes.length, head - 4);
    for (const b of bytes) add(b, 8);
    add(0, Math.min(4, room * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    for (let fill = 0xec; data.length < room; fill ^= 0xec ^ 0x11) data.push(fill);
    // In blocks, the shorter ones first, each with its check bytes; then a byte of each in turn.
    const short = Math.floor(room / blocks), longer = room % blocks, parts = [];
    for (let i = 0, from = 0; i < blocks; i++) { const n = short + (i >= blocks - longer ? 1 : 0); parts.push(data.slice(from, from + n)); from += n; }
    const checks = parts.map((p) => checkBytes(p, check)), all = [];
    for (let i = 0; i <= short; i++) for (const p of parts) if (i < p.length) all.push(p[i]);
    for (let i = 0; i < check; i++) for (const c of checks) all.push(c[i]);
    // Laid in columns two wide from the right, up and down in turn, past the upright timing line.
    let i = 0;
    for (let right = size - 1; right > 0; right -= 2) {
      if (right === 6) right = 5;
      for (let k = 0; k < size; k++) for (const x of [right, right - 1]) {
        const y = (right + 1) & 2 ? k : size - 1 - k;
        if (!fixed[y][x]) { dark[y][x] = !!((all[i >> 3] >> (7 - (i & 7))) & 1); i++; }
      }
    }
    const flip = (m) => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && MASKS[m](x, y) === 0) dark[y][x] = !dark[y][x]; };
    let best = mask;
    if (best === null) {
      let least = Infinity;
      for (let m = 0; m < 8; m++) {
        format(m);
        flip(m);
        const bad = hard(dark);
        if (bad < least) { least = bad; best = m; }
        flip(m);
      }
    }
    format(best);
    flip(best);
    return dark;
  }
  return null;
}

// How hard a code is to read, by the standard's four rules.
function hard(dark) {
  const size = dark.length, turned = dark.map((_, x) => dark.map((row) => row[x]));
  let bad = 0, count = 0;
  for (const lines of [dark, turned]) for (const line of lines) {
    let run = 1;
    for (let i = 1; i <= size; i++) {
      if (i < size && line[i] === line[i - 1]) { run++; continue; }
      if (run >= 5) bad += run - 2;
      run = 1;
    }
    const text = line.map((v) => (v ? 1 : 0)).join('');
    for (const like of ['10111010000', '00001011101']) for (let i = text.indexOf(like); i >= 0; i = text.indexOf(like, i + 1)) bad += 40;
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    if (dark[y][x]) count++;
    if (x && y && dark[y][x] === dark[y - 1][x] && dark[y][x] === dark[y][x - 1] && dark[y][x] === dark[y - 1][x - 1]) bad += 3;
  }
  return bad + Math.floor(Math.abs(count * 20 - size * size * 10) / (size * size)) * 10;
}
