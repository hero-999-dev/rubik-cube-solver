// Les leçons en français (clés : core/lessons/index.js ; format : core/lessons/words.js).
export default {
  'cube3.method': 'Couche par couche (méthode débutant)',
  'cube2.method': 'Couche par couche : la face blanche, puis les coins jaunes',

  'cube3.intro.title': 'Les pièces du cube',
  'cube3.intro.text': `Un 3x3 a trois sortes de pièces. Choisissez-en une ci-dessous et regardez les mouvements : les pièces de cette sorte gardent leurs couleurs, les autres sont grises.

- Centres (6) : une couleur chacun. Ils pivotent sur eux-mêmes mais ne changent jamais de place : un centre donne donc la couleur de toute sa face. La face au centre rouge sera rouge.
- Arêtes (12) : deux couleurs, entre deux centres.
- Coins (8) : trois couleurs, dans les coins.

Couleurs opposées : blanc et jaune, vert et bleu, rouge et orange. On résout le cube couche par couche : d'abord la face blanche (une croix, puis les coins), puis la deuxième couronne, enfin la face jaune en quatre petites étapes. Chaque étape montre ses cas : choisissez-en un, regardez la démonstration, puis faites de même sur votre cube.`,
  'cube3.intro.centres': 'Centres',
  'cube3.intro.edges': 'Arêtes',
  'cube3.intro.corners': 'Coins',

  'cube3.notation.title': 'Comment on écrit les mouvements',
  'cube3.notation.text': `Tenez le cube avec une face vers vous : c'est la face avant. Une lettre tourne une face extérieure d'un quart de tour dans le sens horaire, tel qu'on le voit en regardant cette face de face.

- \`R\` droite, \`L\` gauche, \`U\` haut, \`D\` bas, \`F\` avant, \`B\` arrière.
- Un ' après la lettre (dites "prime") tourne dans le sens anti-horaire : \`R'\`. Un 2 fait un demi-tour : \`R2\`.
- x, y et z tournent tout le cube dans le même sens que \`R\`, \`U\` et \`F\` ; \`M\` tourne la tranche du milieu, entre \`L\` et \`R\`, dans le même sens que \`L\`.

Appuyez sur chaque mouvement ci-dessous pour le voir. Astuce : avec \`R\` l'avant de la face droite monte, avec \`R'\` il descend.`,
  'cube2.notation.title': 'Comment on écrit les mouvements',
  'cube2.notation.text': `Tenez le cube avec une face vers vous : c'est la face avant. Une lettre tourne une face (une moitié du cube) d'un quart de tour dans le sens horaire, tel qu'on le voit en regardant cette face de face.

- \`R\` droite, \`L\` gauche, \`U\` haut, \`D\` bas, \`F\` avant, \`B\` arrière.
- Un ' après la lettre (dites "prime") tourne dans le sens anti-horaire : \`R'\`. Un 2 fait un demi-tour : \`R2\`.
- x, y et z tournent tout le cube dans le même sens que \`R\`, \`U\` et \`F\`.

Appuyez sur chaque mouvement ci-dessous pour le voir.`,
  'move.R': "`R` : la face droite d'un quart de tour dans le sens horaire (vue depuis la droite). La colonne avant de la face droite monte.",
  'move.Ri': "`R'` (R prime) : la face droite dans le sens anti-horaire ; la colonne avant descend. `R` puis `R'` ramènent le cube à son état de départ.",
  'move.R2': '`R2` : la face droite d’un demi-tour. Le sens n’a pas d’importance.',
  'move.L': '`L` : la face gauche dans le sens horaire vue depuis la gauche ; sa colonne avant descend donc.',
  'move.U': '`U` : la face du haut dans le sens horaire vue d’en haut : la rangée avant va vers la gauche.',
  'move.D': '`D` : la face du bas dans le sens horaire vue d’en dessous : la rangée avant va vers la droite.',
  'move.F': '`F` : la face avant dans le sens horaire, telle que vous la voyez.',
  'move.B': '`B` : la face arrière dans le sens horaire vue de derrière ; vu de devant, cela paraît anti-horaire.',

  'cube3.cross.title': '1. La croix blanche',
  'cube3.cross.text': `But : les quatre arêtes blanches en haut autour du centre blanc, chacune avec son autre couleur assortie au centre de sa face latérale. En haut on voit une croix blanche, et sur chaque côté un petit T.

Tenez le cube avec le blanc en haut. Trouvez une arête blanche (blanc et une autre couleur). Son autre couleur indique où elle va : au-dessus du centre de cette couleur. Amenez-la sous sa place ou à côté en tournant le bas ou un côté, puis utilisez le cas qui convient. Les pièces qui ne comptent pas encore sont grises.

Beaucoup font la croix intuitivement ; les cas aident quand une pièce résiste. Ne tournez le haut que si vous le remettez ensuite, sinon les arêtes déjà placées se déplacent.`,
  'cube3.cross.down': 'En bas, blanc dessous',
  'cube3.cross.down.text': 'Tournez `D` jusqu’à ce que l’arête soit sous sa place (sa couleur sous son centre), puis `F2`.',
  'cube3.cross.side': 'Au milieu, blanc sur le côté',
  'cube3.cross.side.text': "L'arête est entre l'avant et la droite, blanc vers la droite : `F'` la remonte à sa place.",
  'cube3.cross.front': 'Au milieu, blanc devant',
  'cube3.cross.front.text': "L'arête est entre l'avant et la droite, blanc vers vous : `U'` amène la place vide au-dessus d'elle, `R` insère l'arête, `U` remet le haut en place.",
  'cube3.cross.out': 'En bas, blanc vers l’extérieur',
  'cube3.cross.out.text': "Sous sa place, blanc vers vous : `F'` l'amène dans la couronne du milieu, blanc toujours devant ; puis comme précédemment, `U' R U`.",
  'cube3.cross.flip': 'En haut, retournée',
  'cube3.cross.flip.text': "À sa place mais blanc devant : `F` la descend dans la couronne du milieu, puis `U' R U` la remet dans le bon sens.",

  'cube3.corners.title': '2. Les coins blancs',
  'cube3.corners.text': `But : toute la face blanche, et sur chaque côté une rangée du haut complète de la couleur du centre de ce côté.

Gardez le blanc en haut. Trouvez un coin blanc dans la couche du bas. Ses deux autres couleurs indiquent où il va : entre les centres de ces deux couleurs. Tournez \`D\` jusqu'à ce que le coin soit juste sous sa place, et tenez le cube de sorte que cette place soit devant, à droite, en haut. Puis répétez \`R' D' R D\` jusqu'à ce que le coin soit à sa place, blanc en haut : une, trois ou cinq fois selon le côté vers lequel est tourné son blanc.

Un coin blanc en haut mal placé ou mal orienté : mettez-le devant à droite et faites une fois \`R' D' R D\` ; il descend, et vous continuez comme ci-dessus.`,
  'cube3.corners.right': 'Blanc à droite',
  'cube3.corners.right.text': "Sous sa place, blanc vers la droite : `R' D' R D` une fois.",
  'cube3.corners.down': 'Blanc dessous',
  'cube3.corners.down.text': "Sous sa place, blanc vers le bas : `R' D' R D` trois fois.",
  'cube3.corners.front': 'Blanc devant',
  'cube3.corners.front.text': "Sous sa place, blanc vers vous : `R' D' R D` cinq fois.",
  'cube3.corners.stuck': 'En place, mal orienté',
  'cube3.corners.stuck.text': "À sa place mais blanc pas en haut : `R' D' R D` jusqu'à ce qu'il soit bien orienté ; ici quatre fois.",

  'cube3.middle.title': '3. La deuxième couronne',
  'cube3.middle.text': `But : les deux premières couronnes complètes, avec les quatre arêtes de la couronne du milieu à leur place.

Retournez le cube : jaune en haut, blanc en bas. Gardez-le ainsi jusqu'à la fin. Trouvez en haut une arête sans jaune. Tournez \`U\` jusqu'à ce que sa couleur avant soit celle du centre avant : la face avant montre une ligne verticale d'une seule couleur. La couleur du dessus de l'arête indique où elle va :

- à droite (couleur du dessus = centre de droite) : \`U R U' R' U' F' U F\`
- à gauche (couleur du dessus = centre de gauche) : \`U' L' U L U F U' F'\`

Une arête déjà dans la couronne du milieu mais mal placée ou retournée : mettez à sa place n'importe quelle arête du haut avec l'un des deux algorithmes ; elle remonte, et vous l'insérez à nouveau.`,
  'cube3.middle.right': 'Va à droite',
  'cube3.middle.right.text': "La couleur avant est assortie au centre, celle du dessus est celle du centre de droite : `U R U' R' U' F' U F`.",
  'cube3.middle.left': 'Va à gauche',
  'cube3.middle.left.text': "La couleur avant est assortie au centre, celle du dessus est celle du centre de gauche : `U' L' U L U F U' F'`.",
  'cube3.middle.stuck': 'En place, retournée',
  'cube3.middle.stuck.text': "À sa place mais retournée : l'algorithme vers la droite, fait une fois, la remonte, `U2` la réaligne, et l'algorithme vers la droite l'insère dans le bon sens.",

  'cube3.ycross.title': '4. La croix jaune',
  'cube3.ycross.text': `But : une croix jaune en haut. Seule la face du haut compte maintenant ; les côtés peuvent encore différer.

Regardez le jaune en haut, sans tenir compte des coins. Vous voyez un point, un L (deux arêtes voisines), une ligne, ou déjà la croix. Un seul algorithme suffit pour tout : \`F R U R' U' F'\`.

- Ligne : placez-la de gauche à droite et faites l'algorithme une fois.
- L : placez-le à l'arrière et à gauche, faites l'algorithme ; vous obtenez une ligne, refaites-le.
- Point : faites-le une fois pour obtenir un L, tournez \`U\` pour mettre le L à l'arrière et à gauche, et continuez.`,
  'cube3.ycross.line': 'Une ligne',
  'cube3.ycross.line.text': "La ligne va de gauche à droite : `F R U R' U' F'` une fois.",
  'cube3.ycross.l': 'Un L',
  'cube3.ycross.l.text': "Le L est à l'arrière et à gauche : l'algorithme deux fois (la première donne une ligne).",
  'cube3.ycross.dot': 'Un point',
  'cube3.ycross.dot.text': "Une première fois donne un L, `U2` le met à l'arrière et à gauche, puis encore deux fois.",

  'cube3.yedges.title': '5. Les arêtes jaunes',
  'cube3.yedges.text': `But : la couleur latérale de chaque arête jaune est celle du centre de son côté.

Tournez \`U\` jusqu'à ce qu'au moins deux arêtes soient assorties à leurs centres (si les quatre le sont, passez à la suite).

- Deux voisines : tenez-les à l'arrière et à droite, faites \`R U R' U R U2 R'\`, puis \`U\`.
- Deux opposées : tenez-les à gauche et à droite, faites l'algorithme une fois, puis \`U'\`, puis à nouveau l'algorithme.`,
  'cube3.yedges.adjacent': 'Deux voisines',
  'cube3.yedges.adjacent.text': "Les arêtes arrière et droite sont assorties : `R U R' U R U2 R'` puis `U`.",
  'cube3.yedges.opposite': 'Deux opposées',
  'cube3.yedges.opposite.text': "Les arêtes gauche et droite sont assorties : l'algorithme, `U'`, puis à nouveau l'algorithme.",

  'cube3.placed.title': '6. Les coins jaunes à leur place',
  'cube3.placed.text': `But : chaque coin jaune à sa place, entre les trois centres de ses couleurs, même s'il est encore mal orienté.

Un coin est à sa place quand ses trois couleurs sont celles des trois centres autour de lui ; son orientation ne compte pas encore. Trouvez un tel coin, tenez le cube de sorte qu'il soit devant, à droite, en haut, et faites \`U R U' L' U R' U' L\`. Les trois autres coins permutent entre eux ; s'ils ne sont pas encore en place, refaites-le.

Aucun coin en place : faites l'algorithme une fois de n'importe quel côté, puis regardez à nouveau.`,
  'cube3.placed.one': 'Un en place',
  'cube3.placed.one.text': "Le coin devant à droite est en place : `U R U' L' U R' U' L` une fois.",
  'cube3.placed.twice': 'Deux fois',
  'cube3.placed.twice.text': "Les coins permutent dans l'autre sens : l'algorithme deux fois.",
  'cube3.placed.none': 'Aucun en place',
  'cube3.placed.none.text': "L'algorithme fait une fois met un coin en place ; `y` tourne tout le cube pour l'amener devant à droite ; puis à nouveau l'algorithme.",

  'cube3.turned.title': '7. Orienter les coins jaunes',
  'cube3.turned.text': `But : le cube résolu.

Tenez le cube avec un coin non résolu devant, à droite, en haut, et désormais tournez seulement la couche du haut, jamais tout le cube. Répétez \`R' D' R D\` jusqu'à ce que le jaune de ce coin soit en haut : deux fois si son jaune regarde à droite, quatre fois s'il regarde vers vous. Le bas semble alors défait ; c'est normal. Tournez \`U\` pour amener le coin non résolu suivant devant à droite et recommencez. Quand tout le jaune est en haut, le bas est de nouveau complet : tournez \`U\` jusqu'à ce que les côtés concordent.`,
  'cube3.turned.two': 'Deux coins',
  'cube3.turned.two.text': "Jaune à droite : `R' D' R D` deux fois ; `U` ; jaune devant : quatre fois ; `U'` pour finir.",
  'cube3.turned.three': 'Trois coins',
  'cube3.turned.three.text': 'Chacun demande deux fois, avec un `U` entre eux ; `U2` à la fin aligne le haut.',

  'cube3.centres.title': '8. Orienter les centres',
  'cube3.centres.text': `But : chaque centre dans le bon sens, et le casse-tête résolu.

Sur ce casse-tête, on voit dans quel sens un centre est tourné, et la méthode couche par couche n'en tient pas compte. Gardez le jaune en haut.

- Le centre du haut à l'envers (demi-tour) : \`(R U R' U)\` cinq fois.
- Le centre du haut d'un quart dans un sens et celui de devant d'un quart dans l'autre : \`(M' U M U')\` cinq fois. \`M\` est la tranche du milieu entre \`L\` et \`R\`.
- Un centre ailleurs : tournez tout le cube (x, y ou z) pour l'amener en haut ou devant, faites l'algorithme, puis ramenez le cube.
- Deux centres décalés d'un quart dans le même sens : le second algorithme en corrige un et met l'autre à l'envers ; puis le premier.`,
  'cube3.centres.half': 'Haut, demi-tour',
  'cube3.centres.half.text': "Le centre du haut est à l'envers : `(R U R' U)` cinq fois.",
  'cube3.centres.two': 'Haut et avant, un quart chacun',
  'cube3.centres.two.text': "Le centre du haut d'un quart dans le sens horaire, celui de devant d'un quart dans l'autre sens : `(M' U M U')` cinq fois.",
  'cube3.centres.side': 'Avant, demi-tour',
  'cube3.centres.side.text': "`x` amène le centre avant en haut, `(R U R' U)` cinq fois le tourne, `x'` ramène le cube.",

  'cube2.intro.title': 'Les pièces du 2x2',
  'cube2.intro.text': `Le 2x2 n'a que huit coins, de trois couleurs chacun, et pas de centres. Rien d'autre n'indique où va une couleur : une fois la face blanche faite, c'est elle qui sert de repère pour le reste. Les couleurs opposées sont celles du 3x3 : blanc et jaune, vert et bleu, rouge et orange.

La méthode a trois étapes : la face blanche (comme les coins blancs du 3x3), puis les coins jaunes à leur place, puis orientés. Deux petits algorithmes suffisent.`,
  'cube2.intro.corners': 'Coins',
  'cube2.layer.title': '1. La face blanche',
  'cube2.layer.text': `But : toute la face blanche, et sur chaque côté les deux autocollants du haut d'une même couleur.

Tenez le blanc en haut. Le premier coin blanc peut aller n'importe où en haut : c'est le repère. Chaque coin suivant va là où ses deux autres couleurs s'accordent avec ses voisins du haut. Tournez \`D\` jusqu'à ce que le coin soit sous sa place, tenez cette place devant, à droite, en haut, et répétez \`R' D' R D\` : une, trois ou cinq fois selon le côté vers lequel est tourné son blanc.`,
  'cube2.placed.title': '2. Les coins jaunes à leur place',
  'cube2.placed.text': `But : chaque coin jaune à sa place.

Retournez le cube : jaune en haut. Le 2x2 n'a pas de centres, c'est la face blanche en dessous qui sert de repère : un coin est à sa place quand ses deux couleurs latérales sont celles des autocollants juste en dessous. Tournez \`U\` jusqu'à ce qu'exactement un coin soit à sa place, tenez-le devant, à droite, en haut, et faites \`U R U' L' U R' U' L\`, une ou deux fois.

Si aucune position de \`U\` n'en donne exactement un (deux en place en diagonale, ou aucun), faites l'algorithme une fois et regardez à nouveau.`,
  'cube2.placed.none': 'Deux en diagonale',
  'cube2.placed.none.text': "Aucune position du haut n'en donne un seul : l'algorithme une fois, `U'` pour qu'un coin soit en place devant à droite, puis à nouveau l'algorithme.",
  'cube2.turned.title': '3. Orienter les coins jaunes',
  'cube2.turned.text': `But : le cube résolu.

Tenez le cube avec un coin non résolu devant, à droite, en haut, et désormais tournez seulement la couche du haut, jamais tout le cube. Répétez \`R' D' R D\` jusqu'à ce que le jaune de ce coin soit en haut : deux fois si son jaune regarde à droite, quatre fois s'il regarde vers vous. Le bas semble alors défait ; c'est normal. Tournez \`U\` pour amener le coin non résolu suivant devant à droite et recommencez. Quand tout le jaune est en haut, tournez \`U\` jusqu'à ce que les côtés concordent.`,

  'mirror.intro.title': 'Le Mirror Cube',
  'mirror.intro.text': `Les pièces du Mirror Cube ont toutes la même couleur : elles diffèrent par leur taille. À l'intérieur, c'est un 3x3 : la méthode du 3x3 le résout donc. Comment le lire :

- Centres : les six pièces au milieu des faces. Chacune a sa propre épaisseur et ne quitte jamais sa place.
- Une arête ou un coin va là où ses côtés affleurent ceux de ses voisins, de sorte que les faces deviennent planes.
- Dans les étapes, "blanc" est la face par laquelle vous commencez (par exemple celle au centre le plus fin) et "jaune" la face opposée ; "assorti à son centre" veut dire que son côté est à la même hauteur que le centre voisin.

Résolu, il redevient un cube aux faces planes. La 3D joue chaque étape sur le Mirror Cube.`,
  'void.intro.title': 'Le Void Cube',
  'void.intro.text': `Le Void Cube n'a pas de centres : le milieu de chaque face est un trou. Il tourne comme un 3x3, donc les étapes du 3x3 le résolvent, mais ce sont les pièces qui donnent la couleur des faces : chaque coin montre quelles trois couleurs se rencontrent, donc les coins fixent la place de chaque couleur. Construisez la face blanche autour des coins : une arête blanche va entre les deux coins blancs qui portent son autre couleur.

Il réserve une surprise, la parité : les centres cachés tournent avec les tranches du milieu, et à la fin deux pièces peuvent devoir être échangées, ce qui n'arrive jamais sur un cube avec centres. La dernière étape montre comment corriger cela.`,
  'void.parity.title': '8. La parité du Void Cube',
  'void.parity.text': `But : une dernière couche qu'un cube normal pourrait avoir.

La parité se manifeste de deux façons : à l'étape 6, exactement deux coins doivent être échangés et l'algorithme ne les place jamais, ou bien tout est résolu sauf deux arêtes jaunes à échanger.

Jaune en haut, faites \`U M' U M' U2 M' U M' U M' U' M' U' M'\` (\`M'\` tourne la tranche du milieu comme \`R\`). Il échange les arêtes jaunes avant et gauche et ne touche à rien d'autre. Si c'étaient deux coins qu'il fallait échanger, refaites l'étape 5 (arêtes jaunes) : maintenant l'étape 6 place les coins.`,
  'void.parity.swap': 'Deux arêtes à échanger',
  'void.parity.swap.text': "Tout est résolu sauf les arêtes jaunes avant et gauche : l'algorithme de parité les échange.",
  'super.intro.title': 'Le Super Cube',
  'super.intro.text': `Un Super Cube est un 3x3 dont les centres portent une marque (une flèche ou une image) : un centre peut donc être mal orienté alors que sa couleur est juste. Résolvez-le avec les étapes du 3x3 telles quelles ; à la fin, certains centres peuvent être mal orientés, et la dernière étape les remet dans le bon sens, deux à la fois ou d'un demi-tour à la fois.`,
  'fisher.intro.title': 'Le Fisher Cube',
  'fisher.intro.text': `Le Fisher Cube est un 3x3 découpé à 45 degrés : le haut et le bas tournent comme d'habitude, mais les pièces ont un autre aspect.

- Les centres des côtés (ils tournent seulement sur place) sont les longues pièces sur les quatre arêtes verticales.
- En haut et en bas, ce qui ressemble à un coin est une arête du 3x3, et ce qui ressemble au milieu d'un côté est un coin.

Fiez-vous à la façon dont les pièces bougent, pas à leur aspect, et suivez les étapes du 3x3 : la 3D joue chacune sur le Fisher Cube. Ses centres montrent dans quel sens ils sont tournés : l'étape 8 les remet dans le bon sens.`,
  'ghost.intro.title': `Le Ghost Cube`,
  'ghost.intro.text': `Le Ghost Cube est un 3x3 d'une seule couleur : le cube est tourné et décalé par rapport au 3x3 qu'il contient, si bien qu'aucune pièce ne ressemble à une autre. Résolu, c'est un simple cube.

- Quand le cube est entier, les coupes des couches du haut et du bas ne sont pas alignées sur celles de la couche du milieu : ces deux couches sont d'abord tournées un peu pour que les autres puissent tourner. La 3D le fait d'elle-même au premier mouvement et montre de nouveau le cube entier une fois résolu.
- Il n'y a pas de couleurs : la forme d'une pièce dit où elle va.

Fiez-vous à la façon dont les pièces bougent, pas à leur aspect, et suivez les étapes du 3x3 : la 3D joue chacune sur le Ghost Cube. Les centres de côté montrent dans quel sens ils sont tournés : l'étape 8 remet les centres dans le bon sens.`,
  'windmill.intro.title': `Le Windmill Cube`,
  'windmill.intro.text': `Le Windmill Cube est un 3x3 dont les coupes sont tournées jusqu'à sortir par les quatre arêtes verticales : les couches tournent comme d'habitude, mais les pièces ont un autre aspect.

- En haut et en bas, le triangle est un coin du 3x3 ; il montre deux couleurs, pas trois.
- Les pièces de la couche du milieu montrent une seule couleur : le triangle est une arête du 3x3, la pièce à quatre côtés un centre de côté (il tourne seulement sur place).

Fiez-vous à la façon dont les pièces bougent, pas à leur aspect, et suivez les étapes du 3x3 : la 3D joue chacune sur le Windmill Cube. Ses centres montrent dans quel sens ils sont tournés : l'étape 8 les remet dans le bon sens.`,
  'fisher4.intro.title': `Le Fisher 4x4`,
  'fisher4.intro.text': `Le Fisher 4x4 est un 4x4 découpé à 45 degrés : chaque couche tourne comme sur un 4x4, mais les pièces ont d'autres formes.

Il se résout comme un 4x4 (centres, puis arêtes, puis comme un 3x3), avec une étape de plus : ici chaque pièce centrale a sa propre place, que montre sa forme. Choisis un type de pièce ci-dessous et regarde les mouvements.`,
  'fisher4.centres.title': `Dernière étape : les centres à leur place`,
  'fisher4.centres.text': `But : chaque pièce centrale à sa propre place, le puzzle résolu.

Les étapes précédentes placent les centres seulement par couleur. Un échange à trois déplace trois pièces centrales et rien d'autre : \`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\`.

- Tourne d'abord tout le puzzle (x, y ou z) ou la face du haut pour que les pièces à déplacer soient parmi les trois qu'il échange ; fais l'échange, puis annule les premiers mouvements.
- Recommence jusqu'à ce que chaque pièce centrale soit là où sa forme s'emboîte.`,
  'fisher4.centres.three': `Trois centres`,
  'fisher4.centres.three.text': `\`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\` échange trois pièces centrales.`,
  'axis.intro.title': 'L’Axis Cube',
  'axis.intro.text': `L'Axis Cube est un 3x3 découpé en biais : il change de forme quand on le tourne, et chaque pièce a sa propre forme. Trouvez d'abord les centres : les pièces qui tournent seulement sur place quand on tourne une face. Une arête ou un coin va là où ses couleurs et sa forme prolongent celles de ses voisins, de sorte que les faces deviennent planes.

Suivez les étapes du 3x3 ; la 3D les joue sur l'Axis Cube. Ses centres montrent dans quel sens ils sont tournés : l'étape 8 les remet dans le bon sens.`,
  'morphix.intro.title': 'Le Mastermorphix',
  'morphix.intro.text': `Le Mastermorphix est un 3x3 dans une pyramide à quatre couleurs.

- Les pointes et les triangles au milieu des faces sont les coins du 3x3.
- Les pièces au milieu de chaque arête de la pyramide sont ses centres : elles tournent seulement sur place.
- Le reste, ce sont ses arêtes.

Les noms de couleurs des étapes sont ceux d'un cube : ici, fiez-vous aux pièces, qui bougent exactement comme sur un 3x3 ; la 3D joue chaque étape sur le Mastermorphix. Un triangle ne montre pas dans quel sens il est tourné ; un centre, si, et l'étape 8 remet les centres dans le bon sens. Dans la 3D, chaque triangle et chaque centre porte une petite flèche sombre qui tourne avec lui : on voit ainsi comment il est orienté. Sur le vrai casse-tête, l'orientation d'un triangle ne se voit pas : inutile de vous en soucier.`,
  'octa.intro.title': 'L’octaèdre',
  'octa.intro.text': `Cet octaèdre est un 3x3 dans un solide à huit faces, une couleur par face.

- Les triangles au milieu des faces sont les coins du 3x3 (une couleur chacun).
- Les six pointes sont ses centres (quatre couleurs chacune) ; elles tournent seulement sur place.
- Les pièces sur les arêtes du solide sont ses arêtes (deux couleurs).

Fiez-vous aux pièces, qui bougent exactement comme sur un 3x3 ; la 3D joue chaque étape sur l'octaèdre. Les pointes montrent dans quel sens elles sont tournées : l'étape 8 les remet dans le bon sens. Dans la 3D, chaque triangle et chaque pointe porte une petite flèche sombre qui tourne avec la pièce. Sur le vrai casse-tête, seule l'orientation des pointes se voit ; inutile de vous soucier de celle des triangles.`,
  'barrel.intro.title': 'Le tonneau',
  'barrel.intro.text': `Le tonneau est un 3x3 dont les quatre arêtes verticales sont coupées ; chaque coupe a sa propre couleur. Lisez-le comme un 3x3 d'après les six couleurs principales : les couleurs supplémentaires indiquent seulement à quelle arête verticale appartient une pièce. Ses centres sont carrés, on ne voit donc pas dans quel sens ils sont tournés, et les étapes du 3x3 le résolvent entièrement. La 3D joue chaque étape sur le tonneau.`,
  'pyramorphix.intro.title': 'Le Pyramorphix',
  'pyramorphix.intro.text': `Le Pyramorphix est un 2x2 dans une pyramide à quatre couleurs. Ses quatre pointes et les quatre pièces au milieu des faces sont les huit coins du 2x2. Fiez-vous aux pièces, qui bougent exactement comme sur un 2x2, et suivez les étapes du 2x2 ; la 3D joue chacune sur le Pyramorphix. Dans la 3D, les pièces au milieu des faces portent une petite flèche sombre qui tourne avec elles, pour suivre leur orientation ; sur le vrai casse-tête, elle ne se voit pas : fiez-vous aux pointes.`,
  'mirror2.intro.title': 'Le Mirror Cube 2x2',
  'mirror2.intro.text': `Le Mirror Cube 2x2 est un 2x2 dont les pièces diffèrent par la taille, pas par la couleur. Un coin va là où ses côtés affleurent ceux de ses voisins. Dans les étapes, "blanc" est la couche que vous faites en premier et "jaune" la couche opposée. Suivez les étapes du 2x2 : la 3D les joue sur le Mirror Cube.`,
  'mirrorbig.intro.title': 'Le Mirror Cube {size}',
  'mirrorbig.intro.text': `Le Mirror Cube {size} est un {size} dont les pièces diffèrent par la taille, pas par la couleur. Une pièce va là où ses côtés affleurent ceux de ses voisines. Dans les étapes, une "couleur" est la face à laquelle la pièce appartient : les pièces d’une même face ont la même épaisseur. Suivez les étapes du {size} : la 3D les joue sur le Mirror Cube.`,
  'dodeca2.intro.title': 'Le Dodécaèdre 2x2',
  'dodeca2.intro.text': `Le Dodécaèdre 2x2 est un 2x2 dans un solide à douze faces et douze couleurs. Ses huit pièces sont les coins du 2x2 ; chacune montre la moitié de trois faces. Fiez-vous aux pièces, qui bougent exactement comme sur un 2x2, et suivez les étapes du 2x2 ; la 3D joue chacune sur le Dodécaèdre. Dans les étapes, "blanc" est la couche que vous faites en premier et "jaune" la couche opposée.`,
  // Grands cubes (4x4 … 15x15, big.js). {size} 5x5, {block} 3×3, {pieces} 3, {wide} le mouvement large jusqu'au milieu.
  'big.method': 'Réduction : centres, arêtes, puis comme un 3x3',

  'big.intro.title': 'Les pièces d’un {size}',
  'big.intro.text': `Un {size} a les mêmes trois sortes de pièces qu'un 3x3, simplement en plus grand nombre. Choisissez une sorte ci-dessous et regardez les mouvements : les pièces de cette sorte gardent leurs couleurs, les autres sont grises.

- Centres : chaque face a un bloc de {block} pièces centrales. Contrairement au 3x3, elles passent d'une face à l'autre.
- Arêtes : chacune des 12 arêtes est une rangée de {pieces} pièces d'arête. Sur un cube résolu, elles montrent toutes les deux mêmes couleurs.
- Coins (8) : trois couleurs, exactement comme sur un 3x3.

C'est la méthode de réduction. D'abord, faites chaque centre d'une seule couleur, puis assemblez les pièces d'arête en arêtes complètes. Ensuite le cube se comporte comme un grand 3x3 : vous le résolvez avec les étapes du 3x3, en ne tournant que les faces extérieures.

Un cube impair (5x5, 7x7 …) a sur chaque face une pièce du milieu qui donne la couleur de la face, comme sur un 3x3. Un cube pair (4x4, 6x6 …) n'en a pas, c'est donc vous qui choisissez : les couleurs sont dans le même ordre que sur un 3x3. Le blanc est opposé au jaune, le vert au bleu, le rouge à l'orange, et avec le blanc en haut et le vert devant, le rouge est à droite.`,

  'big.notation.title': 'Comment on écrit les mouvements sur un grand cube',
  'big.notation.text': `Les lettres du 3x3 restent : \`R\` tourne la face droite d'un quart de tour dans le sens horaire (vue de droite), \`R'\` dans le sens anti-horaire, \`R2\` d'un demi-tour, et de même pour \`L\`, \`U\`, \`D\`, \`F\` et \`B\`. Un grand cube a aussi des couches internes, comptées à partir de la face :

- Un chiffre devant désigne cette couche seule : \`2R\` est la deuxième couche en partant de la droite, \`3R\` la troisième.
- Un w (pour wide, « large ») désigne la face et les couches derrière elle ensemble : \`Rw\` correspond aux deux couches de droite, \`3Rw\` aux trois couches de droite.
- Un ' les tourne dans l'autre sens, comme pour \`R'\`.

Une couche interne tourne dans le même sens que sa face : avec \`2R\`, l'avant de la deuxième couche monte. Appuyez sur chaque mouvement ci-dessous pour le voir sur le {size}.`,
  'move.Rw': '`Rw` : les deux couches de droite ensemble, dans le sens horaire vu de droite.',
  'move.Rwi': "`Rw'` : les deux couches de droite ensemble, dans le sens anti-horaire.",
  'move.2R': '`2R` : seulement la deuxième couche en partant de la droite ; la face droite ne bouge pas. Son avant monte, comme avec `R`.',
  'move.Uw': "`Uw` : les deux couches du haut ensemble, dans le sens horaire vu d'en haut.",
  'move.2U': '`2U` : seulement la deuxième couche en partant du haut. Son avant part à gauche, comme avec `U`.',
  'move.3Rw': '`3Rw` : les trois couches de droite ensemble.',
  'move.3R': '`3R` : seulement la troisième couche en partant de la droite.',

  'big.c1.title': '1. Le centre blanc',
  'big.c1.text': `But : tout le bloc central d'une face en blanc ({block} pièces). Tenez le cube avec cette face en haut.

Construisez-le par barres. Une barre est une rangée de pièces centrales blanches aussi longue que le côté du bloc. Rassemblez des pièces blanches dans une colonne de la face avant : tournez la face avant et les couches internes horizontales (\`2U\`, \`2D\` …), qui ne touchent jamais le haut. Seules les pièces centrales comptent pour l'instant ; les autres sont grises.

Pour insérer une barre : la barre est debout dans une colonne du centre avant, et le trou du haut est la colonne symétrique de l'autre côté. La tranche soulève la barre (\`2R\`), \`U2\` l'amène au-dessus du trou, et la tranche revient (\`2R'\`). Ce retour remet à leur place toutes les autres pièces que la tranche a déplacées : les centres du bas et de l'arrière ne changent donc pas.

C'est toute la colonne du haut qui est échangée : remplissez donc le haut colonne par colonne. Sur un 4x4 une barre fait deux pièces ; sur les cubes plus grands elle est plus longue, et la tranche est celle de cette colonne.`,
  'big.bar': 'Une barre debout',
  'big.bar.text': "La barre est debout dans la colonne de droite du centre avant, le trou est la colonne de gauche du centre du haut : `2R` soulève la barre, `U2` l'amène au-dessus du trou, `2R'` remet la tranche.",
  'big.bar.turn': 'Une barre couchée',
  'big.bar.turn.text': "La barre est couchée dans la rangée du haut du centre avant : `F` la redresse dans la colonne de droite, puis `2R U2 2R'`.",
  'big.bar.inner': 'Une barre plus à l’intérieur',
  'big.bar.inner.text': "La barre est debout dans une colonne plus à l'intérieur : la tranche de cette colonne la soulève, et le trou est la colonne symétrique à gauche. Les mouvements sont les mêmes, avec cette tranche.",

  'big.c2.title': '2. Le centre jaune',
  'big.c2.text': `But : le centre jaune complet, sur la face opposée au blanc.

Retournez le cube : jaune en haut, le centre blanc en bas. Construisez des barres jaunes sur la face avant et insérez-les exactement comme précédemment : la tranche monte, \`U2\`, la tranche revient. Ces mouvements ne changent jamais le centre du bas, le blanc reste donc complet.

Rassemblez les pièces jaunes sur la face avant avec \`F\` et les couches internes horizontales (\`2U\`, \`2D\` …) : elles ne déplacent que les centres latéraux. N'allez jamais chercher une pièce avec une tranche verticale seule (\`2R\`, \`2L\` …) sans la remettre ensuite : cela casserait le centre blanc.`,

  'big.sides.title': '3. Les troisième et quatrième centres',
  'big.sides.text': `But : deux centres latéraux complets, côte à côte et dans le bon ordre : avec le blanc en haut et le vert devant, le rouge est à droite.

Blanc en haut, jaune en bas. Maintenant les barres sont couchées. Faites d'abord le vert : une barre verte dans la rangée du haut du centre avant va dans un côté dont le trou est la rangée du bas, comme le montrent les cas. Puis tenez le cube avec le vert à l'arrière et faites le rouge à gauche : une barre rouge dans la rangée du haut de l'avant, le trou dans la rangée du bas du centre gauche, et \`2U L2 2U'\`. La tranche emmène la barre à gauche, \`L2\` la fait descendre dans la rangée du trou, la tranche revient. Les centres du haut, du bas, de l'arrière et de droite ne changent pas.

Sur un cube pair, vérifiez l'ordre avant de commencer le rouge : avec le blanc en haut et le vert à l'arrière, le rouge va à gauche.`,
  'big.row': 'Une barre couchée dans la rangée du haut',
  'big.row.text': 'La barre est couchée dans la rangée du haut du centre avant, le trou est la rangée du bas du côté où elle va : la tranche emmène la barre, le côté fait un demi-tour, la tranche revient.',
  'big.row.turn': 'Une barre debout',
  'big.row.turn.text': 'La barre est debout dans la colonne de gauche du centre avant : `F` la couche dans la rangée du haut, puis comme précédemment.',
  'big.row.inner': 'Une barre plus à l’intérieur',
  'big.row.inner.text': "La barre est couchée dans une rangée plus bas : la tranche de cette rangée l'emmène, et le trou est la rangée symétrique près du bas.",

  'big.last.title': '4. Les deux derniers centres',
  'big.last.text': `But : les six centres complets.

Tenez le cube avec le blanc en haut et les deux centres inachevés devant et à droite. Les barres vont de l'avant vers le côté droit : une barre dans la rangée du haut de l'avant, le trou dans la rangée du bas du centre droit, puis \`2U' R2 2U\`. Les centres de gauche et de l'arrière restent tels quels. Remplissez le centre droit barre par barre ; une fois qu'il est complet, l'avant l'est aussi.`,

  'big.edges.title': '5. L’appariement des arêtes',
  'big.edges.text': `But : les {pieces} pièces de chaque arête réunies en une seule arête complète. Dans cette étape : toutes les arêtes des couches du haut et du bas ; celles qui ne sont pas finies attendent dans la couronne du milieu.

Blanc en haut. Trouvez deux pièces d'arête avec les deux mêmes couleurs. Mettez-en une sur l'arête avant gauche et l'autre sur l'arête avant droite, à des hauteurs différentes, avec leurs couleurs croisées : la couleur que celle de gauche montre devant, celle de droite la montre sur le côté droit. Puis :

- la tranche à la hauteur de la pièce de gauche (\`2U'\` pour la moitié haute) la fait glisser vers l'arête droite, à côté de sa partenaire ;
- \`R U R'\` range l'arête réunie en haut et amène une arête inachevée du haut vers l'emplacement avant droit ;
- la tranche revient (\`2U\`), et les centres sont de nouveau complets.

Pour une pièce dans la moitié basse, la tranche est \`2D\`, et le retour \`2D'\`. Sur un cube plus grand, réunissez les pièces sur la même arête une par une ; sur un cube impair, la pièce du milieu d'une arête reste dans sa rangée et les autres la rejoignent. Faites toujours le retour de la tranche. Quand le haut est plein, retournez le cube et remplissez le bas de la même façon.`,
  'big.edges.top': 'Pièce dans la moitié haute',
  'big.edges.top.text': "La pièce de gauche est dans la moitié haute : `2U'` la réunit à l'arête droite, `R U R'` range l'arête en haut, `2U` remet les centres.",
  'big.edges.bottom': 'Pièce dans la moitié basse',
  'big.edges.bottom.text': "La pièce de gauche est dans la moitié basse : `2D` la réunit, `R U R'` range l'arête, `2D'` remet les centres.",
  'big.edges.inner': 'Une pièce plus à l’intérieur',
  'big.edges.inner.text': "La pièce est plus près du milieu : la tranche à sa hauteur l'amène ; le reste est pareil.",

  'big.edges2.title': '6. Les dernières arêtes',
  'big.edges2.text': `But : toutes les arêtes appariées.

Quand il ne reste que les arêtes de la couronne du milieu, \`R U R'\` n'a plus d'arête inachevée à aller chercher en haut. Utilisez plutôt les mouvements des dernières arêtes : placez deux arêtes inachevées à l'avant gauche et à l'avant droite, de sorte que leurs moitiés hautes aillent ensemble, et leurs moitiés basses aussi, puis faites \`2D R F' U R' F 2D'\`. La tranche déplace les moitiés basses, \`R F' U R' F\` échange les arêtes sans casser celles déjà appariées, et le retour de la tranche complète les deux arêtes.

S'il en reste quatre, faites-les deux par deux. Sur un cube plus grand, utilisez la tranche à la hauteur des pièces à échanger.`,
  'big.edges2odd.title': '6. Les dernières arêtes',
  'big.edges2odd.text': `But : toutes les arêtes appariées.

Quand il ne reste que les arêtes de la couronne du milieu, \`R U R'\` n'a plus d'arête inachevée à aller chercher en haut. Utilisez plutôt les mouvements des dernières arêtes : placez deux arêtes inachevées à l'avant gauche et à l'avant droite, de sorte que leurs moitiés hautes aillent ensemble, et leurs moitiés basses aussi, puis faites \`2D R F' U R' F 2D'\`. La tranche déplace les moitiés basses, \`R F' U R' F\` échange les arêtes sans casser celles déjà appariées, et le retour de la tranche complète les deux arêtes.

Seul un cube impair a encore un cas : la dernière arête a sa pièce du milieu correcte mais les pièces de part et d'autre échangées, comme si elle était retournée aux deux bouts. Tenez-la à l'avant du haut et faites les mouvements du cas de l'arête retournée. Sur un 7x7 et plus grand, \`Rw\` à la place du mouvement large n'échange que les deux pièces voisines des coins, \`3Rw\` aussi les suivantes, et ainsi de suite.`,
  'big.edges2.two': 'Deux arêtes mélangées',
  'big.edges2.two.text': "Les arêtes avant gauche et avant droite ont chacune les pièces de l'autre ; les moitiés hautes vont ensemble, les moitiés basses aussi : `2D R F' U R' F 2D'`.",
  'big.edges2.inner': 'Pièces plus à l’intérieur',
  'big.edges2.inner.text': 'La même chose avec la tranche à la hauteur des pièces à échanger.',
  'big.edges2.flip': 'Dernière arête retournée (cube impair)',
  'big.edges2.flip.text': "L'arête avant du haut a sa pièce du milieu correcte et ses autres pièces échangées : ces mouvements les remettent. Ils mélangent aussi le reste de la couche du haut, que vous résoudrez de toute façon plus tard.",

  'big.as3.title': '7. Le résoudre comme un 3x3',
  'big.as3.text': `But : le cube résolu.

Chaque centre est d'une seule couleur et chaque arête est complète. Désormais, tournez seulement les faces extérieures (\`R\`, \`U\`, \`F\` …, jamais une tranche ni un w) et le {size} se comporte comme un 3x3. Résolvez-le avec les étapes de la leçon 3x3 : la croix blanche, les coins blancs, la deuxième couronne, puis la face jaune. Les cas ici sont deux étapes du 3x3 jouées sur le {size}.

Un cube pair peut montrer deux cas qu'un 3x3 n'a jamais. Si, en faisant la croix jaune, une ou trois arêtes jaunes regardent vers le haut, passez à l'étape suivante (parité OLL). Si à la fin deux arêtes sont échangées et que rien d'autre ne cloche, passez à la dernière étape (parité PLL).`,
  'big.as3odd.title': '7. Le résoudre comme un 3x3',
  'big.as3odd.text': `But : le cube résolu.

Chaque centre est d'une seule couleur et chaque arête est complète. Désormais, tournez seulement les faces extérieures (\`R\`, \`U\`, \`F\` …, jamais une tranche ni un w) et le {size} se comporte comme un 3x3. Résolvez-le avec les étapes de la leçon 3x3 : la croix blanche, les coins blancs, la deuxième couronne, puis la face jaune. Les cas ici sont deux étapes du 3x3 jouées sur le {size}.

Un cube impair n'a pas de parité ici : les pièces du milieu des faces et des arêtes maintiennent tout en place comme sur un 3x3, donc chaque cas est un cas que vous connaissez déjà sur le 3x3.`,

  'big.oll.title': '8. Parité OLL : une arête retournée',
  'big.oll.text': `But : un nombre pair d'arêtes jaunes tournées vers le haut (0, 2 ou 4), comme sur un 3x3.

Un 3x3 montre toujours 0, 2 ou 4 arêtes avec le jaune en haut. Un {size} peut en montrer une ou trois : on dirait qu'une seule arête est retournée, ce qui est impossible sur un 3x3. Ce n'est pas votre erreur : l'appariement a réuni les pièces de cette arête dans l'autre sens, et les mouvements extérieurs ne peuvent pas le corriger.

Tenez le cube avec le jaune en haut et, devant, une arête dont le jaune ne regarde pas vers le haut, et faites l'algorithme. Il retourne cette arête et mélange aussi le reste de la couche du haut, ce qui n'a pas d'importance : continuez avec la croix jaune. Ses mouvements larges prennent toutes les couches jusqu'au milieu : sur le {size}, c'est \`{wide}\`.`,
  'big.oll.three': 'Trois arêtes en haut',
  'big.oll.three.text': "Trois arêtes jaunes regardent vers le haut, pas celle de devant : l'algorithme la retourne, et les quatre sont en haut.",
  'big.oll.one': 'Une arête en haut',
  'big.oll.one.text': "Une seule arête jaune regarde vers le haut ; tenez devant une arête qui ne le fait pas. Après l'algorithme, deux regardent vers le haut et les étapes du 3x3 continuent.",

  'big.pll.title': '9. Parité PLL : deux arêtes échangées',
  'big.pll.text': `But : le cube résolu.

À la fin, un {size} peut avoir juste deux arêtes échangées, ou bien, dans les dernières étapes, les arêtes ou les coins jaunes ne se placent jamais tous, même en répétant les algorithmes du 3x3 autant de fois que vous voulez. C'est aussi une parité : un 3x3 ne peut jamais échanger seulement deux pièces.

Tenez le cube avec le jaune en haut et les deux arêtes échangées à l'avant et à l'arrière du haut, et faites l'algorithme : il échange ces deux arêtes et ne change rien d'autre. Si ce sont deux arêtes voisines qui sont échangées, faites quand même l'algorithme une fois, puis terminez avec les étapes de la dernière couche du 3x3. La tranche interne de l'algorithme correspond à toutes les couches internes jusqu'au milieu : sur un 4x4, simplement \`2R\` ; sur le {size}, \`{wide}2 R2\` les tourne (le mouvement large, puis la face extérieure tournée en sens inverse).`,
  'big.pll.swap': 'Arêtes avant et arrière échangées',
  'big.pll.swap.text': "Les arêtes avant et arrière du haut ont changé de place : l'algorithme les remet.",

  // The guided solve's own parts (core/lessons/guide.js, guidebig.js).
  'guide.hold': "Tourne le cube entier",
  'guide.hold.text': "Seule ta prise change : tourne le cube entier comme montré, pour que l'étape suivante commence du bon côté.",
  'guide.flip': "Retourne le cube",
  'guide.flip.text': "Retourne le cube entier (z2) : la couche finie passe en bas.",
  'guide.out': "Prépare la pièce",
  'guide.out.text': "Ces mouvements amènent la pièce (ou la barre) là où commence le cas suivant ; ils ne cassent rien de fini.",
  'guide.align': "Aligne la couche du haut",
  'guide.align.text': "Tourne le haut jusqu'à ce que ses côtés correspondent aux couches du dessous.",
  'guide.twist': "Tourne le coin",
  'guide.twist.text': "`R' D' R D` deux fois à la fois jusqu'à ce que le coin haut avant droit montre du jaune en haut ; les couches du dessous semblent mélangées jusqu'à ce que les quatre soient faits.",
  'guide.next': "Coin suivant",
  'guide.next.text': "Tourne seulement le haut : le coin suivant vient devant à droite.",
  'guide.piece': "Échange trois pièces centrales",
  'guide.piece.text': "Quand il ne reste aucune barre à déplacer, ces mouvements échangent trois pièces centrales et rien d'autre : une pièce atteint sa face.",
  'guide.wing': "Échange trois pièces d'arête",
  'guide.wing.text': "Un court échange (tranche, face, tranche retour, face retour) déplace trois pièces d'arête et rien de fini : une pièce atteint son arête.",
  'guide.ring': "Échange deux pièces d'une arête",
  'guide.ring.text': "Le retournement sur une seule tranche : les deux pièces de cette tranche dans l'arête haut avant changent de place ; les centres restent tels quels.",

  'morphix4.intro.title': "Mastermorphix 4x4",
  'morphix5.intro.title': "Mastermorphix 5x5",
  'morphix4.intro.text': "Le Mastermorphix 4x4 est un 4x4 dans une pyramide à quatre couleurs : chaque couche tourne comme sur un 4x4, les pièces ont d'autres formes.\n\nIl se résout comme un 4x4 (centres, arêtes, puis comme un 3x3), avec une étape de plus : chaque pièce de centre a sa propre place, que sa forme indique.\n\nLes noms de couleurs des étapes sont ceux d'un cube ; ici, fiez-vous aux pièces. La 3D joue chaque étape sur ce casse-tête.",
  'morphix5.intro.text': "Le Mastermorphix 5x5 est un 5x5 dans une pyramide à quatre couleurs : chaque couche tourne comme sur un 5x5, les pièces ont d'autres formes.\n\nIl se résout comme un 5x5 (centres, arêtes, puis comme un 3x3), avec une étape de plus : chaque pièce de centre a sa propre place, que sa forme indique.\n\nLes noms de couleurs des étapes sont ceux d'un cube ; ici, fiez-vous aux pièces. La 3D joue chaque étape sur ce casse-tête.",
  'morphix5.centres.title': "Dernière étape : les centres à leur place",
  'morphix5.centres.text': "But : chaque pièce de centre à sa place et dans le bon sens, le casse-tête résolu.\n\n- Regardez d'abord le milieu exact de chaque centre : redressez celui qui est tourné avec les deux premiers cas.\n- Placez ensuite les pièces autour avec des cycles de trois. Au besoin, tournez d'abord tout le casse-tête (x, y, z) ou une face, faites le cycle, puis annulez ce mouvement.",
  'morphix5.centres.half': "Un centre tourné d'un demi-tour",
  'morphix5.centres.half.text': "Le centre du haut est tourné d'un demi-tour : `R U R' U` cinq fois.",
  'morphix5.centres.quarter': "Deux centres tournés d'un quart de tour",
  'morphix5.centres.quarter.text': "Les centres du haut et de devant sont tournés d'un quart de tour en sens opposés : `4Rw R' U 4Rw' R U'` cinq fois. `4Rw R'` tourne ensemble les trois couches du milieu.",
  'morphix5.centres.corners': "Trois centres de coin",
  'morphix5.centres.corners.text': "Trois pièces aux coins du centre de devant tournent et rien d'autre ne bouge : `2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2`.",
  'morphix5.centres.beside': "Trois centres d'arête",
  'morphix5.centres.beside.text': "Trois pièces juste à côté du milieu du centre de devant tournent et rien d'autre ne bouge : `2U2 3R2 F 2U2 F' 3R2 F 2U2 F' 2U2`.",
};
