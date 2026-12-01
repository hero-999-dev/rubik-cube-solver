// Patterns a solved cube can be turned into. Each is a list of moves from the solved state.

import { FACES } from './cube.js';

const OPPOSITE = { R: 'L', U: 'D', F: 'B' };
const MIDDLE = { R: 'M', U: 'E', F: 'S' };

// Every second layer on all three axes, half a turn: works on any size.
function checker(n) {
  const out = [];
  for (const face of ['R', 'U', 'F'])
    for (let depth = 2; depth <= n; depth += 2) {
      const far = n - depth + 1;
      if (n % 2 && depth === (n + 1) / 2) out.push(MIDDLE[face] + '2');
      else if (depth <= n / 2) out.push(depth + face + '2');
      else out.push((far === 1 ? '' : far) + OPPOSITE[face] + '2');
    }
  return out;
}

export const PATTERNS = {
  checker: { label: 'Dama tahtası', sizes: () => true, moves: checker },
  spots: { label: 'Altı nokta', sizes: (n) => n === 3, moves: () => "U D' R L' F B' U D'".split(' ') },
  incube: { label: 'Küp içinde küp', sizes: (n) => n === 3, moves: () => "F L F U' R U F2 L2 U' L' B D' B' L2 U".split(' ') },
  superflip: { label: 'Süper çevirme (bütün kenarlar ters)', sizes: (n) => n === 3,
    moves: () => "U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2".split(' ') },
};

export function patternMoves(name, n) {
  const p = PATTERNS[name];
  return p && p.sizes(n) && FACES.length ? p.moves(n) : null;
}
