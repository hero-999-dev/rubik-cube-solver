import test from 'node:test';
import assert from 'node:assert/strict';
import { Twisty, TWISTY } from '../src/core/twisty.js';
import { solveAny } from '../src/solver/index.js';

const PIECES = { pyraminx: 14, skewb: 14, diamond: 14, dino: 12, tower: 12, floppy: 9 };
const GROUP = { pyraminx: 12, skewb: 12, diamond: 12, dino: 12, tower: 8, floppy: 4 };

for (const name of Object.keys(TWISTY)) {
  test(name + ': pieces, turns and their undoing', () => {
    const p = new Twisty(name);
    assert.equal(p.cubies.filter((c) => c.faces.some((f) => f.color)).length, PIECES[name]);
    assert.equal(p.built.group.length, GROUP[name]);
    assert.equal(p.isSolved(), true);
    for (const m of p.moves()) {
      const move = p.parse(m);
      assert.ok(p.affected(move).length > 0, m);
      p.applyParsed(move);
      assert.equal(p.isSolved(), false, m);
      const back = m.endsWith('2') ? m : m.endsWith("'") ? m.slice(0, -1) : m + "'";
      assert.equal(p.apply(back).isSolved(), true, m);
      assert.notEqual(p.describe(m), m);
    }
    assert.throws(() => p.parse('Q'));
    // A full circle of any turn changes nothing.
    for (const [key, t] of Object.entries(p.built.turns)) {
      const one = key + (t.steps.includes(1) ? '' : '2');
      const before = p.state.join();
      for (let i = 0; i < (t.steps.includes(1) ? t.order : 2); i++) p.apply(one);
      assert.equal(p.state.join(), before, key);
    }
  });

  test(name + ': scrambles are solved', () => {
    let longest = 0;
    for (let i = 0; i < 15; i++) {
      const p = new Twisty(name);
      p.apply(p.scramble(30).join(' '));
      const r = solveAny({ twisty: name, state: p.state });
      assert.equal(r.ok, true, r.error);
      assert.equal(r.stages.reduce((sum, st) => sum + st.count, 0), r.moves.length);
      assert.equal(p.apply(r.moves.join(' ')).isSolved(), true);
      longest = Math.max(longest, r.moves.length);
    }
    assert.ok(longest > 0 && longest < 40, String(longest));
  });
}

test('a solved puzzle needs no move; a bad state is refused', () => {
  const p = new Twisty('skewb');
  assert.deepEqual(solveAny({ twisty: 'skewb', state: p.state }).moves, []);
  assert.equal(solveAny({ twisty: 'skewb', state: [1, 2] }).ok, false);
  assert.equal(solveAny({ twisty: 'nothing', state: [] }).ok, false);
});

test('a grip turned by hand comes to the written move', () => {
  const p = new Twisty('pyraminx');
  const tip = p.cubies.find((c) => p.grips(c).some((g) => g.turn === 'u'));
  const grips = p.grips(tip);
  assert.deepEqual(grips.map((g) => g.turn), ['u', 'U']);
  assert.equal(p.gripMove(grips[0], 1).text, "u'");
  assert.equal(p.gripMove(grips[0], -1).text, 'u');
  assert.equal(p.gripMove(grips[0], 3), null);
  const t = new Twisty('tower');
  const side = t.grips(t.cubies[0]).find((g) => 'RLFB'.includes(g.turn));
  assert.equal(side.unit, Math.PI);
  assert.equal(t.gripMove(side, 1).text, side.turn + '2');
  assert.equal(t.gripMove(side, 2), null);
});
