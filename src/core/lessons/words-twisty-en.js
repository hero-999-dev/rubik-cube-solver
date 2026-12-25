// The twisty puzzles' lessons in English (keys: core/lessons/twisty.js; format: core/lessons/words.js).
export default {
  // ---------- Pyraminx ----------
  'pyraminx.method': 'Beginner method: tips, centres, the yellow edges, the last three edges',
  'pyraminx.intro.title': 'The pieces of the Pyraminx',
  'pyraminx.intro.text': `The Pyraminx is a pyramid with four faces: here green in front, blue on the right, red on the left and yellow at the bottom. Pick a kind of piece below and watch the turns: that kind keeps its colours, the rest is grey.

- Tips (4): the little points. Each turns on its own and never leaves its corner.
- Centres (4): the three-coloured pieces just under each tip. They also stay at their corner; they only turn there.
- Edges (6): two colours each, between two corners. These are the pieces that really move around.

The plan: turn the tips to match, line up the centres around the yellow face, put the three yellow edges in, then solve the last three edges on top.`,
  'pyraminx.intro.tips': 'Tips',
  'pyraminx.intro.axials': 'Centres',
  'pyraminx.intro.edges': 'Edges',
  'pyraminx.notation.title': 'How moves are written',
  'pyraminx.notation.text': `Hold the Pyraminx with the yellow face down and one face toward you. Each corner has a letter: \`U\` the top, \`L\` the left, \`R\` the right, \`B\` the back.

- A capital letter turns that corner with two layers (the tip and the centre with the edges around them) by a third of a turn, clockwise as you look at the corner from outside.
- A small letter turns only the tip: \`u\`, \`l\`, \`r\`, \`b\`.
- A ' turns the other way: \`U'\`.

Press each move below to see it played.`,
  'move.pyraminx.U': '`U`: the top corner with its two layers, clockwise seen from above. The three top edges go round to the right.',
  'move.pyraminx.Ui': "`U'`: the same top part the other way round. `U` and then `U'` bring everything back.",
  'move.pyraminx.u': '`u`: only the top tip, clockwise. Nothing else moves, so tips are put right whenever you like.',
  'move.pyraminx.L': '`L`: the left corner with its two layers, clockwise as you look at that corner.',
  'move.pyraminx.R': '`R`: the right corner with its two layers, clockwise as you look at that corner.',
  'move.pyraminx.B': '`B`: the back corner with its two layers, clockwise as you look at it from behind.',

  'pyraminx.tips.title': '1. The tips',
  'pyraminx.tips.text': `Goal: every tip shows the same colours as the centre just under it.

Look at one corner: the centre under the tip has three colours. Turn the tip (\`u\`, \`l\`, \`r\` or \`b\`, or the same with ') until its colours continue those of the centre. A tip only ever needs one turn one way or the other.

This is the easiest step and it never gets undone later: the bigger turns carry tip and centre together.`,
  'pyraminx.tips.one': 'Top tip',
  'pyraminx.tips.one.text': 'The top tip is turned away from its centre: `u` turns it back.',
  'pyraminx.tips.back': 'Back tip',
  'pyraminx.tips.back.text': "The back tip is off: `b'` turns it anticlockwise to match its centre.",
  'pyraminx.tips.all': 'All four',
  'pyraminx.tips.all.text': "All four tips are off. Do them one after another: `u`, `l'`, `r` and `b`.",

  'pyraminx.centres.title': '2. The centres round the yellow face',
  'pyraminx.centres.text': `Goal: the three centres that touch the yellow face (left, right and back) all show yellow downward, and their other colours agree with one another.

Each centre can stand in three ways only. Turn \`L\`, \`R\` or \`B\` until the yellow of that centre points down. The tips move with them and stay matched. The top corner does not matter yet.

Look from below: the yellow face now shows a yellow triangle in the middle of each corner, and every side face shows the same colour on its two lower centres.`,
  'pyraminx.centres.one': 'One centre off',
  'pyraminx.centres.one.text': 'Only the left centre is turned wrong: `L` turns it, and its tip, into place.',
  'pyraminx.centres.two': 'Two centres off',
  'pyraminx.centres.two.text': "The right and the back centres are wrong: `R'` and then `B`, one at a time.",

  'pyraminx.layer.title': '3. The yellow edges',
  'pyraminx.layer.text': `Goal: the whole yellow face, and on every side the bottom row in one colour. That is the first layer.

Find an edge with yellow. Its other colour says where it goes: on the side whose centres show that colour. Turn \`U\` until the edge is at the top of that side, then look where its yellow faces and use the case. The shown cases bring the front edge (green and yellow) home; for the other edges, hold the puzzle with that side in front.

An edge already in the bottom but wrong: take it out with one of the cases and put it in again.`,
  'pyraminx.layer.left': 'On top, yellow to the left',
  'pyraminx.layer.left.text': "The edge is at the top left of the front, green to the front, yellow on the left face: `R U' R'`.",
  'pyraminx.layer.right': 'On top, yellow to the right',
  'pyraminx.layer.right.text': "The edge is at the top right of the front, green to the front, yellow on the right face: `L' U L`.",
  'pyraminx.layer.front': 'On top, yellow in front',
  'pyraminx.layer.front.text': "The edge is at the top right with yellow on the front: `U R U' R'`.",

  'pyraminx.last.title': '4. The last three edges',
  'pyraminx.last.text': `Goal: the whole puzzle.

Only the top part is left: its centre and the three top edges. First turn \`U\` until the top centre matches the faces (the case "Top turned"). Then look at the top edges of the side faces:

- every face shows on top the colour of the face on its right: the edges go round one way;
- every face shows the colour of the face on its left: they go round the other way;
- the edges are in their places but two are flipped: the flip.

If two edges are flipped and also moved, do one of the cycles first and look again.`,
  'pyraminx.last.right': 'Cycle, colour of the right',
  'pyraminx.last.right.text': "Each side shows on its top edges the colour of the face to its right: `R U R' U R U R'`.",
  'pyraminx.last.left': 'Cycle, colour of the left',
  'pyraminx.last.left.text': "Each side shows on its top edges the colour of the face to its left: `R' U' R U' R' U' R`.",
  'pyraminx.last.flip': 'Two edges flipped',
  'pyraminx.last.flip.text': "The two front top edges are in place but upside down: `R' L R L' U L' U' L`.",
  'pyraminx.last.turn': 'Top turned',
  'pyraminx.last.turn.text': 'The top centre and its edges stand one third off: `U` turns the top back to match.',

  // ---------- Skewb ----------
  'skewb.method': 'Beginner method: the yellow face, the centres, the corners',
  'skewb.intro.title': 'The pieces of the Skewb',
  'skewb.intro.text': `The Skewb looks like a cube, but it turns around its corners: each turn moves half of the puzzle, cut diagonally. Pick a kind of piece below to see it move.

- Corners (8): three colours each.
- Centres (6): the square in the middle of each face, one colour. They move too, unlike on a 3x3.

Colours: white on top, yellow at the bottom, green in front, red on the right. The plan: the yellow face first (its centre and four corners), then the five other centres, then the top corners.`,
  'skewb.intro.corners': 'Corners',
  'skewb.intro.centres': 'Centres',
  'skewb.notation.title': 'How moves are written',
  'skewb.notation.text': `A turn is named by the corner it turns around: \`UFR\` is the corner up-front-right, \`DBL\` down-back-left, and so on. The turn moves the half of the puzzle around that corner by a third of a turn, clockwise as you look straight at the corner. A ' turns it the other way.

Other guides give four of the corners a single letter (R, U, L, B); here every corner keeps its full name, so a move always says exactly which corner to hold.

Press each move below to see it played.`,
  'move.skewb.UFR': '`UFR`: the half around the up-front-right corner, clockwise seen from that corner. Three faces of the corner turn into one another.',
  'move.skewb.UFRi': "`UFR'`: the same half the other way. `UFR` and then `UFR'` bring the puzzle back.",
  'move.skewb.UBL': '`UBL`: the half around the up-back-left corner.',
  'move.skewb.DFR': '`DFR`: the half around the down-front-right corner; it moves part of the yellow face.',

  'skewb.layer.title': '1. The yellow face',
  'skewb.layer.text': `Goal: the yellow face whole (its centre and four corners), and every corner's side colours matching the centres beside it.

Start with the yellow centre at the bottom. A yellow corner belongs between the two centres of its other colours. Most corners go in with one or two turns: bring the corner above its place, then turn it down. Watch the other yellow corners: a turn that lifts one of them must be undone.

The cases show the last corner (red-yellow-green, front right at the bottom).`,
  'skewb.layer.left': 'On top at the front left',
  'skewb.layer.left.text': "The corner is up-front-left with its yellow facing left: `UFR'` turns it down into place.",
  'skewb.layer.back': 'On top at the back right',
  'skewb.layer.back.text': 'The corner is up-back-right with its yellow facing back: `UFR` turns it down.',
  'skewb.layer.twisted': 'In place, twisted',
  'skewb.layer.twisted.text': "The corner is in its place, yellow facing front: `UFL UFR UFL' UFR'` turns it right.",
  'skewb.layer.up': 'On top, yellow up',
  'skewb.layer.up.text': "The corner is up-back-right with yellow on top: `UFR' UFL UFR' UFL'`.",

  'skewb.centres.title': '2. The centres',
  'skewb.centres.text': `Goal: all six centres in place, the yellow face still whole.

Keep yellow at the bottom. The four side centres and the top one may be mixed up; the corners do not matter in this step. The tool is the sledgehammer \`UFR' UFL UFR UFL'\` and its mirror: two of them from two sides cycle three centres and leave the yellow face as it was.

Find three centres that go round (each in the place of the next) and use a case. If two pairs are swapped, use the last case.`,
  'skewb.centres.right': 'Top, front and back',
  'skewb.centres.right.text': "Blue is on top, white in front, green at the back: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'skewb.centres.left': 'The other way',
  'skewb.centres.left.text': "Blue in front, white at the back, green on top: `UFR' UFL UFR UFL' UBL' UBR UBL UBR'`.",
  'skewb.centres.pairs': 'Two pairs swapped',
  'skewb.centres.pairs.text': "Front and back swapped, left and right swapped: `(UBL UBR UFL' UFR')x2 UFL UFR UBR UFL UBR' UFL' UBR' UFR'`.",

  'skewb.corners.title': '3. The top corners',
  'skewb.corners.text': `Goal: the whole puzzle.

Now only the four top corners are left. With the yellow face and the centres in place they are always in the right places; they may only be twisted (white not on top). The sledgehammer done twice, \`(UFR' UFL UFR UFL')x2\`, twists all four top corners and nothing else.

Look at where the white stickers of the top corners face and pick the case. If yours is not shown, do the first case once and look again.`,
  'skewb.corners.four': 'Four twisted',
  'skewb.corners.four.text': "None of the top corners shows white on top, as in the picture: `(UFR' UFL UFR UFL')x2`.",
  'skewb.corners.other': 'Four twisted, other way',
  'skewb.corners.other.text': "All four are twisted the other way: `(UFL UFR' UFL' UFR)x2`.",
  'skewb.corners.two': 'Two twisted',
  'skewb.corners.two.text': "Only two opposite corners (front right and back left) are twisted: two double sledgehammers, `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",

  // ---------- Skewb Diamond ----------
  'diamond.method': 'Beginner method: three corners, the other three, then the free triangles',
  'diamond.intro.title': 'The pieces of the Skewb Diamond',
  'diamond.intro.text': `The Skewb Diamond is an octahedron: eight triangular faces, each with its own colour. It turns like a Skewb: half of the puzzle turns a third of a turn around the middle of a face.

This method turns only four faces: orange (up, front, left), red (up, back, right), green (down, front, right) and yellow (down, back, left). No two of them share an edge.

- Corners (6): the points, four colours each. They must go to their places and stand the right way up.
- Fixed triangles (4): the middles of the four faces you turn. They only spin on the spot, so they never leave: they show where each colour belongs.
- Free triangles (4): the middles of the other four faces (white, purple, blue and pink). They wander from face to face.

The plan: the top, left and back corners; then the front, right and bottom ones; then the four free triangles.`,
  'diamond.intro.corners': 'Corners',
  'diamond.intro.fixed': 'Fixed triangles',
  'diamond.intro.free': 'Free triangles',
  'diamond.notation.title': 'How moves are written',
  'diamond.notation.text': `A turn is named by the face it turns around: \`UBR\` is the red face up-back-right, \`DFR\` the green face down-front-right. The half of the puzzle around that face turns a third of a turn, clockwise as you look straight at the face. A ' turns it the other way.

This lesson turns only four faces: \`UFL\` (orange), \`UBR\` (red), \`DFR\` (green) and \`DBL\` (yellow). Press each move below to see it played.`,
  'move.diamond.UBR': '`UBR`: the half around the red face (up, back, right), clockwise seen from that face.',
  'move.diamond.UBRi': "`UBR'`: the same half the other way.",
  'move.diamond.UFL': '`UFL`: the half around the orange face (up, front, left).',
  'move.diamond.DFR': '`DFR`: the half around the green face (down, front, right).',
  'move.diamond.DBL': '`DBL`: the half around the yellow face (down, back, left).',

  'diamond.top.title': '1. The top, left and back corners',
  'diamond.top.text': `Goal: the three corners around the purple face (the top, left and back points) in place and the right way up. A corner is right when each of its four colours lies on the face of that colour; the fixed triangles show where each colour belongs.

Fill one place at a time. Hold the puzzle so the place you fill is the top point: turning the whole puzzle around the green face brings the left or the back point there. Find the corner among the front, right and bottom ones and bring it to the bottom point with \`DFR\`. Three moves take it up; which three depends on how it stands: \`UBR' DFR' UBR\` or \`UFL DFR UFL'\`. If it arrives upside down, \`UBR' DBL DFR' UBR UFL'\` turns it over in its place. If the corner you need is in a wrong top place, bring any bottom corner up there first to knock it out.

The front, right and bottom corners and the free triangles may get mixed up: they come later.`,
  'diamond.top.right': 'Red on yellow',
  'diamond.top.right.text': "The corner is at the bottom point with its red sticker (the colour of the right face) on the yellow face: `UBR' DFR' UBR`.",
  'diamond.top.left': 'Red on green',
  'diamond.top.left.text': "Same place, its red sticker on the green face: `UFL DFR UFL'`.",
  'diamond.top.turn': 'At the right point',
  'diamond.top.turn.text': "The corner is at the right point: `DFR` brings it to the bottom point, then `UBR' DFR' UBR`.",
  'diamond.top.flip': 'Upside down',
  'diamond.top.flip.text': "The corner is at the top point but upside down: `UBR' DBL DFR' UBR UFL'`.",

  'diamond.bottom.title': '2. The front, right and bottom corners',
  'diamond.bottom.text': `Goal: all six corners in place and the right way up.

The three corners left all lie around the green face, so \`DFR\` moves them and none of the others. Turn it until they are at their places. Then none or two of them stand upside down, never one. \`DFR UFL' DBL UBR DBL' UFL\` turns over the front and the right corner and keeps the other corners: hold the puzzle so the two to turn are at the front and on the right (turn it around the green face).`,
  'diamond.bottom.turn': 'One turn',
  'diamond.bottom.turn.text': 'The three corners go round: `DFR`.',
  'diamond.bottom.back': 'The other way',
  'diamond.bottom.back.text': "They go round the other way: `DFR'`.",
  'diamond.bottom.twist': 'Two upside down',
  'diamond.bottom.twist.text': "All in place, the front and the right corner upside down: `DFR UFL' DBL UBR DBL' UFL`.",

  'diamond.centres.title': '3. The free triangles',
  'diamond.centres.text': `Goal: the whole puzzle.

Only the four free triangles are left (white, purple, blue and pink); the sequences below move nothing else. If one of them is already on its own face, hold the puzzle so it is up-back-left (opposite the green face, still turning the same four faces). \`(UFL UBR' UFL' UBR')x2\` moves the other three round one way, \`(UBR UFL UBR UFL')x2\` the other way.

If none is on its face, they are swapped in two pairs: hold the puzzle so the up-back-left and the up-front-right triangles are one pair and use \`UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'\`.`,
  'diamond.centres.anti': 'Three go round',
  'diamond.centres.anti.text': "Purple is right; white, blue and pink go round: `(UFL UBR' UFL' UBR')x2`.",
  'diamond.centres.clock': 'The other way',
  'diamond.centres.clock.text': "Purple is right; the other three go round the other way: `(UBR UFL UBR UFL')x2`.",
  'diamond.centres.swap': 'Two pairs',
  'diamond.centres.swap.text': "None is right: purple and white are swapped, and so are blue and pink: `UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'`.",

  // ---------- Dino ----------
  'dino.method': 'Beginner method: three edges round one corner, the six next to them, the last three',
  'dino.intro.title': 'The pieces of the Dino cube',
  'dino.intro.text': `The Dino cube has only edges: twelve pieces, two colours each. A turn spins one corner and the three edges around it, a third of a turn. Colours are as on a 3x3: white on top, yellow at the bottom, green in front, red on the right.

Since there are no centres, the edges decide where every colour goes. An edge can never stand flipped in its own place: one that looks flipped is in a wrong place.

The plan: the three edges round the bottom-back-left corner, the six edges next to them, then the last three round the top-front-right corner.`,
  'dino.intro.first': 'First three',
  'dino.intro.middle': 'Middle six',
  'dino.intro.last': 'Last three',
  'dino.notation.title': 'How moves are written',
  'dino.notation.text': `A turn is named by its corner: \`UFR\` up-front-right, \`DFR\` down-front-right. It turns the three edges around that corner a third of a turn, clockwise as you look at the corner. A ' turns the other way.

Press each move below to see it played.`,
  'move.dino.UFR': '`UFR`: the three edges round the up-front-right corner go round, clockwise seen from the corner.',
  'move.dino.UFRi': "`UFR'`: the same three edges the other way.",
  'move.dino.UFL': '`UFL`: the three edges round the up-front-left corner.',
  'move.dino.UBL': '`UBL`: the three edges round the up-back-left corner.',
  'move.dino.DFR': '`DFR`: the three edges round the down-front-right corner.',

  'dino.first.title': '1. Three edges round one corner',
  'dino.first.text': `Goal: the three edges round the bottom-back-left corner: yellow-blue (bottom back), yellow-orange (bottom left) and blue-orange (back left).

These go in by eye, one by one, with turns of corners that do not touch the ones already placed. Check that yellow, blue and orange go round that corner in the same order as on a solved cube; in a mirror order the last edges will not fit.

The cases show the last of the three, blue-orange.`,
  'dino.first.back': 'Top back',
  'dino.first.back.text': "Blue-orange is at the top back, blue up: `UBL'`.",
  'dino.first.left': 'Top left',
  'dino.first.left.text': 'It is at the top left, orange up: `UBL`.',
  'dino.first.far': 'Front left',
  'dino.first.far.text': 'It is at the front left, orange on the left: `UFL` takes it up, then `UBL`.',

  'dino.middle.title': '2. The six next to them',
  'dino.middle.text': `Goal: the six edges that touch the first three: bottom front, bottom right, front left, top left, top back and back right.

Each goes in with three turns, and the first three never move. Turn a corner of the place you fill so that the wrong edge there moves next to a free corner; turn the free corner until the right edge stands in that shared place; turn the first corner back. Near the end the free corner is the top-front-right one (its three edges are not solved yet):
- top left: \`UFL\`, then \`UFR\` or \`UFR'\`, then \`UFL'\`;
- bottom front: \`DFR\`, then \`UFR\` or \`UFR'\`, then \`DFR'\`.
While more places are free, an edge often goes in with a single turn.

The cases show the last of the six.`,
  'dino.middle.side': 'From the front right',
  'dino.middle.side.text': "Orange-white (top left) is at the front right, orange facing you: `UFL UFR UFL'`.",
  'dino.middle.top': 'From the top right',
  'dino.middle.top.text': "Orange-white is at the top right, white up: `UFL UFR' UFL'`.",
  'dino.middle.down': 'The bottom front',
  'dino.middle.down.text': "Yellow-green (bottom front) is at the top front, yellow up: `DFR UFR' DFR'`.",

  'dino.last.title': '3. The last three',
  'dino.last.text': `Goal: the whole puzzle.

Only the three edges round the top-front-right corner are left. With all the others in place they are either right or one turn of that corner away: \`UFR\` or \`UFR'\`. If they cannot be matched, the first three edges were put in a mirror order (see step 1).`,
  'dino.last.clock': 'One way',
  'dino.last.clock.text': 'The three go round: `UFR`.',
  'dino.last.anti': 'The other way',
  'dino.last.anti.text': "They go round the other way: `UFR'`.",

  // ---------- 2x2x3 ----------
  'tower.method': 'Beginner method: the yellow layer, the middle, the white layer',
  'tower.intro.title': 'The pieces of the 2x2x3',
  'tower.intro.text': `The 2x2x3 is a 2x2 with a middle layer added. The top and the bottom turn by quarter turns; the four sides only by half turns, or the puzzle would change shape.

- Bottom corners (4) with yellow, top corners (4) with white.
- Middle pieces (4): two colours each, between the top and bottom corners.

Because the sides only turn halfway, a corner's white or yellow always faces up or down. The plan: the yellow layer, then the middle, then the white corners.`,
  'tower.intro.bottom': 'Yellow layer',
  'tower.intro.middle': 'Middle',
  'tower.intro.top': 'White layer',
  'tower.notation.title': 'How moves are written',
  'tower.notation.text': `As on a 3x3: \`U\` turns the top a quarter turn clockwise seen from above, \`D\` the bottom (clockwise seen from below), ' the other way. The sides only turn by half turns: \`R2\`, \`L2\`, \`F2\`, \`B2\` (a half turn of the right half, and so on).

Press each move below to see it played.`,
  'move.tower.U': '`U`: the top layer a quarter turn, clockwise seen from above.',
  'move.tower.Ui': "`U'`: the top layer the other way.",
  'move.tower.D': '`D`: the bottom layer a quarter turn, clockwise seen from below.',
  'move.tower.R2': '`R2`: the whole right half (top, middle and bottom) a half turn: the top right corners go down and the bottom ones up.',
  'move.tower.F2': '`F2`: the front half a half turn.',

  'tower.bottom.title': '1. The yellow layer',
  'tower.bottom.text': `Goal: the four yellow corners at the bottom, each between the right colours.

Put the first corners in by eye with half turns. For the last one, bring it into the top layer right above its place with \`U\`, then use the case: it goes down without moving the other yellow corners.

The cases show the last corner, red-yellow-green (front right, bottom).`,
  'tower.bottom.above': 'Right above',
  'tower.bottom.above.text': "The corner is right above its place, yellow up: `R2 U R2 U' R2`.",
  'tower.bottom.back': 'At the back',
  'tower.bottom.back.text': "It is at the top back right: `U` brings it above its place, then `R2 U R2 U' R2`.",

  'tower.middle.title': '2. The middle',
  'tower.middle.text': `Goal: the four middle pieces in place, the yellow layer still whole.

A middle piece belongs between the two sides of its colours. Two short moves keep the yellow layer: one swaps the two right middle pieces, the other cycles three. The top layer may be mixed by them; that is next.`,
  'tower.middle.swap': 'Two swapped',
  'tower.middle.swap.text': 'The two pieces on the right side are swapped: `R2 U2 R2 U2 R2 U2`.',
  'tower.middle.cycle': 'Three go round',
  'tower.middle.cycle.text': "The front right, back right and front left pieces go round: `R2 D' U F2 D U'`.",

  'tower.top.title': '3. The white layer',
  'tower.top.text': `Goal: the whole puzzle.

Turn \`U\` until at least one white corner is in its place. If all four then fit, you are done; otherwise three go round. Hold the puzzle so the right one is where the picture shows it and use the case.`,
  'tower.top.turn': 'Top turned',
  'tower.top.turn.text': 'The white corners are in order but the top is a quarter turn off: `U`.',
  'tower.top.right': 'Back right is right',
  'tower.top.right.text': "Only the back right corner is right; the others go round: `F2 U F2 R2 D R2 D' R2 U R2`.",
  'tower.top.left': 'Front left is right',
  'tower.top.left.text': "Only the front left corner is right: `R2 U' F2 D R2 D' R2 U F2 R2`.",

  // ---------- Floppy ----------
  'floppy.method': 'Beginner method: the back row piece by piece, the right edge, then the front',
  'floppy.intro.title': 'The pieces of the Floppy cube',
  'floppy.intro.text': `The Floppy cube is one layer of a 3x3: white on top, yellow below. Each side row turns only by half turns, which flips it over.

- Corners (4): they move from place to place.
- Edges (4): each stays on its side; a turn only flips it (white up or down).
- The middle piece never moves.

The plan: the back-left corner, the back and left edges, the back-right corner, the right edge, and the front row last.`,
  'floppy.intro.corners': 'Corners',
  'floppy.intro.edges': 'Edges',
  'floppy.notation.title': 'How moves are written',
  'floppy.notation.text': `\`R2\` flips the right row over, \`L2\` the left one, \`F2\` the front one and \`B2\` the back one. Each is a half turn; there is no other turn.

Press each move below to see it played.`,
  'move.floppy.R2': '`R2`: the right row a half turn. Its two corners swap and turn over, its edge flips.',
  'move.floppy.L2': '`L2`: the left row a half turn.',
  'move.floppy.F2': '`F2`: the front row a half turn.',
  'move.floppy.B2': '`B2`: the back row a half turn.',

  'floppy.corner.title': '1. The back-left corner',
  'floppy.corner.text': `Goal: the orange-blue corner at the back left.

Nothing is solved yet, so any turns will do: a half turn of a row swaps its two corners. Once the corner is at the back left it always shows white on top, and its orange and blue sides match the left and the back edge.`,
  'floppy.corner.left': 'At the front left',
  'floppy.corner.left.text': 'The corner is at the front left, yellow up: `L2`.',
  'floppy.corner.back': 'At the back right',
  'floppy.corner.back.text': 'It is at the back right: `B2`.',
  'floppy.corner.across': 'At the front right',
  'floppy.corner.across.text': 'It is at the front right: `F2` takes it to the front left, then `L2`.',

  'floppy.edges.title': '2. The back and left edges',
  'floppy.edges.text': `Goal: the back and the left edge white up, the back-left corner still in place.

An edge never leaves its side; it can only be upside down (yellow up). One half turn would flip it but also move the corner, so use three: \`L2 B2 L2\` flips the back edge, \`B2 L2 B2\` the left one. The back-left corner comes back each time; the right and the front may get mixed, they come later.`,
  'floppy.edges.back': 'Back edge',
  'floppy.edges.back.text': 'The back edge shows yellow: `L2 B2 L2`.',
  'floppy.edges.left': 'Left edge',
  'floppy.edges.left.text': 'The left edge shows yellow: `B2 L2 B2`.',
  'floppy.edges.both': 'Both',
  'floppy.edges.both.text': 'Both show yellow: one after the other, `L2 B2 L2 B2 L2 B2`.',

  'floppy.corner2.title': '3. The back-right corner',
  'floppy.corner2.text': `Goal: the red-blue corner at the back right as well.

It is now at the front right or the front left. From the front right \`R2\` brings it in; from the front left \`F2\` first takes it to the front right, so \`F2 R2\`. Neither touches the back-left corner or the back and left edges.`,
  'floppy.corner2.front': 'At the front right',
  'floppy.corner2.front.text': 'The corner is at the front right, yellow up: `R2`.',
  'floppy.corner2.left': 'At the front left',
  'floppy.corner2.left.text': 'It is at the front left, white up: `F2 R2`.',

  'floppy.right.title': '4. The right edge',
  'floppy.right.text': `Goal: the right edge white up too.

If it shows yellow, \`R2 F2 R2 F2 R2\` flips it and keeps the whole back row. Only the front row changes.`,
  'floppy.right.flip': 'Right edge flipped',
  'floppy.right.flip.text': 'The right edge shows yellow: `R2 F2 R2 F2 R2`.',

  'floppy.front.title': '5. The front row',
  'floppy.front.text': `Goal: the whole puzzle.

Only the front row is left: its edge and its two corners. They come right together: either they already are, or \`F2\` fixes all three at once (the edge flips over and the two corners swap into place).`,
  'floppy.front.flip': 'Front row',
  'floppy.front.flip.text': 'The front edge shows yellow and the front corners are swapped: `F2`.',

  // ---------- FTO ----------
  'fto.method': 'Beginner method: corners, edges, then centres with commutators',
  'fto.intro.title': 'The pieces of the FTO',
  'fto.intro.text': `The FTO (Face-Turning Octahedron) has eight triangular faces; each face turns a third of a turn.

- Corners (6): the points, four colours each.
- Edges (12): two colours, between two faces.
- Centres (24): small one-coloured triangles, three on each face.

The plan: put the corners right with plain face turns, then cycle edges three at a time, then centres three at a time. Each cycle leaves all the rest, so what is done stays done.`,
  'fto.intro.corners': 'Corners',
  'fto.intro.edges': 'Edges',
  'fto.intro.centres': 'Centres',
  'fto.notation.title': 'How moves are written',
  'fto.notation.text': `Hold the FTO with the white face on top and the red face in front. \`U\` is the top face, \`F\` the front, \`BR\` and \`BL\` the upper faces at the back right and back left; \`R\`, \`L\` and \`B\` are the lower faces at the right, left and back, \`D\` the bottom. A letter turns that face a third of a turn clockwise as you look at it; ' the other way.

Press each move below to see it played.`,
  'move.fto.U': '`U`: the top face a third of a turn, clockwise seen from above.',
  'move.fto.Ui': "`U'`: the top face the other way.",
  'move.fto.F': '`F`: the front face, clockwise as you look at it.',
  'move.fto.R': '`R`: the lower right face.',
  'move.fto.BR': '`BR`: the upper face at the back right.',

  'fto.corners.title': '1. The corners',
  'fto.corners.text': `Goal: all six corners in place and turned right. Edges and centres do not matter yet.

One face turn moves the three corners of that face round, so most corners go home with one or two turns: bring a corner next to its place and turn it in. A corner in place but turned is fixed together with another one.`,
  'fto.corners.turn': 'Top turned',
  'fto.corners.turn.text': 'The three top corners go round: `U`.',
  'fto.corners.cycle': 'Three corners',
  'fto.corners.cycle.text': "Two top corners and one lower one go round: `U F' U'`.",
  'fto.corners.twist': 'Two turned',
  'fto.corners.twist.text': "Two top corners are in place but turned: `R U R' F' U'`.",

  'fto.edges.title': '2. The edges',
  'fto.edges.text': `Goal: the corners and all twelve edges in place.

\`F U F U' F' U'\` moves three edges round and leaves every corner where it was. Use it again and again: put an edge right each time. To reach edges elsewhere, turn a face so the edges come where the move works, do the move, and turn the face back.`,
  'fto.edges.right': 'Three edges',
  'fto.edges.right.text': "Three edges near the front-top go round: `F U F U' F' U'`.",
  'fto.edges.left': 'The other way',
  'fto.edges.left.text': "The same three edges the other way: `U F U F' U' F'`.",

  'fto.centres.title': '3. The centres',
  'fto.centres.text': `Goal: the whole puzzle.

Centres are moved with a commutator: first a short set of moves brings a centre where another face turn can take it, then that turn, then the set undone, then the turn undone. All corners and edges come back; only three centres change places.

\`U F R F' U' L U F R' F' U' L'\` is built like that: (\`U F R F' U'\`) \`L\` (\`U F R' F' U'\`) \`L'\`.`,
  'fto.centres.right': 'Three centres',
  'fto.centres.right.text': "Three centres go round: `U F R F' U' L U F R' F' U' L'`.",
  'fto.centres.left': 'The other way',
  'fto.centres.left.text': "The same three centres the other way: `L U F R F' U' L' U F R' F' U'`.",

  // ---------- Megaminx ----------
  'megaminx.method': 'Beginner method: layer by layer, like a 3x3',
  'megaminx.intro.title': 'The pieces of the Megaminx',
  'megaminx.intro.text': `The Megaminx is a dodecahedron: twelve five-sided faces, each a colour. It is solved like a 3x3, layer by layer, just with more pieces.

- Centres (12): they never move away; they say each face's colour.
- Edges (30): two colours.
- Corners (20): three colours.

We start with the grey face at the bottom and work up to the white face on top: the grey star, the grey corners, the layers in between, then the white face in four steps you may know from a 3x3.`,
  'megaminx.intro.centres': 'Centres',
  'megaminx.intro.edges': 'Edges',
  'megaminx.intro.corners': 'Corners',
  'megaminx.notation.title': 'How moves are written',
  'megaminx.notation.text': `Hold it with white on top and green in front. \`U\` is the top face, \`F\` the front; \`R\` (red) and \`L\` (purple) are the upper faces beside the front, \`BR\` and \`BL\` the upper faces at the back. Under them, \`DR\` (orange) and \`DL\` (light blue) lie below the front's lower corners; \`D\` is the bottom.

- A letter turns the face a fifth of a turn, clockwise as you look at it.
- ' turns it the other way; 2 turns it two fifths: \`U2\`, and \`U2'\` two fifths the other way.

Press each move below to see it played.`,
  'move.megaminx.U': '`U`: the top face a fifth of a turn, clockwise seen from above.',
  'move.megaminx.Ui': "`U'`: the top face a fifth the other way.",
  'move.megaminx.U2': '`U2`: the top face two fifths of a turn.',
  'move.megaminx.R': '`R`: the red face, upper right of the front, clockwise as you look at it.',
  'move.megaminx.F': '`F`: the front face.',
  'move.megaminx.DR': '`DR`: the orange face, below and to the right of the front.',

  'megaminx.star.title': '1. The grey star',
  'megaminx.star.text': `Goal: the five grey edges around the grey centre at the bottom, each with its other colour matching the centre beside it. Seen from below it is a star.

Find a grey edge; its other colour tells which face it belongs to. Bring it onto that face and turn the face to put the edge down, grey toward the bottom. The cases show the grey-orange edge.`,
  'megaminx.star.side': 'On the orange face',
  'megaminx.star.side.text': "The edge is on the orange face, at its top left beside the front, orange still on the orange face: `DR2'` turns it down.",
  'megaminx.star.between': 'Between front and right',
  'megaminx.star.between.text': "It is between the front and the red face, grey toward the front: `F` brings it onto the orange face, then `DR2'`.",
  'megaminx.star.top': 'On top',
  'megaminx.star.top.text': "It is at the top front, orange up: `F2` brings it down to the orange face, then `DR2'`.",

  'megaminx.corners.title': '2. The grey corners',
  'megaminx.corners.text': `Goal: the whole grey face, and around it a row of the right colour on each lower face.

A grey corner belongs between the faces of its two other colours. Bring it to the corner just above its place (the lowest corner of the front face here) and use the case for where its grey faces. These are the 3x3's corner moves, with the lower faces as the sides.`,
  'megaminx.corners.right': 'Grey to the right',
  'megaminx.corners.right.text': "The corner is right above its place with grey facing the orange face on the right: `DR F DR'`.",
  'megaminx.corners.left': 'Grey to the left',
  'megaminx.corners.left.text': "Grey faces the light blue face on the left: `DL' F' DL`.",
  'megaminx.corners.front': 'Grey to the front',
  'megaminx.corners.front.text': "Grey faces you: `DR F2 DR' F' DR F DR'`.",
  'megaminx.corners.twisted': 'In place, twisted',
  'megaminx.corners.twisted.text': "In its place but twisted: `DR F2 DR' F2' DR F DR'`.",

  'megaminx.layers.title': '3. The layers up to the top',
  'megaminx.layers.text': `Goal: everything but the white face.

Work up face by face as on the first layers of a 3x3: for each slot, its corner first, then its edge. A corner goes in from the top with three moves; an edge between two faces with the 3x3's middle-layer moves. The cases show the last slot under the white face (front right): the green-red-orange corner and the green-red edge. For any other slot, hold the puzzle so the slot is in front.`,
  'megaminx.layers.cornerRight': 'Corner, from the right',
  'megaminx.layers.cornerRight.text': "The corner is on top above its slot, its lower face's colour (orange) toward the right: `R U R'`.",
  'megaminx.layers.cornerFront': 'Corner, from the front',
  'megaminx.layers.cornerFront.text': "On top above its slot, orange toward the front: `F' U' F`.",
  'megaminx.layers.edgeRight': 'Edge to the right',
  'megaminx.layers.edgeRight.text': "The green-red edge is on top, green matching the front, red going right: `U R U' R' U' F' U F`.",
  'megaminx.layers.edgeLeft': 'Edge to the left',
  'megaminx.layers.edgeLeft.text': "For the slot on the left (green-purple): `U' L' U L U F U' F'`.",

  'megaminx.eo.title': '4. White edges up',
  'megaminx.eo.text': `Goal: on top, all five white edges show white upward (a white star), in any order.

They are wrong in pairs. Find the two wrong ones and hold them as in the case: side by side, or apart. If four are wrong, do one case and look again.`,
  'megaminx.eo.next': 'Two side by side',
  'megaminx.eo.next.text': "The front and the right edges show no white on top: `F U R U' R' F'`.",
  'megaminx.eo.apart': 'Two apart',
  'megaminx.eo.apart.text': "The front edge and the back right one are wrong: `F R U R' U' F'`.",

  'megaminx.ep.title': '5. White edges in place',
  'megaminx.ep.text': `Goal: the white star with every edge matching the face below it.

Turn \`U\` until two neighbouring edges fit. Hold them at the right and back right; the three others go round one way or the other.`,
  'megaminx.ep.right': 'Three go round',
  'megaminx.ep.right.text': "The front edge shows the left face's colour (purple): `R U R' U R U2' R' U`.",
  'megaminx.ep.left': 'The other way',
  'megaminx.ep.left.text': "The front edge shows the back left colour (yellow): `U' R U2 R' U' R U' R'`.",

  'megaminx.cp.title': '6. White corners in place',
  'megaminx.cp.text': `Goal: every top corner at its place, between the right three faces (it may still be turned).

Find corners that are already at their places. Hold two right ones at the front right, then three go round; pick the case by the way they go.`,
  'megaminx.cp.right': 'Right ones in front',
  'megaminx.cp.right.text': "The two front right corners are in place; the left and back ones go round: `L' U2 R U2' L U2 R' U2'`.",
  'megaminx.cp.left': 'Right ones on the left',
  'megaminx.cp.left.text': "The two left corners are in place; the right and back right ones go round: `R U2' L' U2 R' U2' L U2`.",

  'megaminx.co.title': '7. White corners turned',
  'megaminx.co.text': `Goal: the whole puzzle.

As on a 3x3: hold a turned corner at the front right and do \`R' DR' R DR\` again and again until its white is on top. The puzzle looks mixed while you do it; do not worry. Then turn only \`U\` to bring the next turned corner to the front right, and repeat. At the end turn \`U\` back.`,
  'megaminx.co.two': 'Two turned',
  'megaminx.co.two.text': "The front right corner and the one behind it: `(R' DR' R DR)x2 U (R' DR' R DR)x4 U'`.",
  'megaminx.co.three': 'Three turned',
  'megaminx.co.three.text': "Three corners in a row, each twice: `(R' DR' R DR)x2 U (R' DR' R DR)x2 U (R' DR' R DR)x2 U2'`.",

  // ---------- Kilominx ----------
  'gigaminx.method': "Three pieces at a time: the one-coloured pieces, then the edges, then the corners",
  'gigaminx.intro.title': "The pieces of the Gigaminx",
  'gigaminx.intro.text': "The Gigaminx is a Megaminx with one more layer under every face: 242 pieces. On each face ten more pieces of the same colour lie round the centre; each edge is three pieces, a middle piece and two wings; the corners are as on a Megaminx. In this lesson the pieces are put right three at a time: the one-coloured pieces first, then the edges, then the corners.",
  'gigaminx.intro.centres': "One-coloured pieces",
  'gigaminx.intro.edges': "Edge pieces",
  'gigaminx.intro.corners': 'Corners',
  'gigaminx.notation.title': 'How moves are written',
  'gigaminx.notation.text': "The letters of the Megaminx: `U` the top, `F` the front, `R` and `L` the upper faces beside the front, `DR` and `DL` the ones below them. A letter alone turns the face only; with a w, as in `Uw`, the layer under the face turns with it. A move is a fifth of a turn, clockwise seen from that face; ' the other way; 2 two fifths.",
  'move.gigaminx.U': "`U`: the top face alone, a fifth of a turn clockwise seen from above.",
  'move.gigaminx.Uw': "`Uw`: the top face together with the layer under it.",
  'move.gigaminx.Uwi': "`Uw'`: the same two layers the other way.",
  'move.gigaminx.DRw': "`DRw`: the orange face, below and right of the front, with the layer under it.",
  'gigaminx.centres.title': "1. The one-coloured pieces",
  'gigaminx.centres.text': "Goal: on every face the centre and the ten pieces round it show one colour. Pieces of one colour look alike, so each may stand in any place of its face. Nothing else has to be kept yet.",
  'gigaminx.centres.cross': "Pieces beside the centre",
  'gigaminx.centres.cross.text': "`F Uw F' Uw'` takes three of the pieces that touch a centre round. Other pieces move too; they are put right later.",
  'gigaminx.centres.points': "Pieces between them",
  'gigaminx.centres.points.text': "`F DRw F' Uw F DRw' F' Uw'` takes three of the pieces between those round and leaves the pieces beside the centre where they are.",
  'gigaminx.edges.title': "2. The edges",
  'gigaminx.edges.text': "Goal: every edge whole: its middle piece and its two wings, in the right place and the right way round. The one-coloured pieces stay as they are.",
  'gigaminx.edges.middle': "Middle pieces",
  'gigaminx.edges.middle.text': "`F U F' U'` takes the middle pieces of three edges round. Only faces turn, so no one-coloured piece leaves its face. Wings and corners move too; they are put right later.",
  'gigaminx.edges.wing': "Wings",
  'gigaminx.edges.wing.text': "`F DR F' Uw F DR' F' Uw'` takes three wings round and leaves the middle pieces alone.",
  'gigaminx.corners.title': "3. The corners",
  'gigaminx.corners.text': "Goal: the whole puzzle. Only the corners are left; they change places three at a time, and nothing else moves.",
  'gigaminx.corners.three': "Three corners",
  'gigaminx.corners.three.text': "`F DR F' U F DR' F' U'` takes three corners round; nothing else moves.",

  'kilominx.method': 'Beginner method: corners layer by layer, like a 2x2',
  'kilominx.intro.title': 'The pieces of the Kilominx',
  'kilominx.intro.text': `The Kilominx is a Megaminx with corners only: twenty pieces of three colours. There are no centres, so the corners themselves say where each colour goes.

We start with the grey face at the bottom, fill the layers above it, then put the white corners in place and turn them, as on a 2x2 or a Megaminx.`,
  'kilominx.intro.first': 'Grey face',
  'kilominx.intro.lower': 'Lower layers',
  'kilominx.intro.top': 'White face',
  'kilominx.notation.title': 'How moves are written',
  'kilominx.notation.text': `The same letters as on a Megaminx: \`U\` the top, \`F\` the front, \`R\` and \`L\` the upper faces beside the front, \`DR\` and \`DL\` below them, \`D\` the bottom. A letter turns the face a fifth of a turn clockwise; ' the other way; 2 two fifths.

Press each move below to see it played.`,
  'move.kilominx.U': '`U`: the top face a fifth of a turn, clockwise seen from above.',
  'move.kilominx.Ui': "`U'`: the top face the other way.",
  'move.kilominx.U2': '`U2`: two fifths of a turn.',
  'move.kilominx.R': '`R`: the red face.',
  'move.kilominx.DR': '`DR`: the orange face below the right of the front.',
  'kilominx.first.title': '1. The grey face',
  'kilominx.first.text': `Goal: the five grey corners at the bottom, and their side colours agreeing.

Place the first grey corner anywhere; it fixes which colours go where. Then bring each next corner to the corner just above its place and use a case for where its grey faces.`,
  'kilominx.layers.title': '2. The layers up to the top',
  'kilominx.layers.text': `Goal: all corners but the white ones.

Fill the layers one by one, each corner from above, as on a 2x2. The cases show the last corner under the white face, green-red-orange (front right).`,
  'kilominx.cp.title': '3. White corners in place',
  'kilominx.cp.text': `Goal: every white corner at its place (it may still be turned).

Find two neighbouring corners already at their places, hold them at the front right and cycle the other three.`,
  'kilominx.co.title': '4. White corners turned',
  'kilominx.co.text': `Goal: the whole puzzle.

Hold a turned corner at the front right and repeat \`R' DR' R DR\` until white is on top; turn only \`U\` to bring the next one there. At the end turn \`U\` back.`,

  // ---------- Square-1 ----------
  'square1.method': 'Beginner method: cube shape first, then colours, corners, edges and parity',
  'square1.intro.title': 'The pieces of the Square-1',
  'square1.intro.text': `The Square-1 has a top and a bottom layer and a thin middle. Its layers are cut into wedges, so turning changes its shape.

- Corners (8): wide wedges (60°).
- Edges (8): narrow wedges (30°).
- The middle: two halves.

The plan: first get the cube shape back (the shape matters before any colour), then white pieces on top and yellow below, then the corners, the edges, and a last fix (parity) if two edges are left.`,
  'square1.intro.corners': 'Corners',
  'square1.intro.edges': 'Edges',
  'square1.intro.middle': 'Middle',
  'square1.notation.title': 'How moves are written',
  'square1.notation.text': `\`(1,0)\` turns the top layer one step of 30° (a narrow edge's width), clockwise seen from above. \`(0,1)\` turns the bottom one step, clockwise seen from below. Minus turns the other way, and both can turn at once: \`(3,0)\` is a quarter turn of the top.

\`/\` turns the right half of the puzzle over (180°). It works only when no piece lies across the cut, so a turn of the layers often comes first.

Press each move below to see it played.`,
  'move.square1.u1': '`(1,0)`: the top layer one step (30°), clockwise seen from above.',
  'move.square1.d1': '`(0,1)`: the bottom layer one step, clockwise seen from below.',
  'move.square1.u3': '`(3,0)`: the top a quarter turn (three steps).',
  'move.square1.slash': '`/`: the right half turns over; top and bottom pieces on the right change layers.',
  'move.square1.ud': '`(-1,0)`: the top one step the other way.',

  'square1.known.title': '1. Into a known shape',
  'square1.known.text': `Goal: a shape you know the way to the cube from. Colours do not matter yet, only the shape.

Name each layer by its corners (wide pieces) and edges (narrow ones):
- Six corners: the star. The other layer then has two corners and eight edges.
- Four corners: square (corner, edge, corner, edge … all round), kite, barrel (two pairs of corners), scallop (four corners side by side), shield, mushroom, fist and paw.
- Five corners: its two edges side by side (paired) or apart (perpendicular, parallel).

Two shapes are known: the star in the bottom layer (next step), or both layers alike as square, kite, barrel or scallop (the step after it). If you have one, go on.

Otherwise gather corners below. \`/\` swaps the right halves of the two layers. A half is six steps wide: three corners, or two corners and two edges, or one corner and four edges, or six edges. Turn the top so its right half holds more corners than the bottom's right half, then \`/\`: the bottom gains corners. Repeat until six corners are below. The cases show three typical starts.`,
  'square1.known.three': 'Three corners together on top',
  'square1.known.three.text': 'Five corners below (its two edges side by side) and three corners side by side on top. Turn the top so the three corners fill its right half and the bottom so its two edges are in its right half, then slash: `(-4,0) /`. The star is below.',
  'square1.known.four': 'Four and four',
  'square1.known.four.text': 'A shield on top, a fist below. The first `/` only rearranges them so three top corners stand side by side (a paw). Then, with those three in the top\'s right half and just one corner in the bottom\'s right half, the second `/` sends them down: `(4,-2) / (-4,-2) /`.',
  'square1.known.starUp': 'Star on top',
  'square1.known.starUp.text': 'The six corners are on top. `/` takes three of them down, both layers turn half round, and `/` brings the other three: `/ (6,6) /`. (On the real puzzle you may also just turn it over.)',

  'square1.star.title': '2. From the star to the cube',
  'square1.star.text': `Goal: cube shape: both layers squares and the middle a rectangle.

The bottom is the star; the top has two corners and eight edges. Count the edges on the shorter way between the two top corners: 0, 1, 2, 3 or 4. Each count has its own sequence. Turn the top so its corners stand as the 3D shows, turn the bottom so \`/\` is possible, and play it. If the middle ends bent, the last case of the next step straightens it.`,
  'square1.star.e0': 'Corners side by side',
  'square1.star.e0.text': 'No edge between the two top corners. They stand together at the front, one on each side of the cut: `/ (2,4) / (1,2) / (3,3) /`.',
  'square1.star.e1': 'One edge between',
  'square1.star.e1.text': 'One edge between them. Both corners in the right half, the edge between them at the right: `/ (-2,2) / (3,4) / (-4,3) / (5,4) / (-6,3) /`.',
  'square1.star.e2': 'Two edges between',
  'square1.star.e2.text': 'Two edges between them, at the back, the cut running between those two edges: `/ (4,2) / (1,-4) / (3,0) /`.',
  'square1.star.e3': 'Three edges between',
  'square1.star.e3.text': 'Three edges between them, round the back on the right; the second corner stands just past the cut: `/ (4,0) / (-5,-4) / (-2,3) / (5,4) / (-6,3) /`.',
  'square1.star.e4': 'Four and four',
  'square1.star.e4.text': 'Four edges on each side: the two corners face each other, at the right and at the left: `/ (-2,-2) / (0,1) / (-3,-3) /`.',

  'square1.twins.title': '3. Twin layers to the cube',
  'square1.twins.text': `Goal: cube shape, as in the step before.

When both layers have the same shape, a \`/\` at the right place takes both one shape nearer the square: scallops become barrels, barrels become kites, kites become squares. Turn the two layers so the cut crosses them alike (as the 3D shows), then \`/\`. If both layers are squares but the middle is bent, the last case straightens it.`,
  'square1.twins.kite': 'Two kites',
  'square1.twins.kite.text': 'Both layers are kites. Line them up and slash: `(1,0) /`.',
  'square1.twins.barrel': 'Two barrels',
  'square1.twins.barrel.text': '`/` makes two kites, `(-3,-3)` lines them up, `/` makes two squares: `/ (-3,-3) /`.',
  'square1.twins.scallop': 'Two scallops',
  'square1.twins.scallop.text': 'Scallops, barrels, kites, squares: one `/` each: `/ (-2,-1) / (-3,-3) /`.',
  'square1.twins.middle': 'Middle bent',
  'square1.twins.middle.text': 'Top and bottom are square but the middle is not: `/ (6,0) / (6,0) /`.',

  'square1.split.title': '4.White up, yellow down',
  'square1.split.text': `Goal: all eight white pieces in the top layer and all yellow ones in the bottom layer, still a cube.

Turn the layers so the right half holds the white pieces that are below and the yellow pieces that are above, in the same shape, then \`/\` swaps them. The cases show two such swaps.`,
  'square1.split.corner': 'A corner and an edge',
  'square1.split.corner.text': 'A white corner and a white edge are below: `/ (0,-3) / (0,-1)`.',
  'square1.split.edges': 'Two edges',
  'square1.split.edges.text': 'Two white edges are below and two yellow ones on top: `/ (1,1) / (0,-1)`.',

  'square1.corners.title': '5.The corners',
  'square1.corners.text': `Goal: all corners in place in both layers (edges may still be wrong).

Turn a layer until at least one corner fits. Three corners of a layer then go round with one move; for the bottom and for the top there is a version each. It moves some edges of that layer too; they come next.`,
  'square1.corners.down': 'Bottom corners',
  'square1.corners.down.text': 'Three bottom corners go round (front left is right): `/ (3,-3) / (0,3) / (-3,0) / (3,0) / (-3,0) /`.',
  'square1.corners.up': 'Top corners',
  'square1.corners.up.text': 'Three top corners go round (back left is right): `/ (-3,3) / (3,0) / (0,-3) / (0,3) / (0,-3) /`.',

  'square1.edges.title': '6.The edges',
  'square1.edges.text': `Goal: the whole puzzle.

With the corners done, the edges are swapped in pairs: this move swaps the front and right edges of the top and the same two of the bottom. Use it, turning the layers before and after, until every edge fits. If only two edges of one layer are left swapped, that is the parity: the next step.`,
  'square1.edges.swap': 'Two pairs',
  'square1.edges.swap.text': 'Top front and top right swapped, and the same at the bottom: `(0,-2) / (0,3) / (-1,-1) / (1,-2) / (0,2)`.',

  'square1.parity.title': '7.Parity',
  'square1.parity.text': `Goal: the whole puzzle.

Sometimes only two edges of one layer are swapped. No short move does that alone: it is the Square-1's parity. Hold the two edges at the front and back of the top and do the long move below, slowly; at the end everything else is back.`,
  'square1.parity.two': 'Two edges swapped',
  'square1.parity.two.text': 'The front and back top edges are swapped: `/ (-3,-3) / (-1,0) / (2,2) / (-2,0) / (-2,-2) / (1,0) / (3,3) / (2,0) / (-3,-3) / (-3,0) / (1,1) / (3,0) / (-1,-1) / (4,3)`.',
  'square2.method': "One swap for everything: the middle, the bottom layer piece by piece, then the top three at a time",
  'square2.intro.title': "The pieces of the Square-2",
  'square2.intro.text': "The Square-2 is a Square-1 whose corners are cut in two: each layer is twelve wedges of the same width (30°), so `/` is never blocked. The shape still changes on the way; it comes back by itself when every piece is home.\n\n- Corner halves (16): two make a corner.\n- Edges (8): between the corners.\n- The middle: two halves.\n\nThe plan: the middle first, then the yellow layer piece by piece, then the white layer three pieces at a time.",
  'square2.intro.corners': "Corner halves",
  'square2.intro.edges': 'Edges',
  'square2.intro.middle': 'Middle',
  'square2.notation.title': 'How moves are written',
  'square2.notation.text': "As on the Square-1: `(1,0)` turns the top layer one step of 30° (one wedge), clockwise seen from above; `(0,1)` turns the bottom one step, clockwise seen from below. Minus turns the other way, and both can turn at once.\n\n`/` turns the right half of the puzzle over (180°). The cut runs just right of the front edge, and on this puzzle no piece ever lies across it.\n\nPress each move below to see it played.",
  'move.square2.u1': '`(1,0)`: the top layer one step (30°), clockwise seen from above.',
  'move.square2.d1': '`(0,1)`: the bottom layer one step, clockwise seen from below.',
  'move.square2.slash': '`/`: the right half turns over; top and bottom pieces on the right change layers.',
  'move.square2.ud': '`(-1,0)`: the top one step the other way.',
  'square2.middle.title': "1. The middle",
  'square2.middle.text': "Goal: the middle layer in one piece: one colour across its front. Its left half never moves. When the right half is turned over, the front of the middle shows two colours; one `/` puts it right. The pieces of the right half change layers with it; that does not matter yet.",
  'square2.middle.over': "Right half turned over",
  'square2.middle.over.text': "`/` turns it back.",
  'square2.bottom.title': "2. The yellow layer",
  'square2.bottom.text': "Goal: the yellow layer whole, every piece in its own place; the middle stays. The pieces go in one at a time. Turn the bottom so that the place to fill is at its front, in the middle (where the front edge belongs), and the top so that the piece that belongs there is at its back, in the middle. The sequence below makes the two change places; then turn the bottom back. A yellow piece standing in a wrong place of the bottom comes up the same way: put any top piece in its place.",
  'square2.bottom.in': "Top back to bottom front",
  'square2.bottom.in.text': "`/ (-1,0) / (-1,0) / (1,1) / (0,-1) / (1,0) /`: the piece at the back of the top and the piece at the front of the bottom change places. Two pieces at the front of the top change places too; nothing else moves.",
  'square2.parity.title': "3. The order of the top",
  'square2.parity.text': "Goal: a top the last step can finish. The last step takes three pieces round, and no number of such rounds swaps just two pieces. It cannot be told at a glance whether two will be left: go on with the last step, and if exactly two pieces end in each other's places, come back to this one. One step of the top, `(1,0)`, changes the order: every white piece is then one place off, and three at a time brings them all home.",
  'square2.parity.step': "One step",
  'square2.parity.step.text': "`(1,0)`: here the whole top is one step off, so the step alone finishes it. With two pieces left swapped, make the same step and go on three at a time.",
  'square2.top.title': "4. The white layer",
  'square2.top.text': "Goal: the whole puzzle. `/ (-1,0) / (1,1) / (0,-1) /` swaps the place of the front edge of the top with the place right of it, and the two places under them. Made twice with a step of the top in between, the bottom comes back as it was and three pieces of the top go round: the one at the front and the two right of it. Turn the top to bring three pieces there, make the sequence, turn the top back.",
  'square2.top.round': "Front piece two places right",
  'square2.top.round.text': "`/ (-1,0) / (1,1) / (0,-1) / (1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0)`: the front piece goes two places to the right; the two pieces right of it each move one place left.",
  'square2.top.back': "Front piece one place right",
  'square2.top.back.text': "`(1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0) / (-1,0) / (1,1) / (0,-1) /`: the front piece and the one right of it each move one place right; the third comes to the front.",

  // ---------- The twelve puzzles added with the Mini Pyraminx ----------
  'minipyraminx.method': "Four tips, one move each",
  'minipyraminx.intro.title': "The pieces of the Mini Pyraminx",
  'minipyraminx.intro.text': "The Mini Pyraminx is the smallest pyramid: four tips round one middle piece that shows on every face. The colours are those of the Pyraminx: green in front, blue on the right, red on the left, yellow at the bottom. Each tip turns on its own, so a turn never moves another tip. Pick a kind of piece below and watch the turns: that kind keeps its colours, the rest is grey.",
  'minipyraminx.intro.tips': "Tips",
  'minipyraminx.intro.core': "Middle piece",
  'minipyraminx.notation.title': "How moves are written",
  'minipyraminx.notation.text': "Hold it with the yellow face down and one face toward you. Each tip has a small letter: `u` the top, `l` the left, `r` the right, `b` the back. A letter turns that tip a third of a turn, clockwise as you look at the tip; a ' turns it the other way.\n\nPress each move below to see it played.",
  'move.minipyraminx.u': "`u`: the top tip, clockwise seen from above. Nothing else moves.",
  'move.minipyraminx.ui': "`u'`: the top tip the other way.",
  'move.minipyraminx.l': "`l`: the left tip, clockwise as you look at it.",
  'move.minipyraminx.r': "`r`: the right tip, clockwise as you look at it.",
  'move.minipyraminx.b': "`b`: the back tip, clockwise as you look at it from behind.",
  'minipyraminx.tips.title': "1. The tips",
  'minipyraminx.tips.text': "Goal: the whole puzzle. A tip is either right or a third of a turn off to one side or the other, so each needs one move at most, and the order does not matter.",
  'minipyraminx.tips.one': "The top tip",
  'minipyraminx.tips.one.text': "Only the top tip is off: `u` turns it back. Had it been off the other way, `u'` would do it.",
  'minipyraminx.tips.back': "The back tip",
  'minipyraminx.tips.back.text': "Only the back tip is off, to the other side: `b'`.",
  'minipyraminx.tips.all': "All four",
  'minipyraminx.tips.all.text': "Every tip is off: one move for each, `u l' r b`.",
  'masterpyraminx.method': "Corner pieces and tips, the middle edges, then the wings three at a time",
  'masterpyraminx.intro.title': "The pieces of the Master Pyraminx",
  'masterpyraminx.intro.text': "The Master Pyraminx is a Pyraminx with four layers. At each corner sit a tip and, under it, a corner piece; each face has one piece in its middle; each edge is three pieces: a middle piece between two wings. Colours: green in front, blue on the right, red on the left, yellow at the bottom. Pick a kind of piece below and watch the turns: that kind keeps its colours, the rest is grey.",
  'masterpyraminx.intro.tips': "Tips",
  'masterpyraminx.intro.corners': "Corner pieces",
  'masterpyraminx.intro.centres': "Face middles",
  'masterpyraminx.intro.middles': "Middle edges",
  'masterpyraminx.intro.wings': "Wings",
  'masterpyraminx.notation.title': "How moves are written",
  'masterpyraminx.notation.text': "The corners have the letters of the Pyraminx: `U` the top, `L` the left, `R` the right, `B` the back. A small letter, as in `u`, turns the tip alone. A capital turns two layers: the tip, the corner piece and the three wings next to it. With a w, as in `Uw`, three layers turn. Every move is a third of a turn, clockwise as you look at that corner; a ' turns it the other way.\n\nPress each move below to see it played.",
  'move.masterpyraminx.u': "`u`: the top tip alone.",
  'move.masterpyraminx.U': "`U`: the top two layers: the tip, the corner piece and three wings.",
  'move.masterpyraminx.Uw': "`Uw`: the top three layers; the middle pieces of three edges go round too.",
  'move.masterpyraminx.Uwi': "`Uw'`: the same three layers the other way.",
  'move.masterpyraminx.L': "`L`: the two layers at the left corner, clockwise as you look at that corner.",
  'masterpyraminx.first.title': "1. Corner pieces and tips",
  'masterpyraminx.first.text': "Goal: at every corner the corner piece and its tip show the colours of the faces they lie on, as the pieces in the middle of the faces say. A corner piece never leaves its corner; it only turns.",
  'masterpyraminx.first.corner': "A corner piece turned",
  'masterpyraminx.first.corner.text': "The top corner piece is turned against the middles of the faces: `U` turns it back, and its tip with it.",
  'masterpyraminx.first.tip': "Only a tip",
  'masterpyraminx.first.tip.text': "Only the top tip is off: `u`.",
  'masterpyraminx.middles.title': "2. The middle edges",
  'masterpyraminx.middles.text': "Goal: the six middle edge pieces in place. The corner pieces and the face middles stay; the wings are still mixed.",
  'masterpyraminx.middles.right': "Three go round",
  'masterpyraminx.middles.right.text': "`(Lw Uw Lw' Uw')x2` takes three middle pieces round, their wings with them: the front left one goes to the bottom left edge, the bottom left one to the front right, the front right one to the front left.",
  'masterpyraminx.middles.left': "The other way",
  'masterpyraminx.middles.left.text': "`(Uw Lw Uw' Lw')x2` takes the same three round the other way: front left to front right, front right to bottom left, bottom left to front left.",
  'masterpyraminx.wings.title': "3. The wings",
  'masterpyraminx.wings.text': "Goal: the whole puzzle. Three wings change places at a time and nothing else moves.",
  'masterpyraminx.wings.right': "Three wings",
  'masterpyraminx.wings.right.text': "`L Uw L' Uw'`: the wing of the front left edge next to the left corner goes to the front right edge, next to the right corner; that one goes to the bottom left edge, next to the left corner; that one comes to the front left edge.",
  'masterpyraminx.wings.left': "The other way",
  'masterpyraminx.wings.left.text': "`Uw L Uw' L'` takes the same three wings round the other way.",
  'professorpyraminx.method': "From the inside out: corners, one-coloured pieces, inner edge pieces, middle edges and wings",
  'professorpyraminx.intro.title': "The pieces of the Professor Pyraminx",
  'professorpyraminx.intro.text': "The Professor Pyraminx has five layers. At each corner sit a tip and a corner piece; each face has four one-coloured pieces, one in the middle and three round it; each edge is five pieces: a middle piece, an inner piece on each side of it and a wing at each end. Colours: green in front, blue on the right, red on the left, yellow at the bottom. Pick a kind of piece below and watch the turns: that kind keeps its colours, the rest is grey.",
  'professorpyraminx.intro.tips': "Tips",
  'professorpyraminx.intro.corners': "Corner pieces",
  'professorpyraminx.intro.centres': "One-coloured pieces",
  'professorpyraminx.intro.edges': "Edge pieces",
  'professorpyraminx.notation.title': "How moves are written",
  'professorpyraminx.notation.text': "The letters of the Pyraminx: `U` the top, `L` the left, `R` the right, `B` the back. `u` turns the tip alone, `U` two layers, `Uw` three layers and `4Uw` four layers: everything but the bottom layer. Every move is a third of a turn, clockwise as you look at that corner; a ' turns it the other way.\n\nPress each move below to see it played.",
  'move.professorpyraminx.u': "`u`: the top tip alone.",
  'move.professorpyraminx.U': "`U`: the top two layers.",
  'move.professorpyraminx.Uw': "`Uw`: the top three layers.",
  'move.professorpyraminx.4Uw': "`4Uw`: the top four layers; only the bottom layer stays.",
  'move.professorpyraminx.4Uwi': "`4Uw'`: the same four layers the other way.",
  'professorpyraminx.centres.title': "2. The one-coloured pieces",
  'professorpyraminx.centres.text': "Goal: on every face the three pieces round the middle show the face's colour. Pieces of one colour look alike, so each may stand in any of the three places of its face. The corners stay.",
  'professorpyraminx.centres.three': "Three go round",
  'professorpyraminx.centres.three.text': "`4Lw Uw 4Lw' Uw 4Lw Uw' 4Lw' Uw'` takes three of them round: one from the left face to the bottom, one from the bottom to the right face, one from the right face to the left. Edge pieces move too; they are put right later.",
  'professorpyraminx.inner.title': "3. The inner edge pieces",
  'professorpyraminx.inner.text': "Goal: the twelve inner edge pieces, the ones beside the middle of each edge, in place. What is done stays.",
  'professorpyraminx.inner.three': "Three go round",
  'professorpyraminx.inner.three.text': "`(4Lw Uw 4Bw Uw 4Bw' Uw' 4Lw' Uw')x2` takes three inner pieces round, each with the middle piece and the wing beside it: from the front left edge to the bottom right edge, from there to the front right edge, from there to the front left.",
  'professorpyraminx.edges.title': "4. The middle edges and the wings",
  'professorpyraminx.edges.text': "Goal: the whole puzzle. Middle pieces and wings change places three at a time, and nothing else moves.",
  'professorpyraminx.edges.middle': "Three middle pieces",
  'professorpyraminx.edges.middle.text': "`Lw Uw Lw' Uw'`: the middle piece of the front left edge goes to the front right edge, that one to the bottom left edge, that one to the front left.",
  'professorpyraminx.edges.wing': "Three wings",
  'professorpyraminx.edges.wing.text': "`4Lw U 4Lw' U'`: the top wing of the front left edge goes to the top of the front right edge, that one to the back end of the bottom left edge, that one to the front left.",
  'ultimate.method': "The Skewb method, then the big pieces that stand turned over",
  'ultimate.intro.title': "The pieces of the Skewb Ultimate",
  'ultimate.intro.text': "The Skewb Ultimate is a Skewb in the shape of a ball with twelve faces. Its eight small pieces (three colours each) are the corners of the Skewb, its six big pieces (four colours each) the centres, and it turns the same way: every turn moves half of the puzzle. A big piece fits its place two ways, so it can stand turned over. Pick a kind of piece below to see it move.",
  'ultimate.intro.small': "Small pieces",
  'ultimate.intro.big': "Big pieces",
  'ultimate.notation.title': "How moves are written",
  'ultimate.notation.text': "A turn is named by the small piece it turns around: `UFR` is the one up-front-right, `DBL` the one down-back-left, and so on. The turn moves the half of the puzzle round that piece a third of a turn, clockwise as you look straight at it. A ' turns it the other way.\n\nPress each move below to see it played.",
  'move.ultimate.UFR': "`UFR`: the half round the up-front-right small piece, clockwise seen from that piece. The piece itself turns in its place.",
  'move.ultimate.UFRi': "`UFR'`: the same half the other way. `UFR` and then `UFR'` bring the puzzle back.",
  'move.ultimate.UBL': "`UBL`: the half round the up-back-left small piece.",
  'move.ultimate.DFR': "`DFR`: the half round the down-front-right small piece.",
  'ultimate.layer.title': "1. The bottom",
  'ultimate.layer.text': "Goal: the bottom big piece and the four small pieces round it, their colours agreeing.",
  'ultimate.layer.left': "On top at the front left",
  'ultimate.layer.left.text': "The small piece is up-front-left: `UFR'` turns it down into its place at the front right.",
  'ultimate.layer.back': "On top at the back right",
  'ultimate.layer.back.text': "The small piece is up-back-right: `UFR` turns it down to the front right.",
  'ultimate.layer.twisted': "In place, turned",
  'ultimate.layer.twisted.text': "The small piece is in its place at the bottom front right, but turned: `UFL UFR UFL' UFR'` turns it right.",
  'ultimate.big.title': "2. The big pieces",
  'ultimate.big.text': "Goal: every big piece at its place. It may still stand turned over; that is the last step. The bottom stays.",
  'ultimate.big.three': "Three go round",
  'ultimate.big.three.text': "The back piece goes to the front, the front one to the top, the top one to the back: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'ultimate.big.pairs': "Two pairs exchanged",
  'ultimate.big.pairs.text': "Back and left change places, top and front change places: `UFR UBR UFR' UFL' UBR' UFL' UBR UFL`.",
  'ultimate.small.title': "3. The small pieces on top",
  'ultimate.small.text': "Goal: every small piece turned the right way. The big pieces stay at their places; some turn over on the way.",
  'ultimate.small.four': "Four turned",
  'ultimate.small.four.text': "All four small pieces on top are turned: `(UFR' UFL UFR UFL')x2`. The big pieces on the right, left, top and front turn over with them.",
  'ultimate.small.two': "Two turned",
  'ultimate.small.two.text': "Only two opposite ones, front right and back left, are turned: `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",
  'ultimate.flips.title': "4. Big pieces turned over",
  'ultimate.flips.text': "Goal: the whole puzzle. Each big piece shows four colours and fits its place two ways; the ones that stand wrong are turned over two at a time.",
  'ultimate.flips.top': "Top and front",
  'ultimate.flips.top.text': "The top and the front piece are turned over: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR UFL UFR' UFL' UFR UBR UBL' UBR' UBL`.",
  'ultimate.flips.side': "Front and right",
  'ultimate.flips.side.text': "The front and the right piece are turned over: `DFL' UFL DFL UFL' UFR' DFR UFR DFR' UFR' DFR UFR DFR' DFL' UFL DFL UFL'`.",
  'ultimate.flips.four': "Four at once",
  'ultimate.flips.four.text': "The right, left, top and front pieces are all turned over: `(UFR' UFL UFR UFL')x6`.",
  'dino4.method': "One colour at a time: green, blue, then yellow and red",
  'dino4.intro.title': "The pieces of the four-colour Dino",
  'dino4.intro.text': "This Dino has four colours instead of six. Each of its twelve edges shows one colour on both sides, three edges of each colour, and it is solved when the three edges round a corner share a colour: here red round the up-front-right corner, blue round the up-back-left one, yellow round the down-front-left one and green round the down-back-right one. Edges of one colour look alike, so any of the three may stand in any place of its colour. Pick a colour below and watch the turns.",
  'dino4.intro.green': "Green",
  'dino4.intro.blue': "Blue",
  'dino4.intro.yellow': "Yellow",
  'dino4.intro.red': "Red",
  'dino4.first.title': "1. Green",
  'dino4.first.text': "Goal: the three green edges together round one corner, here the down-back-right one.",
  'dino4.first.top': "At the top back",
  'dino4.first.top.text': "A green edge is at the top back: `UBR` turns it down to the back right.",
  'dino4.first.front': "At the bottom front",
  'dino4.first.front.text': "A green edge is at the bottom front: `DFR'` turns it back to the bottom right.",
  'dino4.second.title': "2. Blue",
  'dino4.second.text': "Goal: the three blue edges round the up-back-left corner, green still whole. `UBL` turns the three blue places among themselves, so a free one can always be brought to the top left or the top back.",
  'dino4.second.left': "From the top right",
  'dino4.second.left.text': "A blue edge at the top right goes to the top left: `UFL UFR' UFL'`. The edge at the top left goes to the front right, the one at the front right to the top right; no green edge moves.",
  'dino4.second.back': "From the top front",
  'dino4.second.back.text': "A blue edge at the top front goes to the top back: `UBR' UFR UBR`. The edge at the top back goes to the front right, the one at the front right to the top front.",
  'dino4.last.title': "3. Yellow and red",
  'dino4.last.text': "Goal: the whole puzzle. Six edges are left, three yellow and three red. Once yellow is whole round the down-front-left corner, red is whole too. `DFL` turns the three yellow places among themselves.",
  'dino4.last.left': "From the front right",
  'dino4.last.left.text': "A yellow edge at the front right goes to the front left: `UFL' UFR UFL`. The edge at the front left goes to the top right, the one at the top right to the front right.",
  'dino4.last.down': "From the top front",
  'dino4.last.down.text': "A yellow edge at the top front goes to the bottom front: `DFR UFR' DFR'`. The edge at the bottom front goes to the top right, the one at the top right to the top front.",
  'redi.method': "Corners first, then the edges three at a time",
  'redi.intro.title': "The pieces of the Redi Cube",
  'redi.intro.text': "The Redi Cube turns round its corners like a Dino, but its corners are pieces too: eight corners (three colours) and twelve edges (two colours). A turn spins one corner in its place and takes the three edges round it a third of a turn. A corner never leaves its place. Colours are as on a 3x3: white on top, yellow at the bottom, green in front, red on the right. Pick a kind of piece below to see it move.",
  'redi.intro.corners': "Corners",
  'redi.intro.edges': "Edges",
  'redi.corners.title': "1. The corners",
  'redi.corners.text': "Goal: every corner turned so that its colours lie on the right faces. A corner never leaves its place, so one turn of its own puts it right; the edges round it are sorted out in the next step.",
  'redi.corners.clock': "Turned clockwise",
  'redi.corners.clock.text': "The up-front-right corner is turned clockwise: `UFR'` turns it back.",
  'redi.corners.anti': "Turned the other way",
  'redi.corners.anti.text': "The up-front-right corner is turned anticlockwise: `UFR` turns it back.",
  'redi.edges.title': "2. The edges",
  'redi.edges.text': "Goal: the whole puzzle. Three edges go round at a time; the corners turn on the way and come back.",
  'redi.edges.right': "Three go round",
  'redi.edges.right.text': "The top front edge goes to the back right, the back right one to the top right, the top right one to the top front: `UBR UFR UBR' UFR'`.",
  'redi.edges.left': "The other way",
  'redi.edges.left.text': "The top front edge goes to the top right, the top right one to the back right, the back right one to the top front: `UFR UBR UFR' UBR'`.",
  'ivy.method': "Corners first, then the leaves three at a time",
  'ivy.intro.title': "The pieces of the Ivy Cube",
  'ivy.intro.text': "The Ivy Cube turns round four of its corners only. It has ten pieces: the four turning corners (three colours) and a leaf on each face (one colour, six in all); the tips of the leaves meet at the four corners that do not turn. A turn spins one corner in its place and takes the three leaves round it a third of a turn. A corner never leaves its place. Colours are as on a 3x3: white on top, yellow at the bottom, green in front, red on the right. Pick a kind of piece below to see it move.",
  'ivy.intro.corners': "Corners",
  'ivy.intro.leaves': "Leaves",
  'ivy.notation.title': "How moves are written",
  'ivy.notation.text': "A turn is named by its corner: `UFR` up-front-right, `DBR` down-back-right, `UBL` up-back-left, `DFL` down-front-left. It turns that corner and the three leaves round it a third of a turn, clockwise as you look at the corner. A ' turns the other way.\n\nPress each move below to see it played.",
  'move.ivy.UFR': "`UFR`: the up-front-right corner and the three leaves round it turn, clockwise seen from the corner.",
  'move.ivy.UFRi': "`UFR'`: the same corner and leaves the other way.",
  'move.ivy.UBL': "`UBL`: the up-back-left corner and its three leaves.",
  'move.ivy.DFL': "`DFL`: the down-front-left corner and its three leaves.",
  'move.ivy.DBR': "`DBR`: the down-back-right corner and its three leaves.",
  'ivy.corners.title': "1. The corners",
  'ivy.corners.text': "Goal: every corner turned so that its colours lie on the right faces. A corner never leaves its place, so one turn of its own puts it right; the leaves are sorted out in the next step.",
  'ivy.corners.clock': "Turned clockwise",
  'ivy.corners.clock.text': "The up-front-right corner is turned clockwise: `UFR'` turns it back.",
  'ivy.corners.anti': "Turned the other way",
  'ivy.corners.anti.text': "The up-front-right corner is turned anticlockwise: `UFR` turns it back.",
  'ivy.leaves.title': "2. The leaves",
  'ivy.leaves.text': "Goal: the whole puzzle. Three leaves change places at a time; the corners turn on the way and come back.",
  'ivy.leaves.right': "Three go round",
  'ivy.leaves.right.text': "The top leaf goes to the back, the back one to the front, the front one to the top: `UFR UBL UFR' UBL'`.",
  'ivy.leaves.left': "The other way",
  'ivy.leaves.left.text': "The top leaf goes to the front, the front one to the back, the back one to the top: `UBL UFR UBL' UFR'`.",
  'domino.method': "Corners first, then the edges",
  'domino.intro.title': "The pieces of the 2x3x3",
  'domino.intro.text': "The 2x3x3 is a 3x3 without its middle layer: a white top and a yellow bottom, each a centre with four edges and four corners. The top and the bottom turn by quarter turns; the four sides only by half turns, or the puzzle would change shape. So no piece is ever twisted or flipped: it only has to reach its place. Pick a kind of piece below to see it move.",
  'domino.intro.corners': "Corners",
  'domino.intro.edges': "Edges",
  'domino.notation.title': "How moves are written",
  'domino.notation.text': "`U` turns the top layer a quarter turn, clockwise seen from above; `D` the bottom layer, clockwise seen from below; a ' turns the other way, a 2 makes a half turn. The four sides only turn by half turns: `R2`, `L2`, `F2`, `B2`.\n\nPress each move below to see it played.",
  'move.domino.R2': "`R2`: the right side a half turn: its top pieces go down and its bottom pieces come up.",
  'domino.corners.title': "1. The corners",
  'domino.corners.text': "Goal: all eight corners in place: white ones on top, yellow ones at the bottom, side colours agreeing. The edges come next.",
  'domino.corners.down': "A side upside down",
  'domino.corners.down.text': "The corners on the right are in the wrong layer, yellow above and white below: `R2`.",
  'domino.corners.turn': "A layer turned",
  'domino.corners.turn.text': "The top layer is a quarter turn off: `U` turns it back.",
  'domino.corners.three': "Three go round",
  'domino.corners.three.text': "Three corners go round and nothing else moves: the top back left one goes to the bottom back right, the bottom back right one to the top back right, the top back right one to the top back left: `R2 U F2 U' R2 U R2 U F2 U' R2 U'`.",
  'domino.edges.title': "2. The edges",
  'domino.edges.text': "Goal: the whole puzzle. The corners stay.",
  'domino.edges.three': "Three go round",
  'domino.edges.three.text': "Three edges go round and nothing else moves: the top back one goes to the top right, the top right one to the bottom front, the bottom front one to the top back: `(R2 U F2 U F2 U' R2 U')x2`.",
  'domino.edges.swap': "Two change places",
  'domino.edges.swap.text': "The top front and the top back edge change places: `U2 R2 U2 R2 U2 R2`.",
  'cuboid334.method': "From the middle outwards: upright edges, side centres, corners, top and bottom edges",
  'cuboid334.intro.title': "The pieces of the 3x3x4",
  'cuboid334.intro.text': "The 3x3x4 is a 3x3 made four layers high. The top and bottom layers are those of a 3x3. The two middle layers hold eight upright edges, at the four upright corners of the puzzle, and eight side centres, two on each side. The layers turn by quarter turns; the four sides only by half turns. Pick a kind of piece below to see it move.",
  'cuboid334.intro.inner': "Upright edges",
  'cuboid334.intro.centres': "Centres",
  'cuboid334.intro.corners': "Corners",
  'cuboid334.intro.outer': "Top and bottom edges",
  'cuboid334.notation.title': "How moves are written",
  'cuboid334.notation.text': "`U` turns the top layer and `D` the bottom one a quarter turn; with a w, as in `Uw`, the layer next to it turns too. So `Uw U'` turns one middle layer alone. A ' turns the other way, a 2 makes a half turn. The four sides only turn by half turns: `R2`, `L2`, `F2`, `B2`.\n\nPress each move below to see it played.",
  'move.cuboid334.Uw': "`Uw`: the top two layers together, a quarter turn clockwise seen from above.",
  'move.cuboid334.Uwi': "`Uw'`: the same two layers the other way.",
  'cuboid334.inner.title': "1. The upright edges",
  'cuboid334.inner.text': "Goal: the eight upright edges of the two middle layers in place. Nothing else has to be kept yet.",
  'cuboid334.inner.layer': "A middle layer turned",
  'cuboid334.inner.layer.text': "The upper middle layer is a quarter turn off: `Uw U'` turns it alone.",
  'cuboid334.inner.half': "A side the wrong way round",
  'cuboid334.inner.half.text': "The four upright edges on the right are the wrong way round, the front ones at the back and the back ones at the front: `R2`.",
  'cuboid334.inner.three': "Three go round",
  'cuboid334.inner.three.text': "Three upright edges go round: the upper back left one goes to the lower back right, that one to the upper back right, that one to the upper back left: `R2 Uw F2 Uw' R2 Uw R2 Uw F2 Uw' R2 Uw'`. Three corners move too; they are put right later.",
  'cuboid334.centres.title': "2. The side centres",
  'cuboid334.centres.text': "Goal: each side shows its colour on both of its centres. The upright edges stay. Turn the whole puzzle so that the two centres to exchange are in the upper middle layer, one in front and one at the back.",
  'cuboid334.centres.swap': "Front and back exchanged",
  'cuboid334.centres.swap.text': "The upper centres of the front and the back change places: `Uw2 R2 Uw2 R2 Uw2 R2`. Two edges of the top change places with them; they are put right later.",
  'cuboid334.corners.title': "3. The corners",
  'cuboid334.corners.text': "Goal: the eight corners in place. The two middle layers stay as they are.",
  'cuboid334.outer.title': "4. The top and bottom edges",
  'cuboid334.outer.text': "Goal: the whole puzzle. The corners and the middle layers stay.",
  'cuboid334.outer.swap': "Two change places",
  'cuboid334.outer.swap.text': "The top right and the bottom right edge change places: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid344.method': "One-coloured pieces, the middle slice, the corners, the other edges",
  'cuboid344.intro.title': "The pieces of the 3x4x4",
  'cuboid344.intro.text': "The 3x4x4 is three layers wide and four layers high and deep. The right and the left face are 4x4 and turn by quarter turns; the other four sides only turn by half turns. Its pieces: sixteen one-coloured pieces inside the faces, the four edges of the middle slice between right and left, eight corners and sixteen other edges. Pick a kind of piece below to see it move.",
  'cuboid344.intro.centres': "One-coloured pieces",
  'cuboid344.intro.slice': "Slice edges",
  'cuboid344.intro.corners': "Corners",
  'cuboid344.intro.edges': "Other edges",
  'cuboid344.notation.title': "How moves are written",
  'cuboid344.notation.text': "`R` and `L` turn the right and the left face a quarter turn, clockwise as you look at the face; a ' turns the other way. The other sides only turn by half turns: `U2`, `D2`, `F2`, `B2`. With a w, as in `Uw2`, the layer under the face turns with it.\n\nPress each move below to see it played.",
  'move.cuboid344.R': "`R`: the right face a quarter turn, clockwise seen from the right.",
  'move.cuboid344.Ri': "`R'`: the right face the other way.",
  'move.cuboid344.U2': "`U2`: the top layer a half turn.",
  'move.cuboid344.Uw2': "`Uw2`: the top two layers together a half turn.",
  'cuboid344.centres.title': "1. The one-coloured pieces",
  'cuboid344.centres.text': "Goal: the pieces inside every face show the face's colour: four on the right and on the left, two on each of the other sides. Nothing else has to be kept yet.",
  'cuboid344.centres.outer': "Front and back",
  'cuboid344.centres.outer.text': "The upper piece inside the front goes to the back, and a piece from the back comes to the front: `U2 F2 Uw2 F2 U2 Uw2`. Other pieces move too; they are put right later.",
  'cuboid344.centres.side': "Right and left",
  'cuboid344.centres.side.text': "A piece inside the right face, the upper back one, goes to the left face, and one from the left face takes its place: `U2 R Uw2 L' Uw2 L Uw2 R' U2 Uw2`. Other pieces move too; they are put right later.",
  'cuboid344.slice.title': "2. The middle slice",
  'cuboid344.slice.text': "Goal: the four edges of the middle slice, between the right and the left face, in place. They only ever change places with one another.",
  'cuboid344.slice.three': "Three go round",
  'cuboid344.slice.three.text': "Three slice edges go round and nothing else moves: the top back one goes to the bottom front, the bottom front one to the top front, the top front one to the top back: `R2 F2 R2 U2 R2 F2 R2 U2`.",
  'cuboid344.corners.title': "3. The corners",
  'cuboid344.corners.text': "Goal: the eight corners in place. The one-coloured pieces and the slice stay.",
  'cuboid344.corners.turn': "A face turned",
  'cuboid344.corners.turn.text': "The right face is a quarter turn off: `R` turns it back.",
  'cuboid344.corners.three': "Three go round",
  'cuboid344.corners.three.text': "Three corners go round and nothing else moves: the top back right one goes to the top front left, the top front left one to the bottom front left, the bottom front left one to the top back right: `R D2 R' U2 R D2 R' U2`.",
  'cuboid344.edges.title': "4. The other edges",
  'cuboid344.edges.text': "Goal: the whole puzzle. Everything done so far stays.",
  'cuboid344.edges.three': "Three go round",
  'cuboid344.edges.three.text': "Three edges go round and nothing else moves: the upper one at the back left goes to the top left, front half; that one goes to the upper place at the front right; that one to the back left: `R U2 R' U2 Uw2 R U2 R' U2 Uw2`.",
  'cuboid344.edges.four': "Top and bottom exchanged",
  'cuboid344.edges.four.text': "The two edges at the top right change places with the two at the bottom right: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid355.method': "One-coloured pieces, the middle slice, the corners, the other edges",
  'cuboid355.intro.title': "The pieces of the 3x5x5",
  'cuboid355.intro.text': "The 3x5x5 is three layers wide and five layers high and deep. The right and the left face are 5x5 and turn by quarter turns; the other four sides turn by half turns (a quarter turn takes the cube out of its shape). Its pieces: thirty one-coloured pieces inside the faces (the one in the very middle of each face never leaves its place), the four edges of the middle slice between right and left, eight corners and twenty-four other edges. Pick a kind of piece below to see it move.",
  'cuboid355.intro.centres': "One-coloured pieces",
  'cuboid355.intro.slice': "Slice edges",
  'cuboid355.intro.corners': "Corners",
  'cuboid355.intro.edges': "Other edges",
  'cuboid355.notation.title': "How moves are written",
  'cuboid355.notation.text': "`R` and `L` turn the right and the left face a quarter turn, clockwise as you look at the face; a ' turns the other way. The other sides turn by half turns here: `U2`, `D2`, `F2`, `B2`; a quarter turn such as `U` takes the cube out of its shape and is not used in this lesson. With a w, as in `Uw2`, the layer under the face turns with it.\n\nPress each move below to see it played.",
  'move.cuboid355.R': "`R`: the right face a quarter turn, clockwise seen from the right.",
  'move.cuboid355.Ri': "`R'`: the right face the other way.",
  'move.cuboid355.U2': "`U2`: the top layer a half turn.",
  'move.cuboid355.Uw2': "`Uw2`: the top two layers together a half turn.",
  'cuboid355.centres.title': "1. The one-coloured pieces",
  'cuboid355.centres.text': "Goal: the pieces inside every face show the face's colour: nine on the right and on the left, three on each of the other sides. Nothing else has to be kept yet.",
  'cuboid355.centres.beside': "Beside the middle",
  'cuboid355.centres.beside.text': "On the right face the piece just behind the very middle goes to the place just in front of it, the one in front goes to the left face, and a piece from the left face comes to the right: `Uw2 R2 Uw2 Fw2 Uw2 R2 Uw2 Fw2`. Other pieces move too; they are put right later.",
  'cuboid355.slice.title': "2. The middle slice",
  'cuboid355.slice.text': "Goal: the four edges of the middle slice, between the right and the left face, in place. They only ever change places with one another.",
  'cuboid355.slice.two': "Two exchanged",
  'cuboid355.slice.two.text': "The two slice edges at the top have changed places: `U2` turns them back. The insides of the faces keep their colours.",
  'cuboid355.corners.title': "3. The corners",
  'cuboid355.corners.text': "Goal: the eight corners in place. The one-coloured pieces and the slice stay.",
  'cuboid355.edges.title': "4. The other edges",
  'cuboid355.edges.text': "Goal: the whole puzzle. Everything done so far stays.",
  'cuboid355.edges.middle': "Three in the middle",
  'cuboid355.edges.middle.text': "Three edges halfway up go round and nothing else moves: the one at the back right goes to the front right, that one to the front left, that one to the back right: `Uw2 R2 Uw2 F2 Uw2 R2 Uw2 F2`.",
  'cuboid355.edges.swap': "Top and bottom exchanged",
  'cuboid355.edges.swap.text': "The three edges at the top right change places with the three at the bottom right, and halfway up the front right and front left ones change places too: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`. If going round in threes keeps leaving just two edges to exchange, do this once and carry on in threes.",
  'crystal.method': "The corners like a Kilominx, then the edges three at a time",
  'crystal.intro.title': "The pieces of the Pyraminx Crystal",
  'crystal.intro.text': "The Pyraminx Crystal has twelve faces like a Megaminx but no centres: twenty corners (three colours) and thirty edges (two colours), and its turns cut deeper. The corners alone are a Kilominx and are solved the same way; then the edges go round three at a time. Pick a kind of piece below to see it move.",
  'crystal.intro.corners': "Corners",
  'crystal.intro.edges': "Edges",
  'crystal.co.title': "4. White corners turned",
  'crystal.co.text': "Goal: all twenty corners right. The edges are still mixed.",
  'crystal.edges.title': "5. The edges",
  'crystal.edges.text': "Goal: the whole puzzle. Three edges go round at a time and no corner moves.",
  'crystal.edges.right': "Three go round",
  'crystal.edges.right.text': "`DR U DR' U'`: the edge between the front and the red face goes between the red face and the one behind it (`BR`); that one goes between the front and the light blue face (`DL`); that one comes between the front and the red face.",
  'crystal.edges.left': "The other way",
  'crystal.edges.left.text': "`U DR U' DR'` takes the same three edges round the other way.",
  'teraminx.method': "Three pieces at a time: the one-coloured pieces, then the edges, then the corners",
  'teraminx.intro.title': "The pieces of the Teraminx",
  'teraminx.intro.text': "The Teraminx is a Megaminx with two more layers under every face. On each face thirty pieces of the same colour lie round the centre in two rings; each edge is five pieces: a middle piece, an inner piece on each side of it and an outer piece at each end; the corners are as on a Megaminx. As on the Gigaminx the pieces are put right three at a time: the one-coloured pieces first, then the edges, then the corners.",
  'teraminx.intro.centres': "One-coloured pieces",
  'teraminx.intro.edges': "Edge pieces",
  'teraminx.intro.corners': "Corners",
  'teraminx.notation.title': "How moves are written",
  'teraminx.notation.text': "The letters of the Megaminx: `U` the top, `F` the front, `R` and `L` the upper faces beside the front, `DR` and `DL` the ones below them. A letter alone turns the face only; with a w, as in `Uw`, the layer under the face turns with it; `3Uw` turns the face and the two layers under it. A move is a fifth of a turn, clockwise seen from that face; ' the other way; 2 two fifths.",
  'move.teraminx.U': "`U`: the top face alone, a fifth of a turn clockwise seen from above.",
  'move.teraminx.Uw': "`Uw`: the top face together with the layer under it.",
  'move.teraminx.3Uw': "`3Uw`: the top face together with the two layers under it.",
  'move.teraminx.3Uwi': "`3Uw'`: the same three layers the other way.",
  'teraminx.centres.title': "1. The one-coloured pieces",
  'teraminx.centres.text': "Goal: on every face the centre and the thirty pieces round it show one colour. Pieces of one colour and one kind look alike, so each may stand in any such place of its face. Work from the centre outwards, in the order of the cases below: each sequence only disturbs kinds that come after it.",
  'teraminx.centres.cross': "Touching the centre",
  'teraminx.centres.cross.text': "`F 3Uw F' 3Uw'` takes round three of the pieces that touch a centre.",
  'teraminx.centres.points': "Between them",
  'teraminx.centres.points.text': "`F 3DRw F' 3Uw F 3DRw' F' 3Uw'` takes round three of the other pieces of the inner ring, the ones at the corners of the centre.",
  'teraminx.centres.outerCross': "Outer ring, middle of a side",
  'teraminx.centres.outerCross.text': "`F Uw F' Uw'` takes round three of the outer ring's pieces that lie in the middle of a side.",
  'teraminx.centres.between': "Outer ring, beside the middle",
  'teraminx.centres.between.text': "`F 3DRw F' Uw F 3DRw' F' Uw'` takes round three of the outer ring's pieces that lie beside the middle of a side.",
  'teraminx.centres.betweenOther': "On the other side of the middle",
  'teraminx.centres.betweenOther.text': "`F DRw F' 3Uw F DRw' F' 3Uw'` does the same for the pieces on the other side of the middle.",
  'teraminx.centres.outerPoints': "Outer ring, corners",
  'teraminx.centres.outerPoints.text': "`F DRw F' Uw F DRw' F' Uw'` takes round three of the outer ring's corner pieces.",
  'teraminx.edges.title': "2. The edges",
  'teraminx.edges.text': "Goal: every edge whole: its five pieces in the right place and the right way round. The one-coloured pieces stay as they are.",
  'teraminx.edges.middle': "Middle pieces",
  'teraminx.edges.middle.text': "`F U F' U'` takes three middle pieces of edges round.",
  'teraminx.edges.inner': "Inner pieces",
  'teraminx.edges.inner.text': "`F DR F' 3Uw F DR' F' 3Uw'` takes round three of the pieces beside the middle.",
  'teraminx.edges.outer': "Outer pieces",
  'teraminx.edges.outer.text': "`F DR F' Uw F DR' F' Uw'` takes round three of the pieces next to the corners.",
  'square0.method': "Back to a cube, the middle, then the yellow and the white layer",
  'square0.intro.title': "The pieces of the Square-0",
  'square0.intro.text': "The Square-0 is the simplest of the Square puzzles: each layer is four corner blocks, and the middle is two halves. The top and the bottom turn by quarter turns, and `/` turns the right half of the puzzle over. The blocks are not symmetric, so a block that lands in the other layer stands mirrored there, and the cube shape is lost until every block is back in its own layer. Pick a kind of piece below to see it move.",
  'square0.intro.blocks': "Corner blocks",
  'square0.intro.middle': "Middle",
  'square0.notation.title': "How moves are written",
  'square0.notation.text': "`U` turns the top layer a quarter turn, clockwise seen from above; `D` the bottom layer, clockwise seen from below; a ' turns the other way, a 2 makes a half turn. `/` turns the right half of the puzzle over: two top blocks and two bottom blocks change layers, and the right half of the middle turns over with them.\n\nPress each move below to see it played.",
  'move.square0.U': "`U`: the top layer a quarter turn, clockwise seen from above.",
  'move.square0.Ui': "`U'`: the top layer the other way.",
  'move.square0.D': "`D`: the bottom layer a quarter turn, clockwise seen from below.",
  'move.square0.slash': "`/`: the right half turns over; the top and bottom blocks on the right change layers.",
  'square0.split.title': "1. Back to a cube",
  'square0.split.text': "Goal: every block in its own layer, white ones on top and yellow ones at the bottom; the puzzle is a cube again.",
  'square0.split.two': "Two and two",
  'square0.split.two.text': "The two blocks on the right of each layer are in the wrong one: `/` turns them back.",
  'square0.split.one': "One and one",
  'square0.split.one.text': "One white block is at the bottom, front right, and one yellow block on top, front left: `/ U' /`. The first `/` leaves two blocks of each colour in the wrong layer, `U'` brings the two yellow ones on top to the right, and the second `/` turns all four home.",
  'square0.middle.title': "2. The middle",
  'square0.middle.text': "Goal: the middle whole, its right half the right way up. The layers keep their shape.",
  'square0.middle.flip': "Half turned over",
  'square0.middle.flip.text': "The right half of the middle is upside down: `/ U2 / U2 / U2` turns it over and nothing else moves.",
  'square0.bottom.title': "3. The yellow layer",
  'square0.bottom.text': "Goal: the four yellow blocks in place, their side colours agreeing with the middle.",
  'square0.bottom.turn': "The layer turned",
  'square0.bottom.turn.text': "The yellow layer is a quarter turn off: `D` turns it back.",
  'square0.bottom.three': "Three go round",
  'square0.bottom.three.text': "Three yellow blocks go round and nothing else moves: the front right one goes to the front left, the front left one to the back left, the back left one to the front right: `/ D U' / D / D' / U / D' /`.",
  'square0.top.title': "4. The white layer",
  'square0.top.text': "Goal: the whole puzzle.",
  'square0.top.turn': "The layer turned",
  'square0.top.turn.text': "The white layer is a quarter turn off: `U` turns it back.",
  'square0.top.right': "Three go round",
  'square0.top.right.text': "Three white blocks go round and nothing else moves: the back right one goes to the back left, the back left one to the front left, the front left one to the back right: `/ U D' / U / U' / D / U' /`.",
  'square0.top.left': "Another three",
  'square0.top.left.text': "The front right one goes to the back left, the back left one to the back right, the back right one to the front right: `/ U D' / U' / D / D' / D /`.",

  // ---------- Fadi (Mosaic) cube ----------
  'fadi.method': "Corners first, then the middles of the edges, then the wings, three at a time",
  'fadi.intro.title': "The pieces of the Fadi Cube",
  'fadi.intro.text': "The Fadi Cube (also called the Mosaic Cube) looks like a 4x4 but turns round its corners, at two depths. It has eight corners (three colours), twelve middles (two colours; the squares standing on a point in the middle of each edge) and twenty-four wings (two colours; the small triangles beside the corners). A shallow turn spins one corner in its place and takes its three wings round; a deep turn also takes the three middles round it and the three wings beyond them. A corner never leaves its place. Colours are as on a 3x3: white on top, yellow at the bottom, green in front, red on the right. Pick a kind of piece below to see it move.",
  'fadi.intro.corners': "Corners",
  'fadi.intro.middles': "Middles",
  'fadi.intro.wings': "Wings",
  'fadi.notation.title': "How moves are written",
  'fadi.notation.text': "A turn is named by its corner: `UFR` up-front-right. The plain name is the shallow turn: the corner and its three wings, a third of a turn, clockwise as you look at the corner. A w after it makes the deep turn: `UFRw` also takes the three middles round the corner and the three wings beyond them. A ' turns the other way.\n\nPress each move below to see it played.",
  'move.fadi.UFR': "`UFR`: the up-front-right corner turns in its place with its three wings, clockwise seen from the corner.",
  'move.fadi.UFRi': "`UFR'`: the same corner and wings the other way.",
  'move.fadi.UFRw': "`UFRw`: the deep turn: the corner, its three wings, the three middles round it and the three wings beyond them.",
  'move.fadi.UFRwi': "`UFRw'`: the same deep turn the other way.",
  'move.fadi.UBRw': "`UBRw`: the deep turn of the up-back-right corner.",
  'fadi.corners.title': "1. The corners",
  'fadi.corners.text': "Goal: every corner turned so that its colours lie on the right faces. A corner never leaves its place, so one shallow turn of its own puts it right; the wings and the middles are sorted out in the next steps.",
  'fadi.corners.clock': "Turned clockwise",
  'fadi.corners.clock.text': "The up-front-right corner is turned clockwise: `UFR'` turns it back.",
  'fadi.corners.anti': "Turned the other way",
  'fadi.corners.anti.text': "The up-front-right corner is turned anticlockwise: `UFR` turns it back.",
  'fadi.middles.title': "2. The middles",
  'fadi.middles.text': "Goal: every middle in its place, the corners kept. Two deep turns and their undoing take three middles round. The wings go round with them; they are sorted out in the last step.",
  'fadi.middles.right': "Three go round",
  'fadi.middles.right.text': "The top front middle goes to the top right, the top right one to the back right, the back right one to the top front: `UFRw UBRw UFRw' UBRw'`.",
  'fadi.middles.left': "The other way",
  'fadi.middles.left.text': "The top front middle goes to the back right, the back right one to the top right, the top right one to the top front: `UBRw UFRw UBRw' UFRw'`.",
  'fadi.wings.title': "3. The wings",
  'fadi.wings.text': "Goal: the whole puzzle. A shallow turn, the deep turn of the corner next to it and their undoing take three wings round and nothing else. The wings are two families of twelve that never mix: those beside four corners (up-front-right, up-back-left, down-front-left, down-back-right) and those beside the other four.",
  'fadi.wings.right': "Three go round",
  'fadi.wings.right.text': "The wing on the top front edge beside the up-front-right corner goes to the top right edge beside the same corner, the one there goes to the lower half of the back right edge, and that one comes to the top front: `UFR UBRw UFR' UBRw'`.",
  'fadi.wings.left': "The other way",
  'fadi.wings.left.text': "The wing on the top front edge beside the up-front-right corner goes to the lower half of the back right edge, the one there goes to the top right edge beside the same corner, and that one comes to the top front: `UBRw UFR UBRw' UFR'`.",
  'fadi.wings.other': "The other family",
  'fadi.wings.other.text': "The wing on the top front edge beside the up-front-left corner goes to the upper half of the back right edge, the one there goes to the top right edge beside the up-back-right corner, and that one comes to the top front: `UBR UFRw UBR' UFRw'`.",
  'clock.method': "First side, then the back",
  'clock.intro.title': "The parts of the Rubik's Clock",
  'clock.intro.text': "Each side of the clock has nine dials; at its corners sit four pins and four wheels. The wheel at a pin that is up turns that corner's four dials of the side in front together. The corner dials are geared to the ones behind: as a corner in front turns, the corner behind it turns the other way.\n\nMoves are written as the WCA writes them: first the pins that are up (one pin like «UR», two like «U», all four «ALL»), then how many hours and which way: `UR3+` three hours clockwise, `ALL2-` two hours anticlockwise. `y2` turns the clock over; left and right change places.",
  'clock.intro.dials': "Dials",
  'clock.intro.pins': "Pins and wheels",
  'clock.cross.title': "1. The middles of the first side",
  'clock.cross.text': "Goal: the centre and the four edge middles of the front at 12. First bring the middles to the same hour, then turn all nine to 12 together with «ALL».",
  'clock.cross.top': "The top middle is off",
  'clock.cross.top.text': "The top middle shows 1, the other four middles show 11: `D2+` brings the lower ones to 1 as well, `ALL1-` turns them all to 12.",
  'clock.corners.title': "2. The corners of the first side",
  'clock.corners.text': "Goal: all nine dials in front at 12, the middles kept. A corner is set by bringing the other eight dials to its hour and turning all nine back together. The corners behind are geared to these, so they come right too.",
  'clock.corners.right': "Top right corner",
  'clock.corners.right.text': "The top right corner shows 2: `DL2-` `D2+` `L2+` bring the other eight dials to 2 as well, `ALL2-` turns all nine to 12.",
  'clock.corners.left': "Top left corner",
  'clock.corners.left.text': "The top left corner shows 11: `DR1+` `R1-` `D1-` bring the other eight to 11 as well, `ALL1+` turns all nine to 12.",
  'clock.back.title': "3. The back",
  'clock.back.text': "Goal: the whole clock. Turn the clock over with `y2`; the back's middles are set as the first side's were. The first side's corners turn with the back's and reach 12 with them; at the end `y2` brings the first side to the front again.",
  'clock.back.all': "The back all alike",
  'clock.back.all.text': "The nine dials behind show 3, the corners in front show 9: `y2` turns the clock over, `ALL3-` brings all nine to 12 (the corners in front turn with them), `y2` brings the first side to the front.",
  'clock.back.plus': "A plus on the back",
  'clock.back.plus.text': "The four edge middles behind show 1, the centre 2: after `y2`, `U1-` `R1-` `D1-` `L1-` bring all nine dials to 10, `ALL2+` turns them to 12, `y2` brings the first side to the front.",
  // ---------- Pyraminx Duo, Master Skewb, Rex ----------
  'pyraminxduo.method': "Corners first, then the centres in pairs",
  'pyraminxduo.intro.title': "The pieces of the Pyraminx Duo",
  'pyraminxduo.intro.text': "The Pyraminx Duo turns round its four corners. It has eight pieces: four corners (three colours) and a centre in the middle of each face (one colour). A turn spins a corner in its place and takes the three centres beside it a third of a turn; the fourth centre and the other corners stay. A corner never leaves its place.",
  'pyraminxduo.intro.corners': "Corners",
  'pyraminxduo.intro.centres': "Centres",
  'pyraminxduo.notation.title': "How moves are written",
  'pyraminxduo.notation.text': "A turn is named by the letter of its corner: `U` the top, `L` the left, `R` the right, `B` the back corner. It turns that corner and the three centres beside it a third of a turn, clockwise as you look at the corner. A ' turns the other way. Press each move below to see it played.",
  'move.pyraminxduo.U': "`U`: the top corner and the three centres beside it turn, clockwise seen from the corner.",
  'move.pyraminxduo.Ui': "`U'`: the same corner and centres the other way.",
  'move.pyraminxduo.L': "`L`: the left corner and its three centres.",
  'move.pyraminxduo.R': "`R`: the right corner and its three centres.",
  'move.pyraminxduo.B': "`B`: the back corner and its three centres.",
  'pyraminxduo.corners.title': "1. The corners",
  'pyraminxduo.corners.text': "Goal: every corner turned so that its colours lie on the right faces. A corner never leaves its place, so one turn of its own puts it right; the centres come in the next step.",
  'pyraminxduo.corners.clock': "Turned clockwise",
  'pyraminxduo.corners.clock.text': "The top corner is turned clockwise: `U'` turns it back.",
  'pyraminxduo.corners.anti': "Turned the other way",
  'pyraminxduo.corners.anti.text': "The top corner is turned anticlockwise: `U` turns it back.",
  'pyraminxduo.centres.title': "2. The centres",
  'pyraminxduo.centres.text': "Goal: the whole puzzle. One corner, the next, both back: the four centres change places in two pairs; the corners turn on the way and come back.",
  'pyraminxduo.centres.right': "Two pairs",
  'pyraminxduo.centres.right.text': "The four centres change places in two pairs: `U L U' L'`.",
  'pyraminxduo.centres.left': "The other pairs",
  'pyraminxduo.centres.left.text': "Here other pairs have changed places: `U R U' R'`. The third possibility is solved by `U B U' B'`.",
  'masterskewb.notation.title': "How moves are written",
  'masterskewb.notation.text': "A turn is named by its corner: `UFR` up-front-right, `UBR` up-back-right, `DFL` down-front-left. All eight corners turn. A turn takes the pieces round that corner a third of a turn, clockwise as you look at the corner; a ' turns the other way. «(…)x2» plays what is in the brackets twice. Press each move below to see it played.",
  'move.masterskewb.UFR': "`UFR`: the pieces round the up-front-right corner turn, clockwise seen from the corner.",
  'move.masterskewb.UFRi': "`UFR'`: the same pieces the other way.",
  'move.masterskewb.UBR': "`UBR`: round the up-back-right corner.",
  'move.masterskewb.DFL': "`DFL`: round the down-front-left corner.",
  'masterskewb.places.title': "1. The corner groups",
  'masterskewb.places.text': "The eight corners form two groups of four; corners of one group never share an edge, they always stand diagonally. In each group count the corners standing in their own places (twisted or not). If all four do, or none does, that group is ready. If only one does, turn the corner straight across the puzzle from it once, one way or the other: all four of the group come home. The later steps keep this order; without it the last step may never finish.",
  'masterskewb.places.clock': "Clockwise",
  'masterskewb.places.clock.text': "Only the down-back-left corner of its group is in its place; turn the corner across from it: `UFR`.",
  'masterskewb.places.anti': "The other way",
  'masterskewb.places.anti.text': "The same, the other way: `UFR'`.",
  'masterskewb.edges.title': "2. The edges",
  'masterskewb.edges.text': "Goal: the twelve edges in their places, colours on the right faces. The edges' places are easy to see; the other pieces come in the next steps. A pair of corners turned to and fro once moves edges.",
  'masterskewb.edges.one': "Once",
  'masterskewb.edges.one.text': "The edges are mixed by one pair of corners: `UFR UBR UFR' UBR'` takes them home.",
  'masterskewb.edges.two': "Twice",
  'masterskewb.edges.two.text': "The same pair twice: `(UFR UBR UFR' UBR')x2`.",
  'masterskewb.intro.edges': "Edges",
  'masterskewb.intro.centres': "Centres",
  'masterskewb.centres.title': "3. The centres",
  'rex.notation.title': "How moves are written",
  'rex.notation.text': "A turn is named by its corner: `UFR` up-front-right, `UBR` up-back-right, `DFL` down-front-left. All eight corners turn. A turn takes the pieces round that corner a third of a turn, clockwise as you look at the corner; a ' turns the other way. «(…)x2» plays what is in the brackets twice. Press each move below to see it played.",
  'move.rex.UFR': "`UFR`: the pieces round the up-front-right corner turn, clockwise seen from the corner.",
  'move.rex.UFRi': "`UFR'`: the same pieces the other way.",
  'move.rex.UBR': "`UBR`: round the up-back-right corner.",
  'move.rex.DFL': "`DFL`: round the down-front-left corner.",
  'rex.edges.title': "1. The edges",
  'rex.edges.text': "Goal: the twelve edges in their places, colours on the right faces. The edges have two colours, so they are the easiest to place; the other pieces come in the next steps. A pair of corners turned to and fro once moves edges.",
  'rex.edges.one': "Once",
  'rex.edges.one.text': "The edges are mixed by one pair of corners: `UFR UBR UFR' UBR'` takes them home.",
  'rex.edges.two': "Twice",
  'rex.edges.two.text': "The same pair twice: `(UFR UBR UFR' UBR')x2`.",
  'rex.intro.edges': "Edges",
  'rex.intro.centres': "Centres",
  'rex.centres.title': "2. The centres",
  'masterskewb.method': "Corner groups, edges, centres, wings, corners",
  'masterskewb.intro.title': "The pieces of the Master Skewb",
  'masterskewb.intro.text': "The Master Skewb turns round its eight corners like a Skewb, but each face is cut into more pieces: eight corners (three colours), twelve edges (two colours), a centre in the middle of each face and four wings round it (one colour). No turn leaves the rest alone, so the pieces are solved kind by kind, with turns that leave the kinds already done as they were.",
  'masterskewb.intro.corners': "Corners",
  'masterskewb.intro.wings': "Wings",
  'masterskewb.centres.text': "Goal: the six centres in their places as well, the edges kept. A pair of corners turned to and fro three times brings the edges back and moves centres and wings.",
  'masterskewb.centres.three': "Three times",
  'masterskewb.centres.three.text': "The pair three times, the edges stay: `(UFR UBR UFR' UBR')x3`.",
  'masterskewb.centres.far': "With far corners",
  'masterskewb.centres.far.text': "Two corners that do not touch, twice: `(UFR DFL UFR' DFL')x2`; the edges stay.",
  'masterskewb.wings.title': "4. The wings",
  'masterskewb.wings.text': "Goal: the twenty-four wings in their places as well, edges and centres kept. One pair played against another moves only wings and corners; the corners come last.",
  'masterskewb.wings.right': "One way",
  'masterskewb.wings.right.text': "Wings go round: `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'masterskewb.wings.left': "The other way",
  'masterskewb.wings.left.text': "The other way: `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  'masterskewb.corners.title': "5. The corners",
  'masterskewb.corners.text': "Goal: the whole puzzle. The same play against a pair, with its last turn on a far corner, moves only corners. It usually takes three to five plays: between them, hold the puzzle with another corner in front and try one of the two sequences.",
  'masterskewb.corners.right': "One way",
  'masterskewb.corners.right.text': "Four corners change places two and two: `UFR DFL' UFR' DFL UBL DFL' UFR DFL UFR' UBL'`.",
  'masterskewb.corners.left': "The other way",
  'masterskewb.corners.left.text': "The other way: `UFR DFL' UFR' DFL UBL' DFL' UFR DFL UFR' UBL`.",
  'rex.method': "Edges, centres, petals",
  'rex.intro.title': "The pieces of the Rex Cube",
  'rex.intro.text': "The Rex Cube turns round its eight corners; its cuts are not flat but draw arcs across the faces. It has forty-two pieces: a centre in the middle of each face, four petals round it (one colour) and twelve edges (two colours). A corner has no piece of its own; a turn takes the three centres, nine petals and three edges round the corner. The pieces are solved kind by kind.",
  'rex.intro.petals': "Petals",
  'rex.centres.text': "Goal: the six centres in their places as well, the edges kept. Two corners turned to and fro twice leave the edges and move centres and petals.",
  'rex.centres.far': "With far corners",
  'rex.centres.far.text': "Two corners that do not touch, twice: `(UFR DFL UFR' DFL')x2`; the edges stay.",
  'rex.centres.other': "Another pair",
  'rex.centres.other.text': "Up-front-right and up-back-left twice: `(UFR UBL UFR' UBL')x2`.",
  'rex.petals.title': "3. The petals",
  'rex.petals.text': "Goal: the whole puzzle. One pair played against another moves only petals.",
  'rex.petals.right': "One way",
  'rex.petals.right.text': "Petals go round: `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'rex.petals.left': "The other way",
  'rex.petals.left.text': "The other way: `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  // ---------- Bicube ----------
  'bicube.method': "Only the faces that can turn, step by step back",
  'bicube.intro.title': "The pieces of the Bicube",
  'bicube.intro.text': "The Bicube is a 3x3 whose pieces are glued into blocks: seven corners each to an edge, four edges each to a centre, and one edge to two centres. The one piece left alone is a corner. A face turns only when no block lies across its cut, so in any position only a few faces can turn.",
  'bicube.intro.blocks': "Blocks",
  'bicube.intro.free': "The free corner",
  'bicube.notation.title': "How moves are written",
  'bicube.notation.text': "Moves are written as on a 3x3: `U` top, `R` right, `F` front, «D» bottom, «L» left, «B» back layer; «'» the other way, «2» a half turn. On the solved cube only the top, right and front turn; the others are locked because a block lies across their cut.",
  'move.bicube.U': "`U`: the top layer, clockwise seen from above.",
  'move.bicube.Ui': "`U'`: the top layer the other way.",
  'move.bicube.R': "`R`: the right layer, clockwise seen from the right.",
  'move.bicube.F': "`F`: the front layer, clockwise seen from the front.",
  'bicube.solve.title': "1. The whole cube",
  'bicube.solve.text': "Goal: the whole cube. Because of the blocks, short algorithms cannot be played in most positions; the app finds the shortest way among the faces that can turn at each moment. Undoing short scrambles by hand teaches which face opens when.",
  'bicube.solve.two': "Two moves",
  'bicube.solve.two.text': "Scrambled by two moves: `R U` brings it back.",
  'bicube.solve.three': "Three moves",
  'bicube.solve.three.text': "Scrambled by three moves: «R F' U'» brings it back; after each move, look at which faces have opened.",
};
