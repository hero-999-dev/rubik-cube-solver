// Les leçons des casse-têtes twisty en français (clés : core/lessons/twisty.js ; format : core/lessons/words.js).
export default {
  // ---------- Pyraminx ----------
  'pyraminx.method': 'Méthode débutant : pointes, centres, arêtes jaunes, les trois dernières arêtes',
  'pyraminx.intro.title': 'Les pièces du Pyraminx',
  'pyraminx.intro.text': `Le Pyraminx est une pyramide à quatre faces : ici vert devant, bleu à droite, rouge à gauche et jaune en bas. Choisissez une sorte de pièce ci-dessous et regardez les mouvements : les pièces de cette sorte gardent leurs couleurs, les autres sont grises.

- Pointes (4) : les petits sommets. Chacune tourne seule et ne quitte jamais son coin.
- Centres (4) : les pièces à trois couleurs juste sous chaque pointe. Elles restent aussi à leur coin ; elles ne font qu'y tourner.
- Arêtes (6) : deux couleurs chacune, entre deux coins. Ce sont les pièces qui se déplacent vraiment.

Le plan : tourner les pointes pour les assortir, aligner les centres autour de la face jaune, placer les trois arêtes jaunes, puis résoudre les trois dernières arêtes en haut.`,
  'pyraminx.intro.tips': 'Pointes',
  'pyraminx.intro.axials': 'Centres',
  'pyraminx.intro.edges': 'Arêtes',
  'pyraminx.notation.title': 'Comment on écrit les mouvements',
  'pyraminx.notation.text': `Tenez le Pyraminx face jaune en bas et une face vers vous. Chaque coin a une lettre : \`U\` le haut, \`L\` la gauche, \`R\` la droite, \`B\` l'arrière.

- Une majuscule tourne ce coin sur deux couches (la pointe, et le centre avec les arêtes autour) d'un tiers de tour, dans le sens horaire en regardant le coin de l'extérieur.
- Une minuscule tourne seulement la pointe : \`u\`, \`l\`, \`r\`, \`b\`.
- Un ' tourne dans l'autre sens : \`U'\`.

Appuyez sur chaque mouvement ci-dessous pour le voir.`,
  'move.pyraminx.U': '`U` : le coin du haut avec ses deux couches, dans le sens horaire vu d’en haut. Les trois arêtes du haut tournent vers la droite.',
  'move.pyraminx.Ui': "`U'` : la même partie du haut dans l'autre sens. `U` puis `U'` ramènent tout à l'état de départ.",
  'move.pyraminx.u': '`u` : seulement la pointe du haut, dans le sens horaire. Rien d’autre ne bouge : on peut donc corriger les pointes quand on veut.',
  'move.pyraminx.L': '`L` : le coin gauche avec ses deux couches, dans le sens horaire en regardant ce coin.',
  'move.pyraminx.R': '`R` : le coin droit avec ses deux couches, dans le sens horaire en regardant ce coin.',
  'move.pyraminx.B': '`B` : le coin arrière avec ses deux couches, dans le sens horaire vu de derrière.',

  'pyraminx.tips.title': '1. Les pointes',
  'pyraminx.tips.text': `But : chaque pointe montre les mêmes couleurs que le centre juste en dessous.

Regardez un coin : le centre sous la pointe a trois couleurs. Tournez la pointe (\`u\`, \`l\`, \`r\` ou \`b\`, ou les mêmes avec ') jusqu'à ce que ses couleurs prolongent celles du centre. Une pointe n'a jamais besoin de plus d'un mouvement, dans un sens ou dans l'autre.

C'est l'étape la plus facile, et elle n'est jamais défaite ensuite : les grands mouvements emportent la pointe et le centre ensemble.`,
  'pyraminx.tips.one': 'Pointe du haut',
  'pyraminx.tips.one.text': 'La pointe du haut est tournée par rapport à son centre : `u` la remet.',
  'pyraminx.tips.back': 'Pointe arrière',
  'pyraminx.tips.back.text': "La pointe arrière est décalée : `b'` la tourne dans le sens anti-horaire pour l'assortir à son centre.",
  'pyraminx.tips.all': 'Les quatre',
  'pyraminx.tips.all.text': "Les quatre pointes sont décalées. Faites-les l'une après l'autre : `u`, `l'`, `r` et `b`.",

  'pyraminx.centres.title': '2. Les centres autour de la face jaune',
  'pyraminx.centres.text': `But : les trois centres qui touchent la face jaune (gauche, droite et arrière) montrent tous le jaune vers le bas, et leurs autres couleurs s'accordent entre elles.

Chaque centre ne peut être que dans trois positions. Tournez \`L\`, \`R\` ou \`B\` jusqu'à ce que le jaune de ce centre regarde vers le bas. Les pointes tournent avec eux et restent assorties. Le coin du haut ne compte pas encore.

Regardez par en dessous : la face jaune montre maintenant un triangle jaune au milieu de chaque coin, et chaque face latérale a la même couleur sur ses deux centres du bas.`,
  'pyraminx.centres.one': 'Un centre décalé',
  'pyraminx.centres.one.text': 'Seul le centre gauche est mal tourné : `L` le met en place, avec sa pointe.',
  'pyraminx.centres.two': 'Deux centres décalés',
  'pyraminx.centres.two.text': "Les centres droit et arrière sont mal tournés : `R'` puis `B`, un à la fois.",

  'pyraminx.layer.title': '3. Les arêtes jaunes',
  'pyraminx.layer.text': `But : toute la face jaune, et sur chaque côté la rangée du bas d'une seule couleur. C'est la première couche.

Trouvez une arête avec du jaune. Son autre couleur indique où elle va : sur le côté dont les centres montrent cette couleur. Tournez \`U\` jusqu'à ce que l'arête soit en haut de ce côté, puis regardez où est son jaune et utilisez le cas qui convient. Les cas montrés ramènent à sa place l'arête avant (vert et jaune) ; pour les autres arêtes, tenez le casse-tête avec ce côté devant.

Une arête déjà en bas mais mal placée : sortez-la avec l'un des cas et remettez-la.`,
  'pyraminx.layer.left': 'En haut, jaune à gauche',
  'pyraminx.layer.left.text': "L'arête est en haut à gauche de l'avant, vert devant, jaune sur la face gauche : `R U' R'`.",
  'pyraminx.layer.right': 'En haut, jaune à droite',
  'pyraminx.layer.right.text': "L'arête est en haut à droite de l'avant, vert devant, jaune sur la face droite : `L' U L`.",
  'pyraminx.layer.front': 'En haut, jaune devant',
  'pyraminx.layer.front.text': "L'arête est en haut à droite avec le jaune devant : `U R U' R'`.",

  'pyraminx.last.title': '4. Les trois dernières arêtes',
  'pyraminx.last.text': `But : le casse-tête résolu.

Il ne reste que la partie du haut : son centre et les trois arêtes du haut. Tournez d'abord \`U\` jusqu'à ce que le centre du haut soit assorti aux faces (le cas « Haut tourné »). Puis regardez les arêtes du haut des faces latérales :

- chaque face montre en haut la couleur de la face à sa droite : les arêtes tournent dans un sens ;
- chaque face montre la couleur de la face à sa gauche : elles tournent dans l'autre sens ;
- les arêtes sont à leur place mais deux sont retournées : le cas des arêtes retournées.

Si deux arêtes sont retournées et aussi déplacées, faites d'abord l'un des cycles, puis regardez à nouveau.`,
  'pyraminx.last.right': 'Cycle, couleur de droite',
  'pyraminx.last.right.text': "Chaque côté montre sur son arête du haut la couleur de la face à sa droite : `R U R' U R U R'`.",
  'pyraminx.last.left': 'Cycle, couleur de gauche',
  'pyraminx.last.left.text': "Chaque côté montre sur son arête du haut la couleur de la face à sa gauche : `R' U' R U' R' U' R`.",
  'pyraminx.last.flip': 'Deux arêtes retournées',
  'pyraminx.last.flip.text': "Les deux arêtes du haut à l'avant sont en place mais à l'envers : `R' L R L' U L' U' L`.",
  'pyraminx.last.turn': 'Haut tourné',
  'pyraminx.last.turn.text': 'Le centre du haut et ses arêtes sont décalés d’un tiers : `U` réaligne le haut.',

  // ---------- Skewb ----------
  'skewb.method': 'Méthode débutant : la face jaune, les centres, les coins',
  'skewb.intro.title': 'Les pièces du Skewb',
  'skewb.intro.text': `Le Skewb ressemble à un cube, mais il tourne autour de ses coins : chaque mouvement déplace une moitié du casse-tête, coupée en diagonale. Choisissez une sorte de pièce ci-dessous pour la voir bouger.

- Coins (8) : trois couleurs chacun.
- Centres (6) : le carré au milieu de chaque face, d'une couleur. Eux aussi se déplacent, contrairement au 3x3.

Couleurs : blanc en haut, jaune en bas, vert devant, rouge à droite. Le plan : d'abord la face jaune (son centre et ses quatre coins), puis les cinq autres centres, enfin les coins du haut.`,
  'skewb.intro.corners': 'Coins',
  'skewb.intro.centres': 'Centres',
  'skewb.notation.title': 'Comment on écrit les mouvements',
  'skewb.notation.text': `Un mouvement porte le nom du coin autour duquel il tourne : \`UFR\` est le coin haut-avant-droite, \`DBL\` bas-arrière-gauche, et ainsi de suite. Le mouvement tourne la moitié du casse-tête autour de ce coin d'un tiers de tour, dans le sens horaire en regardant le coin bien en face. Un ' tourne dans l'autre sens.

D'autres guides donnent une seule lettre à quatre des coins (R, U, L, B) ; ici chaque coin garde son nom complet, pour qu'un mouvement dise toujours exactement quel coin tenir.

Appuyez sur chaque mouvement ci-dessous pour le voir.`,
  'move.skewb.UFR': '`UFR` : la moitié autour du coin haut-avant-droite, dans le sens horaire vue depuis ce coin. Les trois faces du coin passent l’une dans l’autre.',
  'move.skewb.UFRi': "`UFR'` : la même moitié dans l'autre sens. `UFR` puis `UFR'` ramènent le casse-tête à son état de départ.",
  'move.skewb.UBL': '`UBL` : la moitié autour du coin haut-arrière-gauche.',
  'move.skewb.DFR': '`DFR` : la moitié autour du coin bas-avant-droite ; elle déplace une partie de la face jaune.',

  'skewb.layer.title': '1. La face jaune',
  'skewb.layer.text': `But : la face jaune complète (son centre et ses quatre coins), et les couleurs latérales de chaque coin assorties aux centres voisins.

Commencez avec le centre jaune en bas. Un coin jaune va entre les deux centres de ses autres couleurs. La plupart des coins se placent en un ou deux mouvements : amenez le coin au-dessus de sa place, puis descendez-le. Surveillez les autres coins jaunes : un mouvement qui en soulève un doit être défait.

Les cas montrent le dernier coin (rouge-jaune-vert, devant à droite en bas).`,
  'skewb.layer.left': 'En haut, devant à gauche',
  'skewb.layer.left.text': "Le coin est en haut devant à gauche, jaune vers la gauche : `UFR'` le descend à sa place.",
  'skewb.layer.back': 'En haut, derrière à droite',
  'skewb.layer.back.text': 'Le coin est en haut derrière à droite, jaune vers l’arrière : `UFR` le descend.',
  'skewb.layer.twisted': 'En place, mal orienté',
  'skewb.layer.twisted.text': "Le coin est à sa place, jaune devant : `UFL UFR UFL' UFR'` le remet dans le bon sens.",
  'skewb.layer.up': 'En haut, jaune dessus',
  'skewb.layer.up.text': "Le coin est en haut derrière à droite avec le jaune dessus : `UFR' UFL UFR' UFL'`.",

  'skewb.centres.title': '2. Les centres',
  'skewb.centres.text': `But : les six centres en place, la face jaune toujours complète.

Gardez le jaune en bas. Les quatre centres latéraux et celui du haut peuvent être mélangés ; les coins ne comptent pas dans cette étape. L'outil est le sledgehammer \`UFR' UFL UFR UFL'\` et son miroir : deux d'entre eux, depuis deux côtés, font tourner trois centres et laissent la face jaune comme elle était.

Trouvez trois centres qui tournent entre eux (chacun à la place du suivant) et utilisez un cas. Si deux paires sont échangées, utilisez le dernier cas.`,
  'skewb.centres.right': 'Haut, avant et arrière',
  'skewb.centres.right.text': "Le bleu est en haut, le blanc devant, le vert derrière : `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'skewb.centres.left': 'Dans l’autre sens',
  'skewb.centres.left.text': "Le bleu devant, le blanc derrière, le vert en haut : `UFR' UFL UFR UFL' UBL' UBR UBL UBR'`.",
  'skewb.centres.pairs': 'Deux paires échangées',
  'skewb.centres.pairs.text': "Avant et arrière échangés, gauche et droite échangés : `(UBL UBR UFL' UFR')x2 UFL UFR UBR UFL UBR' UFL' UBR' UFR'`.",

  'skewb.corners.title': '3. Les coins du haut',
  'skewb.corners.text': `But : le casse-tête résolu.

Il ne reste que les quatre coins du haut. Avec la face jaune et les centres en place, ils sont toujours à la bonne place ; ils peuvent seulement être mal orientés (blanc pas en haut). Le sledgehammer fait deux fois, \`(UFR' UFL UFR UFL')x2\`, oriente les quatre coins du haut et rien d'autre.

Regardez où pointent les autocollants blancs des coins du haut et choisissez le cas. Si le vôtre n'est pas montré, faites une fois le premier cas et regardez à nouveau.`,
  'skewb.corners.four': 'Quatre mal orientés',
  'skewb.corners.four.text': "Aucun coin du haut ne montre le blanc dessus, comme sur l'image : `(UFR' UFL UFR UFL')x2`.",
  'skewb.corners.other': 'Quatre, dans l’autre sens',
  'skewb.corners.other.text': "Les quatre sont tournés dans l'autre sens : `(UFL UFR' UFL' UFR)x2`.",
  'skewb.corners.two': 'Deux mal orientés',
  'skewb.corners.two.text': "Seuls deux coins opposés (devant à droite et derrière à gauche) sont mal orientés : deux doubles sledgehammers, `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",

  // ---------- Skewb Diamond ----------
  'diamond.method': 'Méthode débutant : trois coins, les trois autres, puis les triangles libres',
  'diamond.intro.title': 'Les pièces du Skewb Diamond',
  'diamond.intro.text': `Le Skewb Diamond est un octaèdre : huit faces triangulaires, chacune de sa couleur. Il tourne comme un Skewb : la moitié du casse-tête tourne d'un tiers de tour autour du milieu d'une face.

Cette méthode ne tourne que quatre faces : orange (haut, avant, gauche), rouge (haut, arrière, droite), verte (bas, avant, droite) et jaune (bas, arrière, gauche). Aucune paire d'entre elles ne partage une arête.

- Coins (6) : les pointes, quatre couleurs chacun. Ils doivent aller à leur place et se tenir dans le bon sens.
- Triangles fixes (4) : les milieux des quatre faces que l'on tourne. Ils ne font que pivoter sur place, ils ne partent donc jamais : ils montrent où va chaque couleur.
- Triangles libres (4) : les milieux des quatre autres faces (blanche, violette, bleue et rose). Ils voyagent de face en face.

Le plan : les coins du haut, de gauche et de l'arrière ; puis ceux de l'avant, de droite et du bas ; puis les quatre triangles libres.`,
  'diamond.intro.corners': 'Coins',
  'diamond.intro.fixed': 'Triangles fixes',
  'diamond.intro.free': 'Triangles libres',
  'diamond.notation.title': 'Comment on écrit les mouvements',
  'diamond.notation.text': `Un mouvement porte le nom de la face autour de laquelle il tourne : \`UBR\` est la face rouge haut-arrière-droite, \`DFR\` la face verte bas-avant-droite. La moitié du casse-tête autour de cette face tourne d'un tiers de tour, dans le sens horaire quand on regarde la face en face. Un ' tourne dans l'autre sens.

Cette leçon ne tourne que quatre faces : \`UFL\` (orange), \`UBR\` (rouge), \`DFR\` (verte) et \`DBL\` (jaune). Appuyez sur chaque mouvement ci-dessous pour le voir.`,
  'move.diamond.UBR': "`UBR` : la moitié autour de la face rouge (haut, arrière, droite), sens horaire vu depuis cette face.",
  'move.diamond.UBRi': "`UBR'` : la même moitié dans l'autre sens.",
  'move.diamond.UFL': '`UFL` : la moitié autour de la face orange (haut, avant, gauche).',
  'move.diamond.DFR': '`DFR` : la moitié autour de la face verte (bas, avant, droite).',
  'move.diamond.DBL': '`DBL` : la moitié autour de la face jaune (bas, arrière, gauche).',

  'diamond.top.title': "1. Les coins du haut, de gauche et de l'arrière",
  'diamond.top.text': `But : les trois coins autour de la face violette (les pointes du haut, de gauche et de l'arrière) à leur place et dans le bon sens. Un coin est bon quand chacune de ses quatre couleurs est sur la face de cette couleur ; les triangles fixes montrent où va chaque couleur.

Remplissez une place à la fois. Tenez le casse-tête de sorte que la place à remplir soit la pointe du haut : tourner tout le casse-tête autour de la face verte y amène la pointe de gauche ou de l'arrière. Cherchez le coin parmi ceux de l'avant, de droite et du bas, et amenez-le à la pointe du bas avec \`DFR\`. Trois mouvements le montent ; lesquels dépend de son orientation : \`UBR' DFR' UBR\` ou \`UFL DFR UFL'\`. S'il arrive à l'envers, \`UBR' DBL DFR' UBR UFL'\` le retourne sur place. Si le coin voulu est à une mauvaise place du haut, montez d'abord n'importe quel coin du bas à cet endroit pour l'en chasser.

Les coins de l'avant, de droite et du bas et les triangles libres peuvent se mélanger : ils viennent ensuite.`,
  'diamond.top.right': 'Rouge sur jaune',
  'diamond.top.right.text': "Le coin est à la pointe du bas, son autocollant rouge (la couleur de la face de droite) sur la face jaune : `UBR' DFR' UBR`.",
  'diamond.top.left': 'Rouge sur vert',
  'diamond.top.left.text': "Même place, son autocollant rouge sur la face verte : `UFL DFR UFL'`.",
  'diamond.top.turn': 'À la pointe de droite',
  'diamond.top.turn.text': "Le coin est à la pointe de droite : `DFR` l'amène à la pointe du bas, puis `UBR' DFR' UBR`.",
  'diamond.top.flip': "À l'envers",
  'diamond.top.flip.text': "Le coin est à la pointe du haut, mais à l'envers : `UBR' DBL DFR' UBR UFL'`.",

  'diamond.bottom.title': "2. Les coins de l'avant, de droite et du bas",
  'diamond.bottom.text': `But : les six coins à leur place et dans le bon sens.

Les trois coins restants sont tous autour de la face verte, donc \`DFR\` les déplace sans toucher les autres. Tournez-la jusqu'à ce qu'ils soient à leur place. Alors aucun ou deux d'entre eux sont à l'envers, jamais un seul. \`DFR UFL' DBL UBR DBL' UFL\` retourne le coin de l'avant et celui de droite et garde les autres coins : tenez le casse-tête de sorte que les deux à retourner soient devant et à droite (tournez-le autour de la face verte).`,
  'diamond.bottom.turn': 'Un mouvement',
  'diamond.bottom.turn.text': 'Les trois coins tournent : `DFR`.',
  'diamond.bottom.back': "Dans l'autre sens",
  'diamond.bottom.back.text': "Ils tournent dans l'autre sens : `DFR'`.",
  'diamond.bottom.twist': "Deux à l'envers",
  'diamond.bottom.twist.text': "Tous en place, le coin de l'avant et celui de droite à l'envers : `DFR UFL' DBL UBR DBL' UFL`.",

  'diamond.centres.title': '3. Les triangles libres',
  'diamond.centres.text': `But : le casse-tête résolu.

Il ne reste que les quatre triangles libres (blanc, violet, bleu et rose) ; les séquences ci-dessous ne déplacent rien d'autre. Si l'un d'eux est déjà sur sa face, tenez le casse-tête pour qu'il soit en haut-arrière-gauche (en face de la face verte, en tournant toujours les mêmes quatre faces). \`(UFL UBR' UFL' UBR')x2\` fait tourner les trois autres dans un sens, \`(UBR UFL UBR UFL')x2\` dans l'autre.

Si aucun n'est sur sa face, ils sont échangés en deux paires : tenez le casse-tête de sorte que les triangles haut-arrière-gauche et haut-avant-droite forment une paire et utilisez \`UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'\`.`,
  'diamond.centres.anti': 'Trois tournent',
  'diamond.centres.anti.text': "Le violet est bon ; le blanc, le bleu et le rose tournent : `(UFL UBR' UFL' UBR')x2`.",
  'diamond.centres.clock': "Dans l'autre sens",
  'diamond.centres.clock.text': "Le violet est bon ; les trois autres tournent dans l'autre sens : `(UBR UFL UBR UFL')x2`.",
  'diamond.centres.swap': 'Deux paires',
  'diamond.centres.swap.text': "Aucun n'est bon : le violet et le blanc sont échangés, le bleu et le rose aussi : `UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'`.",

  // ---------- Dino ----------
  'dino.method': 'Méthode débutant : trois arêtes autour d\'un coin, les six voisines, les trois dernières',
  'dino.intro.title': 'Les pièces du Dino cube',
  'dino.intro.text': `Le Dino cube n'a que des arêtes : douze pièces de deux couleurs chacune. Un mouvement fait tourner un coin et les trois arêtes qui l'entourent d'un tiers de tour. Les couleurs sont celles d'un 3x3 : blanc en haut, jaune en bas, vert devant, rouge à droite.

Comme il n'y a pas de centres, ce sont les arêtes qui décident où va chaque couleur. Une arête ne peut jamais être retournée à sa propre place : une arête qui semble retournée est à une mauvaise place.

Le plan : les trois arêtes autour du coin bas-arrière-gauche, les six arêtes voisines, puis les trois dernières autour du coin haut-avant-droite.`,
  'dino.intro.first': 'Les trois premières',
  'dino.intro.middle': 'Les six du milieu',
  'dino.intro.last': 'Les trois dernières',
  'dino.notation.title': 'Comment on écrit les mouvements',
  'dino.notation.text': `Un mouvement porte le nom de son coin : \`UFR\` haut-avant-droite, \`DFR\` bas-avant-droite. Il fait tourner les trois arêtes autour de ce coin d'un tiers de tour, dans le sens horaire quand on regarde le coin. Un ' tourne dans l'autre sens.

Appuyez sur chaque mouvement ci-dessous pour le voir.`,
  'move.dino.UFR': '`UFR` : les trois arêtes autour du coin haut-avant-droite tournent, sens horaire vu depuis le coin.',
  'move.dino.UFRi': "`UFR'` : les mêmes trois arêtes dans l'autre sens.",
  'move.dino.UFL': '`UFL` : les trois arêtes autour du coin haut-avant-gauche.',
  'move.dino.UBL': '`UBL` : les trois arêtes autour du coin haut-arrière-gauche.',
  'move.dino.DFR': '`DFR` : les trois arêtes autour du coin bas-avant-droite.',

  'dino.first.title': "1. Trois arêtes autour d'un coin",
  'dino.first.text': `But : les trois arêtes autour du coin bas-arrière-gauche : jaune-bleu (bas arrière), jaune-orange (bas gauche) et bleu-orange (arrière gauche).

Elles se placent à l'œil, une par une, avec des mouvements de coins qui ne touchent pas celles déjà placées. Vérifiez que le jaune, le bleu et l'orange se suivent autour de ce coin dans le même ordre que sur un cube résolu ; dans l'ordre miroir, les dernières arêtes ne rentreront pas.

Les cas montrent la dernière des trois, bleu-orange.`,
  'dino.first.back': 'En haut derrière',
  'dino.first.back.text': "Bleu-orange est en haut derrière, bleu vers le haut : `UBL'`.",
  'dino.first.left': 'En haut à gauche',
  'dino.first.left.text': 'Elle est en haut à gauche, orange vers le haut : `UBL`.',
  'dino.first.far': 'Devant à gauche',
  'dino.first.far.text': "Elle est devant à gauche, orange à gauche : `UFL` la monte, puis `UBL`.",

  'dino.middle.title': '2. Les six voisines',
  'dino.middle.text': `But : les six arêtes qui touchent les trois premières : bas avant, bas droite, avant gauche, haut gauche, haut arrière et arrière droite.

Chacune se place en trois mouvements, et les trois premières arêtes ne bougent jamais. Tournez un coin de la place à remplir pour que la mauvaise arête qui s'y trouve passe à côté d'un coin libre ; tournez le coin libre jusqu'à ce que la bonne arête soit à cette place commune ; tournez le premier coin en retour. Vers la fin, le coin libre est le coin haut-avant-droite (ses trois arêtes ne sont pas encore résolues) :
- haut gauche : \`UFL\`, puis \`UFR\` ou \`UFR'\`, puis \`UFL'\` ;
- bas avant : \`DFR\`, puis \`UFR\` ou \`UFR'\`, puis \`DFR'\`.
Tant qu'il reste plus de places libres, une arête rentre souvent en un seul mouvement.

Les cas montrent la dernière des six.`,
  'dino.middle.side': 'Depuis devant à droite',
  'dino.middle.side.text': "Orange-blanc (haut gauche) est devant à droite, orange vers vous : `UFL UFR UFL'`.",
  'dino.middle.top': 'Depuis en haut à droite',
  'dino.middle.top.text': "Orange-blanc est en haut à droite, blanc vers le haut : `UFL UFR' UFL'`.",
  'dino.middle.down': 'Le bas avant',
  'dino.middle.down.text': "Jaune-vert (bas avant) est en haut devant, jaune vers le haut : `DFR UFR' DFR'`.",

  'dino.last.title': '3. Les trois dernières',
  'dino.last.text': `But : le casse-tête résolu.

Il ne reste que les trois arêtes autour du coin haut-avant-droite. Quand toutes les autres sont en place, elles sont soit bonnes, soit à un mouvement de ce coin : \`UFR\` ou \`UFR'\`. Si elles ne s'accordent pas, les trois premières arêtes ont été mises dans l'ordre miroir (voir l'étape 1).`,
  'dino.last.clock': 'Dans un sens',
  'dino.last.clock.text': 'Les trois tournent : `UFR`.',
  'dino.last.anti': "Dans l'autre sens",
  'dino.last.anti.text': "Elles tournent dans l'autre sens : `UFR'`.",

  // ---------- 2x2x3 ----------
  'tower.method': 'Méthode débutant : la couche jaune, le milieu, la couche blanche',
  'tower.intro.title': 'Les pièces du 2x2x3',
  'tower.intro.text': `Le 2x2x3 est un 2x2 auquel on a ajouté une couche du milieu. Le haut et le bas tournent par quarts de tour ; les quatre côtés seulement par demi-tours, sinon le casse-tête changerait de forme.

- Coins du bas (4) avec du jaune, coins du haut (4) avec du blanc.
- Pièces du milieu (4) : deux couleurs chacune, entre les coins du haut et du bas.

Comme les côtés ne font que des demi-tours, le blanc ou le jaune d'un coin regarde toujours vers le haut ou vers le bas. Le plan : la couche jaune, puis le milieu, puis les coins blancs.`,
  'tower.intro.bottom': 'Couche jaune',
  'tower.intro.middle': 'Milieu',
  'tower.intro.top': 'Couche blanche',
  'tower.notation.title': 'Comment on écrit les mouvements',
  'tower.notation.text': `Comme sur un 3x3 : \`U\` tourne le haut d'un quart de tour dans le sens horaire vu d'en haut, \`D\` le bas (sens horaire vu d'en dessous), ' dans l'autre sens. Les côtés ne tournent que par demi-tours : \`R2\`, \`L2\`, \`F2\`, \`B2\` (un demi-tour de la moitié droite, et ainsi de suite).

Appuyez sur chaque mouvement ci-dessous pour le voir.`,
  'move.tower.U': '`U` : la couche du haut d’un quart de tour, dans le sens horaire vu d’en haut.',
  'move.tower.Ui': "`U'` : la couche du haut dans l'autre sens.",
  'move.tower.D': '`D` : la couche du bas d’un quart de tour, dans le sens horaire vu d’en dessous.',
  'move.tower.R2': '`R2` : toute la moitié droite (haut, milieu et bas) d’un demi-tour : les coins du haut à droite descendent et ceux du bas montent.',
  'move.tower.F2': '`F2` : la moitié avant d’un demi-tour.',

  'tower.bottom.title': '1. La couche jaune',
  'tower.bottom.text': `But : les quatre coins jaunes en bas, chacun entre les bonnes couleurs.

Placez les premiers coins intuitivement avec des demi-tours. Pour le dernier, amenez-le dans la couche du haut juste au-dessus de sa place avec \`U\`, puis utilisez le cas : il descend sans déplacer les autres coins jaunes.

Les cas montrent le dernier coin, rouge-jaune-vert (devant à droite, en bas).`,
  'tower.bottom.above': 'Juste au-dessus',
  'tower.bottom.above.text': "Le coin est juste au-dessus de sa place, jaune dessus : `R2 U R2 U' R2`.",
  'tower.bottom.back': 'Derrière',
  'tower.bottom.back.text': "Il est en haut derrière à droite : `U` l'amène au-dessus de sa place, puis `R2 U R2 U' R2`.",

  'tower.middle.title': '2. Le milieu',
  'tower.middle.text': `But : les quatre pièces du milieu en place, la couche jaune toujours complète.

Une pièce du milieu va entre les deux côtés de ses couleurs. Deux courts algorithmes gardent la couche jaune : l'un échange les deux pièces du milieu de droite, l'autre en fait tourner trois. Ils peuvent mélanger la couche du haut ; c'est l'étape suivante.`,
  'tower.middle.swap': 'Deux échangées',
  'tower.middle.swap.text': 'Les deux pièces du côté droit sont échangées : `R2 U2 R2 U2 R2 U2`.',
  'tower.middle.cycle': 'Trois qui tournent',
  'tower.middle.cycle.text': "Les pièces devant à droite, derrière à droite et devant à gauche tournent : `R2 D' U F2 D U'`.",

  'tower.top.title': '3. La couche blanche',
  'tower.top.text': `But : le casse-tête résolu.

Tournez \`U\` jusqu'à ce qu'au moins un coin blanc soit à sa place. Si les quatre sont alors bien placés, c'est fini ; sinon trois permutent entre eux. Tenez le casse-tête de sorte que le coin bien placé soit là où l'image le montre et utilisez le cas.`,
  'tower.top.turn': 'Haut tourné',
  'tower.top.turn.text': 'Les coins blancs sont dans l’ordre mais le haut est décalé d’un quart de tour : `U`.',
  'tower.top.right': 'Bien placé derrière à droite',
  'tower.top.right.text': "Seul le coin derrière à droite est bien placé ; les autres tournent : `F2 U F2 R2 D R2 D' R2 U R2`.",
  'tower.top.left': 'Bien placé devant à gauche',
  'tower.top.left.text': "Seul le coin devant à gauche est bien placé : `R2 U' F2 D R2 D' R2 U F2 R2`.",

  // ---------- Floppy ----------
  'floppy.method': "Méthode débutant : la rangée arrière pièce par pièce, l'arête de droite, puis l'avant",
  'floppy.intro.title': 'Les pièces du Floppy Cube',
  'floppy.intro.text': `Le Floppy Cube est une seule couche d'un 3x3 : blanc en haut, jaune en dessous. Chaque rangée latérale ne tourne que par demi-tours, ce qui la retourne.

- Coins (4) : ils passent d'une place à l'autre.
- Arêtes (4) : chacune reste sur son côté ; un mouvement ne fait que la retourner (blanc en haut ou en bas).
- La pièce du milieu ne bouge jamais.

Le plan : le coin arrière gauche, les arêtes arrière et gauche, le coin arrière droit, l'arête de droite, et la rangée avant pour finir.`,
  'floppy.intro.corners': 'Coins',
  'floppy.intro.edges': 'Arêtes',
  'floppy.notation.title': 'Comment on écrit les mouvements',
  'floppy.notation.text': `\`R2\` retourne la rangée de droite, \`L2\` celle de gauche, \`F2\` celle de devant et \`B2\` celle de derrière. Chacun est un demi-tour ; il n'y a pas d'autre mouvement.

Appuyez sur chaque mouvement ci-dessous pour le voir.`,
  'move.floppy.R2': '`R2` : la rangée de droite d’un demi-tour. Ses deux coins s’échangent et se retournent, son arête se retourne.',
  'move.floppy.L2': "`L2` : la rangée de gauche d'un demi-tour.",
  'move.floppy.F2': "`F2` : la rangée avant d'un demi-tour.",
  'move.floppy.B2': "`B2` : la rangée arrière d'un demi-tour.",

  'floppy.corner.title': '1. Le coin arrière gauche',
  'floppy.corner.text': `But : le coin orange-bleu en arrière à gauche.

Rien n'est encore résolu, donc n'importe quels mouvements conviennent : un demi-tour d'une rangée échange ses deux coins. Une fois en arrière à gauche, le coin montre toujours du blanc en haut, et ses côtés orange et bleu s'accordent avec l'arête de gauche et l'arête arrière.`,
  'floppy.corner.left': 'Devant à gauche',
  'floppy.corner.left.text': 'Le coin est devant à gauche, jaune vers le haut : `L2`.',
  'floppy.corner.back': 'Derrière à droite',
  'floppy.corner.back.text': 'Il est derrière à droite : `B2`.',
  'floppy.corner.across': 'Devant à droite',
  'floppy.corner.across.text': "Il est devant à droite : `F2` l'amène devant à gauche, puis `L2`.",

  'floppy.edges.title': '2. Les arêtes arrière et gauche',
  'floppy.edges.text': `But : l'arête arrière et celle de gauche blanc vers le haut, le coin arrière gauche toujours en place.

Une arête ne quitte jamais son côté ; elle peut seulement être à l'envers (jaune vers le haut). Un seul demi-tour la retournerait mais déplacerait aussi le coin, alors utilisez-en trois : \`L2 B2 L2\` retourne l'arête arrière, \`B2 L2 B2\` celle de gauche. Le coin arrière gauche revient à chaque fois ; la droite et l'avant peuvent se mélanger, ils viennent ensuite.`,
  'floppy.edges.back': 'Arête arrière',
  'floppy.edges.back.text': "L'arête arrière montre du jaune : `L2 B2 L2`.",
  'floppy.edges.left': 'Arête de gauche',
  'floppy.edges.left.text': "L'arête de gauche montre du jaune : `B2 L2 B2`.",
  'floppy.edges.both': 'Les deux',
  'floppy.edges.both.text': "Les deux montrent du jaune : l'une après l'autre, `L2 B2 L2 B2 L2 B2`.",

  'floppy.corner2.title': '3. Le coin arrière droit',
  'floppy.corner2.text': `But : le coin rouge-bleu en arrière à droite aussi.

Il est maintenant devant à droite ou devant à gauche. Depuis devant à droite, \`R2\` le fait entrer ; depuis devant à gauche, \`F2\` l'amène d'abord devant à droite, donc \`F2 R2\`. Aucun des deux ne touche le coin arrière gauche ni les arêtes arrière et gauche.`,
  'floppy.corner2.front': 'Devant à droite',
  'floppy.corner2.front.text': 'Le coin est devant à droite, jaune vers le haut : `R2`.',
  'floppy.corner2.left': 'Devant à gauche',
  'floppy.corner2.left.text': 'Il est devant à gauche, blanc vers le haut : `F2 R2`.',

  'floppy.right.title': "4. L'arête de droite",
  'floppy.right.text': `But : l'arête de droite blanc vers le haut elle aussi.

Si elle montre du jaune, \`R2 F2 R2 F2 R2\` la retourne et garde toute la rangée arrière. Seule la rangée avant change.`,
  'floppy.right.flip': 'Arête de droite retournée',
  'floppy.right.flip.text': "L'arête de droite montre du jaune : `R2 F2 R2 F2 R2`.",

  'floppy.front.title': '5. La rangée avant',
  'floppy.front.text': `But : le casse-tête résolu.

Il ne reste que la rangée avant : son arête et ses deux coins. Ils sont bons ensemble : soit ils le sont déjà, soit \`F2\` règle les trois d'un coup (l'arête se retourne et les deux coins s'échangent à leur place).`,
  'floppy.front.flip': 'Rangée avant',
  'floppy.front.flip.text': "L'arête avant montre du jaune et les coins avant sont échangés : `F2`.",

  // ---------- FTO ----------
  'fto.method': 'Méthode débutant : coins, arêtes, puis centres avec des commutateurs',
  'fto.intro.title': 'Les pièces du FTO',
  'fto.intro.text': `Le FTO (Face-Turning Octahedron, octaèdre à faces tournantes) a huit faces triangulaires ; chaque face tourne d'un tiers de tour.

- Coins (6) : les pointes, quatre couleurs chacun.
- Arêtes (12) : deux couleurs, entre deux faces.
- Centres (24) : de petits triangles d'une couleur, trois sur chaque face.

Le plan : placer les coins avec de simples mouvements de faces, puis faire tourner les arêtes trois par trois, puis les centres trois par trois. Chaque cycle laisse tout le reste intact : ce qui est fait reste fait.`,
  'fto.intro.corners': 'Coins',
  'fto.intro.edges': 'Arêtes',
  'fto.intro.centres': 'Centres',
  'fto.notation.title': 'Comment on écrit les mouvements',
  'fto.notation.text': `Tenez le FTO face blanche en haut et face rouge devant. \`U\` est la face du haut, \`F\` celle de devant, \`BR\` et \`BL\` les faces supérieures derrière à droite et derrière à gauche ; \`R\`, \`L\` et \`B\` sont les faces inférieures à droite, à gauche et derrière, \`D\` la face du bas. Une lettre tourne cette face d'un tiers de tour dans le sens horaire en la regardant ; ' dans l'autre sens.

Appuyez sur chaque mouvement ci-dessous pour le voir.`,
  'move.fto.U': '`U` : la face du haut d’un tiers de tour, dans le sens horaire vue d’en haut.',
  'move.fto.Ui': "`U'` : la face du haut dans l'autre sens.",
  'move.fto.F': '`F` : la face avant, dans le sens horaire en la regardant.',
  'move.fto.R': '`R` : la face inférieure droite.',
  'move.fto.BR': '`BR` : la face supérieure derrière à droite.',

  'fto.corners.title': '1. Les coins',
  'fto.corners.text': `But : les six coins en place et bien orientés. Les arêtes et les centres ne comptent pas encore.

Un mouvement de face fait tourner les trois coins de cette face : la plupart des coins se placent donc en un ou deux mouvements. Amenez un coin à côté de sa place et faites-le entrer. Un coin en place mais mal orienté se corrige en même temps qu'un autre.`,
  'fto.corners.turn': 'Haut tourné',
  'fto.corners.turn.text': 'Les trois coins du haut tournent : `U`.',
  'fto.corners.cycle': 'Trois coins',
  'fto.corners.cycle.text': "Deux coins du haut et un du bas tournent : `U F' U'`.",
  'fto.corners.twist': 'Deux mal orientés',
  'fto.corners.twist.text': "Deux coins du haut sont en place mais mal orientés : `R U R' F' U'`.",

  'fto.edges.title': '2. Les arêtes',
  'fto.edges.text': `But : les coins et les douze arêtes en place.

\`F U F U' F' U'\` fait tourner trois arêtes et laisse chaque coin où il était. Utilisez-le encore et encore, en plaçant une arête à chaque fois. Pour atteindre des arêtes ailleurs, tournez une face pour amener les arêtes là où l'algorithme agit, faites l'algorithme, puis remettez la face.`,
  'fto.edges.right': 'Trois arêtes',
  'fto.edges.right.text': "Trois arêtes près de l'avant-haut tournent : `F U F U' F' U'`.",
  'fto.edges.left': 'Dans l’autre sens',
  'fto.edges.left.text': "Les trois mêmes arêtes dans l'autre sens : `U F U F' U' F'`.",

  'fto.centres.title': '3. Les centres',
  'fto.centres.text': `But : le casse-tête résolu.

On déplace les centres avec un commutateur : d'abord une courte suite de mouvements amène un centre là où un autre mouvement de face peut le prendre, puis ce mouvement, puis la suite annulée, puis le mouvement annulé. Tous les coins et arêtes reviennent ; seuls trois centres changent de place.

\`U F R F' U' L U F R' F' U' L'\` est construit ainsi : (\`U F R F' U'\`) \`L\` (\`U F R' F' U'\`) \`L'\`.`,
  'fto.centres.right': 'Trois centres',
  'fto.centres.right.text': "Trois centres tournent : `U F R F' U' L U F R' F' U' L'`.",
  'fto.centres.left': 'Dans l’autre sens',
  'fto.centres.left.text': "Les trois mêmes centres dans l'autre sens : `L U F R F' U' L' U F R' F' U'`.",

  // ---------- Megaminx ----------
  'megaminx.method': 'Méthode débutant : couche par couche, comme un 3x3',
  'megaminx.intro.title': 'Les pièces du Megaminx',
  'megaminx.intro.text': `Le Megaminx est un dodécaèdre : douze faces à cinq côtés, chacune d'une couleur. On le résout comme un 3x3, couche par couche, simplement avec plus de pièces.

- Centres (12) : ils ne se déplacent jamais ; ils donnent la couleur de chaque face.
- Arêtes (30) : deux couleurs.
- Coins (20) : trois couleurs.

On commence avec la face grise en bas et on monte jusqu'à la face blanche en haut : l'étoile grise, les coins gris, les couches intermédiaires, puis la face blanche en quatre étapes que vous connaissez peut-être déjà sur le 3x3.`,
  'megaminx.intro.centres': 'Centres',
  'megaminx.intro.edges': 'Arêtes',
  'megaminx.intro.corners': 'Coins',
  'megaminx.notation.title': 'Comment on écrit les mouvements',
  'megaminx.notation.text': `Tenez-le blanc en haut et vert devant. \`U\` est la face du haut, \`F\` celle de devant ; \`R\` (rouge) et \`L\` (violette) sont les faces supérieures à côté de l'avant, \`BR\` et \`BL\` les faces supérieures à l'arrière. En dessous, \`DR\` (orange) et \`DL\` (bleu clair) se trouvent sous les coins inférieurs de l'avant ; \`D\` est la face du bas.

- Une lettre tourne la face d'un cinquième de tour, dans le sens horaire en la regardant.
- ' la tourne dans l'autre sens ; 2 la tourne de deux cinquièmes : \`U2\`, et \`U2'\` deux cinquièmes dans l'autre sens.

Appuyez sur chaque mouvement ci-dessous pour le voir.`,
  'move.megaminx.U': '`U` : la face du haut d’un cinquième de tour, dans le sens horaire vue d’en haut.',
  'move.megaminx.Ui': "`U'` : la face du haut d'un cinquième dans l'autre sens.",
  'move.megaminx.U2': '`U2` : la face du haut de deux cinquièmes de tour.',
  'move.megaminx.R': '`R` : la face rouge, en haut à droite de l’avant, dans le sens horaire en la regardant.',
  'move.megaminx.F': '`F` : la face avant.',
  'move.megaminx.DR': '`DR` : la face orange, en dessous et à droite de l’avant.',

  'megaminx.star.title': '1. L’étoile grise',
  'megaminx.star.text': `But : les cinq arêtes grises autour du centre gris en bas, chacune avec son autre couleur assortie au centre voisin. Vue d'en dessous, c'est une étoile.

Trouvez une arête grise ; son autre couleur indique à quelle face elle appartient. Amenez-la sur cette face et tournez la face pour descendre l'arête, gris vers le bas. Les cas montrent l'arête gris-orange.`,
  'megaminx.star.side': 'Sur la face orange',
  'megaminx.star.side.text': "L'arête est sur la face orange, en haut à gauche à côté de l'avant, l'orange toujours sur la face orange : `DR2'` la descend.",
  'megaminx.star.between': 'Entre l’avant et la droite',
  'megaminx.star.between.text': "Elle est entre l'avant et la face rouge, gris vers l'avant : `F` l'amène sur la face orange, puis `DR2'`.",
  'megaminx.star.top': 'En haut',
  'megaminx.star.top.text': "Elle est en haut devant, orange dessus : `F2` la descend sur la face orange, puis `DR2'`.",

  'megaminx.corners.title': '2. Les coins gris',
  'megaminx.corners.text': `But : toute la face grise, et autour d'elle une rangée de la bonne couleur sur chaque face inférieure.

Un coin gris va entre les faces de ses deux autres couleurs. Amenez-le au coin juste au-dessus de sa place (ici le coin le plus bas de la face avant) et utilisez le cas selon le côté vers lequel est tourné son gris. Ce sont les mouvements des coins du 3x3, avec les faces inférieures comme côtés.`,
  'megaminx.corners.right': 'Gris à droite',
  'megaminx.corners.right.text': "Le coin est juste au-dessus de sa place, gris vers la face orange à droite : `DR F DR'`.",
  'megaminx.corners.left': 'Gris à gauche',
  'megaminx.corners.left.text': "Le gris regarde la face bleu clair à gauche : `DL' F' DL`.",
  'megaminx.corners.front': 'Gris devant',
  'megaminx.corners.front.text': "Le gris regarde vers vous : `DR F2 DR' F' DR F DR'`.",
  'megaminx.corners.twisted': 'En place, mal orienté',
  'megaminx.corners.twisted.text': "À sa place mais mal orienté : `DR F2 DR' F2' DR F DR'`.",

  'megaminx.layers.title': '3. Les couches jusqu’en haut',
  'megaminx.layers.text': `But : tout sauf la face blanche.

Montez face par face comme pour les deux premières couronnes d'un 3x3 : pour chaque emplacement, d'abord son coin, puis son arête. Un coin entre par le haut en trois mouvements ; une arête entre deux faces avec les algorithmes de la deuxième couronne du 3x3. Les cas montrent le dernier emplacement sous la face blanche (devant à droite) : le coin vert-rouge-orange et l'arête vert-rouge. Pour tout autre emplacement, tenez le casse-tête avec cet emplacement devant.`,
  'megaminx.layers.cornerRight': 'Coin, par la droite',
  'megaminx.layers.cornerRight.text': "Le coin est en haut au-dessus de son emplacement, la couleur de sa face inférieure (orange) vers la droite : `R U R'`.",
  'megaminx.layers.cornerFront': 'Coin, par l’avant',
  'megaminx.layers.cornerFront.text': "En haut au-dessus de son emplacement, orange vers l'avant : `F' U' F`.",
  'megaminx.layers.edgeRight': 'Arête vers la droite',
  'megaminx.layers.edgeRight.text': "L'arête vert-rouge est en haut, vert assorti à l'avant, le rouge indiquant qu'elle va à droite : `U R U' R' U' F' U F`.",
  'megaminx.layers.edgeLeft': 'Arête vers la gauche',
  'megaminx.layers.edgeLeft.text': "Pour l'emplacement de gauche (vert-violet) : `U' L' U L U F U' F'`.",

  'megaminx.eo.title': '4. Les arêtes blanches vers le haut',
  'megaminx.eo.text': `But : en haut, les cinq arêtes blanches montrent le blanc vers le haut (une étoile blanche), dans n'importe quel ordre.

Elles sont mal orientées par paires. Trouvez les deux mal orientées et tenez-les comme dans le cas : côte à côte, ou séparées. Si quatre sont mal orientées, faites un cas et regardez à nouveau.`,
  'megaminx.eo.next': 'Deux côte à côte',
  'megaminx.eo.next.text': "Les arêtes de devant et de droite ne montrent pas de blanc en haut : `F U R U' R' F'`.",
  'megaminx.eo.apart': 'Deux séparées',
  'megaminx.eo.apart.text': "L'arête de devant et celle derrière à droite sont mal orientées : `F R U R' U' F'`.",

  'megaminx.ep.title': '5. Les arêtes blanches à leur place',
  'megaminx.ep.text': `But : l'étoile blanche avec chaque arête assortie à la face en dessous.

Tournez \`U\` jusqu'à ce que deux arêtes voisines soient bien placées. Tenez-les à droite et derrière à droite ; les trois autres tournent dans un sens ou dans l'autre.`,
  'megaminx.ep.right': 'Trois qui tournent',
  'megaminx.ep.right.text': "L'arête de devant montre la couleur de la face gauche (violet) : `R U R' U R U2' R' U`.",
  'megaminx.ep.left': 'Dans l’autre sens',
  'megaminx.ep.left.text': "L'arête de devant montre la couleur de derrière à gauche (jaune) : `U' R U2 R' U' R U' R'`.",

  'megaminx.cp.title': '6. Les coins blancs à leur place',
  'megaminx.cp.text': `But : chaque coin du haut à sa place, entre les trois bonnes faces (il peut encore être mal orienté).

Trouvez les coins déjà à leur place. Tenez deux coins bien placés devant à droite : les trois autres tournent alors ; choisissez le cas selon le sens dans lequel ils tournent.`,
  'megaminx.cp.right': 'Bien placés devant',
  'megaminx.cp.right.text': "Les deux coins devant à droite sont en place ; ceux de gauche et de derrière tournent : `L' U2 R U2' L U2 R' U2'`.",
  'megaminx.cp.left': 'Bien placés à gauche',
  'megaminx.cp.left.text': "Les deux coins de gauche sont en place ; ceux de droite et de derrière à droite tournent : `R U2' L' U2 R' U2' L U2`.",

  'megaminx.co.title': '7. Orienter les coins blancs',
  'megaminx.co.text': `But : le casse-tête résolu.

Comme sur un 3x3 : tenez un coin mal orienté devant à droite et faites \`R' DR' R DR\` encore et encore jusqu'à ce que son blanc soit en haut. Le casse-tête semble mélangé pendant ce temps ; c'est normal. Puis tournez seulement \`U\` pour amener le coin mal orienté suivant devant à droite, et recommencez. À la fin, tournez \`U\` pour remettre le haut.`,
  'megaminx.co.two': 'Deux mal orientés',
  'megaminx.co.two.text': "Le coin devant à droite et celui derrière lui : `(R' DR' R DR)x2 U (R' DR' R DR)x4 U'`.",
  'megaminx.co.three': 'Trois mal orientés',
  'megaminx.co.three.text': "Trois coins à la suite, chacun deux fois : `(R' DR' R DR)x2 U (R' DR' R DR)x2 U (R' DR' R DR)x2 U2'`.",

  // ---------- Kilominx ----------
  'gigaminx.method': "Trois pièces à la fois : d'abord les pièces d'une seule couleur, puis les arêtes, puis les coins",
  'gigaminx.intro.title': "Les pièces du Gigaminx",
  'gigaminx.intro.text': "Le Gigaminx est un Megaminx avec une couche de plus sous chaque face : 242 pièces. Sur chaque face, dix pièces de la même couleur entourent le centre ; chaque arête compte trois pièces, une pièce du milieu et deux ailes ; les coins sont ceux d'un Megaminx. Dans cette leçon, les pièces sont mises en place trois par trois : d'abord les pièces d'une seule couleur, puis les arêtes, puis les coins.",
  'gigaminx.intro.centres': "Pièces d'une seule couleur",
  'gigaminx.intro.edges': "Pièces d'arête",
  'gigaminx.intro.corners': 'Coins',
  'gigaminx.notation.title': 'Comment on écrit les mouvements',
  'gigaminx.notation.text': "Les lettres du Megaminx : `U` le haut, `F` l'avant, `R` et `L` les faces du haut à côté de l'avant, `DR` et `DL` celles du dessous. Une lettre seule tourne uniquement la face ; avec un w, comme `Uw`, la couche sous la face tourne avec elle. Un mouvement est un cinquième de tour, dans le sens des aiguilles d'une montre en regardant cette face ; ' dans l'autre sens ; 2 pour deux cinquièmes.",
  'move.gigaminx.U': "`U` : la face du haut seule, un cinquième de tour dans le sens des aiguilles d'une montre, vue du dessus.",
  'move.gigaminx.Uw': "`Uw` : la face du haut avec la couche en dessous.",
  'move.gigaminx.Uwi': "`Uw'` : les deux mêmes couches dans l'autre sens.",
  'move.gigaminx.DRw': "`DRw` : la face orange, en bas à droite de l'avant, avec la couche en dessous.",
  'gigaminx.centres.title': "1. Les pièces d'une seule couleur",
  'gigaminx.centres.text': "But : sur chaque face, le centre et les dix pièces qui l'entourent sont d'une seule couleur. Les pièces d'une même couleur sont identiques : chacune peut occuper n'importe quelle place de sa face. Rien d'autre n'est à conserver pour l'instant.",
  'gigaminx.centres.cross': "Pièces contre le centre",
  'gigaminx.centres.cross.text': "`F Uw F' Uw'` fait tourner entre elles trois des pièces qui touchent un centre. D'autres pièces bougent aussi ; elles seront placées plus tard.",
  'gigaminx.centres.points': "Pièces entre elles",
  'gigaminx.centres.points.text': "`F DRw F' Uw F DRw' F' Uw'` fait tourner entre elles trois des pièces situées entre celles-ci, sans toucher aux pièces contre le centre.",
  'gigaminx.edges.title': "2. Les arêtes",
  'gigaminx.edges.text': "But : chaque arête entière : sa pièce du milieu et ses deux ailes, à la bonne place et dans le bon sens. Les pièces d'une seule couleur restent comme elles sont.",
  'gigaminx.edges.middle': "Pièces du milieu",
  'gigaminx.edges.middle.text': "`F U F' U'` fait tourner entre elles les pièces du milieu de trois arêtes. Seules des faces tournent, donc aucune pièce d'une seule couleur ne quitte sa face. Des ailes et des coins bougent aussi ; ils seront placés plus tard.",
  'gigaminx.edges.wing': "Ailes",
  'gigaminx.edges.wing.text': "`F DR F' Uw F DR' F' Uw'` fait tourner trois ailes entre elles, sans toucher aux pièces du milieu.",
  'gigaminx.corners.title': "3. Les coins",
  'gigaminx.corners.text': "But : le puzzle entier. Il ne reste que les coins ; ils tournent entre eux trois par trois, sans que rien d'autre ne bouge.",
  'gigaminx.corners.three': "Trois coins",
  'gigaminx.corners.three.text': "`F DR F' U F DR' F' U'` fait tourner trois coins entre eux ; rien d'autre ne bouge.",

  'kilominx.method': 'Méthode débutant : les coins couche par couche, comme un 2x2',
  'kilominx.intro.title': 'Les pièces du Kilominx',
  'kilominx.intro.text': `Le Kilominx est un Megaminx avec seulement des coins : vingt pièces de trois couleurs. Il n'y a pas de centres, ce sont donc les coins eux-mêmes qui indiquent où va chaque couleur.

On commence avec la face grise en bas, on remplit les couches au-dessus, puis on place les coins blancs et on les oriente, comme sur un 2x2 ou un Megaminx.`,
  'kilominx.intro.first': 'Face grise',
  'kilominx.intro.lower': 'Couches inférieures',
  'kilominx.intro.top': 'Face blanche',
  'kilominx.notation.title': 'Comment on écrit les mouvements',
  'kilominx.notation.text': `Les mêmes lettres que sur un Megaminx : \`U\` le haut, \`F\` l'avant, \`R\` et \`L\` les faces supérieures à côté de l'avant, \`DR\` et \`DL\` en dessous, \`D\` le bas. Une lettre tourne la face d'un cinquième de tour dans le sens horaire ; ' dans l'autre sens ; 2 de deux cinquièmes.

Appuyez sur chaque mouvement ci-dessous pour le voir.`,
  'move.kilominx.U': '`U` : la face du haut d’un cinquième de tour, dans le sens horaire vue d’en haut.',
  'move.kilominx.Ui': "`U'` : la face du haut dans l'autre sens.",
  'move.kilominx.U2': '`U2` : deux cinquièmes de tour.',
  'move.kilominx.R': '`R` : la face rouge.',
  'move.kilominx.DR': '`DR` : la face orange, sous la droite de l’avant.',
  'kilominx.first.title': '1. La face grise',
  'kilominx.first.text': `But : les cinq coins gris en bas, et leurs couleurs latérales qui s'accordent.

Placez le premier coin gris n'importe où ; il détermine la place de chaque couleur. Puis amenez chaque coin suivant au coin juste au-dessus de sa place et utilisez un cas selon le côté vers lequel est tourné son gris.`,
  'kilominx.layers.title': '2. Les couches jusqu’en haut',
  'kilominx.layers.text': `But : tous les coins sauf les blancs.

Remplissez les couches une par une, chaque coin par le haut, comme sur un 2x2. Les cas montrent le dernier coin sous la face blanche, vert-rouge-orange (devant à droite).`,
  'kilominx.cp.title': '3. Les coins blancs à leur place',
  'kilominx.cp.text': `But : chaque coin blanc à sa place (il peut encore être mal orienté).

Trouvez deux coins voisins déjà à leur place, tenez-les devant à droite et faites tourner les trois autres.`,
  'kilominx.co.title': '4. Orienter les coins blancs',
  'kilominx.co.text': `But : le casse-tête résolu.

Tenez un coin mal orienté devant à droite et répétez \`R' DR' R DR\` jusqu'à ce que le blanc soit en haut ; tournez seulement \`U\` pour y amener le suivant. À la fin, tournez \`U\` pour remettre le haut.`,

  // ---------- Square-1 ----------
  'square1.method': 'Méthode débutant : d’abord la forme du cube, puis les couleurs, les coins, les arêtes et la parité',
  'square1.intro.title': 'Les pièces du Square-1',
  'square1.intro.text': `Le Square-1 a une couche du haut, une couche du bas et un milieu fin. Ses couches sont découpées en parts, donc tourner change sa forme.

- Coins (8) : des parts larges (60°).
- Arêtes (8) : des parts étroites (30°).
- Le milieu : deux moitiés.

Le plan : d'abord retrouver la forme du cube (la forme compte avant toute couleur), puis les pièces blanches en haut et les jaunes en bas, puis les coins, les arêtes, et une dernière correction (la parité) s'il reste deux arêtes.`,
  'square1.intro.corners': 'Coins',
  'square1.intro.edges': 'Arêtes',
  'square1.intro.middle': 'Milieu',
  'square1.notation.title': 'Comment on écrit les mouvements',
  'square1.notation.text': `\`(1,0)\` tourne la couche du haut d'un cran de 30° (la largeur d'une arête étroite), dans le sens horaire vu d'en haut. \`(0,1)\` tourne la couche du bas d'un cran, dans le sens horaire vu d'en dessous. Un nombre négatif tourne dans l'autre sens, et les deux peuvent tourner en même temps : \`(3,0)\` est un quart de tour du haut.

\`/\` retourne la moitié droite du casse-tête (180°). Cela ne marche que si aucune pièce ne chevauche la coupe ; il faut donc souvent tourner les couches d'abord.

Appuyez sur chaque mouvement ci-dessous pour le voir.`,
  'move.square1.u1': '`(1,0)` : la couche du haut d’un cran (30°), dans le sens horaire vu d’en haut.',
  'move.square1.d1': '`(0,1)` : la couche du bas d’un cran, dans le sens horaire vu d’en dessous.',
  'move.square1.u3': '`(3,0)` : le haut d’un quart de tour (trois crans).',
  'move.square1.slash': '`/` : la moitié droite se retourne ; les pièces du haut et du bas à droite changent de couche.',
  'move.square1.ud': '`(-1,0)` : le haut d’un cran dans l’autre sens.',

  'square1.known.title': '1. Vers une forme connue',
  'square1.known.text': `But : une forme dont vous connaissez le chemin vers le cube. Les couleurs ne comptent pas encore, seule la forme compte.

Nommez chaque couche d'après ses coins (pièces larges) et ses arêtes (pièces étroites) :
- Six coins : l'étoile. L'autre couche a alors deux coins et huit arêtes.
- Quatre coins : carré (coin, arête, coin, arête … tout autour), cerf-volant, tonneau (deux paires de coins), coquille (quatre coins côte à côte), bouclier, champignon, poing et patte.
- Cinq coins : ses deux arêtes côte à côte (appariées) ou séparées (perpendiculaires, parallèles).

Deux formes sont connues : l'étoile dans la couche du bas (étape suivante), ou les deux couches pareilles en carré, cerf-volant, tonneau ou coquille (l'étape d'après). Si vous en avez une, continuez.

Sinon, rassemblez les coins en bas. \`/\` échange les moitiés droites des deux couches. Une moitié fait six crans de large : trois coins, ou deux coins et deux arêtes, ou un coin et quatre arêtes, ou six arêtes. Tournez le haut pour que sa moitié droite ait plus de coins que la moitié droite du bas, puis \`/\` : le bas gagne des coins. Recommencez jusqu'à avoir six coins en bas. Les cas montrent trois départs typiques.`,
  'square1.known.three': 'Trois coins côte à côte en haut',
  'square1.known.three.text': 'Cinq coins en bas (ses deux arêtes côte à côte) et trois coins côte à côte en haut. Tournez le haut pour que les trois coins remplissent sa moitié droite, et le bas pour que ses deux arêtes soient dans sa moitié droite, puis slash : `(-4,0) /`. L’étoile est en bas.',
  'square1.known.four': 'Quatre et quatre',
  'square1.known.four.text': 'Un bouclier en haut, un poing en bas. Le premier `/` les réarrange seulement, de sorte que trois coins du haut se retrouvent côte à côte (une patte). Ensuite, avec ces trois-là dans la moitié droite du haut et un seul coin dans la moitié droite du bas, le second `/` les envoie en bas : `(4,-2) / (-4,-2) /`.',
  'square1.known.starUp': 'L’étoile en haut',
  'square1.known.starUp.text': 'Les six coins sont en haut. `/` en descend trois, les deux couches font un demi-tour, et `/` amène les trois autres : `/ (6,6) /`. (Sur le vrai casse-tête, vous pouvez aussi simplement le retourner.)',

  'square1.star.title': '2. De l’étoile au cube',
  'square1.star.text': `But : la forme du cube : les deux couches carrées et le milieu rectangulaire.

Le bas est l'étoile ; le haut a deux coins et huit arêtes. Comptez les arêtes sur le plus court chemin entre les deux coins du haut : 0, 1, 2, 3 ou 4. Chaque nombre a sa séquence. Tournez le haut pour que ses coins soient placés comme dans la 3D, le bas pour que \`/\` soit possible, et jouez-la. Si le milieu finit tordu, le dernier cas de l'étape suivante le redresse.`,
  'square1.star.e0': 'Coins côte à côte',
  'square1.star.e0.text': 'Aucune arête entre les deux coins du haut. Ils sont ensemble devant, un de chaque côté de la coupe : `/ (2,4) / (1,2) / (3,3) /`.',
  'square1.star.e1': 'Une arête entre eux',
  'square1.star.e1.text': 'Une arête entre eux. Les deux coins dans la moitié droite, l’arête entre eux à droite : `/ (-2,2) / (3,4) / (-4,3) / (5,4) / (-6,3) /`.',
  'square1.star.e2': 'Deux arêtes entre eux',
  'square1.star.e2.text': 'Deux arêtes entre eux, derrière ; la coupe passe entre ces deux arêtes : `/ (4,2) / (1,-4) / (3,0) /`.',
  'square1.star.e3': 'Trois arêtes entre eux',
  'square1.star.e3.text': 'Trois arêtes entre eux, de la droite vers l’arrière ; le second coin est juste après la coupe : `/ (4,0) / (-5,-4) / (-2,3) / (5,4) / (-6,3) /`.',
  'square1.star.e4': 'Quatre et quatre',
  'square1.star.e4.text': 'Quatre arêtes de chaque côté : les deux coins se font face, à droite et à gauche : `/ (-2,-2) / (0,1) / (-3,-3) /`.',

  'square1.twins.title': '3. Des couches jumelles au cube',
  'square1.twins.text': `But : la forme du cube, comme à l'étape précédente.

Quand les deux couches ont la même forme, un \`/\` au bon endroit les rapproche toutes deux du carré d'une forme : les coquilles deviennent des tonneaux, les tonneaux des cerfs-volants, les cerfs-volants des carrés. Tournez les deux couches pour que la coupe les traverse de la même façon (comme dans la 3D), puis \`/\`. Si les deux couches sont carrées mais le milieu est tordu, le dernier cas le redresse.`,
  'square1.twins.kite': 'Deux cerfs-volants',
  'square1.twins.kite.text': 'Les deux couches sont des cerfs-volants. Alignez-les et slash : `(1,0) /`.',
  'square1.twins.barrel': 'Deux tonneaux',
  'square1.twins.barrel.text': '`/` fait deux cerfs-volants, `(-3,-3)` les aligne, `/` fait deux carrés : `/ (-3,-3) /`.',
  'square1.twins.scallop': 'Deux coquilles',
  'square1.twins.scallop.text': 'Coquilles, tonneaux, cerfs-volants, carrés : un `/` pour chaque : `/ (-2,-1) / (-3,-3) /`.',
  'square1.twins.middle': 'Milieu tordu',
  'square1.twins.middle.text': 'Le haut et le bas sont carrés mais pas le milieu : `/ (6,0) / (6,0) /`.',

  'square1.split.title': '4.Blanc en haut, jaune en bas',
  'square1.split.text': `But : les huit pièces blanches dans la couche du haut et toutes les jaunes dans la couche du bas, toujours en forme de cube.

Tournez les couches pour que la moitié droite contienne les pièces blanches qui sont en bas et les pièces jaunes qui sont en haut, avec la même forme, puis \`/\` les échange. Les cas montrent deux de ces échanges.`,
  'square1.split.corner': 'Un coin et une arête',
  'square1.split.corner.text': 'Un coin blanc et une arête blanche sont en bas : `/ (0,-3) / (0,-1)`.',
  'square1.split.edges': 'Deux arêtes',
  'square1.split.edges.text': 'Deux arêtes blanches sont en bas et deux jaunes en haut : `/ (1,1) / (0,-1)`.',

  'square1.corners.title': '5.Les coins',
  'square1.corners.text': `But : tous les coins en place dans les deux couches (les arêtes peuvent encore être fausses).

Tournez une couche jusqu'à ce qu'au moins un coin soit bon. Trois coins d'une couche tournent alors avec un seul algorithme ; il y a une version pour le bas et une pour le haut. Il déplace aussi des arêtes de cette couche ; elles viennent ensuite.`,
  'square1.corners.down': 'Coins du bas',
  'square1.corners.down.text': 'Trois coins du bas tournent (celui devant à gauche est bon) : `/ (3,-3) / (0,3) / (-3,0) / (3,0) / (-3,0) /`.',
  'square1.corners.up': 'Coins du haut',
  'square1.corners.up.text': 'Trois coins du haut tournent (celui derrière à gauche est bon) : `/ (-3,3) / (3,0) / (0,-3) / (0,3) / (0,-3) /`.',

  'square1.edges.title': '6.Les arêtes',
  'square1.edges.text': `But : le casse-tête résolu.

Une fois les coins faits, les arêtes s'échangent par paires : cet algorithme échange les arêtes de devant et de droite du haut, et les deux mêmes du bas. Utilisez-le, en tournant les couches avant et après, jusqu'à ce que chaque arête soit bonne. S'il ne reste que deux arêtes d'une couche échangées, c'est la parité : l'étape suivante.`,
  'square1.edges.swap': 'Deux paires',
  'square1.edges.swap.text': 'Haut devant et haut droite échangées, et pareil en bas : `(0,-2) / (0,3) / (-1,-1) / (1,-2) / (0,2)`.',

  'square1.parity.title': '7.La parité',
  'square1.parity.text': `But : le casse-tête résolu.

Parfois seules deux arêtes d'une couche sont échangées. Aucun algorithme court ne fait cela seul : c'est la parité du Square-1. Tenez les deux arêtes devant et derrière en haut et faites lentement le long algorithme ci-dessous ; à la fin tout le reste est revenu.`,
  'square1.parity.two': 'Deux arêtes échangées',
  'square1.parity.two.text': 'Les arêtes du haut devant et derrière sont échangées : `/ (-3,-3) / (-1,0) / (2,2) / (-2,0) / (-2,-2) / (1,0) / (3,3) / (2,0) / (-3,-3) / (-3,0) / (1,1) / (3,0) / (-1,-1) / (4,3)`.',
  'square2.method': "Un seul échange pour tout : le milieu, la couche du bas pièce par pièce, puis celle du haut trois par trois",
  'square2.intro.title': "Les pièces du Square-2",
  'square2.intro.text': "Le Square-2 est un Square-1 dont les coins sont coupés en deux : chaque couche compte douze parts de même largeur (30°), `/` n'est donc jamais bloqué. La forme change quand même en chemin ; elle revient d'elle-même quand chaque pièce est à sa place.\n\n- Demi-coins (16) : deux font un coin.\n- Arêtes (8) : entre les coins.\n- Le milieu : deux moitiés.\n\nLe plan : d'abord le milieu, puis la couche jaune pièce par pièce, puis la couche blanche trois pièces à la fois.",
  'square2.intro.corners': "Demi-coins",
  'square2.intro.edges': 'Arêtes',
  'square2.intro.middle': 'Milieu',
  'square2.notation.title': 'Comment on écrit les mouvements',
  'square2.notation.text': "Comme sur le Square-1 : `(1,0)` tourne la couche du haut d'un cran de 30° (une part), dans le sens horaire vu d'en haut ; `(0,1)` tourne la couche du bas d'un cran, dans le sens horaire vu d'en dessous. Un nombre négatif tourne dans l'autre sens, et les deux peuvent tourner en même temps.\n\n`/` retourne la moitié droite du puzzle (180°). La coupe passe juste à droite de l'arête avant, et sur ce puzzle aucune pièce ne se trouve jamais dessus.\n\nAppuyez sur chaque mouvement ci-dessous pour le voir.",
  'move.square2.u1': '`(1,0)` : la couche du haut d’un cran (30°), dans le sens horaire vu d’en haut.',
  'move.square2.d1': '`(0,1)` : la couche du bas d’un cran, dans le sens horaire vu d’en dessous.',
  'move.square2.slash': '`/` : la moitié droite se retourne ; les pièces du haut et du bas à droite changent de couche.',
  'move.square2.ud': '`(-1,0)` : le haut d’un cran dans l’autre sens.',
  'square2.middle.title': "1. Le milieu",
  'square2.middle.text': "But : la couche du milieu comme d'un seul bloc : une seule couleur à l'avant. Sa moitié gauche ne bouge jamais. Quand la moitié droite est retournée, l'avant du milieu montre deux couleurs ; un `/` le corrige. Les pièces de la moitié droite changent de couche avec lui ; cela n'a pas encore d'importance.",
  'square2.middle.over': "Moitié droite retournée",
  'square2.middle.over.text': "`/` la remet à l'endroit.",
  'square2.bottom.title': "2. La couche jaune",
  'square2.bottom.text': "But : la couche jaune entière, chaque pièce à sa place ; le milieu est conservé. Les pièces entrent une à une. Tourner la couche du bas pour que la place à remplir soit devant, au centre (là où va l'arête avant), et celle du haut pour que la pièce qui y va soit derrière, au centre. La suite ci-dessous échange les deux ; ensuite, ramener la couche du bas. Une pièce jaune à une mauvaise place de la couche du bas remonte de la même façon : mettre n'importe quelle pièce du haut à sa place.",
  'square2.bottom.in': "Du haut arrière au bas avant",
  'square2.bottom.in.text': "`/ (-1,0) / (-1,0) / (1,1) / (0,-1) / (1,0) /` : la pièce à l'arrière de la couche du haut et celle à l'avant de la couche du bas échangent leurs places. Deux pièces à l'avant de la couche du haut s'échangent aussi ; rien d'autre ne bouge.",
  'square2.parity.title': "3. L'ordre de la couche du haut",
  'square2.parity.text': "But : une couche du haut que la dernière étape peut finir. La dernière étape fait tourner trois pièces entre elles, et aucun nombre de ces rotations n'échange seulement deux pièces. On ne voit pas d'un coup d'œil s'il en restera deux : passer à la dernière étape et, si à la fin exactement deux pièces sont échangées, revenir à celle-ci. Un cran de la couche du haut, `(1,0)`, change l'ordre : chaque pièce blanche est alors décalée d'une place, et trois par trois elles rentrent toutes.",
  'square2.parity.step': "Un cran",
  'square2.parity.step.text': "`(1,0)` : ici toute la couche du haut est décalée d'un cran, ce cran seul la termine donc. S'il reste deux pièces échangées, faire ce même cran et continuer trois par trois.",
  'square2.top.title': "4. La couche blanche",
  'square2.top.text': "But : le puzzle entier. `/ (-1,0) / (1,1) / (0,-1) /` échange, sur la couche du haut, la place de l'arête avant avec celle à sa droite, ainsi que les deux places en dessous. Faite deux fois avec un cran de la couche du haut entre les deux, la couche du bas redevient comme avant et trois pièces du haut tournent entre elles : celle de devant et les deux à sa droite. Tourner la couche du haut pour y amener trois pièces, faire la suite, ramener la couche du haut.",
  'square2.top.round': "La pièce de devant, deux places à droite",
  'square2.top.round.text': "`/ (-1,0) / (1,1) / (0,-1) / (1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0)` : la pièce de devant va deux places à droite ; les deux à sa droite reculent chacune d'une place vers la gauche.",
  'square2.top.back': "La pièce de devant, une place à droite",
  'square2.top.back.text': "`(1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0) / (-1,0) / (1,1) / (0,-1) /` : la pièce de devant et celle à sa droite avancent chacune d'une place vers la droite ; la troisième vient devant.",

  // ---------- The twelve puzzles added with the Mini Pyraminx ----------
  'minipyraminx.method': "Quatre pointes, un mouvement chacune",
  'minipyraminx.intro.title': "Les pièces du Mini Pyraminx",
  'minipyraminx.intro.text': "Le Mini Pyraminx est la plus petite pyramide : quatre pointes autour d’une pièce du milieu qui apparaît sur chaque face. Les couleurs sont celles du Pyraminx : vert devant, bleu à droite, rouge à gauche, jaune en bas. Chaque pointe tourne seule, donc un mouvement ne déplace jamais une autre pointe. Choisissez une sorte de pièce ci-dessous et regardez les mouvements : les pièces de cette sorte gardent leurs couleurs, les autres sont grises.",
  'minipyraminx.intro.tips': "Pointes",
  'minipyraminx.intro.core': "Pièce du milieu",
  'minipyraminx.notation.title': "Comment on écrit les mouvements",
  'minipyraminx.notation.text': "Tenez-le face jaune en bas et une face vers vous. Chaque pointe a une petite lettre : `u` le haut, `l` la gauche, `r` la droite, `b` l’arrière. Une lettre tourne cette pointe d’un tiers de tour, dans le sens horaire en regardant la pointe ; un ' la tourne dans l’autre sens.\n\nAppuyez sur chaque mouvement ci-dessous pour le voir.",
  'move.minipyraminx.u': "`u` : la pointe du haut, dans le sens horaire vue d’en haut. Rien d’autre ne bouge.",
  'move.minipyraminx.ui': "`u'` : la pointe du haut dans l’autre sens.",
  'move.minipyraminx.l': "`l` : la pointe de gauche, dans le sens horaire en la regardant.",
  'move.minipyraminx.r': "`r` : la pointe de droite, dans le sens horaire en la regardant.",
  'move.minipyraminx.b': "`b` : la pointe arrière, dans le sens horaire vue de derrière.",
  'minipyraminx.tips.title': "1. Les pointes",
  'minipyraminx.tips.text': "But : tout le casse-tête. Une pointe est soit bonne, soit décalée d’un tiers de tour d’un côté ou de l’autre ; chacune demande donc un mouvement au plus, et l’ordre n’a pas d’importance.",
  'minipyraminx.tips.one': "Pointe du haut",
  'minipyraminx.tips.one.text': "Seule la pointe du haut est décalée : `u` la remet. Si elle l’avait été dans l’autre sens, `u'` suffirait.",
  'minipyraminx.tips.back': "Pointe arrière",
  'minipyraminx.tips.back.text': "Seule la pointe arrière est décalée, de l’autre côté : `b'`.",
  'minipyraminx.tips.all': "Les quatre",
  'minipyraminx.tips.all.text': "Toutes les pointes sont décalées : un mouvement pour chacune, `u l' r b`.",
  'masterpyraminx.method': "Pièces de coin et pointes, milieux d’arête, puis les ailes trois par trois",
  'masterpyraminx.intro.title': "Les pièces du Master Pyraminx",
  'masterpyraminx.intro.text': "Le Master Pyraminx est un Pyraminx à quatre couches. À chaque coin se trouvent une pointe et, en dessous, une pièce de coin ; chaque face a une pièce en son milieu ; chaque arête compte trois pièces : une pièce du milieu entre deux ailes. Couleurs : vert devant, bleu à droite, rouge à gauche, jaune en bas. Choisissez une sorte de pièce ci-dessous et regardez les mouvements : les pièces de cette sorte gardent leurs couleurs, les autres sont grises.",
  'masterpyraminx.intro.tips': "Pointes",
  'masterpyraminx.intro.corners': "Pièces de coin",
  'masterpyraminx.intro.centres': "Milieux de face",
  'masterpyraminx.intro.middles': "Milieux d’arête",
  'masterpyraminx.intro.wings': "Ailes",
  'masterpyraminx.notation.title': "Comment on écrit les mouvements",
  'masterpyraminx.notation.text': "Les coins ont les lettres du Pyraminx : `U` le haut, `L` la gauche, `R` la droite, `B` l’arrière. Une petite lettre, comme `u`, tourne la pointe seule. Une majuscule tourne deux couches : la pointe, la pièce de coin et les trois ailes voisines. Avec un w, comme `Uw`, trois couches tournent. Chaque mouvement est un tiers de tour, dans le sens horaire en regardant ce coin ; un ' tourne dans l’autre sens.\n\nAppuyez sur chaque mouvement ci-dessous pour le voir.",
  'move.masterpyraminx.u': "`u` : la pointe du haut seule.",
  'move.masterpyraminx.U': "`U` : les deux couches du haut : la pointe, la pièce de coin et trois ailes.",
  'move.masterpyraminx.Uw': "`Uw` : les trois couches du haut ; les pièces du milieu de trois arêtes tournent aussi.",
  'move.masterpyraminx.Uwi': "`Uw'` : les trois mêmes couches dans l’autre sens.",
  'move.masterpyraminx.L': "`L` : les deux couches du coin gauche, dans le sens horaire en regardant ce coin.",
  'masterpyraminx.first.title': "1. Pièces de coin et pointes",
  'masterpyraminx.first.text': "But : à chaque coin, la pièce de coin et sa pointe montrent les couleurs des faces sur lesquelles elles se trouvent, comme l’indiquent les pièces du milieu des faces. Une pièce de coin ne quitte jamais son coin ; elle ne fait que tourner.",
  'masterpyraminx.first.corner': "Une pièce de coin tournée",
  'masterpyraminx.first.corner.text': "La pièce de coin du haut est tournée par rapport aux milieux des faces : `U` la remet, et sa pointe avec elle.",
  'masterpyraminx.first.tip': "Seulement une pointe",
  'masterpyraminx.first.tip.text': "Seule la pointe du haut est décalée : `u`.",
  'masterpyraminx.middles.title': "2. Les milieux d’arête",
  'masterpyraminx.middles.text': "But : les six pièces du milieu des arêtes en place. Les pièces de coin et les milieux de face restent ; les ailes sont encore mélangées.",
  'masterpyraminx.middles.right': "Trois qui tournent",
  'masterpyraminx.middles.right.text': "`(Lw Uw Lw' Uw')x2` fait tourner trois pièces du milieu, avec leurs ailes : celle de l’arête avant gauche va à l’arête bas gauche, celle de l’arête bas gauche à l’arête avant droite, celle de l’arête avant droite à l’arête avant gauche.",
  'masterpyraminx.middles.left': "Dans l’autre sens",
  'masterpyraminx.middles.left.text': "`(Uw Lw Uw' Lw')x2` fait tourner les trois mêmes dans l’autre sens : avant gauche vers avant droite, avant droite vers bas gauche, bas gauche vers avant gauche.",
  'masterpyraminx.wings.title': "3. Les ailes",
  'masterpyraminx.wings.text': "But : tout le casse-tête. Trois ailes changent de place à la fois et rien d’autre ne bouge.",
  'masterpyraminx.wings.right': "Trois ailes",
  'masterpyraminx.wings.right.text': "`L Uw L' Uw'` : l’aile de l’arête avant gauche, près du coin gauche, va à l’arête avant droite, près du coin droit ; celle-ci va à l’arête bas gauche, près du coin gauche ; celle-ci revient à l’arête avant gauche.",
  'masterpyraminx.wings.left': "Dans l’autre sens",
  'masterpyraminx.wings.left.text': "`Uw L Uw' L'` fait tourner les trois mêmes ailes dans l’autre sens.",
  'professorpyraminx.method': "De l’intérieur vers l’extérieur : coins, pièces d’une seule couleur, pièces intérieures d’arête, milieux d’arête et ailes",
  'professorpyraminx.intro.title': "Les pièces du Professor Pyraminx",
  'professorpyraminx.intro.text': "Le Professor Pyraminx a cinq couches. À chaque coin se trouvent une pointe et une pièce de coin ; chaque face a quatre pièces d’une seule couleur, une au milieu et trois autour ; chaque arête compte cinq pièces : une pièce du milieu, une pièce intérieure de chaque côté et une aile à chaque bout. Couleurs : vert devant, bleu à droite, rouge à gauche, jaune en bas. Choisissez une sorte de pièce ci-dessous et regardez les mouvements : les pièces de cette sorte gardent leurs couleurs, les autres sont grises.",
  'professorpyraminx.intro.tips': "Pointes",
  'professorpyraminx.intro.corners': "Pièces de coin",
  'professorpyraminx.intro.centres': "Pièces d’une seule couleur",
  'professorpyraminx.intro.edges': "Pièces d’arête",
  'professorpyraminx.notation.title': "Comment on écrit les mouvements",
  'professorpyraminx.notation.text': "Les lettres du Pyraminx : `U` le haut, `L` la gauche, `R` la droite, `B` l’arrière. `u` tourne la pointe seule, `U` deux couches, `Uw` trois couches et `4Uw` quatre couches : tout sauf la couche du bas. Chaque mouvement est un tiers de tour, dans le sens horaire en regardant ce coin ; un ' tourne dans l’autre sens.\n\nAppuyez sur chaque mouvement ci-dessous pour le voir.",
  'move.professorpyraminx.u': "`u` : la pointe du haut seule.",
  'move.professorpyraminx.U': "`U` : les deux couches du haut.",
  'move.professorpyraminx.Uw': "`Uw` : les trois couches du haut.",
  'move.professorpyraminx.4Uw': "`4Uw` : les quatre couches du haut ; seule la couche du bas reste.",
  'move.professorpyraminx.4Uwi': "`4Uw'` : les quatre mêmes couches dans l’autre sens.",
  'professorpyraminx.centres.title': "2. Les pièces d’une seule couleur",
  'professorpyraminx.centres.text': "But : sur chaque face, les trois pièces autour du milieu montrent la couleur de la face. Les pièces d’une même couleur sont identiques : chacune peut donc occuper n’importe laquelle des trois places de sa face. Les coins restent.",
  'professorpyraminx.centres.three': "Trois qui tournent",
  'professorpyraminx.centres.three.text': "`4Lw Uw 4Lw' Uw 4Lw Uw' 4Lw' Uw'` en fait tourner trois : une de la face gauche vers le bas, une du bas vers la face droite, une de la face droite vers la face gauche. Des pièces d’arête bougent aussi ; elles seront remises en place plus tard.",
  'professorpyraminx.inner.title': "3. Les pièces intérieures d’arête",
  'professorpyraminx.inner.text': "But : les douze pièces intérieures d’arête, celles à côté du milieu de chaque arête, en place. Ce qui est fait reste.",
  'professorpyraminx.inner.three': "Trois qui tournent",
  'professorpyraminx.inner.three.text': "`(4Lw Uw 4Bw Uw 4Bw' Uw' 4Lw' Uw')x2` fait tourner trois pièces intérieures, chacune avec la pièce du milieu et l’aile à côté : de l’arête avant gauche vers l’arête bas droite, de là vers l’arête avant droite, de là vers l’arête avant gauche.",
  'professorpyraminx.edges.title': "4. Les milieux d’arête et les ailes",
  'professorpyraminx.edges.text': "But : tout le casse-tête. Les pièces du milieu et les ailes changent de place trois par trois, et rien d’autre ne bouge.",
  'professorpyraminx.edges.middle': "Trois pièces du milieu",
  'professorpyraminx.edges.middle.text': "`Lw Uw Lw' Uw'` : la pièce du milieu de l’arête avant gauche va à l’arête avant droite, celle-ci à l’arête bas gauche, celle-ci à l’arête avant gauche.",
  'professorpyraminx.edges.wing': "Trois ailes",
  'professorpyraminx.edges.wing.text': "`4Lw U 4Lw' U'` : l’aile du haut de l’arête avant gauche va en haut de l’arête avant droite, celle-ci au bout arrière de l’arête bas gauche, celle-ci à l’avant gauche.",
  'ultimate.method': "La méthode du Skewb, puis les grosses pièces qui sont retournées",
  'ultimate.intro.title': "Les pièces du Skewb Ultimate",
  'ultimate.intro.text': "Le Skewb Ultimate est un Skewb en forme de boule à douze faces. Ses huit petites pièces (trois couleurs chacune) sont les coins du Skewb, ses six grosses pièces (quatre couleurs chacune) les centres, et il tourne de la même façon : chaque mouvement déplace la moitié du casse-tête. Une grosse pièce rentre à sa place de deux façons : elle peut donc être retournée. Choisissez une sorte de pièce ci-dessous pour la voir bouger.",
  'ultimate.intro.small': "Petites pièces",
  'ultimate.intro.big': "Grosses pièces",
  'ultimate.notation.title': "Comment on écrit les mouvements",
  'ultimate.notation.text': "Un mouvement porte le nom de la petite pièce autour de laquelle il tourne : `UFR` est celle en haut-avant-droite, `DBL` celle en bas-arrière-gauche, et ainsi de suite. Le mouvement tourne la moitié du casse-tête autour de cette pièce d’un tiers de tour, dans le sens horaire en la regardant bien en face. Un ' tourne dans l’autre sens.\n\nAppuyez sur chaque mouvement ci-dessous pour le voir.",
  'move.ultimate.UFR': "`UFR` : la moitié autour de la petite pièce haut-avant-droite, dans le sens horaire vue depuis cette pièce. La pièce elle-même tourne sur place.",
  'move.ultimate.UFRi': "`UFR'` : la même moitié dans l’autre sens. `UFR` puis `UFR'` ramènent le casse-tête à son état de départ.",
  'move.ultimate.UBL': "`UBL` : la moitié autour de la petite pièce haut-arrière-gauche.",
  'move.ultimate.DFR': "`DFR` : la moitié autour de la petite pièce bas-avant-droite.",
  'ultimate.layer.title': "1. Le bas",
  'ultimate.layer.text': "But : la grosse pièce du bas et les quatre petites pièces autour, leurs couleurs s’accordant.",
  'ultimate.layer.left': "En haut devant à gauche",
  'ultimate.layer.left.text': "La petite pièce est en haut devant à gauche : `UFR'` la descend à sa place, devant à droite.",
  'ultimate.layer.back': "En haut derrière à droite",
  'ultimate.layer.back.text': "La petite pièce est en haut derrière à droite : `UFR` la descend devant à droite.",
  'ultimate.layer.twisted': "En place, tournée",
  'ultimate.layer.twisted.text': "La petite pièce est à sa place, en bas devant à droite, mais tournée : `UFL UFR UFL' UFR'` la remet dans le bon sens.",
  'ultimate.big.title': "2. Les grosses pièces",
  'ultimate.big.text': "But : chaque grosse pièce à sa place. Elle peut encore être retournée ; c’est la dernière étape. Le bas reste.",
  'ultimate.big.three': "Trois qui tournent",
  'ultimate.big.three.text': "La pièce arrière va devant, celle de devant en haut, celle du haut derrière : `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'ultimate.big.pairs': "Deux paires échangées",
  'ultimate.big.pairs.text': "L’arrière et la gauche échangent leur place, le haut et l’avant aussi : `UFR UBR UFR' UFL' UBR' UFL' UBR UFL`.",
  'ultimate.small.title': "3. Les petites pièces du haut",
  'ultimate.small.text': "But : chaque petite pièce tournée dans le bon sens. Les grosses pièces restent à leur place ; certaines se retournent en chemin.",
  'ultimate.small.four': "Quatre tournées",
  'ultimate.small.four.text': "Les quatre petites pièces du haut sont tournées : `(UFR' UFL UFR UFL')x2`. Les grosses pièces de droite, de gauche, du haut et de devant se retournent avec elles.",
  'ultimate.small.two': "Deux tournées",
  'ultimate.small.two.text': "Seules deux pièces opposées, devant à droite et derrière à gauche, sont tournées : `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",
  'ultimate.flips.title': "4. Grosses pièces retournées",
  'ultimate.flips.text': "But : tout le casse-tête. Chaque grosse pièce montre quatre couleurs et rentre à sa place de deux façons ; celles qui sont à l’envers se retournent deux par deux.",
  'ultimate.flips.top': "Haut et devant",
  'ultimate.flips.top.text': "La pièce du haut et celle de devant sont retournées : `UBR UBL' UBR' UBL UFL UFR' UFL' UFR UFL UFR' UFL' UFR UBR UBL' UBR' UBL`.",
  'ultimate.flips.side': "Devant et droite",
  'ultimate.flips.side.text': "La pièce de devant et celle de droite sont retournées : `DFL' UFL DFL UFL' UFR' DFR UFR DFR' UFR' DFR UFR DFR' DFL' UFL DFL UFL'`.",
  'ultimate.flips.four': "Quatre d’un coup",
  'ultimate.flips.four.text': "Les pièces de droite, de gauche, du haut et de devant sont toutes retournées : `(UFR' UFL UFR UFL')x6`.",
  'dino4.method': "Une couleur à la fois : vert, bleu, puis jaune et rouge",
  'dino4.intro.title': "Les pièces du Dino à quatre couleurs",
  'dino4.intro.text': "Ce Dino a quatre couleurs au lieu de six. Chacune de ses douze arêtes montre une couleur des deux côtés, trois arêtes de chaque couleur, et il est résolu quand les trois arêtes autour d’un coin ont la même couleur : ici rouge autour du coin haut-avant-droite, bleu autour du coin haut-arrière-gauche, jaune autour du coin bas-avant-gauche et vert autour du coin bas-arrière-droite. Les arêtes d’une même couleur sont identiques : chacune des trois peut occuper n’importe quelle place de sa couleur. Choisissez une couleur ci-dessous et regardez les mouvements.",
  'dino4.intro.green': "Vert",
  'dino4.intro.blue': "Bleu",
  'dino4.intro.yellow': "Jaune",
  'dino4.intro.red': "Rouge",
  'dino4.first.title': "1. Vert",
  'dino4.first.text': "But : les trois arêtes vertes ensemble autour d’un coin, ici celui en bas-arrière-droite.",
  'dino4.first.top': "En haut derrière",
  'dino4.first.top.text': "Une arête verte est en haut derrière : `UBR` la descend derrière à droite.",
  'dino4.first.front': "En bas devant",
  'dino4.first.front.text': "Une arête verte est en bas devant : `DFR'` la ramène en bas à droite.",
  'dino4.second.title': "2. Bleu",
  'dino4.second.text': "But : les trois arêtes bleues autour du coin haut-arrière-gauche, le vert toujours entier. `UBL` fait tourner entre elles les trois places du bleu : on peut donc toujours amener une arête libre en haut à gauche ou en haut derrière.",
  'dino4.second.left': "Depuis en haut à droite",
  'dino4.second.left.text': "Une arête bleue en haut à droite va en haut à gauche : `UFL UFR' UFL'`. L’arête en haut à gauche va devant à droite, celle de devant à droite en haut à droite ; aucune arête verte ne bouge.",
  'dino4.second.back': "Depuis en haut devant",
  'dino4.second.back.text': "Une arête bleue en haut devant va en haut derrière : `UBR' UFR UBR`. L’arête en haut derrière va devant à droite, celle de devant à droite en haut devant.",
  'dino4.last.title': "3. Jaune et rouge",
  'dino4.last.text': "But : tout le casse-tête. Il reste six arêtes, trois jaunes et trois rouges. Quand le jaune est entier autour du coin bas-avant-gauche, le rouge l’est aussi. `DFL` fait tourner entre elles les trois places du jaune.",
  'dino4.last.left': "Depuis devant à droite",
  'dino4.last.left.text': "Une arête jaune devant à droite va devant à gauche : `UFL' UFR UFL`. L’arête de devant à gauche va en haut à droite, celle d’en haut à droite devant à droite.",
  'dino4.last.down': "Depuis en haut devant",
  'dino4.last.down.text': "Une arête jaune en haut devant va en bas devant : `DFR UFR' DFR'`. L’arête en bas devant va en haut à droite, celle d’en haut à droite en haut devant.",
  'redi.method': "Les coins d’abord, puis les arêtes trois par trois",
  'redi.intro.title': "Les pièces du Redi Cube",
  'redi.intro.text': "Le Redi Cube tourne autour de ses coins comme un Dino, mais ses coins sont aussi des pièces : huit coins (trois couleurs) et douze arêtes (deux couleurs). Un mouvement fait pivoter un coin sur place et fait tourner d’un tiers de tour les trois arêtes autour de lui. Un coin ne quitte jamais sa place. Les couleurs sont celles d’un 3x3 : blanc en haut, jaune en bas, vert devant, rouge à droite. Choisissez une sorte de pièce ci-dessous pour la voir bouger.",
  'redi.intro.corners': "Coins",
  'redi.intro.edges': "Arêtes",
  'redi.corners.title': "1. Les coins",
  'redi.corners.text': "But : chaque coin tourné de sorte que ses couleurs soient sur les bonnes faces. Un coin ne quitte jamais sa place : un mouvement de lui-même le remet donc bien ; les arêtes autour de lui sont réglées à l’étape suivante.",
  'redi.corners.clock': "Tourné dans le sens horaire",
  'redi.corners.clock.text': "Le coin haut-avant-droite est tourné dans le sens horaire : `UFR'` le remet.",
  'redi.corners.anti': "Tourné dans l’autre sens",
  'redi.corners.anti.text': "Le coin haut-avant-droite est tourné dans le sens anti-horaire : `UFR` le remet.",
  'redi.edges.title': "2. Les arêtes",
  'redi.edges.text': "But : tout le casse-tête. Trois arêtes tournent à la fois ; les coins pivotent en chemin et reviennent.",
  'redi.edges.right': "Trois qui tournent",
  'redi.edges.right.text': "L’arête en haut devant va derrière à droite, celle de derrière à droite en haut à droite, celle d’en haut à droite en haut devant : `UBR UFR UBR' UFR'`.",
  'redi.edges.left': "Dans l’autre sens",
  'redi.edges.left.text': "L’arête en haut devant va en haut à droite, celle d’en haut à droite derrière à droite, celle de derrière à droite en haut devant : `UFR UBR UFR' UBR'`.",
  'ivy.method': "Les coins d’abord, puis les feuilles trois par trois",
  'ivy.intro.title': "Les pièces de l’Ivy Cube",
  'ivy.intro.text': "L’Ivy Cube ne tourne qu’autour de quatre de ses coins. Il a dix pièces : les quatre coins qui tournent (trois couleurs) et une feuille sur chaque face (une couleur, six en tout) ; les pointes des feuilles se rejoignent aux quatre coins qui ne tournent pas. Un mouvement fait pivoter un coin sur place et fait tourner d’un tiers de tour les trois feuilles autour de lui. Un coin ne quitte jamais sa place. Les couleurs sont celles d’un 3x3 : blanc en haut, jaune en bas, vert devant, rouge à droite. Choisissez une sorte de pièce ci-dessous pour la voir bouger.",
  'ivy.intro.corners': "Coins",
  'ivy.intro.leaves': "Feuilles",
  'ivy.notation.title': "Comment on écrit les mouvements",
  'ivy.notation.text': "Un mouvement porte le nom de son coin : `UFR` haut-avant-droite, `DBR` bas-arrière-droite, `UBL` haut-arrière-gauche, `DFL` bas-avant-gauche. Il fait tourner ce coin et les trois feuilles autour de lui d’un tiers de tour, dans le sens horaire quand on regarde le coin. Un ' tourne dans l’autre sens.\n\nAppuyez sur chaque mouvement ci-dessous pour le voir.",
  'move.ivy.UFR': "`UFR` : le coin haut-avant-droite et les trois feuilles autour de lui tournent, sens horaire vu depuis le coin.",
  'move.ivy.UFRi': "`UFR'` : le même coin et les mêmes feuilles dans l’autre sens.",
  'move.ivy.UBL': "`UBL` : le coin haut-arrière-gauche et ses trois feuilles.",
  'move.ivy.DFL': "`DFL` : le coin bas-avant-gauche et ses trois feuilles.",
  'move.ivy.DBR': "`DBR` : le coin bas-arrière-droite et ses trois feuilles.",
  'ivy.corners.title': "1. Les coins",
  'ivy.corners.text': "But : chaque coin tourné de sorte que ses couleurs soient sur les bonnes faces. Un coin ne quitte jamais sa place : un mouvement de lui-même le remet donc bien ; les feuilles sont réglées à l’étape suivante.",
  'ivy.corners.clock': "Tourné dans le sens horaire",
  'ivy.corners.clock.text': "Le coin haut-avant-droite est tourné dans le sens horaire : `UFR'` le remet.",
  'ivy.corners.anti': "Tourné dans l’autre sens",
  'ivy.corners.anti.text': "Le coin haut-avant-droite est tourné dans le sens anti-horaire : `UFR` le remet.",
  'ivy.leaves.title': "2. Les feuilles",
  'ivy.leaves.text': "But : tout le casse-tête. Trois feuilles changent de place à la fois ; les coins pivotent en chemin et reviennent.",
  'ivy.leaves.right': "Trois qui tournent",
  'ivy.leaves.right.text': "La feuille du haut va derrière, celle de derrière devant, celle de devant en haut : `UFR UBL UFR' UBL'`.",
  'ivy.leaves.left': "Dans l’autre sens",
  'ivy.leaves.left.text': "La feuille du haut va devant, celle de devant derrière, celle de derrière en haut : `UBL UFR UBL' UFR'`.",
  'domino.method': "Les coins d’abord, puis les arêtes",
  'domino.intro.title': "Les pièces du 2x3x3",
  'domino.intro.text': "Le 2x3x3 est un 3x3 sans sa couche du milieu : un haut blanc et un bas jaune, chacun avec un centre, quatre arêtes et quatre coins. Le haut et le bas tournent par quarts de tour ; les quatre côtés seulement par demi-tours, sinon le casse-tête changerait de forme. Aucune pièce n’est donc jamais mal orientée ni retournée : elle doit seulement atteindre sa place. Choisissez une sorte de pièce ci-dessous pour la voir bouger.",
  'domino.intro.corners': "Coins",
  'domino.intro.edges': "Arêtes",
  'domino.notation.title': "Comment on écrit les mouvements",
  'domino.notation.text': "`U` tourne la couche du haut d’un quart de tour, dans le sens horaire vu d’en haut ; `D` la couche du bas, dans le sens horaire vu d’en dessous ; un ' tourne dans l’autre sens, un 2 fait un demi-tour. Les quatre côtés ne tournent que par demi-tours : `R2`, `L2`, `F2`, `B2`.\n\nAppuyez sur chaque mouvement ci-dessous pour le voir.",
  'move.domino.R2': "`R2` : le côté droit d’un demi-tour : ses pièces du haut descendent et ses pièces du bas montent.",
  'domino.corners.title': "1. Les coins",
  'domino.corners.text': "But : les huit coins en place : les blancs en haut, les jaunes en bas, les couleurs latérales s’accordant. Les arêtes viennent ensuite.",
  'domino.corners.down': "Un côté à l’envers",
  'domino.corners.down.text': "Les coins de droite sont dans la mauvaise couche, jaune au-dessus et blanc en dessous : `R2`.",
  'domino.corners.turn': "Une couche tournée",
  'domino.corners.turn.text': "La couche du haut est décalée d’un quart de tour : `U` la remet.",
  'domino.corners.three': "Trois qui tournent",
  'domino.corners.three.text': "Trois coins tournent et rien d’autre ne bouge : celui en haut-arrière-gauche va en bas-arrière-droite, celui en bas-arrière-droite en haut-arrière-droite, celui en haut-arrière-droite en haut-arrière-gauche : `R2 U F2 U' R2 U R2 U F2 U' R2 U'`.",
  'domino.edges.title': "2. Les arêtes",
  'domino.edges.text': "But : tout le casse-tête. Les coins restent.",
  'domino.edges.three': "Trois qui tournent",
  'domino.edges.three.text': "Trois arêtes tournent et rien d’autre ne bouge : celle du haut derrière va en haut à droite, celle du haut à droite en bas devant, celle du bas devant en haut derrière : `(R2 U F2 U F2 U' R2 U')x2`.",
  'domino.edges.swap': "Deux qui échangent leur place",
  'domino.edges.swap.text': "Les arêtes du haut devant et du haut derrière échangent leur place : `U2 R2 U2 R2 U2 R2`.",
  'cuboid334.method': "Du milieu vers l’extérieur : arêtes verticales, centres latéraux, coins, arêtes du haut et du bas",
  'cuboid334.intro.title': "Les pièces du 3x3x4",
  'cuboid334.intro.text': "Le 3x3x4 est un 3x3 haut de quatre couches. Les couches du haut et du bas sont celles d’un 3x3. Les deux couches du milieu contiennent huit arêtes verticales, aux quatre coins verticaux du casse-tête, et huit centres latéraux, deux de chaque côté. Les couches tournent par quarts de tour ; les quatre côtés seulement par demi-tours. Choisissez une sorte de pièce ci-dessous pour la voir bouger.",
  'cuboid334.intro.inner': "Arêtes verticales",
  'cuboid334.intro.centres': "Centres",
  'cuboid334.intro.corners': "Coins",
  'cuboid334.intro.outer': "Arêtes du haut et du bas",
  'cuboid334.notation.title': "Comment on écrit les mouvements",
  'cuboid334.notation.text': "`U` tourne la couche du haut et `D` celle du bas d’un quart de tour ; avec un w, comme `Uw`, la couche voisine tourne aussi. Ainsi `Uw U'` tourne une couche du milieu seule. Un ' tourne dans l’autre sens, un 2 fait un demi-tour. Les quatre côtés ne tournent que par demi-tours : `R2`, `L2`, `F2`, `B2`.\n\nAppuyez sur chaque mouvement ci-dessous pour le voir.",
  'move.cuboid334.Uw': "`Uw` : les deux couches du haut ensemble, un quart de tour dans le sens horaire vu d’en haut.",
  'move.cuboid334.Uwi': "`Uw'` : les deux mêmes couches dans l’autre sens.",
  'cuboid334.inner.title': "1. Les arêtes verticales",
  'cuboid334.inner.text': "But : les huit arêtes verticales des deux couches du milieu en place. Rien d’autre n’a encore à être conservé.",
  'cuboid334.inner.layer': "Une couche du milieu tournée",
  'cuboid334.inner.layer.text': "La couche du milieu supérieure est décalée d’un quart de tour : `Uw U'` la tourne seule.",
  'cuboid334.inner.half': "Un côté dans le mauvais sens",
  'cuboid334.inner.half.text': "Les quatre arêtes verticales de droite sont dans le mauvais sens, celles de devant à l’arrière et celles de derrière à l’avant : `R2`.",
  'cuboid334.inner.three': "Trois qui tournent",
  'cuboid334.inner.three.text': "Trois arêtes verticales tournent : celle de la couche du milieu supérieure, derrière à gauche, va à la couche inférieure, derrière à droite ; celle-ci va à la couche supérieure, derrière à droite ; celle-ci à la couche supérieure, derrière à gauche : `R2 Uw F2 Uw' R2 Uw R2 Uw F2 Uw' R2 Uw'`. Trois coins bougent aussi ; ils seront remis en place plus tard.",
  'cuboid334.centres.title': "2. Les centres latéraux",
  'cuboid334.centres.text': "But : chaque côté montre sa couleur sur ses deux centres. Les arêtes verticales restent. Tournez tout le casse-tête pour que les deux centres à échanger soient dans la couche du milieu supérieure, un devant et un derrière.",
  'cuboid334.centres.swap': "Devant et derrière échangés",
  'cuboid334.centres.swap.text': "Les centres supérieurs de l’avant et de l’arrière échangent leur place : `Uw2 R2 Uw2 R2 Uw2 R2`. Deux arêtes du haut changent de place avec eux ; elles seront remises en place plus tard.",
  'cuboid334.corners.title': "3. Les coins",
  'cuboid334.corners.text': "But : les huit coins en place. Les deux couches du milieu restent telles quelles.",
  'cuboid334.outer.title': "4. Les arêtes du haut et du bas",
  'cuboid334.outer.text': "But : tout le casse-tête. Les coins et les couches du milieu restent.",
  'cuboid334.outer.swap': "Deux qui échangent leur place",
  'cuboid334.outer.swap.text': "Les arêtes du haut à droite et du bas à droite échangent leur place : `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid344.method': "Pièces d’une seule couleur, la tranche du milieu, les coins, les autres arêtes",
  'cuboid344.intro.title': "Les pièces du 3x4x4",
  'cuboid344.intro.text': "Le 3x4x4 fait trois couches de large, quatre de haut et quatre de profondeur. Les faces de droite et de gauche sont des 4x4 et tournent par quarts de tour ; les quatre autres côtés seulement par demi-tours. Ses pièces : seize pièces d’une seule couleur à l’intérieur des faces, les quatre arêtes de la tranche du milieu entre la droite et la gauche, huit coins et seize autres arêtes. Choisissez une sorte de pièce ci-dessous pour la voir bouger.",
  'cuboid344.intro.centres': "Pièces d’une seule couleur",
  'cuboid344.intro.slice': "Arêtes de la tranche",
  'cuboid344.intro.corners': "Coins",
  'cuboid344.intro.edges': "Autres arêtes",
  'cuboid344.notation.title': "Comment on écrit les mouvements",
  'cuboid344.notation.text': "`R` et `L` tournent la face de droite et celle de gauche d’un quart de tour, dans le sens horaire en regardant la face ; un ' tourne dans l’autre sens. Les autres côtés ne tournent que par demi-tours : `U2`, `D2`, `F2`, `B2`. Avec un w, comme `Uw2`, la couche sous la face tourne avec elle.\n\nAppuyez sur chaque mouvement ci-dessous pour le voir.",
  'move.cuboid344.R': "`R` : la face de droite d’un quart de tour, dans le sens horaire vue de la droite.",
  'move.cuboid344.Ri': "`R'` : la face de droite dans l’autre sens.",
  'move.cuboid344.U2': "`U2` : la couche du haut d’un demi-tour.",
  'move.cuboid344.Uw2': "`Uw2` : les deux couches du haut ensemble d’un demi-tour.",
  'cuboid344.centres.title': "1. Les pièces d’une seule couleur",
  'cuboid344.centres.text': "But : les pièces à l’intérieur de chaque face montrent la couleur de la face : quatre à droite et à gauche, deux sur chacun des autres côtés. Rien d’autre n’a encore à être conservé.",
  'cuboid344.centres.outer': "Devant et derrière",
  'cuboid344.centres.outer.text': "La pièce supérieure à l’intérieur de l’avant va à l’arrière, et une pièce de l’arrière vient à l’avant : `U2 F2 Uw2 F2 U2 Uw2`. D’autres pièces bougent aussi ; elles seront remises en place plus tard.",
  'cuboid344.centres.side': "Droite et gauche",
  'cuboid344.centres.side.text': "Une pièce à l’intérieur de la face de droite, celle du haut derrière, va à la face de gauche, et une pièce de la face de gauche prend sa place : `U2 R Uw2 L' Uw2 L Uw2 R' U2 Uw2`. D’autres pièces bougent aussi ; elles seront remises en place plus tard.",
  'cuboid344.slice.title': "2. La tranche du milieu",
  'cuboid344.slice.text': "But : les quatre arêtes de la tranche du milieu, entre les faces de droite et de gauche, en place. Elles ne changent jamais de place qu’entre elles.",
  'cuboid344.slice.three': "Trois qui tournent",
  'cuboid344.slice.three.text': "Trois arêtes de la tranche tournent et rien d’autre ne bouge : celle du haut derrière va en bas devant, celle du bas devant en haut devant, celle du haut devant en haut derrière : `R2 F2 R2 U2 R2 F2 R2 U2`.",
  'cuboid344.corners.title': "3. Les coins",
  'cuboid344.corners.text': "But : les huit coins en place. Les pièces d’une seule couleur et la tranche restent.",
  'cuboid344.corners.turn': "Une face tournée",
  'cuboid344.corners.turn.text': "La face de droite est décalée d’un quart de tour : `R` la remet.",
  'cuboid344.corners.three': "Trois qui tournent",
  'cuboid344.corners.three.text': "Trois coins tournent et rien d’autre ne bouge : celui du haut derrière à droite va en haut devant à gauche, celui du haut devant à gauche en bas devant à gauche, celui du bas devant à gauche en haut derrière à droite : `R D2 R' U2 R D2 R' U2`.",
  'cuboid344.edges.title': "4. Les autres arêtes",
  'cuboid344.edges.text': "But : tout le casse-tête. Tout ce qui est déjà fait reste.",
  'cuboid344.edges.three': "Trois qui tournent",
  'cuboid344.edges.three.text': "Trois arêtes tournent et rien d’autre ne bouge : celle du haut derrière à gauche va en haut à gauche, moitié avant ; celle-ci va à la place supérieure devant à droite ; celle-ci derrière à gauche : `R U2 R' U2 Uw2 R U2 R' U2 Uw2`.",
  'cuboid344.edges.four': "Haut et bas échangés",
  'cuboid344.edges.four.text': "Les deux arêtes en haut à droite échangent leur place avec les deux en bas à droite : `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid355.method': "Pièces d’une seule couleur, la tranche du milieu, les coins, les autres arêtes",
  'cuboid355.intro.title': "Les pièces du 3x5x5",
  'cuboid355.intro.text': "Le 3x5x5 fait trois couches de large, cinq de haut et cinq de profondeur. Les faces de droite et de gauche sont des 5x5 et tournent par quarts de tour ; les quatre autres côtés par demi-tours (un quart de tour déforme le cube). Ses pièces : trente pièces d’une seule couleur à l’intérieur des faces (celle du centre exact de chaque face ne quitte jamais sa place), les quatre arêtes de la tranche du milieu entre la droite et la gauche, huit coins et vingt-quatre autres arêtes. Choisissez une sorte de pièce ci-dessous pour la voir bouger.",
  'cuboid355.intro.centres': "Pièces d’une seule couleur",
  'cuboid355.intro.slice': "Arêtes de la tranche",
  'cuboid355.intro.corners': "Coins",
  'cuboid355.intro.edges': "Autres arêtes",
  'cuboid355.notation.title': "Comment on écrit les mouvements",
  'cuboid355.notation.text': "`R` et `L` tournent la face de droite et celle de gauche d’un quart de tour, dans le sens horaire en regardant la face ; un ' tourne dans l’autre sens. Les autres côtés tournent ici par demi-tours : `U2`, `D2`, `F2`, `B2` ; un quart de tour comme `U` déforme le cube et ne sert pas dans cette leçon. Avec un w, comme `Uw2`, la couche sous la face tourne avec elle.\n\nAppuyez sur chaque mouvement ci-dessous pour le voir.",
  'move.cuboid355.R': "`R` : la face de droite d’un quart de tour, dans le sens horaire vue de la droite.",
  'move.cuboid355.Ri': "`R'` : la face de droite dans l’autre sens.",
  'move.cuboid355.U2': "`U2` : la couche du haut d’un demi-tour.",
  'move.cuboid355.Uw2': "`Uw2` : les deux couches du haut ensemble d’un demi-tour.",
  'cuboid355.centres.title': "1. Les pièces d’une seule couleur",
  'cuboid355.centres.text': "But : les pièces à l’intérieur de chaque face montrent la couleur de la face : neuf à droite et à gauche, trois sur chacun des autres côtés. Rien d’autre n’a encore à être conservé.",
  'cuboid355.centres.beside': "À côté du centre",
  'cuboid355.centres.beside.text': "Sur la face de droite, la pièce juste derrière le centre va à la place juste devant lui, celle de devant va à la face de gauche, et une pièce de la face de gauche vient à droite : `Uw2 R2 Uw2 Fw2 Uw2 R2 Uw2 Fw2`. D’autres pièces bougent aussi ; elles seront remises en place plus tard.",
  'cuboid355.slice.title': "2. La tranche du milieu",
  'cuboid355.slice.text': "But : les quatre arêtes de la tranche du milieu, entre les faces de droite et de gauche, en place. Elles ne changent jamais de place qu’entre elles.",
  'cuboid355.slice.two': "Deux échangées",
  'cuboid355.slice.two.text': "Les deux arêtes du haut de la tranche ont échangé leurs places : `U2` les remet. L’intérieur des faces garde ses couleurs.",
  'cuboid355.corners.title': "3. Les coins",
  'cuboid355.corners.text': "But : les huit coins en place. Les pièces d’une seule couleur et la tranche restent.",
  'cuboid355.edges.title': "4. Les autres arêtes",
  'cuboid355.edges.text': "But : tout le casse-tête. Tout ce qui est déjà fait reste.",
  'cuboid355.edges.middle': "Trois au milieu",
  'cuboid355.edges.middle.text': "Trois arêtes à mi-hauteur tournent et rien d’autre ne bouge : celle de derrière à droite va devant à droite, celle-ci devant à gauche, celle-ci derrière à droite : `Uw2 R2 Uw2 F2 Uw2 R2 Uw2 F2`.",
  'cuboid355.edges.swap': "Haut et bas échangés",
  'cuboid355.edges.swap.text': "Les trois arêtes en haut à droite échangent leurs places avec les trois en bas à droite, et à mi-hauteur celles de devant à droite et de devant à gauche aussi : `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`. Si, trois par trois, il reste toujours deux arêtes à échanger, faites-le une fois, puis continuez trois par trois.",
  'crystal.method': "Les coins comme sur un Kilominx, puis les arêtes trois par trois",
  'crystal.intro.title': "Les pièces du Pyraminx Crystal",
  'crystal.intro.text': "Le Pyraminx Crystal a douze faces comme un Megaminx mais pas de centres : vingt coins (trois couleurs) et trente arêtes (deux couleurs), et ses coupes sont plus profondes. Les coins seuls forment un Kilominx et se résolvent de la même façon ; ensuite les arêtes tournent trois par trois. Choisissez une sorte de pièce ci-dessous pour la voir bouger.",
  'crystal.intro.corners': "Coins",
  'crystal.intro.edges': "Arêtes",
  'crystal.co.title': "4. Coins blancs tournés",
  'crystal.co.text': "But : les vingt coins bons. Les arêtes sont encore mélangées.",
  'crystal.edges.title': "5. Les arêtes",
  'crystal.edges.text': "But : tout le casse-tête. Trois arêtes tournent à la fois et aucun coin ne bouge.",
  'crystal.edges.right': "Trois qui tournent",
  'crystal.edges.right.text': "`DR U DR' U'` : l’arête entre la face avant et la face rouge va entre la face rouge et celle qui est derrière elle (`BR`) ; celle-ci va entre la face avant et la face bleu clair (`DL`) ; celle-ci vient entre la face avant et la face rouge.",
  'crystal.edges.left': "Dans l’autre sens",
  'crystal.edges.left.text': "`U DR U' DR'` fait tourner les trois mêmes arêtes dans l’autre sens.",
  'teraminx.method': "Trois pièces à la fois : les pièces d’une seule couleur, puis les arêtes, puis les coins",
  'teraminx.intro.title': "Les pièces du Teraminx",
  'teraminx.intro.text': "Le Teraminx est un Megaminx avec deux couches de plus sous chaque face. Sur chaque face, trente pièces de la même couleur entourent le centre en deux anneaux ; chaque arête compte cinq pièces : une pièce du milieu, une pièce intérieure de chaque côté et une pièce extérieure à chaque bout ; les coins sont ceux d’un Megaminx. Comme sur le Gigaminx, les pièces sont mises en place trois par trois : d’abord les pièces d’une seule couleur, puis les arêtes, puis les coins.",
  'teraminx.intro.centres': "Pièces d’une seule couleur",
  'teraminx.intro.edges': "Pièces d’arête",
  'teraminx.intro.corners': "Coins",
  'teraminx.notation.title': "Comment on écrit les mouvements",
  'teraminx.notation.text': "Les lettres du Megaminx : `U` le haut, `F` l’avant, `R` et `L` les faces supérieures à côté de l’avant, `DR` et `DL` celles en dessous. Une lettre seule tourne uniquement la face ; avec un w, comme `Uw`, la couche sous la face tourne avec elle ; `3Uw` tourne la face et les deux couches en dessous. Un mouvement est un cinquième de tour, dans le sens horaire en regardant cette face ; ' dans l’autre sens ; 2 deux cinquièmes.",
  'move.teraminx.U': "`U` : la face du haut seule, un cinquième de tour dans le sens horaire vue d’en haut.",
  'move.teraminx.Uw': "`Uw` : la face du haut avec la couche en dessous.",
  'move.teraminx.3Uw': "`3Uw` : la face du haut avec les deux couches en dessous.",
  'move.teraminx.3Uwi': "`3Uw'` : les trois mêmes couches dans l’autre sens.",
  'teraminx.centres.title': "1. Les pièces d’une seule couleur",
  'teraminx.centres.text': "But : sur chaque face, le centre et les trente pièces autour montrent une seule couleur. Les pièces d’une même couleur et d’un même type sont identiques : chacune peut occuper n’importe quelle place de ce type sur sa face. Travaillez du centre vers l’extérieur, dans l’ordre des cas ci-dessous : chaque séquence ne dérange que les types qui viennent après elle.",
  'teraminx.centres.cross': "Contre le centre",
  'teraminx.centres.cross.text': "`F 3Uw F' 3Uw'` fait tourner trois des pièces qui touchent un centre.",
  'teraminx.centres.points': "Entre elles",
  'teraminx.centres.points.text': "`F 3DRw F' 3Uw F 3DRw' F' 3Uw'` fait tourner trois des autres pièces de l’anneau intérieur, celles aux coins du centre.",
  'teraminx.centres.outerCross': "Anneau extérieur, milieu d’un côté",
  'teraminx.centres.outerCross.text': "`F Uw F' Uw'` fait tourner trois des pièces de l’anneau extérieur situées au milieu d’un côté.",
  'teraminx.centres.between': "Anneau extérieur, à côté du milieu",
  'teraminx.centres.between.text': "`F 3DRw F' Uw F 3DRw' F' Uw'` fait tourner trois des pièces de l’anneau extérieur situées à côté du milieu d’un côté.",
  'teraminx.centres.betweenOther': "De l’autre côté du milieu",
  'teraminx.centres.betweenOther.text': "`F DRw F' 3Uw F DRw' F' 3Uw'` fait de même pour les pièces de l’autre côté du milieu.",
  'teraminx.centres.outerPoints': "Anneau extérieur, coins",
  'teraminx.centres.outerPoints.text': "`F DRw F' Uw F DRw' F' Uw'` fait tourner trois des pièces de coin de l’anneau extérieur.",
  'teraminx.edges.title': "2. Les arêtes",
  'teraminx.edges.text': "But : chaque arête entière : ses cinq pièces à la bonne place et dans le bon sens. Les pièces d’une seule couleur restent comme elles sont.",
  'teraminx.edges.middle': "Pièces du milieu",
  'teraminx.edges.middle.text': "`F U F' U'` fait tourner trois pièces du milieu d’arêtes.",
  'teraminx.edges.inner': "Pièces intérieures",
  'teraminx.edges.inner.text': "`F DR F' 3Uw F DR' F' 3Uw'` fait tourner trois des pièces à côté du milieu.",
  'teraminx.edges.outer': "Pièces extérieures",
  'teraminx.edges.outer.text': "`F DR F' Uw F DR' F' Uw'` fait tourner trois des pièces voisines des coins.",
  'square0.method': "Retour au cube, le milieu, puis la couche jaune et la couche blanche",
  'square0.intro.title': "Les pièces du Square-0",
  'square0.intro.text': "Le Square-0 est le plus simple des casse-tête Square : chaque couche est faite de quatre blocs de coin, et le milieu de deux moitiés. Le haut et le bas tournent par quarts de tour, et `/` retourne la moitié droite du casse-tête. Les blocs ne sont pas symétriques : un bloc qui arrive dans l’autre couche y est en miroir, et la forme du cube est perdue tant que chaque bloc n’est pas revenu dans sa propre couche. Choisissez une sorte de pièce ci-dessous pour la voir bouger.",
  'square0.intro.blocks': "Blocs de coin",
  'square0.intro.middle': "Milieu",
  'square0.notation.title': "Comment on écrit les mouvements",
  'square0.notation.text': "`U` tourne la couche du haut d’un quart de tour, dans le sens horaire vu d’en haut ; `D` la couche du bas, dans le sens horaire vu d’en dessous ; un ' tourne dans l’autre sens, un 2 fait un demi-tour. `/` retourne la moitié droite du casse-tête : deux blocs du haut et deux blocs du bas changent de couche, et la moitié droite du milieu se retourne avec eux.\n\nAppuyez sur chaque mouvement ci-dessous pour le voir.",
  'move.square0.U': "`U` : la couche du haut d’un quart de tour, dans le sens horaire vu d’en haut.",
  'move.square0.Ui': "`U'` : la couche du haut dans l’autre sens.",
  'move.square0.D': "`D` : la couche du bas d’un quart de tour, dans le sens horaire vu d’en dessous.",
  'move.square0.slash': "`/` : la moitié droite se retourne ; les blocs du haut et du bas à droite changent de couche.",
  'square0.split.title': "1. Retour au cube",
  'square0.split.text': "But : chaque bloc dans sa propre couche, les blancs en haut et les jaunes en bas ; le casse-tête est de nouveau un cube.",
  'square0.split.two': "Deux et deux",
  'square0.split.two.text': "Les deux blocs de droite de chaque couche sont dans la mauvaise : `/` les remet.",
  'square0.split.one': "Un et un",
  'square0.split.one.text': "Un bloc blanc est en bas, devant à droite, et un bloc jaune en haut, devant à gauche : `/ U' /`. Le premier `/` laisse deux blocs de chaque couleur dans la mauvaise couche, `U'` amène à droite les deux jaunes du haut, et le second `/` renvoie les quatre chez eux.",
  'square0.middle.title': "2. Le milieu",
  'square0.middle.text': "But : le milieu entier, sa moitié droite dans le bon sens. Les couches gardent leur forme.",
  'square0.middle.flip': "Moitié retournée",
  'square0.middle.flip.text': "La moitié droite du milieu est à l’envers : `/ U2 / U2 / U2` la retourne et rien d’autre ne bouge.",
  'square0.bottom.title': "3. La couche jaune",
  'square0.bottom.text': "But : les quatre blocs jaunes en place, leurs couleurs latérales s’accordant avec le milieu.",
  'square0.bottom.turn': "La couche tournée",
  'square0.bottom.turn.text': "La couche jaune est décalée d’un quart de tour : `D` la remet.",
  'square0.bottom.three': "Trois qui tournent",
  'square0.bottom.three.text': "Trois blocs jaunes tournent et rien d’autre ne bouge : celui devant à droite va devant à gauche, celui devant à gauche derrière à gauche, celui derrière à gauche devant à droite : `/ D U' / D / D' / U / D' /`.",
  'square0.top.title': "4. La couche blanche",
  'square0.top.text': "But : tout le casse-tête.",
  'square0.top.turn': "La couche tournée",
  'square0.top.turn.text': "La couche blanche est décalée d’un quart de tour : `U` la remet.",
  'square0.top.right': "Trois qui tournent",
  'square0.top.right.text': "Trois blocs blancs tournent et rien d’autre ne bouge : celui derrière à droite va derrière à gauche, celui derrière à gauche devant à gauche, celui devant à gauche derrière à droite : `/ U D' / U / U' / D / U' /`.",
  'square0.top.left': "Trois autres",
  'square0.top.left.text': "Celui devant à droite va derrière à gauche, celui derrière à gauche derrière à droite, celui derrière à droite devant à droite : `/ U D' / U' / D / D' / D /`.",

  // ---------- Fadi (Mosaic) cube ----------
  'fadi.method': "Les coins d’abord, puis les milieux d’arête, puis les ailes, trois par trois",
  'fadi.intro.title': "Les pièces du Fadi Cube",
  'fadi.intro.text': "Le Fadi Cube (aussi appelé Mosaic Cube) ressemble à un 4x4 mais tourne autour de ses coins, à deux profondeurs. Il a huit coins (trois couleurs), douze milieux (deux couleurs ; les carrés posés sur une pointe au milieu de chaque arête) et vingt-quatre ailes (deux couleurs ; les petits triangles à côté des coins). Un mouvement peu profond fait pivoter un coin sur place et fait tourner ses trois ailes ; un mouvement profond emmène aussi les trois milieux autour de lui et les trois ailes au-delà. Un coin ne quitte jamais sa place. Les couleurs sont celles d’un 3x3 : blanc en haut, jaune en bas, vert devant, rouge à droite. Choisissez une sorte de pièce ci-dessous pour la voir bouger.",
  'fadi.intro.corners': "Coins",
  'fadi.intro.middles': "Milieux",
  'fadi.intro.wings': "Ailes",
  'fadi.notation.title': "Comment on écrit les mouvements",
  'fadi.notation.text': "Un mouvement porte le nom de son coin : `UFR` haut-avant-droite. Le nom seul est le mouvement peu profond : le coin et ses trois ailes, d’un tiers de tour, dans le sens horaire quand on regarde le coin. Un w après le nom donne le mouvement profond : `UFRw` emmène aussi les trois milieux autour du coin et les trois ailes au-delà. Un ' tourne dans l’autre sens.\n\nAppuyez sur chaque mouvement ci-dessous pour le voir.",
  'move.fadi.UFR': "`UFR` : le coin haut-avant-droite pivote sur place avec ses trois ailes, sens horaire vu depuis le coin.",
  'move.fadi.UFRi': "`UFR'` : le même coin et les mêmes ailes dans l’autre sens.",
  'move.fadi.UFRw': "`UFRw` : le mouvement profond : le coin, ses trois ailes, les trois milieux autour de lui et les trois ailes au-delà.",
  'move.fadi.UFRwi': "`UFRw'` : le même mouvement profond dans l’autre sens.",
  'move.fadi.UBRw': "`UBRw` : le mouvement profond du coin haut-arrière-droite.",
  'fadi.corners.title': "1. Les coins",
  'fadi.corners.text': "But : chaque coin tourné de sorte que ses couleurs soient sur les bonnes faces. Un coin ne quitte jamais sa place : un mouvement peu profond de ce coin le remet donc bien ; les ailes et les milieux sont réglés aux étapes suivantes.",
  'fadi.corners.clock': "Tourné dans le sens horaire",
  'fadi.corners.clock.text': "Le coin haut-avant-droite est tourné dans le sens horaire : `UFR'` le remet.",
  'fadi.corners.anti': "Tourné dans l’autre sens",
  'fadi.corners.anti.text': "Le coin haut-avant-droite est tourné dans le sens anti-horaire : `UFR` le remet.",
  'fadi.middles.title': "2. Les milieux",
  'fadi.middles.text': "But : chaque milieu à sa place, les coins conservés. Deux mouvements profonds et leurs inverses font tourner trois milieux. Les ailes tournent avec eux ; elles sont réglées à la dernière étape.",
  'fadi.middles.right': "Trois qui tournent",
  'fadi.middles.right.text': "Le milieu en haut devant va en haut à droite, celui d’en haut à droite derrière à droite, celui de derrière à droite en haut devant : `UFRw UBRw UFRw' UBRw'`.",
  'fadi.middles.left': "Dans l’autre sens",
  'fadi.middles.left.text': "Le milieu en haut devant va derrière à droite, celui de derrière à droite en haut à droite, celui d’en haut à droite en haut devant : `UBRw UFRw UBRw' UFRw'`.",
  'fadi.wings.title': "3. Les ailes",
  'fadi.wings.text': "But : tout le casse-tête. Un mouvement peu profond, le mouvement profond du coin voisin et leurs inverses ne font tourner que trois ailes. Les ailes forment deux familles de douze qui ne se mélangent jamais : celles à côté de quatre coins (haut-avant-droite, haut-arrière-gauche, bas-avant-gauche, bas-arrière-droite) et celles à côté des quatre autres.",
  'fadi.wings.right': "Trois qui tournent",
  'fadi.wings.right.text': "L’aile de l’arête en haut devant, à côté du coin haut-avant-droite, va sur l’arête en haut à droite à côté du même coin ; celle qui s’y trouve va dans la moitié basse de l’arête derrière à droite, et celle-ci vient en haut devant : `UFR UBRw UFR' UBRw'`.",
  'fadi.wings.left': "Dans l’autre sens",
  'fadi.wings.left.text': "L’aile de l’arête en haut devant, à côté du coin haut-avant-droite, va dans la moitié basse de l’arête derrière à droite ; celle qui s’y trouve va sur l’arête en haut à droite à côté du même coin, et celle-ci vient en haut devant : `UBRw UFR UBRw' UFR'`.",
  'fadi.wings.other': "L’autre famille",
  'fadi.wings.other.text': "L’aile de l’arête en haut devant, à côté du coin haut-avant-gauche, va dans la moitié haute de l’arête derrière à droite ; celle qui s’y trouve va sur l’arête en haut à droite à côté du coin haut-arrière-droite, et celle-ci vient en haut devant : `UBR UFRw UBR' UFRw'`.",
  'clock.method': "D'abord la première face, puis l'arrière",
  'clock.intro.title': "Les parties du Rubik's Clock",
  'clock.intro.text': "Chaque face de l'horloge a neuf cadrans ; aux coins se trouvent quatre picots et quatre molettes. La molette d'un picot levé tourne ensemble les quatre cadrans de ce coin sur la face de devant. Les cadrans des coins sont reliés par engrenage à ceux de derrière : quand un coin de devant tourne, le coin derrière lui tourne dans l'autre sens.\n\nLes mouvements s'écrivent comme la WCA les écrit : d'abord les picots levés (un comme «UR», deux comme «U», les quatre «ALL»), puis combien d'heures et dans quel sens : `UR3+` trois heures dans le sens horaire, `ALL2-` deux heures dans le sens antihoraire. `y2` retourne l'horloge ; la gauche et la droite échangent leurs places.",
  'clock.intro.dials': "Cadrans",
  'clock.intro.pins': "Picots et molettes",
  'clock.cross.title': "1. Les milieux de la première face",
  'clock.cross.text': "But : le centre et les quatre milieux d'arête de devant sur 12. Mets d'abord les milieux à la même heure, puis tourne les neuf ensemble sur 12 avec «ALL».",
  'clock.cross.top': "Le milieu du haut diffère",
  'clock.cross.top.text': "Le milieu du haut indique 1, les quatre autres 11 : `D2+` met aussi ceux du bas sur 1, `ALL1-` les tourne tous sur 12.",
  'clock.corners.title': "2. Les coins de la première face",
  'clock.corners.text': "But : les neuf cadrans de devant sur 12, les milieux restent. Un coin se règle en amenant les huit autres cadrans à son heure, puis en tournant les neuf ensemble en arrière. Les coins de derrière y sont reliés par engrenage, ils se règlent donc aussi.",
  'clock.corners.right': "Coin en haut à droite",
  'clock.corners.right.text': "Le coin en haut à droite indique 2 : `DL2-` `D2+` `L2+` mettent aussi les huit autres cadrans sur 2, `ALL2-` tourne les neuf sur 12.",
  'clock.corners.left': "Coin en haut à gauche",
  'clock.corners.left.text': "Le coin en haut à gauche indique 11 : `DR1+` `R1-` `D1-` mettent aussi les huit autres sur 11, `ALL1+` tourne les neuf sur 12.",
  'clock.back.title': "3. L'arrière",
  'clock.back.text': "But : toute l'horloge. Retourne l'horloge avec `y2` ; les milieux de l'arrière se règlent comme ceux de la première face. Les coins de la première face tournent avec ceux de l'arrière et arrivent à 12 avec eux ; à la fin, `y2` ramène la première face devant.",
  'clock.back.all': "Tout l'arrière pareil",
  'clock.back.all.text': "Les neuf cadrans de derrière indiquent 3, les coins de devant 9 : `y2` retourne l'horloge, `ALL3-` met les neuf sur 12 (les coins de devant tournent avec eux), `y2` ramène la première face devant.",
  'clock.back.plus': "Un plus à l'arrière",
  'clock.back.plus.text': "Les quatre milieux d'arête de derrière indiquent 1, le centre 2 : après `y2`, `U1-` `R1-` `D1-` `L1-` mettent les neuf cadrans sur 10, `ALL2+` les tourne sur 12, `y2` ramène la première face devant.",
  // ---------- Pyraminx Duo, Master Skewb, Rex ----------
  'pyraminxduo.method': "D'abord les coins, puis les centres par paires",
  'pyraminxduo.intro.title': "Les pièces du Pyraminx Duo",
  'pyraminxduo.intro.text': "Le Pyraminx Duo tourne autour de ses quatre coins. Il a huit pièces : quatre coins (trois couleurs) et un centre au milieu de chaque face (une couleur). Un mouvement tourne un coin sur place et emmène les trois centres voisins d'un tiers de tour ; le quatrième centre et les autres coins restent. Un coin ne quitte jamais sa place.",
  'pyraminxduo.intro.corners': "Coins",
  'pyraminxduo.intro.centres': "Centres",
  'pyraminxduo.notation.title': "Comment s'écrivent les mouvements",
  'pyraminxduo.notation.text': "Un mouvement porte la lettre de son coin : `U` le coin du haut, `L` de gauche, `R` de droite, `B` de derrière. Il tourne ce coin et les trois centres voisins d'un tiers de tour, dans le sens horaire vu depuis le coin. Un ' tourne dans l'autre sens. Appuie sur chaque mouvement ci-dessous pour le voir joué.",
  'move.pyraminxduo.U': "`U` : le coin du haut et les trois centres voisins tournent, dans le sens horaire vu du coin.",
  'move.pyraminxduo.Ui': "`U'` : le même coin et les mêmes centres dans l'autre sens.",
  'move.pyraminxduo.L': "`L` : le coin de gauche et ses trois centres.",
  'move.pyraminxduo.R': "`R` : le coin de droite et ses trois centres.",
  'move.pyraminxduo.B': "`B` : le coin de derrière et ses trois centres.",
  'pyraminxduo.corners.title': "1. Les coins",
  'pyraminxduo.corners.text': "But : chaque coin tourné pour que ses couleurs soient sur les bonnes faces. Un coin ne quitte jamais sa place, son propre mouvement le remet donc ; les centres viennent à l'étape suivante.",
  'pyraminxduo.corners.clock': "Tourné dans le sens horaire",
  'pyraminxduo.corners.clock.text': "Le coin du haut est tourné dans le sens horaire : `U'` le remet.",
  'pyraminxduo.corners.anti': "Tourné dans l'autre sens",
  'pyraminxduo.corners.anti.text': "Le coin du haut est tourné dans le sens antihoraire : `U` le remet.",
  'pyraminxduo.centres.title': "2. Les centres",
  'pyraminxduo.centres.text': "But : tout le casse-tête. Un coin, le suivant, les deux en arrière : les quatre centres s'échangent par paires ; les coins tournent en route et reviennent.",
  'pyraminxduo.centres.right': "Deux paires",
  'pyraminxduo.centres.right.text': "Les quatre centres s'échangent en deux paires : `U L U' L'`.",
  'pyraminxduo.centres.left': "Les autres paires",
  'pyraminxduo.centres.left.text': "Ici, d'autres paires sont échangées : `U R U' R'`. La troisième possibilité se résout avec `U B U' B'`.",
  'masterskewb.notation.title': "Comment s'écrivent les mouvements",
  'masterskewb.notation.text': "Un mouvement porte le nom de son coin : `UFR` haut-avant-droite, `UBR` haut-arrière-droite, `DFL` bas-avant-gauche. Les huit coins tournent. Un mouvement emmène les pièces autour du coin d'un tiers de tour, dans le sens horaire vu du coin ; un ' dans l'autre sens. «(…)x2» joue deux fois ce qui est entre parenthèses. Appuie sur chaque mouvement ci-dessous pour le voir joué.",
  'move.masterskewb.UFR': "`UFR` : les pièces autour du coin haut-avant-droite tournent, dans le sens horaire vu du coin.",
  'move.masterskewb.UFRi': "`UFR'` : les mêmes pièces dans l'autre sens.",
  'move.masterskewb.UBR': "`UBR` : autour du coin haut-arrière-droite.",
  'move.masterskewb.DFL': "`DFL` : autour du coin bas-avant-gauche.",
  'masterskewb.places.title': "1. Les groupes de coins",
  'masterskewb.places.text': "Les huit coins forment deux groupes de quatre ; deux coins d'un même groupe ne partagent jamais une arête, ils sont toujours en diagonale. Dans chaque groupe, compte les coins qui sont à leur place (pivotés ou non). S'ils y sont tous les quatre, ou aucun, le groupe est prêt. S'il n'y en a qu'un, tourne une fois le coin qui lui est diamétralement opposé, à travers le casse-tête, dans un sens ou dans l'autre : les quatre reviennent à leur place. Les étapes suivantes gardent cet ordre ; sans lui, la dernière peut ne jamais aboutir.",
  'masterskewb.places.clock': "Sens horaire",
  'masterskewb.places.clock.text': "Dans son groupe, seul le coin bas-arrière-gauche est à sa place ; tourne le coin opposé : `UFR`.",
  'masterskewb.places.anti': "Dans l'autre sens",
  'masterskewb.places.anti.text': "De même, dans l'autre sens : `UFR'`.",
  'masterskewb.edges.title': "2. Les arêtes",
  'masterskewb.edges.text': "But : les douze arêtes à leur place, couleurs sur les bonnes faces. La place des arêtes est facile à voir ; les autres pièces viennent ensuite. Une paire de coins tournée aller-retour une fois déplace des arêtes.",
  'masterskewb.edges.one': "Une fois",
  'masterskewb.edges.one.text': "Les arêtes ont été mêlées par une paire de coins : `UFR UBR UFR' UBR'` les remet.",
  'masterskewb.edges.two': "Deux fois",
  'masterskewb.edges.two.text': "La même paire deux fois : `(UFR UBR UFR' UBR')x2`.",
  'masterskewb.intro.edges': "Arêtes",
  'masterskewb.intro.centres': "Centres",
  'masterskewb.centres.title': "3. Les centres",
  'rex.notation.title': "Comment s'écrivent les mouvements",
  'rex.notation.text': "Un mouvement porte le nom de son coin : `UFR` haut-avant-droite, `UBR` haut-arrière-droite, `DFL` bas-avant-gauche. Les huit coins tournent. Un mouvement emmène les pièces autour du coin d'un tiers de tour, dans le sens horaire vu du coin ; un ' dans l'autre sens. «(…)x2» joue deux fois ce qui est entre parenthèses. Appuie sur chaque mouvement ci-dessous pour le voir joué.",
  'move.rex.UFR': "`UFR` : les pièces autour du coin haut-avant-droite tournent, dans le sens horaire vu du coin.",
  'move.rex.UFRi': "`UFR'` : les mêmes pièces dans l'autre sens.",
  'move.rex.UBR': "`UBR` : autour du coin haut-arrière-droite.",
  'move.rex.DFL': "`DFL` : autour du coin bas-avant-gauche.",
  'rex.edges.title': "1. Les arêtes",
  'rex.edges.text': "But : les douze arêtes à leur place, couleurs sur les bonnes faces. Les arêtes ont deux couleurs, ce sont donc les plus faciles à placer ; les autres pièces viennent ensuite. Une paire de coins tournée aller-retour une fois déplace des arêtes.",
  'rex.edges.one': "Une fois",
  'rex.edges.one.text': "Les arêtes ont été mêlées par une paire de coins : `UFR UBR UFR' UBR'` les remet.",
  'rex.edges.two': "Deux fois",
  'rex.edges.two.text': "La même paire deux fois : `(UFR UBR UFR' UBR')x2`.",
  'rex.intro.edges': "Arêtes",
  'rex.intro.centres': "Centres",
  'rex.centres.title': "2. Les centres",
  'masterskewb.method': "Groupes de coins, arêtes, centres, ailes, coins",
  'masterskewb.intro.title': "Les pièces du Master Skewb",
  'masterskewb.intro.text': "Le Master Skewb tourne autour de ses huit coins comme un Skewb, mais chaque face est coupée en plus de pièces : huit coins (trois couleurs), douze arêtes (deux couleurs), un centre au milieu de chaque face et quatre ailes autour (une couleur). Aucun mouvement ne laisse le reste tranquille, on résout donc les pièces sorte par sorte, avec des mouvements qui laissent les sortes finies comme elles étaient.",
  'masterskewb.intro.corners': "Coins",
  'masterskewb.intro.wings': "Ailes",
  'masterskewb.centres.text': "But : les six centres aussi à leur place, arêtes gardées. Une paire de coins tournée aller-retour trois fois ramène les arêtes et déplace centres et ailes.",
  'masterskewb.centres.three': "Trois fois",
  'masterskewb.centres.three.text': "La paire trois fois, les arêtes restent : `(UFR UBR UFR' UBR')x3`.",
  'masterskewb.centres.far': "Avec des coins éloignés",
  'masterskewb.centres.far.text': "Deux coins qui ne se touchent pas, deux fois : `(UFR DFL UFR' DFL')x2` ; les arêtes restent.",
  'masterskewb.wings.title': "4. Les ailes",
  'masterskewb.wings.text': "But : les vingt-quatre ailes aussi à leur place, arêtes et centres gardés. Une paire jouée contre une autre ne déplace que des ailes et des coins ; les coins viennent en dernier.",
  'masterskewb.wings.right': "Dans un sens",
  'masterskewb.wings.right.text': "Des ailes tournent : `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'masterskewb.wings.left': "Dans l'autre sens",
  'masterskewb.wings.left.text': "Dans l'autre sens : `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  'masterskewb.corners.title': "5. Les coins",
  'masterskewb.corners.text': "But : tout le casse-tête. Le même jeu contre une paire, avec son dernier mouvement sur un coin éloigné, ne déplace que des coins. Il faut en général de trois à cinq passages : entre deux, tiens le casse-tête avec un autre coin devant et essaie l'une des deux suites.",
  'masterskewb.corners.right': "Dans un sens",
  'masterskewb.corners.right.text': "Quatre coins échangent leurs places deux à deux : `UFR DFL' UFR' DFL UBL DFL' UFR DFL UFR' UBL'`.",
  'masterskewb.corners.left': "Dans l'autre sens",
  'masterskewb.corners.left.text': "Dans l'autre sens : `UFR DFL' UFR' DFL UBL' DFL' UFR DFL UFR' UBL`.",
  'rex.method': "Arêtes, centres, pétales",
  'rex.intro.title': "Les pièces du Rex Cube",
  'rex.intro.text': "Le Rex Cube tourne autour de ses huit coins ; ses coupes ne sont pas planes mais dessinent des arcs sur les faces. Il a quarante-deux pièces : un centre au milieu de chaque face, quatre pétales autour (une couleur) et douze arêtes (deux couleurs). Un coin n'a pas de pièce à lui ; un mouvement emmène les trois centres, neuf pétales et trois arêtes autour du coin. On résout les pièces sorte par sorte.",
  'rex.intro.petals': "Pétales",
  'rex.centres.text': "But : les six centres aussi à leur place, arêtes gardées. Deux coins tournés aller-retour deux fois laissent les arêtes et déplacent centres et pétales.",
  'rex.centres.far': "Avec des coins éloignés",
  'rex.centres.far.text': "Deux coins qui ne se touchent pas, deux fois : `(UFR DFL UFR' DFL')x2` ; les arêtes restent.",
  'rex.centres.other': "Une autre paire",
  'rex.centres.other.text': "Haut-avant-droite et haut-arrière-gauche deux fois : `(UFR UBL UFR' UBL')x2`.",
  'rex.petals.title': "3. Les pétales",
  'rex.petals.text': "But : tout le casse-tête. Une paire jouée contre une autre ne déplace que des pétales.",
  'rex.petals.right': "Dans un sens",
  'rex.petals.right.text': "Des pétales tournent : `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'rex.petals.left': "Dans l'autre sens",
  'rex.petals.left.text': "Dans l'autre sens : `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  // ---------- Bicube ----------
  'bicube.method': "Seulement les faces qui tournent, pas à pas en arrière",
  'bicube.intro.title': "Les pièces du Bicube",
  'bicube.intro.text': "Le Bicube est un 3x3 dont les pièces sont collées en blocs : sept coins chacun avec une arête, quatre arêtes chacune avec un centre et une arête avec deux centres. La seule pièce libre est un coin. Une face ne tourne que si aucun bloc ne chevauche sa coupe ; dans chaque position, seules quelques faces tournent.",
  'bicube.intro.blocks': "Blocs",
  'bicube.intro.free': "Le coin libre",
  'bicube.notation.title': "Comment les mouvements s'écrivent",
  'bicube.notation.text': "Les mouvements s'écrivent comme sur un 3x3 : `U` haut, `R` droite, `F` avant, «D» bas, «L» gauche, «B» arrière ; «'» dans l'autre sens, «2» un demi-tour. Sur le cube résolu, seuls le haut, la droite et l'avant tournent ; les autres sont bloqués parce qu'un bloc chevauche leur coupe.",
  'move.bicube.U': "`U` : la couche du haut, dans le sens horaire vue d'en haut.",
  'move.bicube.Ui': "`U'` : la couche du haut dans l'autre sens.",
  'move.bicube.R': "`R` : la couche de droite, dans le sens horaire vue de droite.",
  'move.bicube.F': "`F` : la couche avant, dans le sens horaire vue de face.",
  'bicube.solve.title': "1. Le cube entier",
  'bicube.solve.text': "Objectif : le cube entier. À cause des blocs, les algorithmes courts ne peuvent pas être joués dans la plupart des positions ; l'application trouve le chemin le plus court parmi les faces qui tournent à chaque instant. Défaire à la main de courts mélanges apprend quelle face s'ouvre et quand.",
  'bicube.solve.two': "Deux mouvements",
  'bicube.solve.two.text': "Mélangé de deux mouvements : `R U` le remet.",
  'bicube.solve.three': "Trois mouvements",
  'bicube.solve.three.text': "Mélangé de trois mouvements : «R F' U'» le remet ; après chaque mouvement, regarder quelles faces se sont ouvertes.",
};
