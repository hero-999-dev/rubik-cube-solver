// The lessons in English (keys: core/lessons/index.js; format: core/lessons/words.js).
export default {
  'cube3.method': 'Layer by layer (beginner method)',
  'cube2.method': 'Layer by layer: the white layer, then the yellow corners',

  'cube3.intro.title': 'The pieces of the cube',
  'cube3.intro.text': `A 3x3 has three kinds of pieces. Pick one of them below and watch the turns: the pieces of that kind keep their colours, the others are grey.

- Centres (6): one colour each. They turn in place but never leave it, so a centre tells the colour of its whole face: the face with the red centre will be red.
- Edges (12): two colours, between two centres.
- Corners (8): three colours, at the corners.

Opposite colours: white and yellow, green and blue, red and orange. We solve the cube layer by layer: the white layer first (a cross, then the corners), then the middle layer, then the yellow layer in four short steps. Each step shows its cases: pick one, watch it played, then do the same on your cube.`,
  'cube3.intro.centres': 'Centres',
  'cube3.intro.edges': 'Edges',
  'cube3.intro.corners': 'Corners',

  'cube3.notation.title': 'How moves are written',
  'cube3.notation.text': `Hold the cube with one face toward you: that is the front. A letter turns one outer face a quarter turn clockwise, as you see it when you look straight at that face.

- \`R\` right, \`L\` left, \`U\` up (top), \`D\` down (bottom), \`F\` front, \`B\` back.
- A ' after the letter (say "prime") turns it anticlockwise: \`R'\`. A 2 turns it a half turn: \`R2\`.
- x, y and z turn the whole cube the way \`R\`, \`U\` and \`F\` go; \`M\` turns the middle slice between \`L\` and \`R\` the way \`L\` goes.

Press each move below to see it played. A tip: with \`R\` the front of the right side goes up, with \`R'\` it goes down.`,
  'cube2.notation.title': 'How moves are written',
  'cube2.notation.text': `Hold the cube with one face toward you: that is the front. A letter turns one face (half of the cube) a quarter turn clockwise, as you see it when you look straight at that face.

- \`R\` right, \`L\` left, \`U\` up (top), \`D\` down (bottom), \`F\` front, \`B\` back.
- A ' after the letter (say "prime") turns it anticlockwise: \`R'\`. A 2 turns it a half turn: \`R2\`.
- x, y and z turn the whole cube the way \`R\`, \`U\` and \`F\` go.

Press each move below to see it played.`,
  'move.R': '`R`: the right face a quarter turn clockwise (seen from the right). The front column of the right side goes up.',
  'move.Ri': "`R'` (R prime): the right face anticlockwise; the front column goes down. `R` and then `R'` bring the cube back.",
  'move.R2': '`R2`: the right face a half turn. It does not matter which way.',
  'move.L': '`L`: the left face clockwise as seen from the left, so its front column goes down.',
  'move.U': '`U`: the top face clockwise as seen from above: the front row goes to the left.',
  'move.D': '`D`: the bottom face clockwise as seen from below: the front row goes to the right.',
  'move.F': '`F`: the front face clockwise, just as you look at it.',
  'move.B': '`B`: the back face clockwise as seen from behind; from the front it looks anticlockwise.',

  'cube3.cross.title': '1. The white cross',
  'cube3.cross.text': `Goal: the four white edges around the white centre, on top, each with its other colour matching the centre of its side. The top shows a white cross and every side a small T.

Hold the cube with white on top. Find a white edge (white and one other colour). Its other colour says where it goes: above the centre of that colour. Bring it under or next to its place by turning the bottom or a side, then use the case that fits. Pieces that do not matter yet are grey.

Many people make the cross by eye; the cases help when a piece is stuck. Turn the top only if you turn it back, or the edges already placed move away.`,
  'cube3.cross.down': 'Bottom, white down',
  'cube3.cross.down.text': 'Turn `D` until the edge is under its place (its colour under its own centre), then `F2`.',
  'cube3.cross.side': 'Middle, white to the side',
  'cube3.cross.side.text': "The edge is between front and right with white to the right: `F'` lifts it into place.",
  'cube3.cross.front': 'Middle, white to the front',
  'cube3.cross.front.text': "The edge is between front and right with white toward you: `U'` turns the empty place over it, `R` puts the edge in, `U` turns the top back.",
  'cube3.cross.out': 'Bottom, white outward',
  'cube3.cross.out.text': "Under its place with white toward you: `F'` brings it to the middle layer, white still in front; then as before, `U' R U`.",
  'cube3.cross.flip': 'On top, flipped',
  'cube3.cross.flip.text': "In its place but with white in front: `F` takes it to the middle layer, then `U' R U` puts it back the right way round.",

  'cube3.corners.title': '2. The white corners',
  'cube3.corners.text': `Goal: the whole white face, and on every side a full top row in the colour of that side's centre.

Keep white on top. Find a white corner in the bottom layer. Its two other colours tell where it goes: between the two centres of those colours. Turn \`D\` until the corner is right under its place, and hold the cube so that the place is at the front, right, top. Then repeat \`R' D' R D\` until the corner sits in its place with white on top: once, three or five times, depending on where its white faces.

A white corner on top in the wrong place, or turned: hold it at the front right and do \`R' D' R D\` once; it comes down, and you go on as above.`,
  'cube3.corners.right': 'White to the right',
  'cube3.corners.right.text': "Under its place, white facing right: `R' D' R D` once.",
  'cube3.corners.down': 'White down',
  'cube3.corners.down.text': "Under its place, white facing down: `R' D' R D` three times.",
  'cube3.corners.front': 'White to the front',
  'cube3.corners.front.text': "Under its place, white facing you: `R' D' R D` five times.",
  'cube3.corners.stuck': 'In place, turned',
  'cube3.corners.stuck.text': "In its place but white not on top: `R' D' R D` until it is right; here four times.",

  'cube3.middle.title': '3. The middle layer',
  'cube3.middle.text': `Goal: the first two layers whole, with the four edges of the middle layer in place.

Turn the cube over: yellow on top, white at the bottom. It stays this way to the end. Find an edge on top without yellow. Turn \`U\` until its front colour matches the front centre: the front shows a vertical line of one colour. The edge's top colour tells where it goes:

- to the right (top colour = right centre): \`U R U' R' U' F' U F\`
- to the left (top colour = left centre): \`U' L' U L U F U' F'\`

An edge already in the middle layer but in the wrong place, or flipped: put any top edge into its place with one of the two algorithms; that brings it up, and you insert it again.`,
  'cube3.middle.right': 'Goes right',
  'cube3.middle.right.text': "Front colour matched, top colour is the right centre's: `U R U' R' U' F' U F`.",
  'cube3.middle.left': 'Goes left',
  'cube3.middle.left.text': "Front colour matched, top colour is the left centre's: `U' L' U L U F U' F'`.",
  'cube3.middle.stuck': 'In place, flipped',
  'cube3.middle.stuck.text': 'In its place but flipped: the right-hand algorithm once brings it up, `U2` lines it up again, and the right-hand algorithm puts it in the right way round.',

  'cube3.ycross.title': '4. The yellow cross',
  'cube3.ycross.text': `Goal: a yellow cross on top. Only the top face counts now; the sides may still differ.

Look at the yellow on top, corners aside. You see a dot, an L (two edges next to each other), a line, or already the cross. One algorithm does it all: \`F R U R' U' F'\`.

- Line: hold it from left to right and do the algorithm once.
- L: hold it at the back and on the left, do the algorithm; you get a line, do it again.
- Dot: do it once to get an L, turn \`U\` so that the L is at the back and on the left, and go on.`,
  'cube3.ycross.line': 'A line',
  'cube3.ycross.line.text': "The line runs from left to right: `F R U R' U' F'` once.",
  'cube3.ycross.l': 'An L',
  'cube3.ycross.l.text': 'The L is at the back and on the left: the algorithm twice (the first time gives a line).',
  'cube3.ycross.dot': 'A dot',
  'cube3.ycross.dot.text': 'Once gives an L, `U2` brings it to the back and the left, then twice more.',

  'cube3.yedges.title': '5. The yellow edges',
  'cube3.yedges.text': `Goal: every yellow edge's side colour matches the centre of its side.

Turn \`U\` until at least two edges match their centres (if all four do, go on).

- Two next to each other: hold them at the back and on the right, do \`R U R' U R U2 R'\`, then \`U\`.
- Two opposite each other: hold them on the left and on the right, do the algorithm once, then \`U'\`, then the algorithm again.`,
  'cube3.yedges.adjacent': 'Two next to each other',
  'cube3.yedges.adjacent.text': "The back and right edges match: `R U R' U R U2 R'` and then `U`.",
  'cube3.yedges.opposite': 'Two opposite',
  'cube3.yedges.opposite.text': "The left and right edges match: the algorithm, `U'`, the algorithm again.",

  'cube3.placed.title': '6. The yellow corners in place',
  'cube3.placed.text': `Goal: every yellow corner in its place, between the three centres of its colours, even if it is still turned.

A corner is in its place when its three colours are those of the three centres around it; which way it is turned does not matter yet. Find such a corner, hold the cube so that it is at the front, right, top, and do \`U R U' L' U R' U' L\`. The other three corners go round; if they are not in place yet, do it once more.

No corner in its place: do the algorithm once from any side, then look again.`,
  'cube3.placed.one': 'One in place',
  'cube3.placed.one.text': "The corner at the front right is in its place: `U R U' L' U R' U' L` once.",
  'cube3.placed.twice': 'Twice round',
  'cube3.placed.twice.text': 'The corners go round the other way: the algorithm twice.',
  'cube3.placed.none': 'None in place',
  'cube3.placed.none.text': 'The algorithm once puts one corner in place; `y` turns the whole cube so that it is at the front right; then the algorithm again.',

  'cube3.turned.title': '7. The yellow corners turned',
  'cube3.turned.text': `Goal: the cube solved.

Hold the cube with an unsolved corner at the front, right, top, and from now on turn only the top layer, never the whole cube. Repeat \`R' D' R D\` until yellow is on top of that corner: twice if its yellow faces right, four times if it faces you. The bottom looks broken now; that is normal. Turn \`U\` to bring the next unsolved corner to the front right and repeat again. When all the yellow is on top, the bottom is whole again: turn \`U\` until the sides match.`,
  'cube3.turned.two': 'Two corners',
  'cube3.turned.two.text': "Yellow to the right: `R' D' R D` twice; `U`; yellow to the front: four times; `U'` to finish.",
  'cube3.turned.three': 'Three corners',
  'cube3.turned.three.text': 'Each needs two, with a `U` between them; `U2` at the end lines up the top.',

  'cube3.centres.title': '8. The centres turned',
  'cube3.centres.text': `Goal: every centre the right way round, and the puzzle solved.

On this puzzle you can see which way a centre is turned, and the layer steps do not look at that. Keep yellow on top.

- The top centre a half turn off: \`(R U R' U)\` five times.
- The top centre a quarter one way and the front one a quarter the other way: \`(M' U M U')\` five times. \`M\` is the middle slice between \`L\` and \`R\`.
- A centre elsewhere: turn the whole cube (x, y or z) so that it comes on top or in front, use the algorithm, and turn back.
- Two centres a quarter the same way: the second algorithm turns one right and the other a half turn; then the first.`,
  'cube3.centres.half': 'Top, half turn',
  'cube3.centres.half.text': "The top centre is upside down: `(R U R' U)` five times.",
  'cube3.centres.two': 'Top and front, a quarter each',
  'cube3.centres.two.text': "The top centre a quarter clockwise, the front one a quarter anticlockwise: `(M' U M U')` five times.",
  'cube3.centres.side': 'Front, half turn',
  'cube3.centres.side.text': "`x` brings the front centre on top, `(R U R' U)` five times turns it, `x'` turns the cube back.",

  'cube2.intro.title': 'The pieces of the 2x2',
  'cube2.intro.text': `The 2x2 has only eight corners, three colours each, and no centres. Nothing else tells where a colour goes: once the white layer is made, it is the guide for the rest. Opposite colours are as on the 3x3: white and yellow, green and blue, red and orange.

The method has three steps: the white layer (as the 3x3's white corners), then the yellow corners put in place, then turned. Two short algorithms do it all.`,
  'cube2.intro.corners': 'Corners',
  'cube2.layer.title': '1. The white layer',
  'cube2.layer.text': `Goal: the white face whole, and on every side the two top stickers of one colour.

Hold white on top. The first white corner can go anywhere on top: it is the guide. Each next one goes where its two other colours match its neighbours on top. Turn \`D\` until the corner is under its place, hold the place at the front, right, top, and repeat \`R' D' R D\`: once, three or five times, depending on where its white faces.`,
  'cube2.placed.title': '2. The yellow corners in place',
  'cube2.placed.text': `Goal: every yellow corner in its place.

Turn the cube over: yellow on top. The 2x2 has no centres, so the white layer below tells: a corner is in its place when its two side colours match the colours under it. Turn \`U\` until exactly one corner is in its place, hold it at the front, right, top, and do \`U R U' L' U R' U' L\`, once or twice.

If no turn of \`U\` gives exactly one (two in place on a diagonal, or none), do the algorithm once and look again.`,
  'cube2.placed.none': 'Two on a diagonal',
  'cube2.placed.none.text': "No turn of the top gives just one: the algorithm once, `U'` so that one corner is in its place at the front right, then the algorithm again.",
  'cube2.turned.title': '3. The yellow corners turned',
  'cube2.turned.text': `Goal: the cube solved.

Hold the cube with an unsolved corner at the front, right, top, and from now on turn only the top layer, never the whole cube. Repeat \`R' D' R D\` until yellow is on top of that corner: twice if its yellow faces right, four times if it faces you. The bottom looks broken now; that is normal. Turn \`U\` to bring the next unsolved corner to the front right and repeat again. When all the yellow is on top, turn \`U\` until the sides match.`,

  'mirror.intro.title': 'The mirror cube',
  'mirror.intro.text': `The mirror cube's pieces all have one colour: they differ in size. Inside it is a 3x3, so the 3x3 method solves it. How to read it:

- Centres: the six pieces in the middle of the faces. Each has its own thickness and never leaves its place.
- An edge or a corner belongs where its sides lie flush with its neighbours, so that the faces become flat.
- In the steps, "white" is the side you start with (for example the thinnest centre) and "yellow" the opposite one; "matches its centre" means that its side is as high as the centre next to it.

Solved, it is a cube again, with every face flat. The 3D plays each step on the mirror cube.`,
  'void.intro.title': 'The void cube',
  'void.intro.text': `A void cube has no centre pieces: the middle of each face is a hole. It turns like a 3x3, so the 3x3 steps solve it, but the colours of the faces come from the pieces themselves: each corner shows which three colours meet, so the corners fix where every colour goes. Make the white layer around the corners: a white edge goes between the two white corners that carry its other colour.

It has one surprise, parity: the hidden centres turn with the middle layers, and at the end two pieces may have to swap, which never happens on a cube with centres. The last step shows the fix.`,
  'void.parity.title': '8. Void cube parity',
  'void.parity.text': `Goal: a last layer a normal cube could have.

Parity shows in one of two ways: in step 6 exactly two corners have to swap and the algorithm never gets them in place, or everything is solved but two yellow edges that have to swap.

Hold yellow on top and do \`U M' U M' U2 M' U M' U M' U' M' U' M'\` (\`M'\` turns the middle slice the way \`R\` goes). It swaps the front and left yellow edges and leaves everything else. If two corners had to swap, do step 5 (yellow edges) again: now step 6 places the corners.`,
  'void.parity.swap': 'Two edges to swap',
  'void.parity.swap.text': 'All is solved but the front and left yellow edges: the parity algorithm swaps them.',
  'super.intro.title': 'The super cube',
  'super.intro.text': `A super cube is a 3x3 whose centres carry a mark (an arrow or a picture), so a centre can stand turned although its colour is right. Solve it with the 3x3 steps as they are; at the end some centres may be turned, and the last step turns them right, two at a time or a half turn at a time.`,
  'fisher.intro.title': 'The Fisher cube',
  'fisher.intro.text': `The Fisher cube is a 3x3 cut at 45 degrees: the top and the bottom turn as usual, but the pieces look different.

- The side centres (they only turn in place) are the long pieces on the four upright edges.
- On top and at the bottom, what looks like a corner is an edge of the 3x3, and what looks like the middle of a side is a corner.

Go by how the pieces move, not by how they look, and follow the 3x3 steps: the 3D plays each one on the Fisher cube. Its centres show which way they are turned: step 8 sets them right.`,
  'ghost.intro.title': `The Ghost cube`,
  'ghost.intro.text': `The Ghost cube is a 3x3 in one colour: the cube stands turned and off the middle of the 3x3 inside it, so no two pieces are alike. Solved, it is a plain cube.

- While the cube is whole, the cuts of the top and bottom layers do not line up with those of the middle layer: these two are turned a little first, so that the other layers can turn. The 3D does this by itself at the first move and shows the cube whole again once it is solved.
- There are no colours: the shape of a piece tells where it belongs.

Go by how the pieces move, not by how they look, and follow the 3x3 steps: the 3D plays each one on the Ghost cube. The side centres show which way they are turned: step 8 sets the centres right.`,
  'windmill.intro.title': `The Windmill cube`,
  'windmill.intro.text': `The Windmill cube is a 3x3 whose cuts are turned until they leave through the four upright edges: the layers turn as usual, but the pieces look different.

- On top and at the bottom, the triangle is a corner of the 3x3; it shows two colours, not three.
- The pieces of the middle layer show one colour: the triangle is an edge of the 3x3, the four-sided one a side centre (it only turns in place).

Go by how the pieces move, not by how they look, and follow the 3x3 steps: the 3D plays each one on the Windmill cube. Its centres show which way they are turned: step 8 sets them right.`,
  'fisher4.intro.title': `The Fisher 4x4`,
  'fisher4.intro.text': `The Fisher 4x4 is a 4x4 cut at 45 degrees: every layer turns as on a 4x4, but the pieces have other shapes.

It is solved like a 4x4 (centres, then edges, then as a 3x3), with one step more: here every centre piece has a place of its own, which its shape shows. Pick a kind of piece below and watch the turns.`,
  'fisher4.centres.title': `Last step: centres to their own places`,
  'fisher4.centres.text': `Goal: every centre piece in its own place, the puzzle solved.

The steps before place the centres by colour only. A three-piece swap moves three centre pieces and nothing else: \`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\`.

- Turn the whole puzzle (x, y or z) or the top first, so that the pieces to move are among the three it swaps; make the swap, then undo the first turns.
- Repeat until every centre piece sits where its shape fits.`,
  'fisher4.centres.three': `Three centres`,
  'fisher4.centres.three.text': `\`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\` swaps three centre pieces.`,
  'axis.intro.title': 'The Axis cube',
  'axis.intro.text': `The Axis cube is a 3x3 cut on a slant: it changes shape as you turn it, and every piece has a shape of its own. Find the centres first: the pieces that only turn in place when you turn a face. An edge or a corner belongs where its colours and its shape continue those of its neighbours, so that the faces become flat.

Follow the 3x3 steps; the 3D plays them on the Axis cube. Its centres show which way they are turned: step 8 sets them right.`,
  'morphix.intro.title': 'The Mastermorphix',
  'morphix.intro.text': `The Mastermorphix is a 3x3 inside a four-coloured pyramid.

- The tips and the triangles in the middle of the faces are the 3x3's corners.
- The pieces at the middle of each edge of the pyramid are its centres: they only turn in place.
- The rest are its edges.

The colour names of the steps are those of a cube: here go by the pieces, which move just as on a 3x3; the 3D plays every step on the Mastermorphix. A triangle does not show which way it is turned; a centre does, and step 8 sets the centres right. In the 3D every triangle and every centre carries a small dark arrow that turns with it, so you can watch it turn. On the real puzzle a triangle's turn does not show, so you need not worry about it.`,
  'octa.intro.title': 'The octahedron',
  'octa.intro.text': `This octahedron is a 3x3 inside an eight-sided solid, one colour on each face.

- The triangles in the middle of the faces are the 3x3's corners (one colour each).
- The six points are its centres (four colours each); they only turn in place.
- The pieces on the solid's edges are its edges (two colours).

Go by the pieces, which move just as on a 3x3; the 3D plays every step on the octahedron. The points show which way they are turned: step 8 sets them right. In the 3D every triangle and every point carries a small dark arrow that turns with the piece. On the real puzzle only the points show their turn; you need not worry about the triangles'.`,
  'barrel.intro.title': 'The barrel',
  'barrel.intro.text': `The barrel is a 3x3 whose four upright edges are cut off; each cut has a colour of its own. Read it as a 3x3 by the six main colours: the extra colours only show which upright edge a piece belongs to. Its centres are square, so their turn does not show, and the 3x3 steps solve it completely. The 3D plays every step on the barrel.`,
  'pyramorphix.intro.title': 'The Pyramorphix',
  'pyramorphix.intro.text': `The Pyramorphix is a 2x2 inside a four-coloured pyramid. Its four tips and the four pieces in the middle of the faces are the 2x2's eight corners. Go by the pieces, which move just as on a 2x2, and follow the 2x2 steps; the 3D plays each one on the Pyramorphix. In the 3D the pieces in the middle of the faces carry a small dark arrow that turns with them, so you can watch their turn; on the real puzzle it does not show, so check the tips.`,
  'mirror2.intro.title': 'The 2x2 mirror cube',
  'mirror2.intro.text': `The 2x2 mirror cube is a 2x2 whose pieces differ in size, not in colour. A corner belongs where its sides lie flush with its neighbours. In the steps, "white" is the layer you make first and "yellow" the opposite one. Follow the 2x2 steps: the 3D plays them on the mirror cube.`,
  'mirrorbig.intro.title': 'The {size} mirror cube',
  'mirrorbig.intro.text': `The {size} mirror cube is a {size} whose pieces differ in size, not in colour. A piece belongs where its sides lie flush with its neighbours. In the steps, a "colour" is the face a piece belongs to: the pieces of one face are equally thick. Follow the {size} steps: the 3D plays them on the mirror cube.`,
  'dodeca2.intro.title': 'The Dodecahedron 2x2',
  'dodeca2.intro.text': `The Dodecahedron 2x2 is a 2x2 inside a solid with twelve faces and twelve colours. Its eight pieces are the 2x2’s corners; each shows half of three faces. Go by the pieces, which move just as on a 2x2, and follow the 2x2 steps; the 3D plays each one on the Dodecahedron. In the steps, "white" is the layer you make first and "yellow" the opposite one.`,

  // Big cubes (4x4 … 15x15, big.js). {size} 5x5, {block} 3×3, {pieces} 3, {wide} the wide turn up to the middle.
  'big.method': 'Reduction: centres, edges, then like a 3x3',

  'big.intro.title': 'The pieces of a {size}',
  'big.intro.text': `A {size} has the same three kinds of pieces as a 3x3, only more of them. Pick a kind below and watch the turns: that kind keeps its colours, the rest is grey.

- Centres: each face has a block of {block} centre pieces. Unlike on a 3x3 they move from face to face.
- Edges: each of the 12 edges is a row of {pieces} edge pieces. On a solved cube they all show the same two colours.
- Corners (8): three colours, just as on a 3x3.

The method is called reduction. First make each centre one colour, then join the edge pieces into whole edges. After that the cube behaves like a big 3x3: you solve it with the 3x3 steps, turning only the outer faces.

An odd cube (5x5, 7x7 …) has a middle piece on each face that tells the colour of the face, as on a 3x3. An even cube (4x4, 6x6 …) has none, so you choose: the colours go in the same order as on a 3x3. White is opposite yellow, green opposite blue, red opposite orange, and with white on top and green in front, red is on the right.`,

  'big.notation.title': 'How moves are written on a big cube',
  'big.notation.text': `The 3x3 letters stay: \`R\` turns the right face a quarter turn clockwise (seen from the right), \`R'\` anticlockwise, \`R2\` a half turn, and the same for \`L\`, \`U\`, \`D\`, \`F\` and \`B\`. A big cube also has inner layers, counted from the face:

- A number in front means that layer alone: \`2R\` is the second layer from the right, \`3R\` the third.
- A w (for wide) means the face and the layers under it together: \`Rw\` is the two right layers, \`3Rw\` the three right layers.
- A ' turns them the other way, as with \`R'\`.

An inner layer turns the same way as its face: with \`2R\` the front of the second layer goes up. Press each move below to see it on the {size}.`,
  'move.Rw': '`Rw`: the two right layers together, clockwise as seen from the right.',
  'move.Rwi': "`Rw'`: the two right layers together, anticlockwise.",
  'move.2R': '`2R`: only the second layer from the right; the right face stays. Its front goes up, as with `R`.',
  'move.Uw': '`Uw`: the two top layers together, clockwise as seen from above.',
  'move.2U': '`2U`: only the second layer from the top. Its front goes to the left, as with `U`.',
  'move.3Rw': '`3Rw`: the three right layers together.',
  'move.3R': '`3R`: only the third layer from the right.',

  'big.c1.title': '1. The white centre',
  'big.c1.text': `Goal: the whole centre block of one face white ({block} pieces). Hold the cube with that face on top.

Build it in bars. A bar is a row of white centre pieces as long as the side of the block. Gather white pieces in one column of the front face: turn the front, and the horizontal inner layers (\`2U\`, \`2D\` …), which never touch the top. Only the centre pieces matter now; the others are grey.

To put a bar in: the bar stands upright in a column of the front centre, the top's gap is the mirror column on the other side. The slice lifts the bar (\`2R\`), \`U2\` turns it over the gap, and the slice goes back (\`2R'\`). Going back brings everything else the slice moved back to its place, so the bottom and back centres do not change.

The whole column of the top is swapped, so fill the top a column at a time. On a 4x4 a bar is two pieces; on bigger cubes it is longer and the slice is the one of that column.`,
  'big.bar': 'A bar standing up',
  'big.bar.text': "The bar stands in the right column of the front centre, the gap is the left column of the top centre: `2R` lifts the bar, `U2` brings it over the gap, `2R'` puts the slice back.",
  'big.bar.turn': 'A bar lying down',
  'big.bar.turn.text': "The bar lies in the top row of the front centre: `F` stands it up in the right column, then `2R U2 2R'`.",
  'big.bar.inner': 'A bar further in',
  'big.bar.inner.text': 'The bar stands in a column further in: the slice of that column lifts it, and the gap is the mirror column on the left. The moves are the same, with that slice.',

  'big.c2.title': '2. The yellow centre',
  'big.c2.text': `Goal: the yellow centre whole, on the face opposite white.

Turn the cube over: yellow on top, the white centre at the bottom. Build yellow bars on the front and put them in exactly as before: the slice up, \`U2\`, the slice back. These moves never change the bottom centre, so white stays whole.

Gather yellow pieces on the front with \`F\` and the horizontal inner layers (\`2U\`, \`2D\` …): they move only the side centres. Never fetch a piece with a vertical slice alone (\`2R\`, \`2L\` …) without turning it back: it would break the white centre.`,

  'big.sides.title': '3. The third and fourth centres',
  'big.sides.text': `Goal: two side centres whole, side by side in the right order: with white on top and green in front, red is on the right.

White on top, yellow below. Now the bars lie flat. Make green first: a green bar in the top row of the front centre goes into a side whose gap is its bottom row, as the cases show. Then hold the cube with green at the back and make red on the left: a red bar in the top row of the front, the gap in the bottom row of the left centre, and \`2U L2 2U'\`. The slice takes the bar to the left, \`L2\` drops it into the gap's row, the slice comes back. The top, bottom, back and right centres do not change.

On an even cube, check the order before you start red: with white on top and green at the back, red goes on the left.`,
  'big.row': 'A bar lying in the top row',
  'big.row.text': 'The bar lies in the top row of the front centre, the gap is the bottom row of the side it goes to: the slice takes the bar over, the side turns a half turn, the slice comes back.',
  'big.row.turn': 'A bar standing up',
  'big.row.turn.text': 'The bar stands in the left column of the front centre: `F` lays it in the top row, then as before.',
  'big.row.inner': 'A bar further in',
  'big.row.inner.text': 'The bar lies in a row further down: the slice of that row takes it, and the gap is the mirror row near the bottom.',

  'big.last.title': '4. The last two centres',
  'big.last.text': `Goal: all six centres whole.

Hold the cube with white on top and the two unfinished centres at the front and on the right. Bars go from the front into the right side: a bar in the top row of the front, the gap in the bottom row of the right centre, then \`2U' R2 2U\`. The left and back centres stay as they are. Fill the right centre bar by bar; once it is whole, the front is whole too.`,

  'big.edges.title': '5. Pairing the edges',
  'big.edges.text': `Goal: the {pieces} pieces of each edge joined into one whole edge. In this step: all the edges of the top and bottom layers; the unfinished ones wait in the middle layer.

White on top. Find two edge pieces with the same two colours. Put one at the front left edge and the other at the front right edge, at different heights, with their colours crossed: the colour the left one shows in front, the right one shows on the right side. Then:

- the slice at the left piece's height (\`2U'\` for the upper half) slides it to the right edge, next to its partner;
- \`R U R'\` puts the joined edge away on top and brings an unfinished edge from the top down to the front right;
- the slice goes back (\`2U\`), and the centres are whole again.

For a piece in the lower half the slice is \`2D\`, back with \`2D'\`. On a bigger cube join the pieces to the same edge one by one; on an odd cube the middle piece of an edge stays in its row and the others join it. Always do the slice back. When the top is full, turn the cube over and fill the bottom the same way.`,
  'big.edges.top': 'Upper piece',
  'big.edges.top.text': "The left piece is in the upper half: `2U'` joins it to the right edge, `R U R'` puts the edge away on top, `2U` puts the centres back.",
  'big.edges.bottom': 'Lower piece',
  'big.edges.bottom.text': "The left piece is in the lower half: `2D` joins it, `R U R'` puts the edge away, `2D'` puts the centres back.",
  'big.edges.inner': 'A piece further in',
  'big.edges.inner.text': 'The piece is nearer the middle: the slice at its height brings it over; the rest is the same.',

  'big.edges2.title': '6. The last edges',
  'big.edges2.text': `Goal: every edge paired.

When only the middle layer's edges are left, \`R U R'\` has no unfinished edge to fetch from the top any more. Use the last-edges moves instead: put two unfinished edges at the front left and the front right, so that their upper halves belong together and their lower halves too, and do \`2D R F' U R' F 2D'\`. The slice moves the lower halves, \`R F' U R' F\` exchanges the edges without breaking the paired ones, and the slice back completes both edges.

With four left, do them two at a time. On a bigger cube use the slice at the height of the pieces to exchange.`,
  'big.edges2odd.title': '6. The last edges',
  'big.edges2odd.text': `Goal: every edge paired.

When only the middle layer's edges are left, \`R U R'\` has no unfinished edge to fetch from the top any more. Use the last-edges moves instead: put two unfinished edges at the front left and the front right, so that their upper halves belong together and their lower halves too, and do \`2D R F' U R' F 2D'\`. The slice moves the lower halves, \`R F' U R' F\` exchanges the edges without breaking the paired ones, and the slice back completes both edges.

Only an odd cube has one more case: the last edge has its middle piece right but the pieces on both sides of it swapped, as if it were flipped at both ends. Hold it at the front of the top and do the flip case's moves. On a 7x7 and bigger, \`Rw\` instead of the wide turn swaps only the two pieces next to the corners, \`3Rw\` the next ones too, and so on.`,
  'big.edges2.two': 'Two edges mixed',
  'big.edges2.two.text': "The front left and front right edges have each other's pieces; the upper halves belong together, the lower halves too: `2D R F' U R' F 2D'`.",
  'big.edges2.inner': 'Pieces further in',
  'big.edges2.inner.text': 'The same with the slice at the height of the pieces to exchange.',
  'big.edges2.flip': 'Last edge flipped (odd cube)',
  'big.edges2.flip.text': 'The top front edge has its middle piece right and its other pieces swapped: these moves swap them back. They also mix the rest of the top layer, which you solve later anyway.',

  'big.as3.title': '7. Solve it as a 3x3',
  'big.as3.text': `Goal: the cube solved.

Every centre is one colour and every edge whole. From now on turn only the outer faces (\`R\`, \`U\`, \`F\` …, never a slice or a w) and the {size} behaves like a 3x3. Solve it with the steps of the 3x3 lesson: the white cross, the white corners, the middle layer, then the yellow side. The cases here are two 3x3 steps played on the {size}.

An even cube can show two cases a 3x3 never has. If, while making the yellow cross, one or three yellow edges face up, go to the next step (OLL parity). If at the end two edges are swapped and nothing else is wrong, go to the last step (PLL parity).`,
  'big.as3odd.title': '7. Solve it as a 3x3',
  'big.as3odd.text': `Goal: the cube solved.

Every centre is one colour and every edge whole. From now on turn only the outer faces (\`R\`, \`U\`, \`F\` …, never a slice or a w) and the {size} behaves like a 3x3. Solve it with the steps of the 3x3 lesson: the white cross, the white corners, the middle layer, then the yellow side. The cases here are two 3x3 steps played on the {size}.

An odd cube has no parity here: the middle pieces of the faces and the edges hold everything in place as on a 3x3, so every case is one you know from the 3x3.`,

  'big.oll.title': '8. OLL parity: one edge flipped',
  'big.oll.text': `Goal: an even number of yellow edges facing up (0, 2 or 4), as on a 3x3.

A 3x3 always shows 0, 2 or 4 edges with yellow up. A {size} may show one or three: it looks as if a single edge were flipped, which cannot happen on a 3x3. It is not your mistake: the pairing joined that edge's pieces the other way round, and outer turns cannot fix it.

Hold the cube with yellow on top and an edge whose yellow does not face up at the front, and do the algorithm. It flips that edge and also mixes the rest of the top layer, which does not matter: go on with the yellow cross. Its wide turns take all the layers up to the middle: on the {size} that is \`{wide}\`.`,
  'big.oll.three': 'Three edges up',
  'big.oll.three.text': 'Three yellow edges face up, the front one does not: the algorithm flips it, and all four are up.',
  'big.oll.one': 'One edge up',
  'big.oll.one.text': 'Only one yellow edge faces up; hold one that does not at the front. After the algorithm two face up and the 3x3 steps go on.',

  'big.pll.title': '9. PLL parity: two edges swapped',
  'big.pll.text': `Goal: the cube solved.

At the end a {size} may have just two edges swapped, or in the last steps the yellow edges or corners never all fit however often you repeat the 3x3 algorithms. That is a parity too: a 3x3 can never swap only two pieces.

Hold the cube with yellow on top and the two swapped edges at the front and the back of the top, and do the algorithm: it swaps those two edges and changes nothing else. If two edges side by side are swapped, do the algorithm once anyway, then finish with the 3x3 last-layer steps. The algorithm's inner slice is all the inner layers up to the middle: on a 4x4 just \`2R\`; on the {size} \`{wide}2 R2\` turns them (the wide turn, then the outer face turned back).`,
  'big.pll.swap': 'Front and back edges swapped',
  'big.pll.swap.text': 'The top front and top back edges have changed places: the algorithm swaps them back.',

  // The guided solve's own parts (core/lessons/guide.js, guidebig.js).
  'guide.hold': "Turn the whole cube",
  'guide.hold.text': "Only the way you hold it changes: turn the whole cube as shown, so the next step starts from the right side.",
  'guide.flip': "Turn the cube upside down",
  'guide.flip.text': "Turn the whole cube over (z2): the finished layer goes to the bottom.",
  'guide.out': "Get the piece ready",
  'guide.out.text': "These turns bring the piece (or the bar) to where the next case starts; they break nothing finished.",
  'guide.align': "Line up the top layer",
  'guide.align.text': "Turn the top until its sides match the layers below.",
  'guide.twist': "Turn the corner",
  'guide.twist.text': "`R' D' R D` twice at a time until the front right top corner shows yellow on top; the layers below look mixed until all four are done.",
  'guide.next': "Next corner",
  'guide.next.text': "Turn only the top: the next corner comes to the front right.",
  'guide.piece': "Swap three centre pieces",
  'guide.piece.text': "When no bar is left to move, these moves swap three centre pieces and nothing else: one piece reaches its face.",
  'guide.wing': "Swap three edge pieces",
  'guide.wing.text': "A short swap (slice, face, slice back, face back) moves three edge pieces and nothing finished: a piece reaches its edge.",
  'guide.ring': "Swap two pieces of one edge",
  'guide.ring.text': "The flip on a single slice: the two pieces of that slice in the top front edge change places; the centres stay as they are.",

  'morphix4.intro.title': "Mastermorphix 4x4",
  'morphix5.intro.title': "Mastermorphix 5x5",
  'morphix4.intro.text': "The Mastermorphix 4x4 is a 4x4 inside a four-coloured pyramid: every layer turns as on a 4x4, the pieces have other shapes.\n\nIt is solved like a 4x4 (centres, edges, then as a 3x3), with one step more: every centre piece has a place of its own, which its shape shows.\n\nThe colour names of the steps are those of a cube; here go by the pieces. The 3D plays every step on this puzzle.",
  'morphix5.intro.text': "The Mastermorphix 5x5 is a 5x5 inside a four-coloured pyramid: every layer turns as on a 5x5, the pieces have other shapes.\n\nIt is solved like a 5x5 (centres, edges, then as a 3x3), with one step more: every centre piece has a place of its own, which its shape shows.\n\nThe colour names of the steps are those of a cube; here go by the pieces. The 3D plays every step on this puzzle.",
  'morphix5.centres.title': "Last step: centres to their own places",
  'morphix5.centres.text': "Goal: every centre piece in its own place and the right way round, the puzzle solved.\n\n- First look at the very middle of each centre: put a turned one right with the first two cases.\n- Then place the pieces round it with cycles of three. If needed, turn the whole puzzle (x, y, z) or a face first, do the cycle, then undo that turn.",
  'morphix5.centres.half': "One centre a half turn off",
  'morphix5.centres.half.text': "The top centre is a half turn off: `R U R' U` five times.",
  'morphix5.centres.quarter': "Two centres a quarter turn off",
  'morphix5.centres.quarter.text': "The top and the front centre are a quarter turn off, opposite ways: `4Rw R' U 4Rw' R U'` five times. `4Rw R'` turns the three middle layers together.",
  'morphix5.centres.corners': "Three corner centres",
  'morphix5.centres.corners.text': "Three pieces at the corners of the front centre go round and nothing else moves: `2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2`.",
  'morphix5.centres.beside': "Three edge centres",
  'morphix5.centres.beside.text': "Three pieces right beside the middle of the front centre go round and nothing else moves: `2U2 3R2 F 2U2 F' 3R2 F 2U2 F' 2U2`.",
};
