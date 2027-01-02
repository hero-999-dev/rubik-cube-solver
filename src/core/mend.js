// Photos of a plain cube that could not be read, made easier to read: the light of all six evened out and
// their edges drawn sharper. And what is wrong with a photo, for when that does not help either.

export const SMALL = 240; // the side of the copies mended: a blur is narrower there, and grain is gone

const ROUNDS = 4; // of sharpening: more draw rings in the stickers

// The value below which this share of the counted points lies.
function below(counts, share) {
  const all = counts.reduce((a, b) => a + b, 0);
  let sum = 0;
  for (let v = 0; v < counts.length; v++) if ((sum += counts[v]) >= share * all) return v;
  return counts.length - 1;
}

// All six photos stretched by the same measure, each of red, green and blue by its own: the black of the cube
// becomes dark and the whitest sticker white. A dark photo gets light, a hazy one its colours, and a lamp's
// yellow or blue goes. Never photo by photo: a face with no white sticker would get the colours of another.
function evened(images) {
  const counts = [0, 1, 2].map(() => new Uint32Array(256));
  for (const { data } of images) for (let i = 0; i < data.length; i += 4) for (let ch = 0; ch < 3; ch++) counts[ch][data[i + ch]]++;
  const tables = counts.map((c) => {
    const low = below(c, 0.01), wide = Math.max(8, below(c, 0.985) - low);
    return Uint8ClampedArray.from({ length: 256 }, (_x, v) => 20 + Math.max(0, v - low) / wide * 215);
  });
  return images.map(({ data, width, height }) => {
    const out = new Uint8ClampedArray(data.length);
    for (let i = 0; i < data.length; i += 4) {
      for (let ch = 0; ch < 3; ch++) out[i + ch] = tables[ch][data[i + ch]];
      out[i + 3] = 255;
    }
    return { data: out, width, height };
  });
}

// The mean of the points up to reach away, along every row and then down every column, twice over: near to a Gaussian blur.
function smoothed(from, width, height, reach) {
  const line = new Float32Array(Math.max(width, height));
  const out = from.slice();
  for (let pass = 0; pass < 2; pass++) for (const [count, step, lines, next] of [[width, 3, height, width * 3], [height, width * 3, width, 3]]) {
    for (let l = 0; l < lines; l++) for (let ch = 0; ch < 3; ch++) {
      const start = l * next + ch;
      for (let i = 0; i < count; i++) line[i] = out[start + i * step];
      const at = (i) => line[Math.min(count - 1, Math.max(0, i))];
      let sum = 0;
      for (let i = -reach; i <= reach; i++) sum += at(i);
      for (let i = 0; i < count; i++) {
        out[start + i * step] = sum / (2 * reach + 1);
        sum += at(i + reach + 1) - at(i - reach);
      }
    }
  }
  return out;
}

// The picture that, blurred, looks most like this one (Richardson and Lucy's way): closed gaps between the stickers open.
function sharpened({ data, width, height }) {
  const reach = Math.max(1, Math.round(Math.max(width, height) / 60)), points = width * height * 3;
  const seen = new Float32Array(points), part = new Float32Array(points);
  for (let i = 0; i < width * height; i++) for (let ch = 0; ch < 3; ch++) seen[i * 3 + ch] = data[i * 4 + ch] + 1;
  const guess = seen.slice();
  for (let k = 0; k < ROUNDS; k++) {
    const blurred = smoothed(guess, width, height, reach);
    for (let i = 0; i < points; i++) part[i] = seen[i] / Math.max(1, blurred[i]);
    const by = smoothed(part, width, height, reach);
    for (let i = 0; i < points; i++) guess[i] *= by[i];
  }
  const out = new Uint8ClampedArray(data.length);
  for (let i = 0; i < width * height; i++) {
    for (let ch = 0; ch < 3; ch++) out[i * 4 + ch] = guess[i * 3 + ch] - 1;
    out[i * 4 + 3] = 255;
  }
  return { data: out, width, height };
}

// images: the six photos, no larger than SMALL. Those given stay as they are.
export const mended = (images) => evened(images).map(sharpened);

// What makes a photo hard to read: 'dark', 'pale' (washed out: haze, or too much light), 'blurred', or '' when
// none of these. image: no larger than SMALL, for an edge's width is measured in points.
export function photoFault({ data, width, height }) {
  const light = new Uint8Array(width * height), counts = new Uint32Array(256), weak = new Uint32Array(256);
  for (let i = 0; i < light.length; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    counts[light[i] = Math.max(r, g, b)]++;
    weak[Math.min(r, g, b)]++;
  }
  // Dark by its weakest colour: a cube without black between its stickers still has one of them low in every strong colour.
  const black = below(weak, 0.02), white = below(counts, 0.98), burnt = (counts[254] + counts[255]) / light.length;
  if (white < 90) return 'dark';
  if ((black > 50 && burnt > 0.2) || (black > 100 && white - black < 90)) return 'pale';
  // At a sharp edge the light has changed nearly all the way within four points; at a blurred one it goes on over twelve.
  const edges = (reach) => {
    const steps = new Uint32Array(256);
    for (let y = reach; y < height - reach; y++) for (let x = reach; x < width - reach; x++) {
      const i = y * width + x;
      steps[Math.max(Math.abs(light[i + reach] - light[i - reach]), Math.abs(light[i + reach * width] - light[i - reach * width]))]++;
    }
    return below(steps, 0.995);
  };
  return edges(2) < 0.74 * edges(6) ? 'blurred' : '';
}
