// Drawn photos of a clock's side: seen from a little off straight, turned a little, with noise.
export const LOOKS = {
  light: { table: [196, 178, 150], body: [111, 159, 210], dial: [244, 246, 250], hand: [26, 29, 36], mark: [138, 147, 163], twelve: [216, 52, 44] },
  dark: { table: [196, 178, 150], body: [35, 48, 74], dial: [13, 20, 36], rim: [150, 158, 170], hand: [242, 244, 248], mark: [138, 147, 163], twelve: [216, 52, 44] },
  black: { table: [225, 225, 222], body: [24, 24, 27], dial: [235, 235, 232], hand: [210, 40, 40], mark: [235, 235, 232], twelve: [240, 200, 40] },
  white: { table: [92, 74, 60], body: [236, 236, 233], dial: [30, 60, 130], hand: [250, 215, 60], mark: [120, 120, 120], twelve: [20, 20, 20] },
  // as the app draws its back: dark dials on a dark face with no rim of their own, a darker frame about it
  navy: { table: [200, 186, 160], frame: [46, 45, 43], wheel: [72, 78, 92], body: [66, 73, 96], dial: [53, 56, 66], hand: [250, 250, 252], mark: [138, 147, 163], twelve: [232, 72, 62] },
};
// look: one of LOOKS. turn: radians. lean: how far the picture is seen from the side. size: pixels.
export function shootClock(hours, { look = 'light', size = 700, turn = 0, lean = [0, 0], noise = 4, fill = 0.78, at = [0, 0], light = 0, tail = 0, random = Math.random } = {}) {
  const c = LOOKS[look], data = new Uint8ClampedArray(size * size * 4), R = 2.35, k = (2 * R) / (size * fill);
  const cos = Math.cos(turn), sin = Math.sin(turn);
  const colour = (x, y) => {
    for (const [px, py] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) if (Math.hypot(x - px * 0.65, y - py * 0.65) < 0.09) return [224, 178, 58];
    if (Math.hypot(x, y) > R) return [[-1, -1], [1, -1], [-1, 1], [1, 1]].some(([a, b]) => Math.hypot(x - a * 1.55, y - b * 1.55) < 0.42) ? c.wheel || [57, 64, 80] : c.table;
    if (c.frame && Math.hypot(x, y) > R - 0.12) return c.frame;
    const col = Math.round(x / 1.3), row = Math.round(y / 1.3);
    if (Math.abs(col) > 1 || Math.abs(row) > 1) return c.body;
    const u = x - col * 1.3, v = y - row * 1.3, d = Math.hypot(u, v);
    if (d > 0.5) return c.body;
    if (c.rim && d > 0.46) return c.rim;
    const a = hours[(row + 1) * 3 + col + 1] * Math.PI / 6, along = u * Math.sin(a) - v * Math.cos(a), across = Math.abs(u * Math.cos(a) + v * Math.sin(a));
    if (d < 0.08 || (along > -0.08 - tail && along < 0.43 && across < 0.07 - Math.max(0, along) * 0.1)) return c.hand;
    const t = Math.atan2(u, -v) / (Math.PI / 6), h = Math.round(t);
    if (d > 0.375 && d < 0.465 && Math.abs(t - h) * 0.22 < 0.02) return h ? c.mark : c.twelve;
    return c.dial;
  };
  for (let py = 0; py < size; py++) for (let px = 0; px < size; px++) {
    const sum = [0, 0, 0];
    for (const [ox, oy] of [[0.25, 0.25], [0.75, 0.75]]) {
      const X = (px + ox - size / 2 - at[0] * size) * k, Y = (py + oy - size / 2 - at[1] * size) * k, z = 1 + (lean[0] * X + lean[1] * Y) / R;
      const x = (X * cos + Y * sin) * z, y = (-X * sin + Y * cos) * z;
      colour(x, y).forEach((v, i) => { sum[i] += v / 2; });
    }
    const shade = 1 + light * (px / size - 0.5), i = (py * size + px) * 4;
    for (let z = 0; z < 3; z++) data[i + z] = sum[z] * shade + (random() - 0.5) * 2 * noise;
    data[i + 3] = 255;
  }
  return { data, width: size, height: size };
}
