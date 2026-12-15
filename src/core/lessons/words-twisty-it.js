// Le lezioni dei puzzle twisty in italiano (chiavi: core/lessons/twisty.js; formato: core/lessons/words.js).
export default {
  // ---------- Pyraminx ----------
  'pyraminx.method': 'Metodo per principianti: punte, centri, gli spigoli gialli, gli ultimi tre spigoli',
  'pyraminx.intro.title': 'I pezzi del Pyraminx',
  'pyraminx.intro.text': `Il Pyraminx è una piramide con quattro facce: qui verde davanti, blu a destra, rosso a sinistra e giallo sotto. Scegli un tipo di pezzo qui sotto e guarda le mosse: quel tipo resta colorato, il resto è grigio.

- Punte (4): le piccole cime. Ognuna ruota da sola e non lascia mai il suo angolo.
- Centri (4): i pezzi a tre colori proprio sotto ogni punta. Anche loro restano nel loro angolo; lì ruotano soltanto.
- Spigoli (6): due colori ciascuno, tra due angoli. Sono i pezzi che si spostano davvero.

Il piano: girare le punte perché coincidano, allineare i centri intorno alla faccia gialla, inserire i tre spigoli gialli, poi risolvere gli ultimi tre spigoli in alto.`,
  'pyraminx.intro.tips': 'Punte',
  'pyraminx.intro.axials': 'Centri',
  'pyraminx.intro.edges': 'Spigoli',
  'pyraminx.notation.title': 'Come si scrivono le mosse',
  'pyraminx.notation.text': `Tieni il Pyraminx con la faccia gialla in basso e una faccia verso di te. Ogni angolo ha una lettera: \`U\` quello in alto, \`L\` quello a sinistra, \`R\` quello a destra, \`B\` quello dietro.

- Una lettera maiuscola ruota quell'angolo con due strati (la punta e il centro con gli spigoli intorno) di un terzo di giro, in senso orario guardando l'angolo da fuori.
- Una lettera minuscola ruota solo la punta: \`u\`, \`l\`, \`r\`, \`b\`.
- Un ' ruota nell'altro verso: \`U'\`.

Premi ogni mossa qui sotto per vederla.`,
  'move.pyraminx.U': '`U`: l\'angolo in alto con i suoi due strati, in senso orario visto dall\'alto. I tre spigoli in alto girano verso destra.',
  'move.pyraminx.Ui': "`U'`: la stessa parte in alto nell'altro verso. `U` e poi `U'` riportano tutto com'era.",
  'move.pyraminx.u': '`u`: solo la punta in alto, in senso orario. Nient\'altro si muove, quindi le punte si sistemano quando vuoi.',
  'move.pyraminx.L': '`L`: l\'angolo sinistro con i suoi due strati, in senso orario guardando quell\'angolo.',
  'move.pyraminx.R': '`R`: l\'angolo destro con i suoi due strati, in senso orario guardando quell\'angolo.',
  'move.pyraminx.B': '`B`: l\'angolo posteriore con i suoi due strati, in senso orario guardandolo da dietro.',

  'pyraminx.tips.title': '1. Le punte',
  'pyraminx.tips.text': `Obiettivo: ogni punta mostra gli stessi colori del centro proprio sotto di essa.

Guarda un angolo: il centro sotto la punta ha tre colori. Ruota la punta (\`u\`, \`l\`, \`r\` o \`b\`, o le stesse con ') finché i suoi colori coincidono con quelli del centro. A una punta basta sempre un giro in un verso o nell'altro.

È il passo più facile e non si disfa mai dopo: le mosse più grandi portano con sé punta e centro insieme.`,
  'pyraminx.tips.one': 'Punta in alto',
  'pyraminx.tips.one.text': 'La punta in alto è girata rispetto al suo centro: `u` la rimette a posto.',
  'pyraminx.tips.back': 'Punta dietro',
  'pyraminx.tips.back.text': "La punta dietro è fuori posto: `b'` la ruota in senso antiorario perché coincida con il suo centro.",
  'pyraminx.tips.all': 'Tutte e quattro',
  'pyraminx.tips.all.text': "Tutte e quattro le punte sono fuori posto. Sistemale una dopo l'altra: `u`, `l'`, `r` e `b`.",

  'pyraminx.centres.title': '2. I centri intorno alla faccia gialla',
  'pyraminx.centres.text': `Obiettivo: i tre centri che toccano la faccia gialla (sinistro, destro e posteriore) mostrano tutti il giallo verso il basso, e i loro altri colori coincidono tra loro.

Ogni centro può stare solo in tre modi. Gira \`L\`, \`R\` o \`B\` finché il giallo di quel centro punta in basso. Le punte si muovono con loro e restano allineate. L'angolo in alto per ora non conta.

Guarda da sotto: la faccia gialla ora mostra un triangolo giallo in mezzo a ogni angolo, e ogni faccia laterale mostra lo stesso colore sui suoi due centri inferiori.`,
  'pyraminx.centres.one': 'Un centro fuori posto',
  'pyraminx.centres.one.text': 'Solo il centro sinistro è girato male: `L` porta a posto lui e la sua punta.',
  'pyraminx.centres.two': 'Due centri fuori posto',
  'pyraminx.centres.two.text': "Il centro destro e quello posteriore sono sbagliati: `R'` e poi `B`, uno alla volta.",

  'pyraminx.layer.title': '3. Gli spigoli gialli',
  'pyraminx.layer.text': `Obiettivo: tutta la faccia gialla e, su ogni lato, la fila inferiore di un solo colore. È il primo strato.

Trova uno spigolo con il giallo. Il suo altro colore dice dove va: sul lato i cui centri mostrano quel colore. Gira \`U\` finché lo spigolo è in alto su quel lato, poi guarda dove è rivolto il suo giallo e usa il caso. I casi mostrati portano al suo posto lo spigolo frontale (verde e giallo); per gli altri spigoli tieni il puzzle con quel lato davanti.

Uno spigolo già in basso ma sbagliato: toglilo con uno dei casi e inseriscilo di nuovo.`,
  'pyraminx.layer.left': 'In alto, giallo a sinistra',
  'pyraminx.layer.left.text': "Lo spigolo è in alto a sinistra sul fronte, verde davanti, giallo sulla faccia sinistra: `R U' R'`.",
  'pyraminx.layer.right': 'In alto, giallo a destra',
  'pyraminx.layer.right.text': "Lo spigolo è in alto a destra sul fronte, verde davanti, giallo sulla faccia destra: `L' U L`.",
  'pyraminx.layer.front': 'In alto, giallo davanti',
  'pyraminx.layer.front.text': "Lo spigolo è in alto a destra con il giallo davanti: `U R U' R'`.",

  'pyraminx.last.title': '4. Gli ultimi tre spigoli',
  'pyraminx.last.text': `Obiettivo: tutto il puzzle.

Resta solo la parte in alto: il suo centro e i tre spigoli in alto. Prima gira \`U\` finché il centro in alto coincide con le facce (il caso "Parte in alto girata"). Poi guarda gli spigoli in alto delle facce laterali:

- ogni faccia mostra in alto il colore della faccia alla sua destra: gli spigoli girano in un verso;
- ogni faccia mostra il colore della faccia alla sua sinistra: girano nell'altro verso;
- gli spigoli sono al loro posto ma due sono capovolti: il caso dei due capovolti.

Se due spigoli sono capovolti e anche spostati, fai prima uno dei cicli e guarda di nuovo.`,
  'pyraminx.last.right': 'Ciclo, colore di destra',
  'pyraminx.last.right.text': "Ogni lato mostra sui suoi spigoli in alto il colore della faccia alla sua destra: `R U R' U R U R'`.",
  'pyraminx.last.left': 'Ciclo, colore di sinistra',
  'pyraminx.last.left.text': "Ogni lato mostra sui suoi spigoli in alto il colore della faccia alla sua sinistra: `R' U' R U' R' U' R`.",
  'pyraminx.last.flip': 'Due spigoli capovolti',
  'pyraminx.last.flip.text': "I due spigoli in alto sul fronte sono al loro posto ma capovolti: `R' L R L' U L' U' L`.",
  'pyraminx.last.turn': 'Parte in alto girata',
  'pyraminx.last.turn.text': 'Il centro in alto e i suoi spigoli sono spostati di un terzo: `U` riporta a posto la parte in alto.',

  // ---------- Skewb ----------
  'skewb.method': 'Metodo per principianti: la faccia gialla, i centri, gli angoli',
  'skewb.intro.title': 'I pezzi dello Skewb',
  'skewb.intro.text': `Lo Skewb sembra un cubo, ma ruota intorno ai suoi angoli: ogni mossa muove metà del puzzle, tagliata in diagonale. Scegli un tipo di pezzo qui sotto per vederlo muoversi.

- Angoli (8): tre colori ciascuno.
- Centri (6): il quadrato in mezzo a ogni faccia, un colore. Anche loro si muovono, a differenza del 3x3.

Colori: bianco sopra, giallo sotto, verde davanti, rosso a destra. Il piano: prima la faccia gialla (il suo centro e i quattro angoli), poi gli altri cinque centri, poi gli angoli in alto.`,
  'skewb.intro.corners': 'Angoli',
  'skewb.intro.centres': 'Centri',
  'skewb.notation.title': 'Come si scrivono le mosse',
  'skewb.notation.text': `Una mossa prende il nome dall'angolo intorno a cui ruota: \`UFR\` è l'angolo sopra-fronte-destra, \`DBL\` sotto-retro-sinistra, e così via. La mossa ruota la metà del puzzle intorno a quell'angolo di un terzo di giro, in senso orario guardando l'angolo di fronte. Un ' la ruota nell'altro verso.

Altre guide danno a quattro degli angoli una sola lettera (R, U, L, B); qui ogni angolo tiene il suo nome completo, così una mossa dice sempre esattamente quale angolo tenere.

Premi ogni mossa qui sotto per vederla.`,
  'move.skewb.UFR': '`UFR`: la metà intorno all\'angolo sopra-fronte-destra, in senso orario vista da quell\'angolo. Le tre facce dell\'angolo girano tra loro.',
  'move.skewb.UFRi': "`UFR'`: la stessa metà nell'altro verso. `UFR` e poi `UFR'` riportano il puzzle com'era.",
  'move.skewb.UBL': '`UBL`: la metà intorno all\'angolo sopra-retro-sinistra.',
  'move.skewb.DFR': '`DFR`: la metà intorno all\'angolo sotto-fronte-destra; sposta una parte della faccia gialla.',

  'skewb.layer.title': '1. La faccia gialla',
  'skewb.layer.text': `Obiettivo: la faccia gialla completa (il suo centro e i quattro angoli), e i colori laterali di ogni angolo uguali ai centri accanto.

Inizia con il centro giallo in basso. Un angolo giallo va tra i due centri dei suoi altri colori. La maggior parte degli angoli entra con una o due mosse: porta l'angolo sopra il suo posto, poi giralo giù. Attento agli altri angoli gialli: una mossa che ne solleva uno va annullata.

I casi mostrano l'ultimo angolo (rosso-giallo-verde, davanti a destra in basso).`,
  'skewb.layer.left': 'In alto davanti a sinistra',
  'skewb.layer.left.text': "L'angolo è sopra-fronte-sinistra con il giallo verso sinistra: `UFR'` lo gira giù al suo posto.",
  'skewb.layer.back': 'In alto dietro a destra',
  'skewb.layer.back.text': 'L\'angolo è sopra-retro-destra con il giallo verso dietro: `UFR` lo gira giù.',
  'skewb.layer.twisted': 'Al suo posto, ruotato',
  'skewb.layer.twisted.text': "L'angolo è al suo posto, giallo davanti: `UFL UFR UFL' UFR'` lo orienta nel verso giusto.",
  'skewb.layer.up': 'In alto, giallo sopra',
  'skewb.layer.up.text': "L'angolo è sopra-retro-destra con il giallo in alto: `UFR' UFL UFR' UFL'`.",

  'skewb.centres.title': '2. I centri',
  'skewb.centres.text': `Obiettivo: tutti e sei i centri al loro posto, con la faccia gialla ancora completa.

Tieni il giallo in basso. I quattro centri laterali e quello in alto possono essere mescolati; gli angoli in questo passo non contano. Lo strumento è lo sledgehammer \`UFR' UFL UFR UFL'\` e il suo speculare: due di questi, da due lati, fanno girare tre centri e lasciano la faccia gialla com'era.

Trova tre centri che girano (ognuno al posto del successivo) e usa un caso. Se due coppie sono scambiate, usa l'ultimo caso.`,
  'skewb.centres.right': 'Sopra, fronte e retro',
  'skewb.centres.right.text': "Il blu è in alto, il bianco davanti, il verde dietro: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'skewb.centres.left': 'Nell\'altro verso',
  'skewb.centres.left.text': "Il blu davanti, il bianco dietro, il verde in alto: `UFR' UFL UFR UFL' UBL' UBR UBL UBR'`.",
  'skewb.centres.pairs': 'Due coppie scambiate',
  'skewb.centres.pairs.text': "Fronte e retro scambiati, sinistra e destra scambiate: `(UBL UBR UFL' UFR')x2 UFL UFR UBR UFL UBR' UFL' UBR' UFR'`.",

  'skewb.corners.title': '3. Gli angoli in alto',
  'skewb.corners.text': `Obiettivo: tutto il puzzle.

Ora restano solo i quattro angoli in alto. Con la faccia gialla e i centri a posto sono sempre nei posti giusti; possono solo essere ruotati (bianco non in alto). Lo sledgehammer fatto due volte, \`(UFR' UFL UFR UFL')x2\`, ruota tutti e quattro gli angoli in alto e nient'altro.

Guarda dove sono rivolti gli adesivi bianchi degli angoli in alto e scegli il caso. Se il tuo non c'è, fai una volta il primo caso e guarda di nuovo.`,
  'skewb.corners.four': 'Quattro ruotati',
  'skewb.corners.four.text': "Nessuno degli angoli in alto mostra il bianco sopra, come nell'immagine: `(UFR' UFL UFR UFL')x2`.",
  'skewb.corners.other': 'Quattro ruotati, nell\'altro verso',
  'skewb.corners.other.text': "Tutti e quattro sono ruotati nell'altro verso: `(UFL UFR' UFL' UFR)x2`.",
  'skewb.corners.two': 'Due ruotati',
  'skewb.corners.two.text': "Solo due angoli opposti (davanti a destra e dietro a sinistra) sono ruotati: due doppi sledgehammer, `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",

  // ---------- Skewb Diamond ----------
  'diamond.method': 'Metodo per principianti: tre angoli, gli altri tre, poi i triangoli liberi',
  'diamond.intro.title': 'I pezzi dello Skewb Diamond',
  'diamond.intro.text': `Lo Skewb Diamond è un ottaedro: otto facce triangolari, ognuna del suo colore. Ruota come uno Skewb: metà del puzzle gira di un terzo di giro intorno al centro di una faccia.

Questo metodo gira solo quattro facce: arancione (sopra, fronte, sinistra), rossa (sopra, retro, destra), verde (sotto, fronte, destra) e gialla (sotto, retro, sinistra). Nessuna coppia di esse ha uno spigolo in comune.

- Angoli (6): le punte, con quattro colori ciascuno. Devono andare al loro posto e stare dritti.
- Triangoli fissi (4): i centri delle quattro facce che giri. Ruotano solo sul posto, quindi non se ne vanno mai: mostrano dove va ogni colore.
- Triangoli liberi (4): i centri delle altre quattro facce (bianca, viola, blu e rosa). Viaggiano di faccia in faccia.

Il piano: gli angoli in alto, a sinistra e dietro; poi quelli davanti, a destra e in basso; poi i quattro triangoli liberi.`,
  'diamond.intro.corners': 'Angoli',
  'diamond.intro.fixed': 'Triangoli fissi',
  'diamond.intro.free': 'Triangoli liberi',
  'diamond.notation.title': 'Come si scrivono le mosse',
  'diamond.notation.text': `Una mossa prende il nome dalla faccia intorno a cui ruota: \`UBR\` è la faccia rossa sopra-retro-destra, \`DFR\` la faccia verde sotto-fronte-destra. La metà del puzzle intorno a quella faccia gira di un terzo di giro, in senso orario guardando la faccia di fronte. Un ' gira nell'altro verso.

Questa lezione gira solo quattro facce: \`UFL\` (arancione), \`UBR\` (rossa), \`DFR\` (verde) e \`DBL\` (gialla). Premi ogni mossa qui sotto per vederla.`,
  'move.diamond.UBR': '`UBR`: la metà intorno alla faccia rossa (sopra, retro, destra), in senso orario vista da quella faccia.',
  'move.diamond.UBRi': "`UBR'`: la stessa metà nell'altro verso.",
  'move.diamond.UFL': "`UFL`: la metà intorno alla faccia arancione (sopra, fronte, sinistra).",
  'move.diamond.DFR': '`DFR`: la metà intorno alla faccia verde (sotto, fronte, destra).',
  'move.diamond.DBL': '`DBL`: la metà intorno alla faccia gialla (sotto, retro, sinistra).',

  'diamond.top.title': '1. Gli angoli in alto, a sinistra e dietro',
  'diamond.top.text': `Obiettivo: i tre angoli intorno alla faccia viola (le punte in alto, a sinistra e dietro) al loro posto e dritti. Un angolo è giusto quando ognuno dei suoi quattro colori sta sulla faccia di quel colore; i triangoli fissi mostrano dove va ogni colore.

Riempi un posto alla volta. Tieni il puzzle in modo che il posto da riempire sia la punta in alto: girare tutto il puzzle intorno alla faccia verde porta lì la punta di sinistra o quella dietro. Trova l'angolo tra quelli davanti, a destra e in basso e portalo alla punta in basso con \`DFR\`. Tre mosse lo portano su; quali, dipende da come sta: \`UBR' DFR' UBR\` oppure \`UFL DFR UFL'\`. Se arriva capovolto, \`UBR' DBL DFR' UBR UFL'\` lo gira sul posto. Se l'angolo che ti serve è in un posto in alto sbagliato, porta prima lì un qualsiasi angolo in basso per farlo uscire.

Gli angoli davanti, a destra e in basso e i triangoli liberi possono mescolarsi: vengono dopo.`,
  'diamond.top.right': 'Rosso sul giallo',
  'diamond.top.right.text': "L'angolo è alla punta in basso, con l'adesivo rosso (il colore della faccia destra) sulla faccia gialla: `UBR' DFR' UBR`.",
  'diamond.top.left': 'Rosso sul verde',
  'diamond.top.left.text': "Stesso posto, con l'adesivo rosso sulla faccia verde: `UFL DFR UFL'`.",
  'diamond.top.turn': 'Alla punta destra',
  'diamond.top.turn.text': "L'angolo è alla punta destra: `DFR` lo porta alla punta in basso, poi `UBR' DFR' UBR`.",
  'diamond.top.flip': 'Capovolto',
  'diamond.top.flip.text': "L'angolo è alla punta in alto, ma capovolto: `UBR' DBL DFR' UBR UFL'`.",

  'diamond.bottom.title': '2. Gli angoli davanti, a destra e in basso',
  'diamond.bottom.text': `Obiettivo: tutti e sei gli angoli al loro posto e dritti.

I tre angoli rimasti stanno tutti intorno alla faccia verde, quindi \`DFR\` muove loro e nessun altro. Girala finché sono al loro posto. Allora nessuno o due sono capovolti, mai uno solo. \`DFR UFL' DBL UBR DBL' UFL\` capovolge l'angolo davanti e quello a destra e tiene fermi gli altri angoli: tieni il puzzle in modo che i due da girare siano davanti e a destra (giralo intorno alla faccia verde).`,
  'diamond.bottom.turn': 'Una mossa',
  'diamond.bottom.turn.text': 'I tre angoli girano: `DFR`.',
  'diamond.bottom.back': "Nell'altro verso",
  'diamond.bottom.back.text': "Girano nell'altro verso: `DFR'`.",
  'diamond.bottom.twist': 'Due capovolti',
  'diamond.bottom.twist.text': "Tutti al loro posto, l'angolo davanti e quello a destra capovolti: `DFR UFL' DBL UBR DBL' UFL`.",

  'diamond.centres.title': '3. I triangoli liberi',
  'diamond.centres.text': `Obiettivo: tutto il puzzle.

Restano solo i quattro triangoli liberi (bianco, viola, blu e rosa); le sequenze qui sotto non muovono nient'altro. Se uno di loro è già sulla sua faccia, tieni il puzzle in modo che sia sopra-retro-sinistra (di fronte alla faccia verde, girando sempre le stesse quattro facce). \`(UFL UBR' UFL' UBR')x2\` fa girare gli altri tre in un verso, \`(UBR UFL UBR UFL')x2\` nell'altro.

Se nessuno è sulla sua faccia, sono scambiati in due coppie: tieni il puzzle in modo che i triangoli sopra-retro-sinistra e sopra-fronte-destra siano una coppia e usa \`UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'\`.`,
  'diamond.centres.anti': 'Tre girano',
  'diamond.centres.anti.text': "Il viola è giusto; il bianco, il blu e il rosa girano: `(UFL UBR' UFL' UBR')x2`.",
  'diamond.centres.clock': "Nell'altro verso",
  'diamond.centres.clock.text': "Il viola è giusto; gli altri tre girano nell'altro verso: `(UBR UFL UBR UFL')x2`.",
  'diamond.centres.swap': 'Due coppie',
  'diamond.centres.swap.text': "Nessuno è giusto: il viola e il bianco sono scambiati, e così il blu e il rosa: `UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'`.",

  // ---------- Dino ----------
  'dino.method': "Metodo per principianti: tre spigoli intorno a un angolo, i sei accanto, gli ultimi tre",
  'dino.intro.title': 'I pezzi del Dino Cube',
  'dino.intro.text': `Il Dino Cube ha solo spigoli: dodici pezzi, di due colori ciascuno. Una mossa fa girare un angolo e i tre spigoli intorno di un terzo di giro. I colori sono come su un 3x3: bianco sopra, giallo sotto, verde davanti, rosso a destra.

Siccome non ci sono centri, sono gli spigoli a decidere dove va ogni colore. Uno spigolo non può mai stare capovolto al suo posto: se sembra capovolto, è in un posto sbagliato.

Il piano: i tre spigoli intorno all'angolo sotto-retro-sinistra, i sei spigoli accanto, poi gli ultimi tre intorno all'angolo sopra-fronte-destra.`,
  'dino.intro.first': 'I primi tre',
  'dino.intro.middle': 'I sei di mezzo',
  'dino.intro.last': 'Gli ultimi tre',
  'dino.notation.title': 'Come si scrivono le mosse',
  'dino.notation.text': `Una mossa prende il nome dal suo angolo: \`UFR\` sopra-fronte-destra, \`DFR\` sotto-fronte-destra. Fa girare i tre spigoli intorno a quell'angolo di un terzo di giro, in senso orario guardando l'angolo. Un ' gira nell'altro verso.

Premi ogni mossa qui sotto per vederla.`,
  'move.dino.UFR': '`UFR`: i tre spigoli intorno all\'angolo sopra-fronte-destra girano, in senso orario visti dall\'angolo.',
  'move.dino.UFRi': "`UFR'`: gli stessi tre spigoli nell'altro verso.",
  'move.dino.UFL': "`UFL`: i tre spigoli intorno all'angolo sopra-fronte-sinistra.",
  'move.dino.UBL': "`UBL`: i tre spigoli intorno all'angolo sopra-retro-sinistra.",
  'move.dino.DFR': "`DFR`: i tre spigoli intorno all'angolo sotto-fronte-destra.",

  'dino.first.title': '1. Tre spigoli intorno a un angolo',
  'dino.first.text': `Obiettivo: i tre spigoli intorno all'angolo sotto-retro-sinistra: giallo-blu (sotto dietro), giallo-arancione (sotto a sinistra) e blu-arancione (dietro a sinistra).

Si mettono a occhio, uno alla volta, con mosse di angoli che non toccano quelli già messi. Controlla che giallo, blu e arancione girino intorno a quell'angolo nello stesso ordine di un cubo risolto; nell'ordine a specchio gli ultimi spigoli non entreranno.

I casi mostrano l'ultimo dei tre, il blu-arancione.`,
  'dino.first.back': 'In alto dietro',
  'dino.first.back.text': "Il blu-arancione è in alto dietro, blu verso l'alto: `UBL'`.",
  'dino.first.left': 'In alto a sinistra',
  'dino.first.left.text': "È in alto a sinistra, arancione verso l'alto: `UBL`.",
  'dino.first.far': 'Davanti a sinistra',
  'dino.first.far.text': 'È davanti a sinistra, arancione a sinistra: `UFL` lo porta su, poi `UBL`.',

  'dino.middle.title': '2. I sei accanto',
  'dino.middle.text': `Obiettivo: i sei spigoli che toccano i primi tre: sotto davanti, sotto a destra, davanti a sinistra, sopra a sinistra, sopra dietro e dietro a destra.

Ognuno entra con tre mosse, e i primi tre spigoli non si muovono mai. Gira un angolo del posto da riempire in modo che lo spigolo sbagliato che c'è finisca accanto a un angolo libero; gira l'angolo libero finché lo spigolo giusto sta in quel posto comune; rigira indietro il primo angolo. Verso la fine l'angolo libero è quello sopra-fronte-destra (i suoi tre spigoli non sono ancora risolti):
- sopra a sinistra: \`UFL\`, poi \`UFR\` oppure \`UFR'\`, poi \`UFL'\`;
- sotto davanti: \`DFR\`, poi \`UFR\` oppure \`UFR'\`, poi \`DFR'\`.
Finché ci sono più posti liberi, uno spigolo spesso entra con una mossa sola.

I casi mostrano l'ultimo dei sei.`,
  'dino.middle.side': 'Da davanti a destra',
  'dino.middle.side.text': "L'arancione-bianco (sopra a sinistra) è davanti a destra, arancione verso di te: `UFL UFR UFL'`.",
  'dino.middle.top': 'Da sopra a destra',
  'dino.middle.top.text': "L'arancione-bianco è in alto a destra, bianco verso l'alto: `UFL UFR' UFL'`.",
  'dino.middle.down': 'Sotto davanti',
  'dino.middle.down.text': "Il giallo-verde (sotto davanti) è in alto davanti, giallo verso l'alto: `DFR UFR' DFR'`.",

  'dino.last.title': '3. Gli ultimi tre',
  'dino.last.text': `Obiettivo: tutto il puzzle.

Restano solo i tre spigoli intorno all'angolo sopra-fronte-destra. Con tutti gli altri al loro posto, sono giusti oppure a una mossa di quell'angolo: \`UFR\` oppure \`UFR'\`. Se non tornano, i primi tre spigoli sono stati messi nell'ordine a specchio (vedi il passo 1).`,
  'dino.last.clock': 'In un verso',
  'dino.last.clock.text': 'I tre girano: `UFR`.',
  'dino.last.anti': "Nell'altro verso",
  'dino.last.anti.text': "Girano nell'altro verso: `UFR'`.",

  // ---------- 2x2x3 ----------
  'tower.method': 'Metodo per principianti: lo strato giallo, lo strato centrale, lo strato bianco',
  'tower.intro.title': 'I pezzi del 2x2x3',
  'tower.intro.text': `Il 2x2x3 è un 2x2 con l'aggiunta di uno strato centrale. Sopra e sotto ruotano di un quarto di giro; i quattro lati solo di mezzo giro, altrimenti il puzzle cambierebbe forma.

- Angoli inferiori (4) con il giallo, angoli superiori (4) con il bianco.
- Pezzi centrali (4): due colori ciascuno, tra gli angoli superiori e quelli inferiori.

Poiché i lati ruotano solo di mezzo giro, il bianco o il giallo di un angolo guarda sempre in alto o in basso. Il piano: lo strato giallo, poi lo strato centrale, poi gli angoli bianchi.`,
  'tower.intro.bottom': 'Strato giallo',
  'tower.intro.middle': 'Strato centrale',
  'tower.intro.top': 'Strato bianco',
  'tower.notation.title': 'Come si scrivono le mosse',
  'tower.notation.text': `Come su un 3x3: \`U\` ruota lo strato superiore di un quarto di giro in senso orario visto dall'alto, \`D\` quello inferiore (in senso orario visto dal basso), ' nell'altro verso. I lati ruotano solo di mezzo giro: \`R2\`, \`L2\`, \`F2\`, \`B2\` (mezzo giro della metà destra, e così via).

Premi ogni mossa qui sotto per vederla.`,
  'move.tower.U': '`U`: lo strato superiore di un quarto di giro, in senso orario visto dall\'alto.',
  'move.tower.Ui': "`U'`: lo strato superiore nell'altro verso.",
  'move.tower.D': '`D`: lo strato inferiore di un quarto di giro, in senso orario visto dal basso.',
  'move.tower.R2': '`R2`: tutta la metà destra (sopra, centro e sotto) di mezzo giro: gli angoli in alto a destra vanno giù e quelli in basso su.',
  'move.tower.F2': '`F2`: la metà frontale di mezzo giro.',

  'tower.bottom.title': '1. Lo strato giallo',
  'tower.bottom.text': `Obiettivo: i quattro angoli gialli in basso, ognuno tra i colori giusti.

Inserisci i primi angoli a intuito con mezzi giri. Per l'ultimo, portalo con \`U\` nello strato superiore proprio sopra il suo posto, poi usa il caso: scende senza spostare gli altri angoli gialli.

I casi mostrano l'ultimo angolo, rosso-giallo-verde (davanti a destra, in basso).`,
  'tower.bottom.above': 'Proprio sopra',
  'tower.bottom.above.text': "L'angolo è proprio sopra il suo posto, giallo in alto: `R2 U R2 U' R2`.",
  'tower.bottom.back': 'Dietro',
  'tower.bottom.back.text': "È in alto dietro a destra: `U` lo porta sopra il suo posto, poi `R2 U R2 U' R2`.",

  'tower.middle.title': '2. Lo strato centrale',
  'tower.middle.text': `Obiettivo: i quattro pezzi centrali al loro posto, con lo strato giallo ancora completo.

Un pezzo centrale va tra i due lati dei suoi colori. Due mosse brevi conservano lo strato giallo: una scambia i due pezzi centrali di destra, l'altra ne fa girare tre. Possono mescolare lo strato superiore; di quello ci si occupa dopo.`,
  'tower.middle.swap': 'Due scambiati',
  'tower.middle.swap.text': 'I due pezzi sul lato destro sono scambiati: `R2 U2 R2 U2 R2 U2`.',
  'tower.middle.cycle': 'Tre girano',
  'tower.middle.cycle.text': "I pezzi davanti a destra, dietro a destra e davanti a sinistra girano: `R2 D' U F2 D U'`.",

  'tower.top.title': '3. Lo strato bianco',
  'tower.top.text': `Obiettivo: tutto il puzzle.

Gira \`U\` finché almeno un angolo bianco è al suo posto. Se allora vanno bene tutti e quattro, hai finito; altrimenti tre girano. Tieni il puzzle in modo che quello giusto sia dove lo mostra l'immagine e usa il caso.`,
  'tower.top.turn': 'Strato superiore girato',
  'tower.top.turn.text': 'Gli angoli bianchi sono in ordine ma lo strato superiore è spostato di un quarto di giro: `U`.',
  'tower.top.right': 'Dietro a destra è giusto',
  'tower.top.right.text': "Solo l'angolo dietro a destra è giusto; gli altri girano: `F2 U F2 R2 D R2 D' R2 U R2`.",
  'tower.top.left': 'Davanti a sinistra è giusto',
  'tower.top.left.text': "Solo l'angolo davanti a sinistra è giusto: `R2 U' F2 D R2 D' R2 U F2 R2`.",

  // ---------- Floppy ----------
  'floppy.method': 'Metodo per principianti: la fila dietro pezzo per pezzo, lo spigolo destro, poi il davanti',
  'floppy.intro.title': 'I pezzi del Floppy Cube',
  'floppy.intro.text': `Il Floppy Cube è uno strato di un 3x3: bianco sopra, giallo sotto. Ogni fila laterale ruota solo di mezzo giro, e così si capovolge.

- Angoli (4): si spostano da un posto all'altro.
- Spigoli (4): ognuno resta sul suo lato; una mossa lo capovolge soltanto (bianco sopra o sotto).
- Il pezzo in mezzo non si muove mai.

Il piano: l'angolo dietro a sinistra, gli spigoli dietro e a sinistra, l'angolo dietro a destra, lo spigolo destro e per ultima la fila davanti.`,
  'floppy.intro.corners': 'Angoli',
  'floppy.intro.edges': 'Spigoli',
  'floppy.notation.title': 'Come si scrivono le mosse',
  'floppy.notation.text': `\`R2\` capovolge la fila destra, \`L2\` quella sinistra, \`F2\` quella frontale e \`B2\` quella posteriore. Ognuna è un mezzo giro; non c'è nessun'altra mossa.

Premi ogni mossa qui sotto per vederla.`,
  'move.floppy.R2': '`R2`: la fila destra di mezzo giro. I suoi due angoli si scambiano e si capovolgono, il suo spigolo si capovolge.',
  'move.floppy.L2': '`L2`: la fila sinistra di mezzo giro.',
  'move.floppy.F2': '`F2`: la fila frontale di mezzo giro.',
  'move.floppy.B2': '`B2`: la fila posteriore di mezzo giro.',

  'floppy.corner.title': "1. L'angolo dietro a sinistra",
  'floppy.corner.text': `Obiettivo: l'angolo arancione-blu dietro a sinistra.

Non c'è ancora niente di risolto, quindi va bene qualsiasi mossa: un mezzo giro di una fila scambia i suoi due angoli. Una volta dietro a sinistra, l'angolo mostra sempre il bianco sopra, e i suoi lati arancione e blu combaciano con lo spigolo a sinistra e quello dietro.`,
  'floppy.corner.left': 'Davanti a sinistra',
  'floppy.corner.left.text': "L'angolo è davanti a sinistra, giallo verso l'alto: `L2`.",
  'floppy.corner.back': 'Dietro a destra',
  'floppy.corner.back.text': 'È dietro a destra: `B2`.',
  'floppy.corner.across': 'Davanti a destra',
  'floppy.corner.across.text': 'È davanti a destra: `F2` lo porta davanti a sinistra, poi `L2`.',

  'floppy.edges.title': '2. Gli spigoli dietro e a sinistra',
  'floppy.edges.text': `Obiettivo: lo spigolo dietro e quello a sinistra col bianco in alto, l'angolo dietro a sinistra ancora al suo posto.

Uno spigolo non lascia mai il suo lato; può solo essere capovolto (giallo in alto). Un solo mezzo giro lo capovolgerebbe ma sposterebbe anche l'angolo, quindi usane tre: \`L2 B2 L2\` capovolge lo spigolo dietro, \`B2 L2 B2\` quello a sinistra. L'angolo dietro a sinistra torna ogni volta; la destra e il davanti possono mescolarsi, vengono dopo.`,
  'floppy.edges.back': 'Spigolo dietro',
  'floppy.edges.back.text': 'Lo spigolo dietro mostra il giallo: `L2 B2 L2`.',
  'floppy.edges.left': 'Spigolo a sinistra',
  'floppy.edges.left.text': 'Lo spigolo a sinistra mostra il giallo: `B2 L2 B2`.',
  'floppy.edges.both': 'Entrambi',
  'floppy.edges.both.text': "Entrambi mostrano il giallo: uno dopo l'altro, `L2 B2 L2 B2 L2 B2`.",

  'floppy.corner2.title': "3. L'angolo dietro a destra",
  'floppy.corner2.text': `Obiettivo: anche l'angolo rosso-blu dietro a destra.

Ora è davanti a destra o davanti a sinistra. Da davanti a destra lo fa entrare \`R2\`; da davanti a sinistra \`F2\` lo porta prima davanti a destra, quindi \`F2 R2\`. Nessuno dei due tocca l'angolo dietro a sinistra né gli spigoli dietro e a sinistra.`,
  'floppy.corner2.front': 'Davanti a destra',
  'floppy.corner2.front.text': "L'angolo è davanti a destra, giallo verso l'alto: `R2`.",
  'floppy.corner2.left': 'Davanti a sinistra',
  'floppy.corner2.left.text': "È davanti a sinistra, bianco verso l'alto: `F2 R2`.",

  'floppy.right.title': '4. Lo spigolo destro',
  'floppy.right.text': `Obiettivo: anche lo spigolo destro col bianco in alto.

Se mostra il giallo, \`R2 F2 R2 F2 R2\` lo capovolge e tiene ferma tutta la fila dietro. Cambia solo la fila davanti.`,
  'floppy.right.flip': 'Spigolo destro capovolto',
  'floppy.right.flip.text': 'Lo spigolo destro mostra il giallo: `R2 F2 R2 F2 R2`.',

  'floppy.front.title': '5. La fila davanti',
  'floppy.front.text': `Obiettivo: tutto il puzzle.

Resta solo la fila davanti: il suo spigolo e i suoi due angoli. Vanno a posto insieme: o lo sono già, oppure \`F2\` sistema tutti e tre in una volta (lo spigolo si capovolge e i due angoli si scambiano al loro posto).`,
  'floppy.front.flip': 'Fila davanti',
  'floppy.front.flip.text': 'Lo spigolo davanti mostra il giallo e gli angoli davanti sono scambiati: `F2`.',

  // ---------- FTO ----------
  'fto.method': 'Metodo per principianti: angoli, spigoli, poi centri con i commutatori',
  'fto.intro.title': 'I pezzi dell\'FTO',
  'fto.intro.text': `L'FTO (Face-Turning Octahedron) ha otto facce triangolari; ogni faccia ruota di un terzo di giro.

- Angoli (6): le punte, quattro colori ciascuno.
- Spigoli (12): due colori, tra due facce.
- Centri (24): piccoli triangoli di un solo colore, tre su ogni faccia.

Il piano: sistemare gli angoli con semplici mosse delle facce, poi far girare gli spigoli tre alla volta, poi i centri tre alla volta. Ogni ciclo lascia com'è tutto il resto, quindi ciò che è fatto resta fatto.`,
  'fto.intro.corners': 'Angoli',
  'fto.intro.edges': 'Spigoli',
  'fto.intro.centres': 'Centri',
  'fto.notation.title': 'Come si scrivono le mosse',
  'fto.notation.text': `Tieni l'FTO con la faccia bianca in alto e la faccia rossa davanti. \`U\` è la faccia superiore, \`F\` quella frontale, \`BR\` e \`BL\` le facce superiori dietro a destra e dietro a sinistra; \`R\`, \`L\` e \`B\` sono le facce inferiori a destra, a sinistra e dietro, \`D\` quella in basso. Una lettera ruota quella faccia di un terzo di giro in senso orario guardandola; ' nell'altro verso.

Premi ogni mossa qui sotto per vederla.`,
  'move.fto.U': '`U`: la faccia superiore di un terzo di giro, in senso orario vista dall\'alto.',
  'move.fto.Ui': "`U'`: la faccia superiore nell'altro verso.",
  'move.fto.F': '`F`: la faccia frontale, in senso orario così come la vedi.',
  'move.fto.R': '`R`: la faccia inferiore di destra.',
  'move.fto.BR': '`BR`: la faccia superiore dietro a destra.',

  'fto.corners.title': '1. Gli angoli',
  'fto.corners.text': `Obiettivo: tutti e sei gli angoli al loro posto e orientati bene. Spigoli e centri per ora non contano.

Una mossa di una faccia fa girare i tre angoli di quella faccia, quindi la maggior parte degli angoli va al suo posto con una o due mosse: porta un angolo accanto al suo posto e giralo dentro. Un angolo al suo posto ma ruotato si sistema insieme a un altro.`,
  'fto.corners.turn': 'Faccia superiore girata',
  'fto.corners.turn.text': 'I tre angoli in alto girano: `U`.',
  'fto.corners.cycle': 'Tre angoli',
  'fto.corners.cycle.text': "Due angoli in alto e uno in basso girano: `U F' U'`.",
  'fto.corners.twist': 'Due ruotati',
  'fto.corners.twist.text': "Due angoli in alto sono al loro posto ma ruotati: `R U R' F' U'`.",

  'fto.edges.title': '2. Gli spigoli',
  'fto.edges.text': `Obiettivo: gli angoli e tutti e dodici gli spigoli al loro posto.

\`F U F U' F' U'\` fa girare tre spigoli e lascia ogni angolo dov'era. Usalo più e più volte: sistema uno spigolo ogni volta. Per raggiungere spigoli altrove, gira una faccia in modo che gli spigoli arrivino dove agisce la mossa, fai la mossa e rimetti la faccia com'era.`,
  'fto.edges.right': 'Tre spigoli',
  'fto.edges.right.text': "Tre spigoli vicino al fronte in alto girano: `F U F U' F' U'`.",
  'fto.edges.left': 'Nell\'altro verso',
  'fto.edges.left.text': "Gli stessi tre spigoli nell'altro verso: `U F U F' U' F'`.",

  'fto.centres.title': '3. I centri',
  'fto.centres.text': `Obiettivo: tutto il puzzle.

I centri si spostano con un commutatore: prima una breve serie di mosse porta un centro dove un'altra mossa di una faccia può prenderlo, poi quella mossa, poi la serie al contrario, poi la mossa al contrario. Tutti gli angoli e gli spigoli tornano a posto; solo tre centri cambiano posto.

\`U F R F' U' L U F R' F' U' L'\` è costruito così: (\`U F R F' U'\`) \`L\` (\`U F R' F' U'\`) \`L'\`.`,
  'fto.centres.right': 'Tre centri',
  'fto.centres.right.text': "Tre centri girano: `U F R F' U' L U F R' F' U' L'`.",
  'fto.centres.left': 'Nell\'altro verso',
  'fto.centres.left.text': "Gli stessi tre centri nell'altro verso: `L U F R F' U' L' U F R' F' U'`.",

  // ---------- Megaminx ----------
  'megaminx.method': 'Metodo per principianti: strato per strato, come un 3x3',
  'megaminx.intro.title': 'I pezzi del Megaminx',
  'megaminx.intro.text': `Il Megaminx è un dodecaedro: dodici facce a cinque lati, ognuna di un colore. Si risolve come un 3x3, strato per strato, solo con più pezzi.

- Centri (12): non si spostano mai; dicono il colore di ogni faccia.
- Spigoli (30): due colori.
- Angoli (20): tre colori.

Iniziamo con la faccia grigia in basso e saliamo fino alla faccia bianca in alto: la stella grigia, gli angoli grigi, gli strati intermedi, poi la faccia bianca in quattro passi che forse conosci dal 3x3.`,
  'megaminx.intro.centres': 'Centri',
  'megaminx.intro.edges': 'Spigoli',
  'megaminx.intro.corners': 'Angoli',
  'megaminx.notation.title': 'Come si scrivono le mosse',
  'megaminx.notation.text': `Tienilo con il bianco in alto e il verde davanti. \`U\` è la faccia superiore, \`F\` quella frontale; \`R\` (rossa) e \`L\` (viola) sono le facce superiori accanto al fronte, \`BR\` e \`BL\` le facce superiori dietro. Sotto di loro, \`DR\` (arancione) e \`DL\` (azzurra) stanno sotto gli angoli inferiori del fronte; \`D\` è la faccia in basso.

- Una lettera ruota la faccia di un quinto di giro, in senso orario guardandola.
- ' la ruota nell'altro verso; 2 la ruota di due quinti: \`U2\`, e \`U2'\` di due quinti nell'altro verso.

Premi ogni mossa qui sotto per vederla.`,
  'move.megaminx.U': '`U`: la faccia superiore di un quinto di giro, in senso orario vista dall\'alto.',
  'move.megaminx.Ui': "`U'`: la faccia superiore di un quinto nell'altro verso.",
  'move.megaminx.U2': '`U2`: la faccia superiore di due quinti di giro.',
  'move.megaminx.R': '`R`: la faccia rossa, in alto a destra del fronte, in senso orario guardandola.',
  'move.megaminx.F': '`F`: la faccia frontale.',
  'move.megaminx.DR': '`DR`: la faccia arancione, sotto e a destra del fronte.',

  'megaminx.star.title': '1. La stella grigia',
  'megaminx.star.text': `Obiettivo: i cinque spigoli grigi intorno al centro grigio in basso, ognuno con l'altro colore uguale al centro accanto. Visti da sotto formano una stella.

Trova uno spigolo grigio; il suo altro colore dice a quale faccia appartiene. Portalo su quella faccia e gira la faccia per mettere lo spigolo giù, con il grigio verso il basso. I casi mostrano lo spigolo grigio-arancione.`,
  'megaminx.star.side': 'Sulla faccia arancione',
  'megaminx.star.side.text': "Lo spigolo è sulla faccia arancione, in alto a sinistra accanto al fronte, con l'arancione ancora sulla faccia arancione: `DR2'` lo gira giù.",
  'megaminx.star.between': 'Tra fronte e destra',
  'megaminx.star.between.text': "È tra il fronte e la faccia rossa, grigio verso il fronte: `F` lo porta sulla faccia arancione, poi `DR2'`.",
  'megaminx.star.top': 'In alto',
  'megaminx.star.top.text': "È in alto davanti, arancione sopra: `F2` lo porta giù sulla faccia arancione, poi `DR2'`.",

  'megaminx.corners.title': '2. Gli angoli grigi',
  'megaminx.corners.text': `Obiettivo: tutta la faccia grigia e, intorno, una fila del colore giusto su ogni faccia inferiore.

Un angolo grigio va tra le facce dei suoi altri due colori. Portalo nell'angolo proprio sopra il suo posto (qui l'angolo più basso della faccia frontale) e usa il caso secondo dove guarda il suo grigio. Sono le mosse degli angoli del 3x3, con le facce inferiori come lati.`,
  'megaminx.corners.right': 'Grigio a destra',
  'megaminx.corners.right.text': "L'angolo è proprio sopra il suo posto con il grigio verso la faccia arancione a destra: `DR F DR'`.",
  'megaminx.corners.left': 'Grigio a sinistra',
  'megaminx.corners.left.text': "Il grigio guarda la faccia azzurra a sinistra: `DL' F' DL`.",
  'megaminx.corners.front': 'Grigio davanti',
  'megaminx.corners.front.text': "Il grigio guarda verso di te: `DR F2 DR' F' DR F DR'`.",
  'megaminx.corners.twisted': 'Al suo posto, ruotato',
  'megaminx.corners.twisted.text': "Al suo posto ma ruotato: `DR F2 DR' F2' DR F DR'`.",

  'megaminx.layers.title': '3. Gli strati fino in cima',
  'megaminx.layers.text': `Obiettivo: tutto tranne la faccia bianca.

Sali faccia per faccia come nei primi strati di un 3x3: per ogni slot, prima il suo angolo, poi il suo spigolo. Un angolo entra dall'alto con tre mosse; uno spigolo tra due facce con le mosse dello strato centrale del 3x3. I casi mostrano l'ultimo slot sotto la faccia bianca (davanti a destra): l'angolo verde-rosso-arancione e lo spigolo verde-rosso. Per ogni altro slot, tieni il puzzle con lo slot davanti.`,
  'megaminx.layers.cornerRight': 'Angolo, da destra',
  'megaminx.layers.cornerRight.text': "L'angolo è in alto sopra il suo slot, con il colore della sua faccia inferiore (arancione) verso destra: `R U R'`.",
  'megaminx.layers.cornerFront': 'Angolo, da davanti',
  'megaminx.layers.cornerFront.text': "In alto sopra il suo slot, arancione verso il fronte: `F' U' F`.",
  'megaminx.layers.edgeRight': 'Spigolo a destra',
  'megaminx.layers.edgeRight.text': "Lo spigolo verde-rosso è in alto, il verde coincide con il fronte, il rosso va a destra: `U R U' R' U' F' U F`.",
  'megaminx.layers.edgeLeft': 'Spigolo a sinistra',
  'megaminx.layers.edgeLeft.text': "Per lo slot a sinistra (verde-viola): `U' L' U L U F U' F'`.",

  'megaminx.eo.title': '4. Gli spigoli bianchi verso l\'alto',
  'megaminx.eo.text': `Obiettivo: in alto, tutti e cinque gli spigoli bianchi mostrano il bianco verso l'alto (una stella bianca), in qualsiasi ordine.

Sono sbagliati a coppie. Trova i due sbagliati e tienili come nel caso: uno accanto all'altro, o separati. Se ne sono sbagliati quattro, fai un caso e guarda di nuovo.`,
  'megaminx.eo.next': 'Due vicini',
  'megaminx.eo.next.text': "Gli spigoli davanti e a destra non mostrano il bianco in alto: `F U R U' R' F'`.",
  'megaminx.eo.apart': 'Due separati',
  'megaminx.eo.apart.text': "Sono sbagliati lo spigolo davanti e quello dietro a destra: `F R U R' U' F'`.",

  'megaminx.ep.title': '5. Gli spigoli bianchi al loro posto',
  'megaminx.ep.text': `Obiettivo: la stella bianca con ogni spigolo dello stesso colore della faccia sotto di esso.

Gira \`U\` finché due spigoli vicini coincidono. Tienili a destra e dietro a destra; gli altri tre girano in un verso o nell'altro.`,
  'megaminx.ep.right': 'Tre girano',
  'megaminx.ep.right.text': "Lo spigolo davanti mostra il colore della faccia sinistra (viola): `R U R' U R U2' R' U`.",
  'megaminx.ep.left': 'Nell\'altro verso',
  'megaminx.ep.left.text': "Lo spigolo davanti mostra il colore della faccia dietro a sinistra (giallo): `U' R U2 R' U' R U' R'`.",

  'megaminx.cp.title': '6. Gli angoli bianchi al loro posto',
  'megaminx.cp.text': `Obiettivo: ogni angolo in alto al suo posto, tra le tre facce giuste (può essere ancora ruotato).

Trova gli angoli che sono già al loro posto. Tieni due angoli giusti davanti a destra, poi tre girano; scegli il caso secondo il verso in cui girano.`,
  'megaminx.cp.right': 'Giusti davanti',
  'megaminx.cp.right.text': "I due angoli davanti a destra sono al loro posto; quelli a sinistra e dietro girano: `L' U2 R U2' L U2 R' U2'`.",
  'megaminx.cp.left': 'Giusti a sinistra',
  'megaminx.cp.left.text': "I due angoli di sinistra sono al loro posto; quelli a destra e dietro a destra girano: `R U2' L' U2 R' U2' L U2`.",

  'megaminx.co.title': '7. Orientare gli angoli bianchi',
  'megaminx.co.text': `Obiettivo: tutto il puzzle.

Come su un 3x3: tieni un angolo ruotato davanti a destra e ripeti \`R' DR' R DR\` finché il suo bianco è in alto. Mentre lo fai il puzzle sembra mescolato; non preoccuparti. Poi gira solo \`U\` per portare il prossimo angolo ruotato davanti a destra, e ripeti. Alla fine gira \`U\` per riallineare lo strato superiore.`,
  'megaminx.co.two': 'Due ruotati',
  'megaminx.co.two.text': "L'angolo davanti a destra e quello dietro di esso: `(R' DR' R DR)x2 U (R' DR' R DR)x4 U'`.",
  'megaminx.co.three': 'Tre ruotati',
  'megaminx.co.three.text': "Tre angoli in fila, ognuno due volte: `(R' DR' R DR)x2 U (R' DR' R DR)x2 U (R' DR' R DR)x2 U2'`.",

  // ---------- Kilominx ----------
  'gigaminx.method': "Tre pezzi alla volta: prima i pezzi di un solo colore, poi gli spigoli, poi gli angoli",
  'gigaminx.intro.title': "I pezzi del Gigaminx",
  'gigaminx.intro.text': "Il Gigaminx è un Megaminx con uno strato in più sotto ogni faccia: 242 pezzi. Su ogni faccia dieci pezzi dello stesso colore circondano il centro; ogni spigolo è fatto di tre pezzi, uno centrale e due ali; gli angoli sono come quelli di un Megaminx. In questa lezione i pezzi vanno a posto tre alla volta: prima quelli di un solo colore, poi gli spigoli, poi gli angoli.",
  'gigaminx.intro.centres': "Pezzi di un solo colore",
  'gigaminx.intro.edges': "Pezzi di spigolo",
  'gigaminx.intro.corners': 'Angoli',
  'gigaminx.notation.title': 'Come si scrivono le mosse',
  'gigaminx.notation.text': "Le lettere del Megaminx: `U` la faccia superiore, `F` quella frontale, `R` e `L` le facce superiori accanto a quella frontale, `DR` e `DL` quelle sotto. Una lettera da sola gira soltanto la faccia; con una w, come `Uw`, lo strato sotto la faccia gira insieme a lei. Una mossa è un quinto di giro, in senso orario guardando quella faccia; ' nell'altro senso; 2 sono due quinti.",
  'move.gigaminx.U': "`U`: la sola faccia superiore, un quinto di giro in senso orario vista dall'alto.",
  'move.gigaminx.Uw': "`Uw`: la faccia superiore insieme allo strato sottostante.",
  'move.gigaminx.Uwi': "`Uw'`: gli stessi due strati nell'altro senso.",
  'move.gigaminx.DRw': "`DRw`: la faccia arancione, in basso a destra di quella frontale, insieme allo strato sottostante.",
  'gigaminx.centres.title': "1. I pezzi di un solo colore",
  'gigaminx.centres.text': "Obiettivo: su ogni faccia il centro e i dieci pezzi che lo circondano sono di un solo colore. I pezzi dello stesso colore sono uguali, quindi ognuno può stare in qualunque posto della sua faccia. Per ora non c'è altro da conservare.",
  'gigaminx.centres.cross': "Pezzi accanto al centro",
  'gigaminx.centres.cross.text': "`F Uw F' Uw'` scambia fra loro tre dei pezzi che toccano un centro. Muove anche altri pezzi; andranno a posto più avanti.",
  'gigaminx.centres.points': "Pezzi fra di loro",
  'gigaminx.centres.points.text': "`F DRw F' Uw F DRw' F' Uw'` scambia fra loro tre dei pezzi che stanno in mezzo e non tocca i pezzi accanto al centro.",
  'gigaminx.edges.title': "2. Gli spigoli",
  'gigaminx.edges.text': "Obiettivo: ogni spigolo intero: il pezzo centrale e le due ali, al posto giusto e girati nel verso giusto. I pezzi di un solo colore restano come sono.",
  'gigaminx.edges.middle': "Pezzi centrali",
  'gigaminx.edges.middle.text': "`F U F' U'` scambia fra loro i pezzi centrali di tre spigoli. Girano solo facce, quindi nessun pezzo di un solo colore lascia la sua faccia. Si muovono anche ali e angoli; andranno a posto più avanti.",
  'gigaminx.edges.wing': "Ali",
  'gigaminx.edges.wing.text': "`F DR F' Uw F DR' F' Uw'` scambia fra loro tre ali e non tocca i pezzi centrali.",
  'gigaminx.corners.title': "3. Gli angoli",
  'gigaminx.corners.text': "Obiettivo: l'intero rompicapo. Restano solo gli angoli; si scambiano tre alla volta, senza che si muova altro.",
  'gigaminx.corners.three': "Tre angoli",
  'gigaminx.corners.three.text': "`F DR F' U F DR' F' U'` scambia fra loro tre angoli; non si muove altro.",

  'kilominx.method': 'Metodo per principianti: angoli strato per strato, come un 2x2',
  'kilominx.intro.title': 'I pezzi del Kilominx',
  'kilominx.intro.text': `Il Kilominx è un Megaminx con soli angoli: venti pezzi di tre colori. Non ci sono centri, quindi sono gli angoli stessi a dire dove va ogni colore.

Iniziamo con la faccia grigia in basso, riempiamo gli strati sopra, poi mettiamo al loro posto gli angoli bianchi e li orientiamo, come su un 2x2 o un Megaminx.`,
  'kilominx.intro.first': 'Faccia grigia',
  'kilominx.intro.lower': 'Strati inferiori',
  'kilominx.intro.top': 'Faccia bianca',
  'kilominx.notation.title': 'Come si scrivono le mosse',
  'kilominx.notation.text': `Le stesse lettere del Megaminx: \`U\` la faccia superiore, \`F\` quella frontale, \`R\` e \`L\` le facce superiori accanto al fronte, \`DR\` e \`DL\` sotto di loro, \`D\` quella in basso. Una lettera ruota la faccia di un quinto di giro in senso orario; ' nell'altro verso; 2 di due quinti.

Premi ogni mossa qui sotto per vederla.`,
  'move.kilominx.U': '`U`: la faccia superiore di un quinto di giro, in senso orario vista dall\'alto.',
  'move.kilominx.Ui': "`U'`: la faccia superiore nell'altro verso.",
  'move.kilominx.U2': '`U2`: due quinti di giro.',
  'move.kilominx.R': '`R`: la faccia rossa.',
  'move.kilominx.DR': '`DR`: la faccia arancione sotto il lato destro del fronte.',
  'kilominx.first.title': '1. La faccia grigia',
  'kilominx.first.text': `Obiettivo: i cinque angoli grigi in basso, con i loro colori laterali che coincidono.

Metti il primo angolo grigio ovunque; stabilisce quali colori vanno dove. Poi porta ogni angolo successivo nell'angolo proprio sopra il suo posto e usa un caso secondo dove guarda il suo grigio.`,
  'kilominx.layers.title': '2. Gli strati fino in cima',
  'kilominx.layers.text': `Obiettivo: tutti gli angoli tranne quelli bianchi.

Riempi gli strati uno alla volta, ogni angolo dall'alto, come su un 2x2. I casi mostrano l'ultimo angolo sotto la faccia bianca, verde-rosso-arancione (davanti a destra).`,
  'kilominx.cp.title': '3. Gli angoli bianchi al loro posto',
  'kilominx.cp.text': `Obiettivo: ogni angolo bianco al suo posto (può essere ancora ruotato).

Trova due angoli vicini già al loro posto, tienili davanti a destra e fai girare gli altri tre.`,
  'kilominx.co.title': '4. Orientare gli angoli bianchi',
  'kilominx.co.text': `Obiettivo: tutto il puzzle.

Tieni un angolo ruotato davanti a destra e ripeti \`R' DR' R DR\` finché il bianco è in alto; gira solo \`U\` per portare lì il successivo. Alla fine gira \`U\` per riallineare lo strato superiore.`,

  // ---------- Square-1 ----------
  'square1.method': 'Metodo per principianti: prima la forma di cubo, poi colori, angoli, spigoli e parità',
  'square1.intro.title': 'I pezzi dello Square-1',
  'square1.intro.text': `Lo Square-1 ha uno strato superiore, uno inferiore e uno strato centrale sottile. I suoi strati sono tagliati a spicchi, quindi girandoli cambia forma.

- Angoli (8): spicchi larghi (60°).
- Spigoli (8): spicchi stretti (30°).
- Lo strato centrale: due metà.

Il piano: prima ritrovare la forma di cubo (la forma conta prima di qualsiasi colore), poi i pezzi bianchi in alto e quelli gialli in basso, poi gli angoli, gli spigoli e un'ultima correzione (la parità) se restano due spigoli.`,
  'square1.intro.corners': 'Angoli',
  'square1.intro.edges': 'Spigoli',
  'square1.intro.middle': 'Strato centrale',
  'square1.notation.title': 'Come si scrivono le mosse',
  'square1.notation.text': `\`(1,0)\` ruota lo strato superiore di un passo di 30° (la larghezza di uno spigolo stretto), in senso orario visto dall'alto. \`(0,1)\` ruota lo strato inferiore di un passo, in senso orario visto dal basso. Il segno meno ruota nell'altro verso, e possono ruotare entrambi insieme: \`(3,0)\` è un quarto di giro dello strato superiore.

\`/\` capovolge la metà destra del puzzle (180°). Funziona solo quando nessun pezzo sta a cavallo del taglio, quindi spesso prima serve una rotazione degli strati.

Premi ogni mossa qui sotto per vederla.`,
  'move.square1.u1': '`(1,0)`: lo strato superiore di un passo (30°), in senso orario visto dall\'alto.',
  'move.square1.d1': '`(0,1)`: lo strato inferiore di un passo, in senso orario visto dal basso.',
  'move.square1.u3': '`(3,0)`: lo strato superiore di un quarto di giro (tre passi).',
  'move.square1.slash': '`/`: la metà destra si capovolge; i pezzi di destra sopra e sotto cambiano strato.',
  'move.square1.ud': '`(-1,0)`: lo strato superiore di un passo nell\'altro verso.',

  'square1.known.title': '1. Verso una forma nota',
  'square1.known.text': `Obiettivo: una forma da cui conosci la strada per il cubo. I colori per ora non contano, conta solo la forma.

Dai un nome a ogni strato in base ai suoi angoli (pezzi larghi) e spigoli (pezzi stretti):
- Sei angoli: la stella. L'altro strato ha allora due angoli e otto spigoli.
- Quattro angoli: quadrato (angolo, spigolo, angolo, spigolo … tutto intorno), aquilone, barile (due coppie di angoli), conchiglia (quattro angoli affiancati), scudo, fungo, pugno e zampa.
- Cinque angoli: i suoi due spigoli affiancati (accoppiati) o separati (perpendicolari, paralleli).

Due forme sono note: la stella nello strato inferiore (passo successivo), oppure i due strati uguali come quadrato, aquilone, barile o conchiglia (il passo dopo). Se ne hai una, prosegui.

Altrimenti raccogli gli angoli in basso. \`/\` scambia le metà destre dei due strati. Una metà è larga sei passi: tre angoli, oppure due angoli e due spigoli, oppure un angolo e quattro spigoli, oppure sei spigoli. Gira lo strato superiore in modo che la sua metà destra abbia più angoli della metà destra di quello inferiore, poi \`/\`: lo strato inferiore guadagna angoli. Ripeti finché in basso ci sono sei angoli. I casi mostrano tre partenze tipiche.`,
  'square1.known.three': 'Tre angoli affiancati sopra',
  'square1.known.three.text': 'Cinque angoli sotto (i suoi due spigoli affiancati) e tre angoli affiancati sopra. Gira lo strato superiore in modo che i tre angoli riempiano la sua metà destra, e quello inferiore in modo che i suoi due spigoli stiano nella sua metà destra, poi slash: `(-4,0) /`. La stella è sotto.',
  'square1.known.four': 'Quattro e quattro',
  'square1.known.four.text': 'Uno scudo sopra e un pugno sotto. Il primo `/` li riordina soltanto, così che tre angoli superiori si ritrovano affiancati (una zampa). Poi, con quei tre nella metà destra sopra e un solo angolo nella metà destra sotto, il secondo `/` li manda giù: `(4,-2) / (-4,-2) /`.',
  'square1.known.starUp': 'La stella sopra',
  'square1.known.starUp.text': 'I sei angoli sono sopra. `/` ne porta giù tre, i due strati fanno mezzo giro e `/` porta gli altri tre: `/ (6,6) /`. (Con il puzzle vero puoi anche semplicemente capovolgerlo.)',

  'square1.star.title': '2. Dalla stella al cubo',
  'square1.star.text': `Obiettivo: la forma di cubo: entrambi gli strati quadrati e lo strato centrale un rettangolo.

Sotto c'è la stella; sopra ci sono due angoli e otto spigoli. Conta gli spigoli sulla via più breve tra i due angoli superiori: 0, 1, 2, 3 o 4. Ogni numero ha la sua sequenza. Gira lo strato superiore in modo che i suoi angoli stiano come nel 3D, quello inferiore in modo che \`/\` sia possibile, ed eseguila. Se alla fine lo strato centrale è piegato, l'ultimo caso del passo successivo lo raddrizza.`,
  'square1.star.e0': 'Angoli affiancati',
  'square1.star.e0.text': 'Nessuno spigolo tra i due angoli superiori. Stanno insieme davanti, uno per lato del taglio: `/ (2,4) / (1,2) / (3,3) /`.',
  'square1.star.e1': 'Uno spigolo in mezzo',
  'square1.star.e1.text': 'Uno spigolo tra di loro. Entrambi gli angoli nella metà destra, lo spigolo tra loro a destra: `/ (-2,2) / (3,4) / (-4,3) / (5,4) / (-6,3) /`.',
  'square1.star.e2': 'Due spigoli in mezzo',
  'square1.star.e2.text': 'Due spigoli tra di loro, dietro; il taglio passa tra quei due spigoli: `/ (4,2) / (1,-4) / (3,0) /`.',
  'square1.star.e3': 'Tre spigoli in mezzo',
  'square1.star.e3.text': 'Tre spigoli tra di loro, da destra verso dietro; il secondo angolo sta appena oltre il taglio: `/ (4,0) / (-5,-4) / (-2,3) / (5,4) / (-6,3) /`.',
  'square1.star.e4': 'Quattro e quattro',
  'square1.star.e4.text': 'Quattro spigoli per lato: i due angoli uno di fronte all\'altro, a destra e a sinistra: `/ (-2,-2) / (0,1) / (-3,-3) /`.',

  'square1.twins.title': '3. Da strati gemelli al cubo',
  'square1.twins.text': `Obiettivo: la forma di cubo, come nel passo precedente.

Quando i due strati hanno la stessa forma, uno \`/\` nel punto giusto li avvicina entrambi di una forma al quadrato: le conchiglie diventano barili, i barili aquiloni, gli aquiloni quadrati. Gira i due strati in modo che il taglio li attraversi allo stesso modo (come nel 3D), poi \`/\`. Se entrambi gli strati sono quadrati ma lo strato centrale è piegato, l'ultimo caso lo raddrizza.`,
  'square1.twins.kite': 'Due aquiloni',
  'square1.twins.kite.text': 'Entrambi gli strati sono aquiloni. Allineali e slash: `(1,0) /`.',
  'square1.twins.barrel': 'Due barili',
  'square1.twins.barrel.text': '`/` fa due aquiloni, `(-3,-3)` li allinea, `/` fa due quadrati: `/ (-3,-3) /`.',
  'square1.twins.scallop': 'Due conchiglie',
  'square1.twins.scallop.text': 'Conchiglie, barili, aquiloni, quadrati: uno `/` per ciascuno: `/ (-2,-1) / (-3,-3) /`.',
  'square1.twins.middle': 'Strato centrale piegato',
  'square1.twins.middle.text': 'Sopra e sotto sono quadrati ma lo strato centrale no: `/ (6,0) / (6,0) /`.',

  'square1.split.title': '4.Bianco sopra, giallo sotto',
  'square1.split.text': `Obiettivo: tutti gli otto pezzi bianchi nello strato superiore e tutti quelli gialli nello strato inferiore, sempre in forma di cubo.

Gira gli strati in modo che la metà destra contenga i pezzi bianchi che sono sotto e i pezzi gialli che sono sopra, con la stessa forma, poi \`/\` li scambia. I casi mostrano due scambi di questo tipo.`,
  'square1.split.corner': 'Un angolo e uno spigolo',
  'square1.split.corner.text': 'Un angolo bianco e uno spigolo bianco sono sotto: `/ (0,-3) / (0,-1)`.',
  'square1.split.edges': 'Due spigoli',
  'square1.split.edges.text': 'Due spigoli bianchi sono sotto e due gialli sopra: `/ (1,1) / (0,-1)`.',

  'square1.corners.title': '5.Gli angoli',
  'square1.corners.text': `Obiettivo: tutti gli angoli al loro posto in entrambi gli strati (gli spigoli possono essere ancora sbagliati).

Gira uno strato finché almeno un angolo coincide. Poi tre angoli di quello strato girano con una sola mossa; c'è una versione per lo strato inferiore e una per quello superiore. Sposta anche alcuni spigoli di quello strato; vengono dopo.`,
  'square1.corners.down': 'Angoli inferiori',
  'square1.corners.down.text': 'Tre angoli inferiori girano (quello davanti a sinistra è giusto): `/ (3,-3) / (0,3) / (-3,0) / (3,0) / (-3,0) /`.',
  'square1.corners.up': 'Angoli superiori',
  'square1.corners.up.text': 'Tre angoli superiori girano (quello dietro a sinistra è giusto): `/ (-3,3) / (3,0) / (0,-3) / (0,3) / (0,-3) /`.',

  'square1.edges.title': '6.Gli spigoli',
  'square1.edges.text': `Obiettivo: tutto il puzzle.

Con gli angoli fatti, gli spigoli si scambiano a coppie: questa mossa scambia gli spigoli davanti e a destra dello strato superiore e gli stessi due di quello inferiore. Usala, girando gli strati prima e dopo, finché ogni spigolo coincide. Se restano scambiati solo due spigoli di uno strato, è la parità: il passo successivo.`,
  'square1.edges.swap': 'Due coppie',
  'square1.edges.swap.text': 'In alto davanti e in alto a destra scambiati, e lo stesso in basso: `(0,-2) / (0,3) / (-1,-1) / (1,-2) / (0,2)`.',

  'square1.parity.title': '7.Parità',
  'square1.parity.text': `Obiettivo: tutto il puzzle.

A volte sono scambiati solo due spigoli di uno strato. Nessuna mossa breve lo fa da sola: è la parità dello Square-1. Tieni i due spigoli davanti e dietro nello strato superiore e fai la lunga mossa qui sotto, lentamente; alla fine tutto il resto torna a posto.`,
  'square1.parity.two': 'Due spigoli scambiati',
  'square1.parity.two.text': 'Gli spigoli in alto davanti e in alto dietro sono scambiati: `/ (-3,-3) / (-1,0) / (2,2) / (-2,0) / (-2,-2) / (1,0) / (3,3) / (2,0) / (-3,-3) / (-3,0) / (1,1) / (3,0) / (-1,-1) / (4,3)`.',
  'square2.method': "Un solo scambio per tutto: lo strato centrale, lo strato inferiore pezzo per pezzo, poi quello superiore tre alla volta",
  'square2.intro.title': "I pezzi dello Square-2",
  'square2.intro.text': "Lo Square-2 è uno Square-1 con gli angoli tagliati in due: ogni strato è fatto di dodici spicchi della stessa larghezza (30°), perciò `/` non è mai bloccata. La forma cambia comunque lungo il percorso; torna da sola quando ogni pezzo è al suo posto.\n\n- Mezzi angoli (16): due formano un angolo.\n- Spigoli (8): fra gli angoli.\n- Lo strato centrale: due metà.\n\nIl piano: prima lo strato centrale, poi lo strato giallo pezzo per pezzo, poi lo strato bianco tre pezzi alla volta.",
  'square2.intro.corners': "Mezzi angoli",
  'square2.intro.edges': 'Spigoli',
  'square2.intro.middle': 'Strato centrale',
  'square2.notation.title': 'Come si scrivono le mosse',
  'square2.notation.text': "Come sullo Square-1: `(1,0)` ruota lo strato superiore di un passo di 30° (uno spicchio), in senso orario visto dall'alto; `(0,1)` ruota lo strato inferiore di un passo, in senso orario visto dal basso. Il segno meno ruota nell'altro verso, e possono ruotare entrambi insieme.\n\n`/` capovolge la metà destra del rompicapo (180°). Il taglio passa subito a destra dello spigolo frontale, e su questo rompicapo nessun pezzo si trova mai sopra il taglio.\n\nPremi ogni mossa qui sotto per vederla.",
  'move.square2.u1': '`(1,0)`: lo strato superiore di un passo (30°), in senso orario visto dall\'alto.',
  'move.square2.d1': '`(0,1)`: lo strato inferiore di un passo, in senso orario visto dal basso.',
  'move.square2.slash': '`/`: la metà destra si capovolge; i pezzi di destra sopra e sotto cambiano strato.',
  'move.square2.ud': '`(-1,0)`: lo strato superiore di un passo nell\'altro verso.',
  'square2.middle.title': "1. Lo strato centrale",
  'square2.middle.text': "Obiettivo: lo strato centrale come un pezzo solo: un unico colore sul davanti. La sua metà sinistra non si muove mai. Se la metà destra è capovolta, il davanti dello strato centrale mostra due colori; una `/` lo sistema. I pezzi della metà destra cambiano strato insieme a lei; per ora non importa.",
  'square2.middle.over': "Metà destra capovolta",
  'square2.middle.over.text': "`/` la rimette dritta.",
  'square2.bottom.title': "2. Lo strato giallo",
  'square2.bottom.text': "Obiettivo: lo strato giallo intero, ogni pezzo al suo posto; lo strato centrale resta com'è. I pezzi entrano uno alla volta. Ruota lo strato inferiore in modo che il posto da riempire sia davanti, al centro (dove va lo spigolo frontale), e quello superiore in modo che il pezzo che ci va sia dietro, al centro. La sequenza qui sotto scambia i due; poi riporta indietro lo strato inferiore. Un pezzo giallo in un posto sbagliato dello strato inferiore sale allo stesso modo: metti al suo posto un pezzo qualsiasi dello strato superiore.",
  'square2.bottom.in': "Da sopra dietro a sotto davanti",
  'square2.bottom.in.text': "`/ (-1,0) / (-1,0) / (1,1) / (0,-1) / (1,0) /`: il pezzo dietro nello strato superiore e quello davanti nello strato inferiore si scambiano di posto. Si scambiano anche due pezzi davanti nello strato superiore; non si muove altro.",
  'square2.parity.title': "3. L'ordine dello strato superiore",
  'square2.parity.text': "Obiettivo: uno strato superiore che l'ultimo passo possa finire. L'ultimo passo fa girare tre pezzi fra loro, e per quante volte lo si ripeta non scambia mai soltanto due pezzi. Non si vede a colpo d'occhio se ne resteranno due: prosegui con l'ultimo passo e, se alla fine esattamente due pezzi restano scambiati, torna a questo. Un passo dello strato superiore, `(1,0)`, cambia l'ordine: ogni pezzo bianco è allora spostato di un posto, e tre alla volta tornano tutti al loro posto.",
  'square2.parity.step': "Un passo",
  'square2.parity.step.text': "`(1,0)`: qui tutto lo strato superiore è spostato di un passo, quindi basta questo passo. Se restano due pezzi scambiati, fai lo stesso passo e prosegui tre alla volta.",
  'square2.top.title': "4. Lo strato bianco",
  'square2.top.text': "Obiettivo: l'intero rompicapo. `/ (-1,0) / (1,1) / (0,-1) /` scambia, nello strato superiore, il posto dello spigolo frontale con quello alla sua destra, e anche i due posti sotto di loro. Fatta due volte con un passo dello strato superiore in mezzo, lo strato inferiore torna com'era e tre pezzi di quello superiore girano fra loro: quello davanti e i due alla sua destra. Ruota lo strato superiore per portare lì tre pezzi, fai la sequenza, riporta indietro lo strato superiore.",
  'square2.top.round': "Il pezzo davanti, due posti a destra",
  'square2.top.round.text': "`/ (-1,0) / (1,1) / (0,-1) / (1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0)`: il pezzo davanti va due posti a destra; i due alla sua destra si spostano di un posto a sinistra ciascuno.",
  'square2.top.back': "Il pezzo davanti, un posto a destra",
  'square2.top.back.text': "`(1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0) / (-1,0) / (1,1) / (0,-1) /`: il pezzo davanti e quello alla sua destra si spostano di un posto a destra ciascuno; il terzo viene davanti.",
};
