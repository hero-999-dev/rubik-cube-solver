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

  // ---------- The twelve puzzles added with the Mini Pyraminx ----------
  'minipyraminx.method': "Quattro punte, una mossa per ciascuna",
  'minipyraminx.intro.title': "I pezzi del Mini Pyraminx",
  'minipyraminx.intro.text': "Il Mini Pyraminx è la più piccola delle piramidi: quattro punte intorno a un pezzo centrale che si vede su ogni faccia. I colori sono quelli del Pyraminx: verde davanti, blu a destra, rosso a sinistra, giallo sotto. Ogni punta ruota da sola, quindi una mossa non sposta mai un'altra punta. Scegli un tipo di pezzo qui sotto e guarda le mosse: quel tipo resta colorato, il resto è grigio.",
  'minipyraminx.intro.tips': "Punte",
  'minipyraminx.intro.core': "Pezzo centrale",
  'minipyraminx.notation.title': "Come si scrivono le mosse",
  'minipyraminx.notation.text': "Tienilo con la faccia gialla in basso e una faccia verso di te. Ogni punta ha una lettera minuscola: `u` quella in alto, `l` quella a sinistra, `r` quella a destra, `b` quella dietro. Una lettera ruota quella punta di un terzo di giro, in senso orario guardando la punta; un ' la ruota nell'altro verso.\n\nPremi ogni mossa qui sotto per vederla.",
  'move.minipyraminx.u': "`u`: la punta in alto, in senso orario vista dall'alto. Nient'altro si muove.",
  'move.minipyraminx.ui': "`u'`: la punta in alto nell'altro verso.",
  'move.minipyraminx.l': "`l`: la punta a sinistra, in senso orario guardandola.",
  'move.minipyraminx.r': "`r`: la punta a destra, in senso orario guardandola.",
  'move.minipyraminx.b': "`b`: la punta dietro, in senso orario guardandola da dietro.",
  'minipyraminx.tips.title': "1. Le punte",
  'minipyraminx.tips.text': "Obiettivo: tutto il puzzle. Una punta o è a posto o è girata di un terzo di giro da una parte o dall'altra, quindi a ciascuna basta al massimo una mossa, e l'ordine non conta.",
  'minipyraminx.tips.one': "La punta in alto",
  'minipyraminx.tips.one.text': "Solo la punta in alto è girata: `u` la rimette a posto. Se fosse girata nell'altro verso, basterebbe `u'`.",
  'minipyraminx.tips.back': "La punta dietro",
  'minipyraminx.tips.back.text': "Solo la punta dietro è girata, dall'altra parte: `b'`.",
  'minipyraminx.tips.all': "Tutte e quattro",
  'minipyraminx.tips.all.text': "Ogni punta è girata: una mossa per ciascuna, `u l' r b`.",
  'masterpyraminx.method': "Pezzi d'angolo e punte, gli spigoli centrali, poi le ali tre alla volta",
  'masterpyraminx.intro.title': "I pezzi del Master Pyraminx",
  'masterpyraminx.intro.text': "Il Master Pyraminx è un Pyraminx a quattro strati. A ogni angolo ci sono una punta e, sotto di essa, un pezzo d'angolo; ogni faccia ha un pezzo nel mezzo; ogni spigolo è fatto di tre pezzi: un pezzo centrale tra due ali. Colori: verde davanti, blu a destra, rosso a sinistra, giallo sotto. Scegli un tipo di pezzo qui sotto e guarda le mosse: quel tipo resta colorato, il resto è grigio.",
  'masterpyraminx.intro.tips': "Punte",
  'masterpyraminx.intro.corners': "Pezzi d'angolo",
  'masterpyraminx.intro.centres': "Centri delle facce",
  'masterpyraminx.intro.middles': "Spigoli centrali",
  'masterpyraminx.intro.wings': "Ali",
  'masterpyraminx.notation.title': "Come si scrivono le mosse",
  'masterpyraminx.notation.text': "Gli angoli hanno le lettere del Pyraminx: `U` quello in alto, `L` quello a sinistra, `R` quello a destra, `B` quello dietro. Una lettera minuscola, come `u`, ruota la sola punta. Una maiuscola ruota due strati: la punta, il pezzo d'angolo e le tre ali accanto. Con una w, come `Uw`, ruotano tre strati. Ogni mossa è un terzo di giro, in senso orario guardando quell'angolo; un ' la ruota nell'altro verso.\n\nPremi ogni mossa qui sotto per vederla.",
  'move.masterpyraminx.u': "`u`: la sola punta in alto.",
  'move.masterpyraminx.U': "`U`: i due strati in alto: la punta, il pezzo d'angolo e tre ali.",
  'move.masterpyraminx.Uw': "`Uw`: i tre strati in alto; girano anche i pezzi centrali di tre spigoli.",
  'move.masterpyraminx.Uwi': "`Uw'`: gli stessi tre strati nell'altro verso.",
  'move.masterpyraminx.L': "`L`: i due strati all'angolo sinistro, in senso orario guardando quell'angolo.",
  'masterpyraminx.first.title': "1. Pezzi d'angolo e punte",
  'masterpyraminx.first.text': "Obiettivo: a ogni angolo il pezzo d'angolo e la sua punta mostrano i colori delle facce su cui stanno, come dicono i pezzi nel mezzo delle facce. Un pezzo d'angolo non lascia mai il suo angolo; ruota soltanto.",
  'masterpyraminx.first.corner': "Un pezzo d'angolo girato",
  'masterpyraminx.first.corner.text': "Il pezzo d'angolo in alto è girato rispetto ai centri delle facce: `U` lo rimette a posto, e con lui la sua punta.",
  'masterpyraminx.first.tip': "Solo una punta",
  'masterpyraminx.first.tip.text': "Solo la punta in alto è girata: `u`.",
  'masterpyraminx.middles.title': "2. Gli spigoli centrali",
  'masterpyraminx.middles.text': "Obiettivo: i sei pezzi centrali degli spigoli al loro posto. I pezzi d'angolo e i centri delle facce restano; le ali sono ancora mescolate.",
  'masterpyraminx.middles.right': "Tre girano",
  'masterpyraminx.middles.right.text': "`(Lw Uw Lw' Uw')x2` fa girare tre pezzi centrali, con le loro ali: quello dello spigolo davanti a sinistra va allo spigolo in basso a sinistra, quello in basso a sinistra va allo spigolo davanti a destra, quello davanti a destra va allo spigolo davanti a sinistra.",
  'masterpyraminx.middles.left': "Nell'altro verso",
  'masterpyraminx.middles.left.text': "`(Uw Lw Uw' Lw')x2` fa girare gli stessi tre nell'altro verso: da davanti a sinistra a davanti a destra, da davanti a destra in basso a sinistra, da in basso a sinistra a davanti a sinistra.",
  'masterpyraminx.wings.title': "3. Le ali",
  'masterpyraminx.wings.text': "Obiettivo: tutto il puzzle. Tre ali alla volta si scambiano di posto e nient'altro si muove.",
  'masterpyraminx.wings.right': "Tre ali",
  'masterpyraminx.wings.right.text': "`L Uw L' Uw'`: l'ala dello spigolo davanti a sinistra accanto all'angolo sinistro va allo spigolo davanti a destra, accanto all'angolo destro; questa va allo spigolo in basso a sinistra, accanto all'angolo sinistro; quest'ultima arriva allo spigolo davanti a sinistra.",
  'masterpyraminx.wings.left': "Nell'altro verso",
  'masterpyraminx.wings.left.text': "`Uw L Uw' L'` fa girare le stesse tre ali nell'altro verso.",
  'professorpyraminx.method': "Dall'interno verso l'esterno: angoli, pezzi di un solo colore, pezzi interni degli spigoli, spigoli centrali e ali",
  'professorpyraminx.intro.title': "I pezzi del Professor Pyraminx",
  'professorpyraminx.intro.text': "Il Professor Pyraminx ha cinque strati. A ogni angolo ci sono una punta e un pezzo d'angolo; ogni faccia ha quattro pezzi di un solo colore, uno nel mezzo e tre intorno; ogni spigolo è fatto di cinque pezzi: un pezzo centrale, un pezzo interno da ogni lato e un'ala a ciascuna estremità. Colori: verde davanti, blu a destra, rosso a sinistra, giallo sotto. Scegli un tipo di pezzo qui sotto e guarda le mosse: quel tipo resta colorato, il resto è grigio.",
  'professorpyraminx.intro.tips': "Punte",
  'professorpyraminx.intro.corners': "Pezzi d'angolo",
  'professorpyraminx.intro.centres': "Pezzi di un solo colore",
  'professorpyraminx.intro.edges': "Pezzi di spigolo",
  'professorpyraminx.notation.title': "Come si scrivono le mosse",
  'professorpyraminx.notation.text': "Le lettere del Pyraminx: `U` l'angolo in alto, `L` quello a sinistra, `R` quello a destra, `B` quello dietro. `u` ruota la sola punta, `U` due strati, `Uw` tre strati e `4Uw` quattro strati: tutto tranne lo strato inferiore. Ogni mossa è un terzo di giro, in senso orario guardando quell'angolo; un ' la ruota nell'altro verso.\n\nPremi ogni mossa qui sotto per vederla.",
  'move.professorpyraminx.u': "`u`: la sola punta in alto.",
  'move.professorpyraminx.U': "`U`: i due strati in alto.",
  'move.professorpyraminx.Uw': "`Uw`: i tre strati in alto.",
  'move.professorpyraminx.4Uw': "`4Uw`: i quattro strati in alto; resta fermo solo lo strato inferiore.",
  'move.professorpyraminx.4Uwi': "`4Uw'`: gli stessi quattro strati nell'altro verso.",
  'professorpyraminx.centres.title': "2. I pezzi di un solo colore",
  'professorpyraminx.centres.text': "Obiettivo: su ogni faccia i tre pezzi intorno al centro mostrano il colore della faccia. I pezzi dello stesso colore sono uguali, quindi ognuno può stare in uno qualsiasi dei tre posti della sua faccia. Gli angoli restano.",
  'professorpyraminx.centres.three': "Tre girano",
  'professorpyraminx.centres.three.text': "`4Lw Uw 4Lw' Uw 4Lw Uw' 4Lw' Uw'` fa girare tre di questi pezzi: uno dalla faccia sinistra a quella inferiore, uno da quella inferiore alla faccia destra, uno dalla faccia destra a quella sinistra. Si muovono anche i pezzi di spigolo; vanno a posto più avanti.",
  'professorpyraminx.inner.title': "3. I pezzi interni degli spigoli",
  'professorpyraminx.inner.text': "Obiettivo: i dodici pezzi interni degli spigoli, quelli accanto al pezzo centrale di ogni spigolo, al loro posto. Ciò che è fatto resta fatto.",
  'professorpyraminx.inner.three': "Tre girano",
  'professorpyraminx.inner.three.text': "`(4Lw Uw 4Bw Uw 4Bw' Uw' 4Lw' Uw')x2` fa girare tre pezzi interni, ciascuno con il pezzo centrale e l'ala accanto: dallo spigolo davanti a sinistra a quello in basso a destra, da lì a quello davanti a destra, da lì a quello davanti a sinistra.",
  'professorpyraminx.edges.title': "4. Gli spigoli centrali e le ali",
  'professorpyraminx.edges.text': "Obiettivo: tutto il puzzle. I pezzi centrali e le ali si scambiano di posto tre alla volta, e nient'altro si muove.",
  'professorpyraminx.edges.middle': "Tre pezzi centrali",
  'professorpyraminx.edges.middle.text': "`Lw Uw Lw' Uw'`: il pezzo centrale dello spigolo davanti a sinistra va allo spigolo davanti a destra, questo allo spigolo in basso a sinistra, questo allo spigolo davanti a sinistra.",
  'professorpyraminx.edges.wing': "Tre ali",
  'professorpyraminx.edges.wing.text': "`4Lw U 4Lw' U'`: l'ala in alto dello spigolo davanti a sinistra va in cima allo spigolo davanti a destra, questa all'estremità dietro dello spigolo in basso a sinistra, questa allo spigolo davanti a sinistra.",
  'ultimate.method': "Il metodo dello Skewb, poi i pezzi grandi capovolti",
  'ultimate.intro.title': "I pezzi dello Skewb Ultimate",
  'ultimate.intro.text': "Lo Skewb Ultimate è uno Skewb a forma di palla con dodici facce. I suoi otto pezzi piccoli (tre colori ciascuno) sono gli angoli dello Skewb, i suoi sei pezzi grandi (quattro colori ciascuno) i centri, e ruota nello stesso modo: ogni mossa muove metà del puzzle. Un pezzo grande entra nel suo posto in due modi, quindi può stare capovolto. Scegli un tipo di pezzo qui sotto per vederlo muoversi.",
  'ultimate.intro.small': "Pezzi piccoli",
  'ultimate.intro.big': "Pezzi grandi",
  'ultimate.notation.title': "Come si scrivono le mosse",
  'ultimate.notation.text': "Una mossa prende il nome dal pezzo piccolo intorno a cui ruota: `UFR` è quello sopra-fronte-destra, `DBL` quello sotto-retro-sinistra, e così via. La mossa ruota la metà del puzzle intorno a quel pezzo di un terzo di giro, in senso orario guardando il pezzo di fronte. Un ' la ruota nell'altro verso.\n\nPremi ogni mossa qui sotto per vederla.",
  'move.ultimate.UFR': "`UFR`: la metà intorno al pezzo piccolo sopra-fronte-destra, in senso orario vista da quel pezzo. Il pezzo stesso ruota sul posto.",
  'move.ultimate.UFRi': "`UFR'`: la stessa metà nell'altro verso. `UFR` e poi `UFR'` riportano il puzzle com'era.",
  'move.ultimate.UBL': "`UBL`: la metà intorno al pezzo piccolo sopra-retro-sinistra.",
  'move.ultimate.DFR': "`DFR`: la metà intorno al pezzo piccolo sotto-fronte-destra.",
  'ultimate.layer.title': "1. La parte in basso",
  'ultimate.layer.text': "Obiettivo: il pezzo grande in basso e i quattro pezzi piccoli intorno a esso, con i colori che coincidono.",
  'ultimate.layer.left': "In alto davanti a sinistra",
  'ultimate.layer.left.text': "Il pezzo piccolo è sopra-fronte-sinistra: `UFR'` lo gira giù al suo posto, davanti a destra.",
  'ultimate.layer.back': "In alto dietro a destra",
  'ultimate.layer.back.text': "Il pezzo piccolo è sopra-retro-destra: `UFR` lo gira giù, davanti a destra.",
  'ultimate.layer.twisted': "Al suo posto, ruotato",
  'ultimate.layer.twisted.text': "Il pezzo piccolo è al suo posto, in basso davanti a destra, ma ruotato: `UFL UFR UFL' UFR'` lo orienta nel verso giusto.",
  'ultimate.big.title': "2. I pezzi grandi",
  'ultimate.big.text': "Obiettivo: ogni pezzo grande al suo posto. Può ancora stare capovolto; è l'ultimo passo. La parte in basso resta.",
  'ultimate.big.three': "Tre girano",
  'ultimate.big.three.text': "Il pezzo dietro va davanti, quello davanti in alto, quello in alto dietro: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'ultimate.big.pairs': "Due coppie scambiate",
  'ultimate.big.pairs.text': "Dietro e sinistra si scambiano di posto, in alto e davanti si scambiano di posto: `UFR UBR UFR' UFL' UBR' UFL' UBR UFL`.",
  'ultimate.small.title': "3. I pezzi piccoli in alto",
  'ultimate.small.text': "Obiettivo: ogni pezzo piccolo girato nel verso giusto. I pezzi grandi restano ai loro posti; alcuni si capovolgono lungo la strada.",
  'ultimate.small.four': "Quattro girati",
  'ultimate.small.four.text': "Tutti e quattro i pezzi piccoli in alto sono girati: `(UFR' UFL UFR UFL')x2`. I pezzi grandi a destra, a sinistra, in alto e davanti si capovolgono con loro.",
  'ultimate.small.two': "Due girati",
  'ultimate.small.two.text': "Solo due pezzi opposti, davanti a destra e dietro a sinistra, sono girati: `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",
  'ultimate.flips.title': "4. I pezzi grandi capovolti",
  'ultimate.flips.text': "Obiettivo: tutto il puzzle. Ogni pezzo grande mostra quattro colori ed entra nel suo posto in due modi; quelli che stanno nel modo sbagliato si capovolgono due alla volta.",
  'ultimate.flips.top': "In alto e davanti",
  'ultimate.flips.top.text': "Il pezzo in alto e quello davanti sono capovolti: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR UFL UFR' UFL' UFR UBR UBL' UBR' UBL`.",
  'ultimate.flips.side': "Davanti e a destra",
  'ultimate.flips.side.text': "Il pezzo davanti e quello a destra sono capovolti: `DFL' UFL DFL UFL' UFR' DFR UFR DFR' UFR' DFR UFR DFR' DFL' UFL DFL UFL'`.",
  'ultimate.flips.four': "Quattro insieme",
  'ultimate.flips.four.text': "I pezzi a destra, a sinistra, in alto e davanti sono tutti capovolti: `(UFR' UFL UFR UFL')x6`.",
  'dino4.method': "Un colore alla volta: verde, blu, poi giallo e rosso",
  'dino4.intro.title': "I pezzi del Dino a quattro colori",
  'dino4.intro.text': "Questo Dino ha quattro colori invece di sei. Ognuno dei suoi dodici spigoli mostra un solo colore su entrambi i lati, tre spigoli per colore, ed è risolto quando i tre spigoli intorno a un angolo hanno lo stesso colore: qui rosso intorno all'angolo sopra-fronte-destra, blu intorno a quello sopra-retro-sinistra, giallo intorno a quello sotto-fronte-sinistra e verde intorno a quello sotto-retro-destra. Gli spigoli di uno stesso colore sono uguali, quindi ognuno dei tre può stare in uno qualsiasi dei posti del suo colore. Scegli un colore qui sotto e guarda le mosse.",
  'dino4.intro.green': "Verde",
  'dino4.intro.blue': "Blu",
  'dino4.intro.yellow': "Giallo",
  'dino4.intro.red': "Rosso",
  'dino4.first.title': "1. Verde",
  'dino4.first.text': "Obiettivo: i tre spigoli verdi insieme intorno a un angolo, qui quello sotto-retro-destra.",
  'dino4.first.top': "In alto dietro",
  'dino4.first.top.text': "Uno spigolo verde è in alto dietro: `UBR` lo gira giù, dietro a destra.",
  'dino4.first.front': "In basso davanti",
  'dino4.first.front.text': "Uno spigolo verde è in basso davanti: `DFR'` lo riporta in basso a destra.",
  'dino4.second.title': "2. Blu",
  'dino4.second.text': "Obiettivo: i tre spigoli blu intorno all'angolo sopra-retro-sinistra, con il verde ancora intero. `UBL` fa girare fra loro i tre posti blu, quindi uno libero si può sempre portare in alto a sinistra o in alto dietro.",
  'dino4.second.left': "Da in alto a destra",
  'dino4.second.left.text': "Uno spigolo blu in alto a destra va in alto a sinistra: `UFL UFR' UFL'`. Lo spigolo in alto a sinistra va davanti a destra, quello davanti a destra in alto a destra; nessuno spigolo verde si muove.",
  'dino4.second.back': "Da in alto davanti",
  'dino4.second.back.text': "Uno spigolo blu in alto davanti va in alto dietro: `UBR' UFR UBR`. Lo spigolo in alto dietro va davanti a destra, quello davanti a destra in alto davanti.",
  'dino4.last.title': "3. Giallo e rosso",
  'dino4.last.text': "Obiettivo: tutto il puzzle. Restano sei spigoli, tre gialli e tre rossi. Quando il giallo è intero intorno all'angolo sotto-fronte-sinistra, lo è anche il rosso. `DFL` fa girare fra loro i tre posti gialli.",
  'dino4.last.left': "Da davanti a destra",
  'dino4.last.left.text': "Uno spigolo giallo davanti a destra va davanti a sinistra: `UFL' UFR UFL`. Lo spigolo davanti a sinistra va in alto a destra, quello in alto a destra davanti a destra.",
  'dino4.last.down': "Da in alto davanti",
  'dino4.last.down.text': "Uno spigolo giallo in alto davanti va in basso davanti: `DFR UFR' DFR'`. Lo spigolo in basso davanti va in alto a destra, quello in alto a destra in alto davanti.",
  'redi.method': "Prima gli angoli, poi gli spigoli tre alla volta",
  'redi.intro.title': "I pezzi del Redi Cube",
  'redi.intro.text': "Il Redi Cube ruota intorno ai suoi angoli come un Dino, ma anche i suoi angoli sono pezzi: otto angoli (tre colori) e dodici spigoli (due colori). Una mossa fa ruotare un angolo sul posto e i tre spigoli intorno a esso di un terzo di giro. Un angolo non lascia mai il suo posto. I colori sono come su un 3x3: bianco sopra, giallo sotto, verde davanti, rosso a destra. Scegli un tipo di pezzo qui sotto per vederlo muoversi.",
  'redi.intro.corners': "Angoli",
  'redi.intro.edges': "Spigoli",
  'redi.corners.title': "1. Gli angoli",
  'redi.corners.text': "Obiettivo: ogni angolo girato in modo che i suoi colori stiano sulle facce giuste. Un angolo non lascia mai il suo posto, quindi una mossa solo sua lo sistema; gli spigoli intorno si sistemano nel passo successivo.",
  'redi.corners.clock': "Girato in senso orario",
  'redi.corners.clock.text': "L'angolo sopra-fronte-destra è girato in senso orario: `UFR'` lo rimette a posto.",
  'redi.corners.anti': "Girato nell'altro verso",
  'redi.corners.anti.text': "L'angolo sopra-fronte-destra è girato in senso antiorario: `UFR` lo rimette a posto.",
  'redi.edges.title': "2. Gli spigoli",
  'redi.edges.text': "Obiettivo: tutto il puzzle. Tre spigoli alla volta girano; gli angoli ruotano lungo la strada e tornano com'erano.",
  'redi.edges.right': "Tre girano",
  'redi.edges.right.text': "Lo spigolo in alto davanti va dietro a destra, quello dietro a destra in alto a destra, quello in alto a destra in alto davanti: `UBR UFR UBR' UFR'`.",
  'redi.edges.left': "Nell'altro verso",
  'redi.edges.left.text': "Lo spigolo in alto davanti va in alto a destra, quello in alto a destra dietro a destra, quello dietro a destra in alto davanti: `UFR UBR UFR' UBR'`.",
  'ivy.method': "Prima gli angoli, poi le foglie tre alla volta",
  'ivy.intro.title': "I pezzi dell’Ivy Cube",
  'ivy.intro.text': "L’Ivy Cube ruota solo intorno a quattro dei suoi angoli. Ha dieci pezzi: i quattro angoli che ruotano (tre colori) e una foglia su ogni faccia (un colore, sei in tutto); le punte delle foglie si incontrano nei quattro angoli che non ruotano. Una mossa fa ruotare un angolo sul posto e le tre foglie intorno a esso di un terzo di giro. Un angolo non lascia mai il suo posto. I colori sono come su un 3x3: bianco sopra, giallo sotto, verde davanti, rosso a destra. Scegli un tipo di pezzo qui sotto per vederlo muoversi.",
  'ivy.intro.corners': "Angoli",
  'ivy.intro.leaves': "Foglie",
  'ivy.notation.title': "Come si scrivono le mosse",
  'ivy.notation.text': "Una mossa prende il nome dal suo angolo: `UFR` sopra-fronte-destra, `DBR` sotto-retro-destra, `UBL` sopra-retro-sinistra, `DFL` sotto-fronte-sinistra. Fa girare quell’angolo e le tre foglie intorno a esso di un terzo di giro, in senso orario guardando l’angolo. Un ' gira nell’altro verso.\n\nPremi ogni mossa qui sotto per vederla.",
  'move.ivy.UFR': "`UFR`: l’angolo sopra-fronte-destra e le tre foglie intorno a esso girano, in senso orario visti dall’angolo.",
  'move.ivy.UFRi': "`UFR'`: lo stesso angolo e le stesse foglie nell’altro verso.",
  'move.ivy.UBL': "`UBL`: l’angolo sopra-retro-sinistra e le sue tre foglie.",
  'move.ivy.DFL': "`DFL`: l’angolo sotto-fronte-sinistra e le sue tre foglie.",
  'move.ivy.DBR': "`DBR`: l’angolo sotto-retro-destra e le sue tre foglie.",
  'ivy.corners.title': "1. Gli angoli",
  'ivy.corners.text': "Obiettivo: ogni angolo girato in modo che i suoi colori stiano sulle facce giuste. Un angolo non lascia mai il suo posto, quindi una mossa solo sua lo sistema; le foglie si sistemano nel passo successivo.",
  'ivy.corners.clock': "Girato in senso orario",
  'ivy.corners.clock.text': "L’angolo sopra-fronte-destra è girato in senso orario: `UFR'` lo rimette a posto.",
  'ivy.corners.anti': "Girato nell’altro verso",
  'ivy.corners.anti.text': "L’angolo sopra-fronte-destra è girato in senso antiorario: `UFR` lo rimette a posto.",
  'ivy.leaves.title': "2. Le foglie",
  'ivy.leaves.text': "Obiettivo: tutto il puzzle. Tre foglie alla volta si scambiano di posto; gli angoli ruotano lungo la strada e tornano com’erano.",
  'ivy.leaves.right': "Tre girano",
  'ivy.leaves.right.text': "La foglia in alto va dietro, quella dietro va davanti, quella davanti va in alto: `UFR UBL UFR' UBL'`.",
  'ivy.leaves.left': "Nell’altro verso",
  'ivy.leaves.left.text': "La foglia in alto va davanti, quella davanti va dietro, quella dietro va in alto: `UBL UFR UBL' UFR'`.",
  'domino.method': "Prima gli angoli, poi gli spigoli",
  'domino.intro.title': "I pezzi del 2x3x3",
  'domino.intro.text': "Il 2x3x3 è un 3x3 senza lo strato centrale: uno strato superiore bianco e uno inferiore giallo, ognuno con un centro, quattro spigoli e quattro angoli. Lo strato superiore e quello inferiore ruotano di quarti di giro; i quattro lati solo di mezzo giro, altrimenti il puzzle cambierebbe forma. Quindi nessun pezzo è mai ruotato o capovolto: deve solo arrivare al suo posto. Scegli un tipo di pezzo qui sotto per vederlo muoversi.",
  'domino.intro.corners': "Angoli",
  'domino.intro.edges': "Spigoli",
  'domino.notation.title': "Come si scrivono le mosse",
  'domino.notation.text': "`U` ruota lo strato superiore di un quarto di giro, in senso orario visto dall'alto; `D` quello inferiore, in senso orario visto dal basso; un ' ruota nell'altro verso, un 2 fa mezzo giro. I quattro lati ruotano solo di mezzo giro: `R2`, `L2`, `F2`, `B2`.\n\nPremi ogni mossa qui sotto per vederla.",
  'move.domino.R2': "`R2`: il lato destro di mezzo giro: i suoi pezzi in alto vanno giù e quelli in basso vengono su.",
  'domino.corners.title': "1. Gli angoli",
  'domino.corners.text': "Obiettivo: tutti e otto gli angoli al loro posto: quelli bianchi in alto, quelli gialli in basso, con i colori laterali che coincidono. Gli spigoli vengono dopo.",
  'domino.corners.down': "Un lato sottosopra",
  'domino.corners.down.text': "Gli angoli a destra sono nello strato sbagliato, giallo sopra e bianco sotto: `R2`.",
  'domino.corners.turn': "Uno strato girato",
  'domino.corners.turn.text': "Lo strato superiore è girato di un quarto di giro: `U` lo rimette a posto.",
  'domino.corners.three': "Tre girano",
  'domino.corners.three.text': "Tre angoli girano e nient'altro si muove: quello in alto dietro a sinistra va in basso dietro a destra, quello in basso dietro a destra in alto dietro a destra, quello in alto dietro a destra in alto dietro a sinistra: `R2 U F2 U' R2 U R2 U F2 U' R2 U'`.",
  'domino.edges.title': "2. Gli spigoli",
  'domino.edges.text': "Obiettivo: tutto il puzzle. Gli angoli restano.",
  'domino.edges.three': "Tre girano",
  'domino.edges.three.text': "Tre spigoli girano e nient'altro si muove: quello in alto dietro va in alto a destra, quello in alto a destra in basso davanti, quello in basso davanti in alto dietro: `(R2 U F2 U F2 U' R2 U')x2`.",
  'domino.edges.swap': "Due si scambiano",
  'domino.edges.swap.text': "Lo spigolo in alto davanti e quello in alto dietro si scambiano di posto: `U2 R2 U2 R2 U2 R2`.",
  'cuboid334.method': "Dal centro verso l'esterno: spigoli verticali, centri dei lati, angoli, spigoli in alto e in basso",
  'cuboid334.intro.title': "I pezzi del 3x3x4",
  'cuboid334.intro.text': "Il 3x3x4 è un 3x3 alto quattro strati. Lo strato superiore e quello inferiore sono quelli di un 3x3. I due strati centrali contengono otto spigoli verticali, ai quattro angoli verticali del puzzle, e otto centri dei lati, due per lato. Gli strati ruotano di quarti di giro; i quattro lati solo di mezzo giro. Scegli un tipo di pezzo qui sotto per vederlo muoversi.",
  'cuboid334.intro.inner': "Spigoli verticali",
  'cuboid334.intro.centres': "Centri",
  'cuboid334.intro.corners': "Angoli",
  'cuboid334.intro.outer': "Spigoli in alto e in basso",
  'cuboid334.notation.title': "Come si scrivono le mosse",
  'cuboid334.notation.text': "`U` ruota lo strato superiore e `D` quello inferiore di un quarto di giro; con una w, come `Uw`, ruota anche lo strato accanto. Quindi `Uw U'` ruota da solo uno strato centrale. Un ' ruota nell'altro verso, un 2 fa mezzo giro. I quattro lati ruotano solo di mezzo giro: `R2`, `L2`, `F2`, `B2`.\n\nPremi ogni mossa qui sotto per vederla.",
  'move.cuboid334.Uw': "`Uw`: i due strati in alto insieme, un quarto di giro in senso orario visto dall'alto.",
  'move.cuboid334.Uwi': "`Uw'`: gli stessi due strati nell'altro verso.",
  'cuboid334.inner.title': "1. Gli spigoli verticali",
  'cuboid334.inner.text': "Obiettivo: gli otto spigoli verticali dei due strati centrali al loro posto. Per ora non c'è altro da conservare.",
  'cuboid334.inner.layer': "Uno strato centrale girato",
  'cuboid334.inner.layer.text': "Lo strato centrale superiore è girato di un quarto di giro: `Uw U'` lo ruota da solo.",
  'cuboid334.inner.half': "Un lato al contrario",
  'cuboid334.inner.half.text': "I quattro spigoli verticali a destra sono al contrario, quelli davanti dietro e quelli dietro davanti: `R2`.",
  'cuboid334.inner.three': "Tre girano",
  'cuboid334.inner.three.text': "Tre spigoli verticali girano: quello superiore dietro a sinistra va in quello inferiore dietro a destra, questo in quello superiore dietro a destra, questo in quello superiore dietro a sinistra: `R2 Uw F2 Uw' R2 Uw R2 Uw F2 Uw' R2 Uw'`. Si muovono anche tre angoli; vanno a posto più avanti.",
  'cuboid334.centres.title': "2. I centri dei lati",
  'cuboid334.centres.text': "Obiettivo: ogni lato mostra il suo colore su entrambi i suoi centri. Gli spigoli verticali restano. Gira tutto il puzzle in modo che i due centri da scambiare siano nello strato centrale superiore, uno davanti e uno dietro.",
  'cuboid334.centres.swap': "Davanti e dietro scambiati",
  'cuboid334.centres.swap.text': "I centri superiori del lato davanti e di quello dietro si scambiano di posto: `Uw2 R2 Uw2 R2 Uw2 R2`. Con loro si scambiano due spigoli dello strato superiore; vanno a posto più avanti.",
  'cuboid334.corners.title': "3. Gli angoli",
  'cuboid334.corners.text': "Obiettivo: gli otto angoli al loro posto. I due strati centrali restano come sono.",
  'cuboid334.outer.title': "4. Gli spigoli in alto e in basso",
  'cuboid334.outer.text': "Obiettivo: tutto il puzzle. Gli angoli e gli strati centrali restano.",
  'cuboid334.outer.swap': "Due si scambiano",
  'cuboid334.outer.swap.text': "Lo spigolo in alto a destra e quello in basso a destra si scambiano di posto: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid344.method': "Pezzi di un solo colore, la fetta centrale, gli angoli, gli altri spigoli",
  'cuboid344.intro.title': "I pezzi del 3x4x4",
  'cuboid344.intro.text': "Il 3x4x4 è largo tre strati e alto e profondo quattro. La faccia destra e quella sinistra sono 4x4 e ruotano di quarti di giro; gli altri quattro lati solo di mezzo giro. I suoi pezzi: sedici pezzi di un solo colore dentro le facce, i quattro spigoli della fetta centrale tra destra e sinistra, otto angoli e sedici altri spigoli. Scegli un tipo di pezzo qui sotto per vederlo muoversi.",
  'cuboid344.intro.centres': "Pezzi di un solo colore",
  'cuboid344.intro.slice': "Spigoli della fetta",
  'cuboid344.intro.corners': "Angoli",
  'cuboid344.intro.edges': "Altri spigoli",
  'cuboid344.notation.title': "Come si scrivono le mosse",
  'cuboid344.notation.text': "`R` e `L` ruotano la faccia destra e quella sinistra di un quarto di giro, in senso orario guardando la faccia; un ' ruota nell'altro verso. Gli altri lati ruotano solo di mezzo giro: `U2`, `D2`, `F2`, `B2`. Con una w, come `Uw2`, ruota insieme anche lo strato sotto la faccia.\n\nPremi ogni mossa qui sotto per vederla.",
  'move.cuboid344.R': "`R`: la faccia destra di un quarto di giro, in senso orario vista da destra.",
  'move.cuboid344.Ri': "`R'`: la faccia destra nell'altro verso.",
  'move.cuboid344.U2': "`U2`: lo strato superiore di mezzo giro.",
  'move.cuboid344.Uw2': "`Uw2`: i due strati in alto insieme di mezzo giro.",
  'cuboid344.centres.title': "1. I pezzi di un solo colore",
  'cuboid344.centres.text': "Obiettivo: i pezzi dentro ogni faccia mostrano il colore della faccia: quattro a destra e a sinistra, due su ciascuno degli altri lati. Per ora non c'è altro da conservare.",
  'cuboid344.centres.outer': "Davanti e dietro",
  'cuboid344.centres.outer.text': "Il pezzo superiore dentro la faccia davanti va dietro, e un pezzo da dietro viene davanti: `U2 F2 Uw2 F2 U2 Uw2`. Si muovono anche altri pezzi; vanno a posto più avanti.",
  'cuboid344.centres.side': "Destra e sinistra",
  'cuboid344.centres.side.text': "Un pezzo dentro la faccia destra, quello in alto dietro, va alla faccia sinistra, e uno della faccia sinistra prende il suo posto: `U2 R Uw2 L' Uw2 L Uw2 R' U2 Uw2`. Si muovono anche altri pezzi; vanno a posto più avanti.",
  'cuboid344.slice.title': "2. La fetta centrale",
  'cuboid344.slice.text': "Obiettivo: i quattro spigoli della fetta centrale, tra la faccia destra e quella sinistra, al loro posto. Si scambiano di posto solo fra loro.",
  'cuboid344.slice.three': "Tre girano",
  'cuboid344.slice.three.text': "Tre spigoli della fetta girano e nient'altro si muove: quello in alto dietro va in basso davanti, quello in basso davanti in alto davanti, quello in alto davanti in alto dietro: `R2 F2 R2 U2 R2 F2 R2 U2`.",
  'cuboid344.corners.title': "3. Gli angoli",
  'cuboid344.corners.text': "Obiettivo: gli otto angoli al loro posto. I pezzi di un solo colore e la fetta restano.",
  'cuboid344.corners.turn': "Una faccia girata",
  'cuboid344.corners.turn.text': "La faccia destra è girata di un quarto di giro: `R` la rimette a posto.",
  'cuboid344.corners.three': "Tre girano",
  'cuboid344.corners.three.text': "Tre angoli girano e nient'altro si muove: quello in alto dietro a destra va in alto davanti a sinistra, quello in alto davanti a sinistra in basso davanti a sinistra, quello in basso davanti a sinistra in alto dietro a destra: `R D2 R' U2 R D2 R' U2`.",
  'cuboid344.edges.title': "4. Gli altri spigoli",
  'cuboid344.edges.text': "Obiettivo: tutto il puzzle. Tutto ciò che è stato fatto finora resta.",
  'cuboid344.edges.three': "Tre girano",
  'cuboid344.edges.three.text': "Tre spigoli girano e nient'altro si muove: quello superiore dietro a sinistra va in alto a sinistra, nella metà davanti; questo va al posto superiore davanti a destra; questo dietro a sinistra: `R U2 R' U2 Uw2 R U2 R' U2 Uw2`.",
  'cuboid344.edges.four': "In alto e in basso scambiati",
  'cuboid344.edges.four.text': "I due spigoli in alto a destra si scambiano di posto con i due in basso a destra: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid355.method': "Pezzi di un solo colore, la fetta centrale, gli angoli, gli altri spigoli",
  'cuboid355.intro.title': "I pezzi del 3x5x5",
  'cuboid355.intro.text': "Il 3x5x5 è largo tre strati e alto e profondo cinque. La faccia destra e quella sinistra sono 5x5 e ruotano di quarti di giro; gli altri quattro lati di mezzo giro (un quarto di giro deforma il cubo). I suoi pezzi: trenta pezzi di un solo colore dentro le facce (quello al centro esatto di ogni faccia non lascia mai il suo posto), i quattro spigoli della fetta centrale tra destra e sinistra, otto angoli e ventiquattro altri spigoli. Scegli un tipo di pezzo qui sotto per vederlo muoversi.",
  'cuboid355.intro.centres': "Pezzi di un solo colore",
  'cuboid355.intro.slice': "Spigoli della fetta",
  'cuboid355.intro.corners': "Angoli",
  'cuboid355.intro.edges': "Altri spigoli",
  'cuboid355.notation.title': "Come si scrivono le mosse",
  'cuboid355.notation.text': "`R` e `L` ruotano la faccia destra e quella sinistra di un quarto di giro, in senso orario guardando la faccia; un ' ruota nell'altro verso. Gli altri lati qui ruotano di mezzo giro: `U2`, `D2`, `F2`, `B2`; un quarto di giro come `U` deforma il cubo e in questa lezione non si usa. Con una w, come `Uw2`, ruota insieme anche lo strato sotto la faccia.\n\nPremi ogni mossa qui sotto per vederla.",
  'move.cuboid355.R': "`R`: la faccia destra di un quarto di giro, in senso orario vista da destra.",
  'move.cuboid355.Ri': "`R'`: la faccia destra nell'altro verso.",
  'move.cuboid355.U2': "`U2`: lo strato superiore di mezzo giro.",
  'move.cuboid355.Uw2': "`Uw2`: i due strati in alto insieme di mezzo giro.",
  'cuboid355.centres.title': "1. I pezzi di un solo colore",
  'cuboid355.centres.text': "Obiettivo: i pezzi dentro ogni faccia mostrano il colore della faccia: nove a destra e a sinistra, tre su ciascuno degli altri lati. Per ora non c'è altro da conservare.",
  'cuboid355.centres.beside': "Accanto al centro",
  'cuboid355.centres.beside.text': "Sulla faccia destra il pezzo subito dietro il centro va al posto subito davanti a esso, quello davanti va alla faccia sinistra e uno della faccia sinistra viene a destra: `Uw2 R2 Uw2 Fw2 Uw2 R2 Uw2 Fw2`. Si muovono anche altri pezzi; vanno a posto più avanti.",
  'cuboid355.slice.title': "2. La fetta centrale",
  'cuboid355.slice.text': "Obiettivo: i quattro spigoli della fetta centrale, tra la faccia destra e quella sinistra, al loro posto. Si scambiano di posto solo fra loro.",
  'cuboid355.slice.two': "Due scambiati",
  'cuboid355.slice.two.text': "I due spigoli in alto della fetta si sono scambiati di posto: `U2` li rimette a posto. L'interno delle facce conserva i colori.",
  'cuboid355.corners.title': "3. Gli angoli",
  'cuboid355.corners.text': "Obiettivo: gli otto angoli al loro posto. I pezzi di un solo colore e la fetta restano.",
  'cuboid355.edges.title': "4. Gli altri spigoli",
  'cuboid355.edges.text': "Obiettivo: tutto il puzzle. Tutto ciò che è stato fatto finora resta.",
  'cuboid355.edges.middle': "Tre a metà altezza",
  'cuboid355.edges.middle.text': "Tre spigoli a metà altezza girano e nient'altro si muove: quello dietro a destra va davanti a destra, questo davanti a sinistra, questo dietro a destra: `Uw2 R2 Uw2 F2 Uw2 R2 Uw2 F2`.",
  'cuboid355.edges.swap': "Alto e basso scambiati",
  'cuboid355.edges.swap.text': "I tre spigoli in alto a destra si scambiano di posto con i tre in basso a destra, e a metà altezza anche quello davanti a destra con quello davanti a sinistra: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`. Se, a tre a tre, restano sempre solo due spigoli da scambiare, fallo una volta e continua a tre a tre.",
  'crystal.method': "Gli angoli come un Kilominx, poi gli spigoli tre alla volta",
  'crystal.intro.title': "I pezzi del Pyraminx Crystal",
  'crystal.intro.text': "Il Pyraminx Crystal ha dodici facce come un Megaminx ma niente centri: venti angoli (tre colori) e trenta spigoli (due colori), e le sue mosse tagliano più in profondità. Gli angoli da soli sono un Kilominx e si risolvono nello stesso modo; poi gli spigoli girano tre alla volta. Scegli un tipo di pezzo qui sotto per vederlo muoversi.",
  'crystal.intro.corners': "Angoli",
  'crystal.intro.edges': "Spigoli",
  'crystal.co.title': "4. Angoli bianchi girati",
  'crystal.co.text': "Obiettivo: tutti e venti gli angoli a posto. Gli spigoli sono ancora mescolati.",
  'crystal.edges.title': "5. Gli spigoli",
  'crystal.edges.text': "Obiettivo: tutto il puzzle. Tre spigoli alla volta girano e nessun angolo si muove.",
  'crystal.edges.right': "Tre girano",
  'crystal.edges.right.text': "`DR U DR' U'`: lo spigolo tra la faccia davanti e quella rossa va tra la faccia rossa e quella dietro di essa (`BR`); questo va tra la faccia davanti e quella azzurra (`DL`); questo viene tra la faccia davanti e quella rossa.",
  'crystal.edges.left': "Nell'altro verso",
  'crystal.edges.left.text': "`U DR U' DR'` fa girare gli stessi tre spigoli nell'altro verso.",
  'teraminx.method': "Tre pezzi alla volta: i pezzi di un solo colore, poi gli spigoli, poi gli angoli",
  'teraminx.intro.title': "I pezzi del Teraminx",
  'teraminx.intro.text': "Il Teraminx è un Megaminx con altri due strati sotto ogni faccia. Su ogni faccia trenta pezzi dello stesso colore stanno intorno al centro in due anelli; ogni spigolo è fatto di cinque pezzi: un pezzo centrale, un pezzo interno da ogni lato e un pezzo esterno a ciascuna estremità; gli angoli sono come su un Megaminx. Come sul Gigaminx i pezzi vanno a posto tre alla volta: prima quelli di un solo colore, poi gli spigoli, poi gli angoli.",
  'teraminx.intro.centres': "Pezzi di un solo colore",
  'teraminx.intro.edges': "Pezzi di spigolo",
  'teraminx.intro.corners': "Angoli",
  'teraminx.notation.title': "Come si scrivono le mosse",
  'teraminx.notation.text': "Le lettere del Megaminx: `U` la faccia superiore, `F` quella frontale, `R` e `L` le facce superiori accanto a quella frontale, `DR` e `DL` quelle sotto di esse. Una lettera da sola gira soltanto la faccia; con una w, come `Uw`, lo strato sotto la faccia gira insieme a lei; `3Uw` gira la faccia e i due strati sotto. Una mossa è un quinto di giro, in senso orario guardando quella faccia; ' nell'altro senso; 2 sono due quinti.",
  'move.teraminx.U': "`U`: la sola faccia superiore, un quinto di giro in senso orario vista dall'alto.",
  'move.teraminx.Uw': "`Uw`: la faccia superiore insieme allo strato sottostante.",
  'move.teraminx.3Uw': "`3Uw`: la faccia superiore insieme ai due strati sottostanti.",
  'move.teraminx.3Uwi': "`3Uw'`: gli stessi tre strati nell'altro senso.",
  'teraminx.centres.title': "1. I pezzi di un solo colore",
  'teraminx.centres.text': "Obiettivo: su ogni faccia il centro e i trenta pezzi intorno mostrano un solo colore. I pezzi dello stesso colore e dello stesso tipo sono uguali, quindi ognuno può stare in uno qualsiasi di tali posti della sua faccia. Lavora dal centro verso l'esterno, nell'ordine dei casi qui sotto: ogni sequenza disturba solo i tipi che vengono dopo.",
  'teraminx.centres.cross': "Accanto al centro",
  'teraminx.centres.cross.text': "`F 3Uw F' 3Uw'` fa girare tre dei pezzi che toccano un centro.",
  'teraminx.centres.points': "Fra di loro",
  'teraminx.centres.points.text': "`F 3DRw F' 3Uw F 3DRw' F' 3Uw'` fa girare tre degli altri pezzi dell'anello interno, quelli agli angoli del centro.",
  'teraminx.centres.outerCross': "Anello esterno, a metà di un lato",
  'teraminx.centres.outerCross.text': "`F Uw F' Uw'` fa girare tre dei pezzi dell'anello esterno che stanno a metà di un lato.",
  'teraminx.centres.between': "Anello esterno, accanto alla metà",
  'teraminx.centres.between.text': "`F 3DRw F' Uw F 3DRw' F' Uw'` fa girare tre dei pezzi dell'anello esterno che stanno accanto alla metà di un lato.",
  'teraminx.centres.betweenOther': "Dall'altra parte della metà",
  'teraminx.centres.betweenOther.text': "`F DRw F' 3Uw F DRw' F' 3Uw'` fa lo stesso per i pezzi dall'altra parte della metà.",
  'teraminx.centres.outerPoints': "Anello esterno, angoli",
  'teraminx.centres.outerPoints.text': "`F DRw F' Uw F DRw' F' Uw'` fa girare tre dei pezzi d'angolo dell'anello esterno.",
  'teraminx.edges.title': "2. Gli spigoli",
  'teraminx.edges.text': "Obiettivo: ogni spigolo intero: i suoi cinque pezzi al posto giusto e girati nel verso giusto. I pezzi di un solo colore restano come sono.",
  'teraminx.edges.middle': "Pezzi centrali",
  'teraminx.edges.middle.text': "`F U F' U'` fa girare tre pezzi centrali di spigoli.",
  'teraminx.edges.inner': "Pezzi interni",
  'teraminx.edges.inner.text': "`F DR F' 3Uw F DR' F' 3Uw'` fa girare tre dei pezzi accanto a quello centrale.",
  'teraminx.edges.outer': "Pezzi esterni",
  'teraminx.edges.outer.text': "`F DR F' Uw F DR' F' Uw'` fa girare tre dei pezzi accanto agli angoli.",
  'square0.method': "Tornare a un cubo, il centro, poi lo strato giallo e quello bianco",
  'square0.intro.title': "I pezzi dello Square-0",
  'square0.intro.text': "Lo Square-0 è il più semplice dei puzzle Square: ogni strato è fatto di quattro blocchi d'angolo, e il centro è fatto di due metà. Lo strato superiore e quello inferiore ruotano di quarti di giro, e `/` capovolge la metà destra del puzzle. I blocchi non sono simmetrici, quindi un blocco che finisce nell'altro strato vi sta specchiato, e la forma di cubo si perde finché ogni blocco non è tornato nel suo strato. Scegli un tipo di pezzo qui sotto per vederlo muoversi.",
  'square0.intro.blocks': "Blocchi d'angolo",
  'square0.intro.middle': "Centro",
  'square0.notation.title': "Come si scrivono le mosse",
  'square0.notation.text': "`U` ruota lo strato superiore di un quarto di giro, in senso orario visto dall'alto; `D` quello inferiore, in senso orario visto dal basso; un ' ruota nell'altro verso, un 2 fa mezzo giro. `/` capovolge la metà destra del puzzle: due blocchi in alto e due in basso cambiano strato, e con loro si capovolge la metà destra del centro.\n\nPremi ogni mossa qui sotto per vederla.",
  'move.square0.U': "`U`: lo strato superiore di un quarto di giro, in senso orario visto dall'alto.",
  'move.square0.Ui': "`U'`: lo strato superiore nell'altro verso.",
  'move.square0.D': "`D`: lo strato inferiore di un quarto di giro, in senso orario visto dal basso.",
  'move.square0.slash': "`/`: la metà destra si capovolge; i blocchi in alto e in basso a destra cambiano strato.",
  'square0.split.title': "1. Tornare a un cubo",
  'square0.split.text': "Obiettivo: ogni blocco nel suo strato, quelli bianchi in alto e quelli gialli in basso; il puzzle è di nuovo un cubo.",
  'square0.split.two': "Due e due",
  'square0.split.two.text': "I due blocchi a destra di ciascuno strato sono in quello sbagliato: `/` li rimette a posto.",
  'square0.split.one': "Uno e uno",
  'square0.split.one.text': "Un blocco bianco è in basso, davanti a destra, e un blocco giallo in alto, davanti a sinistra: `/ U' /`. Il primo `/` lascia due blocchi di ciascun colore nello strato sbagliato, `U'` porta a destra i due gialli in alto, e il secondo `/` li riporta tutti e quattro a casa.",
  'square0.middle.title': "2. Il centro",
  'square0.middle.text': "Obiettivo: il centro intero, con la metà destra nel verso giusto. Gli strati mantengono la loro forma.",
  'square0.middle.flip': "Metà capovolta",
  'square0.middle.flip.text': "La metà destra del centro è sottosopra: `/ U2 / U2 / U2` la capovolge e nient'altro si muove.",
  'square0.bottom.title': "3. Lo strato giallo",
  'square0.bottom.text': "Obiettivo: i quattro blocchi gialli al loro posto, con i colori laterali che coincidono con il centro.",
  'square0.bottom.turn': "Lo strato girato",
  'square0.bottom.turn.text': "Lo strato giallo è girato di un quarto di giro: `D` lo rimette a posto.",
  'square0.bottom.three': "Tre girano",
  'square0.bottom.three.text': "Tre blocchi gialli girano e nient'altro si muove: quello davanti a destra va davanti a sinistra, quello davanti a sinistra dietro a sinistra, quello dietro a sinistra davanti a destra: `/ D U' / D / D' / U / D' /`.",
  'square0.top.title': "4. Lo strato bianco",
  'square0.top.text': "Obiettivo: tutto il puzzle.",
  'square0.top.turn': "Lo strato girato",
  'square0.top.turn.text': "Lo strato bianco è girato di un quarto di giro: `U` lo rimette a posto.",
  'square0.top.right': "Tre girano",
  'square0.top.right.text': "Tre blocchi bianchi girano e nient'altro si muove: quello dietro a destra va dietro a sinistra, quello dietro a sinistra davanti a sinistra, quello davanti a sinistra dietro a destra: `/ U D' / U / U' / D / U' /`.",
  'square0.top.left': "Altri tre",
  'square0.top.left.text': "Quello davanti a destra va dietro a sinistra, quello dietro a sinistra dietro a destra, quello dietro a destra davanti a destra: `/ U D' / U' / D / D' / D /`.",

  // ---------- Fadi (Mosaic) cube ----------
  'fadi.method': "Prima gli angoli, poi i centri degli spigoli, poi le ali, tre alla volta",
  'fadi.intro.title': "I pezzi del Fadi Cube",
  'fadi.intro.text': "Il Fadi Cube (detto anche Mosaic Cube) sembra un 4x4 ma ruota intorno ai suoi angoli, a due profondità. Ha otto angoli (tre colori), dodici centri di spigolo (due colori; i quadrati appoggiati su una punta al centro di ogni spigolo) e ventiquattro ali (due colori; i piccoli triangoli accanto agli angoli). Una mossa poco profonda fa ruotare un angolo sul posto e fa girare le sue tre ali; una mossa profonda porta con sé anche i tre centri di spigolo intorno a esso e le tre ali oltre questi. Un angolo non lascia mai il suo posto. I colori sono come su un 3x3: bianco sopra, giallo sotto, verde davanti, rosso a destra. Scegli un tipo di pezzo qui sotto per vederlo muoversi.",
  'fadi.intro.corners': "Angoli",
  'fadi.intro.middles': "Centri di spigolo",
  'fadi.intro.wings': "Ali",
  'fadi.notation.title': "Come si scrivono le mosse",
  'fadi.notation.text': "Una mossa prende il nome del suo angolo: `UFR` sopra-fronte-destra. Il nome da solo è la mossa poco profonda: l’angolo e le sue tre ali, un terzo di giro, in senso orario guardando l’angolo. Una w dopo il nome dà la mossa profonda: `UFRw` porta con sé anche i tre centri di spigolo intorno all’angolo e le tre ali oltre questi. Un ' gira nell’altro senso.\n\nPremi ogni mossa qui sotto per vederla.",
  'move.fadi.UFR': "`UFR`: l’angolo sopra-fronte-destra ruota sul posto con le sue tre ali, in senso orario visto dall’angolo.",
  'move.fadi.UFRi': "`UFR'`: lo stesso angolo e le stesse ali nell’altro senso.",
  'move.fadi.UFRw': "`UFRw`: la mossa profonda: l’angolo, le sue tre ali, i tre centri di spigolo intorno a esso e le tre ali oltre questi.",
  'move.fadi.UFRwi': "`UFRw'`: la stessa mossa profonda nell’altro senso.",
  'move.fadi.UBRw': "`UBRw`: la mossa profonda dell’angolo sopra-retro-destra.",
  'fadi.corners.title': "1. Gli angoli",
  'fadi.corners.text': "Obiettivo: ogni angolo girato in modo che i suoi colori stiano sulle facce giuste. Un angolo non lascia mai il suo posto, quindi una sua mossa poco profonda lo sistema; le ali e i centri di spigolo si sistemano nei passi successivi.",
  'fadi.corners.clock': "Girato in senso orario",
  'fadi.corners.clock.text': "L'angolo sopra-fronte-destra è girato in senso orario: `UFR'` lo rimette a posto.",
  'fadi.corners.anti': "Girato nell'altro verso",
  'fadi.corners.anti.text': "L'angolo sopra-fronte-destra è girato in senso antiorario: `UFR` lo rimette a posto.",
  'fadi.middles.title': "2. I centri di spigolo",
  'fadi.middles.text': "Obiettivo: ogni centro di spigolo al suo posto, mantenendo gli angoli. Due mosse profonde e le loro inverse fanno girare tre centri di spigolo. Le ali girano con loro; si sistemano nell’ultimo passo.",
  'fadi.middles.right': "Tre girano",
  'fadi.middles.right.text': "Il centro in alto davanti va in alto a destra, quello in alto a destra dietro a destra, quello dietro a destra in alto davanti: `UFRw UBRw UFRw' UBRw'`.",
  'fadi.middles.left': "Nell'altro verso",
  'fadi.middles.left.text': "Il centro in alto davanti va dietro a destra, quello dietro a destra in alto a destra, quello in alto a destra in alto davanti: `UBRw UFRw UBRw' UFRw'`.",
  'fadi.wings.title': "3. Le ali",
  'fadi.wings.text': "Obiettivo: tutto il puzzle. Una mossa poco profonda, la mossa profonda dell’angolo vicino e le loro inverse fanno girare soltanto tre ali. Le ali formano due famiglie di dodici che non si mescolano mai: quelle accanto a quattro angoli (sopra-fronte-destra, sopra-retro-sinistra, sotto-fronte-sinistra, sotto-retro-destra) e quelle accanto agli altri quattro.",
  'fadi.wings.right': "Tre girano",
  'fadi.wings.right.text': "L’ala dello spigolo in alto davanti, accanto all’angolo sopra-fronte-destra, va sullo spigolo in alto a destra accanto allo stesso angolo; quella che si trova lì va nella metà bassa dello spigolo dietro a destra, e questa viene in alto davanti: `UFR UBRw UFR' UBRw'`.",
  'fadi.wings.left': "Nell'altro verso",
  'fadi.wings.left.text': "L’ala dello spigolo in alto davanti, accanto all’angolo sopra-fronte-destra, va nella metà bassa dello spigolo dietro a destra; quella che si trova lì va sullo spigolo in alto a destra accanto allo stesso angolo, e questa viene in alto davanti: `UBRw UFR UBRw' UFR'`.",
  'fadi.wings.other': "L’altra famiglia",
  'fadi.wings.other.text': "L’ala dello spigolo in alto davanti, accanto all’angolo sopra-fronte-sinistra, va nella metà alta dello spigolo dietro a destra; quella che si trova lì va sullo spigolo in alto a destra accanto all’angolo sopra-retro-destra, e questa viene in alto davanti: `UBR UFRw UBR' UFRw'`.",
  'clock.method': "Prima la prima faccia, poi il retro",
  'clock.intro.title': "Le parti del Rubik's Clock",
  'clock.intro.text': "Ogni faccia dell'orologio ha nove quadranti; agli angoli ci sono quattro perni e quattro rotelle. La rotella di un perno alzato gira insieme i quattro quadranti di quell'angolo sulla faccia davanti. I quadranti degli angoli sono collegati da ingranaggi a quelli dietro: quando un angolo davanti gira, l'angolo dietro di esso gira nell'altro verso.\n\nLe mosse si scrivono come le scrive la WCA: prima i perni alzati (uno come «UR», due come «U», tutti e quattro «ALL»), poi quante ore e in che verso: `UR3+` tre ore in senso orario, `ALL2-` due ore in senso antiorario. `y2` capovolge l'orologio; sinistra e destra si scambiano di posto.",
  'clock.intro.dials': "Quadranti",
  'clock.intro.pins': "Perni e rotelle",
  'clock.cross.title': "1. I centri della prima faccia",
  'clock.cross.text': "Obiettivo: il centro e i quattro centri di spigolo davanti sulle 12. Prima porta i centri alla stessa ora, poi gira tutti e nove insieme sulle 12 con «ALL».",
  'clock.cross.top': "Il centro in alto è diverso",
  'clock.cross.top.text': "Il centro in alto segna l'1, gli altri quattro le 11: `D2+` porta anche quelli in basso sull'1, `ALL1-` li gira tutti sulle 12.",
  'clock.corners.title': "2. Gli angoli della prima faccia",
  'clock.corners.text': "Obiettivo: tutti e nove i quadranti davanti sulle 12, i centri restano. Un angolo si sistema portando gli altri otto quadranti alla sua ora e girando tutti e nove insieme indietro. Gli angoli dietro sono collegati a questi da ingranaggi, quindi si sistemano anch'essi.",
  'clock.corners.right': "Angolo in alto a destra",
  'clock.corners.right.text': "L'angolo in alto a destra segna le 2: `DL2-` `D2+` `L2+` portano anche gli altri otto quadranti sulle 2, `ALL2-` gira tutti e nove sulle 12.",
  'clock.corners.left': "Angolo in alto a sinistra",
  'clock.corners.left.text': "L'angolo in alto a sinistra segna le 11: `DR1+` `R1-` `D1-` portano anche gli altri otto sulle 11, `ALL1+` gira tutti e nove sulle 12.",
  'clock.back.title': "3. Il retro",
  'clock.back.text': "Obiettivo: tutto l'orologio. Capovolgi l'orologio con `y2`; i centri del retro si sistemano come quelli della prima faccia. Gli angoli della prima faccia girano con quelli del retro e arrivano alle 12 con loro; alla fine `y2` riporta davanti la prima faccia.",
  'clock.back.all': "Tutto il retro uguale",
  'clock.back.all.text': "I nove quadranti dietro segnano le 3, gli angoli davanti le 9: `y2` capovolge l'orologio, `ALL3-` porta tutti e nove sulle 12 (gli angoli davanti girano con loro), `y2` riporta davanti la prima faccia.",
  'clock.back.plus': "Un più sul retro",
  'clock.back.plus.text': "I quattro centri di spigolo dietro segnano l'1, il centro le 2: dopo `y2`, `U1-` `R1-` `D1-` `L1-` portano tutti e nove i quadranti sulle 10, `ALL2+` li gira sulle 12, `y2` riporta davanti la prima faccia.",
  // ---------- Pyraminx Duo, Master Skewb, Rex ----------
  'pyraminxduo.method': "Prima gli angoli, poi i centri a coppie",
  'pyraminxduo.intro.title': "I pezzi del Pyraminx Duo",
  'pyraminxduo.intro.text': "Il Pyraminx Duo gira attorno ai suoi quattro angoli. Ha otto pezzi: quattro angoli (tre colori) e un centro in mezzo a ogni faccia (un colore). Una mossa gira un angolo sul posto e porta i tre centri vicini di un terzo di giro; il quarto centro e gli altri angoli restano. Un angolo non lascia mai il suo posto.",
  'pyraminxduo.intro.corners': "Angoli",
  'pyraminxduo.intro.centres': "Centri",
  'pyraminxduo.notation.title': "Come si scrivono le mosse",
  'pyraminxduo.notation.text': "Una mossa prende la lettera del suo angolo: `U` quello in alto, `L` il sinistro, `R` il destro, `B` quello dietro. Gira quell'angolo e i tre centri vicini di un terzo di giro, in senso orario guardando l'angolo. Un ' gira dall'altra parte. Premi ogni mossa qui sotto per vederla.",
  'move.pyraminxduo.U': "`U`: l'angolo in alto e i tre centri vicini girano, in senso orario visti dall'angolo.",
  'move.pyraminxduo.Ui': "`U'`: lo stesso angolo e gli stessi centri dall'altra parte.",
  'move.pyraminxduo.L': "`L`: l'angolo sinistro e i suoi tre centri.",
  'move.pyraminxduo.R': "`R`: l'angolo destro e i suoi tre centri.",
  'move.pyraminxduo.B': "`B`: l'angolo dietro e i suoi tre centri.",
  'pyraminxduo.corners.title': "1. Gli angoli",
  'pyraminxduo.corners.text': "Obiettivo: ogni angolo girato in modo che i suoi colori stiano sulle facce giuste. Un angolo non lascia mai il posto, quindi la sua mossa lo sistema; i centri al passo successivo.",
  'pyraminxduo.corners.clock': "Girato in senso orario",
  'pyraminxduo.corners.clock.text': "L'angolo in alto è girato in senso orario: `U'` lo riporta.",
  'pyraminxduo.corners.anti': "Girato dall'altra parte",
  'pyraminxduo.corners.anti.text': "L'angolo in alto è girato in senso antiorario: `U` lo riporta.",
  'pyraminxduo.centres.title': "2. I centri",
  'pyraminxduo.centres.text': "Obiettivo: tutto il rompicapo. Un angolo, il successivo, entrambi indietro: i quattro centri si scambiano a coppie; gli angoli girano lungo la strada e tornano.",
  'pyraminxduo.centres.right': "Due coppie",
  'pyraminxduo.centres.right.text': "I quattro centri si scambiano in due coppie: `U L U' L'`.",
  'pyraminxduo.centres.left': "Le altre coppie",
  'pyraminxduo.centres.left.text': "Qui si sono scambiate altre coppie: `U R U' R'`. La terza possibilità si risolve con `U B U' B'`.",
  'masterskewb.notation.title': "Come si scrivono le mosse",
  'masterskewb.notation.text': "Una mossa prende il nome del suo angolo: `UFR` alto-fronte-destra, `UBR` alto-dietro-destra, `DFL` basso-fronte-sinistra. Girano tutti e otto gli angoli. Una mossa porta i pezzi attorno all'angolo di un terzo di giro, in senso orario guardando l'angolo; un ' dall'altra parte. «(…)x2» gioca due volte ciò che è tra parentesi. Premi ogni mossa qui sotto per vederla.",
  'move.masterskewb.UFR': "`UFR`: i pezzi attorno all'angolo alto-fronte-destra girano, in senso orario visti dall'angolo.",
  'move.masterskewb.UFRi': "`UFR'`: gli stessi pezzi dall'altra parte.",
  'move.masterskewb.UBR': "`UBR`: attorno all'angolo alto-dietro-destra.",
  'move.masterskewb.DFL': "`DFL`: attorno all'angolo basso-fronte-sinistra.",
  'masterskewb.places.title': "1. I gruppi di angoli",
  'masterskewb.places.text': "Gli otto angoli formano due gruppi di quattro; gli angoli di un gruppo non condividono mai uno spigolo, stanno sempre in diagonale. In ogni gruppo conta gli angoli che sono al loro posto (ruotati o no). Se lo sono tutti e quattro, o nessuno, il gruppo è pronto. Se lo è uno solo, gira una volta l'angolo esattamente opposto nel rompicapo, in un senso o nell'altro: tutti e quattro tornano a posto. I passi seguenti conservano quest'ordine; senza, l'ultimo può non finire mai.",
  'masterskewb.places.clock': "In senso orario",
  'masterskewb.places.clock.text': "Nel suo gruppo solo l'angolo basso-dietro-sinistra è al suo posto; gira l'angolo opposto: `UFR`.",
  'masterskewb.places.anti': "Dall'altra parte",
  'masterskewb.places.anti.text': "Lo stesso, dall'altra parte: `UFR'`.",
  'masterskewb.edges.title': "2. Gli spigoli",
  'masterskewb.edges.text': "Obiettivo: i dodici spigoli al loro posto, colori sulle facce giuste. Il posto degli spigoli è facile da vedere; gli altri pezzi vengono dopo. Una coppia di angoli girata avanti e indietro una volta sposta spigoli.",
  'masterskewb.edges.one': "Una volta",
  'masterskewb.edges.one.text': "Gli spigoli sono stati mescolati da una coppia di angoli: `UFR UBR UFR' UBR'` li riporta.",
  'masterskewb.edges.two': "Due volte",
  'masterskewb.edges.two.text': "La stessa coppia due volte: `(UFR UBR UFR' UBR')x2`.",
  'masterskewb.intro.edges': "Spigoli",
  'masterskewb.intro.centres': "Centri",
  'masterskewb.centres.title': "3. I centri",
  'rex.notation.title': "Come si scrivono le mosse",
  'rex.notation.text': "Una mossa prende il nome del suo angolo: `UFR` alto-fronte-destra, `UBR` alto-dietro-destra, `DFL` basso-fronte-sinistra. Girano tutti e otto gli angoli. Una mossa porta i pezzi attorno all'angolo di un terzo di giro, in senso orario guardando l'angolo; un ' dall'altra parte. «(…)x2» gioca due volte ciò che è tra parentesi. Premi ogni mossa qui sotto per vederla.",
  'move.rex.UFR': "`UFR`: i pezzi attorno all'angolo alto-fronte-destra girano, in senso orario visti dall'angolo.",
  'move.rex.UFRi': "`UFR'`: gli stessi pezzi dall'altra parte.",
  'move.rex.UBR': "`UBR`: attorno all'angolo alto-dietro-destra.",
  'move.rex.DFL': "`DFL`: attorno all'angolo basso-fronte-sinistra.",
  'rex.edges.title': "1. Gli spigoli",
  'rex.edges.text': "Obiettivo: i dodici spigoli al loro posto, colori sulle facce giuste. Gli spigoli hanno due colori, quindi sono i più facili da sistemare; gli altri pezzi vengono dopo. Una coppia di angoli girata avanti e indietro una volta sposta spigoli.",
  'rex.edges.one': "Una volta",
  'rex.edges.one.text': "Gli spigoli sono stati mescolati da una coppia di angoli: `UFR UBR UFR' UBR'` li riporta.",
  'rex.edges.two': "Due volte",
  'rex.edges.two.text': "La stessa coppia due volte: `(UFR UBR UFR' UBR')x2`.",
  'rex.intro.edges': "Spigoli",
  'rex.intro.centres': "Centri",
  'rex.centres.title': "2. I centri",
  'masterskewb.method': "Gruppi di angoli, spigoli, centri, ali, angoli",
  'masterskewb.intro.title': "I pezzi del Master Skewb",
  'masterskewb.intro.text': "Il Master Skewb gira attorno ai suoi otto angoli come uno Skewb, ma ogni faccia è tagliata in più pezzi: otto angoli (tre colori), dodici spigoli (due colori), un centro in mezzo a ogni faccia e quattro ali attorno (un colore). Nessuna mossa lascia stare il resto, quindi i pezzi si risolvono tipo per tipo, con mosse che lasciano i tipi già fatti come erano.",
  'masterskewb.intro.corners': "Angoli",
  'masterskewb.intro.wings': "Ali",
  'masterskewb.centres.text': "Obiettivo: anche i sei centri al loro posto, spigoli tenuti. Una coppia di angoli girata avanti e indietro tre volte riporta gli spigoli e sposta centri e ali.",
  'masterskewb.centres.three': "Tre volte",
  'masterskewb.centres.three.text': "La coppia tre volte, gli spigoli restano: `(UFR UBR UFR' UBR')x3`.",
  'masterskewb.centres.far': "Con angoli lontani",
  'masterskewb.centres.far.text': "Due angoli che non si toccano, due volte: `(UFR DFL UFR' DFL')x2`; gli spigoli restano.",
  'masterskewb.wings.title': "4. Le ali",
  'masterskewb.wings.text': "Obiettivo: anche le ventiquattro ali al loro posto, spigoli e centri tenuti. Una coppia giocata contro un'altra sposta solo ali e angoli; gli angoli per ultimi.",
  'masterskewb.wings.right': "In un senso",
  'masterskewb.wings.right.text': "Le ali girano: `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'masterskewb.wings.left': "Dall'altra parte",
  'masterskewb.wings.left.text': "Dall'altra parte: `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  'masterskewb.corners.title': "5. Gli angoli",
  'masterskewb.corners.text': "Obiettivo: tutto il rompicapo. Lo stesso gioco contro una coppia, con l'ultima mossa su un angolo lontano, sposta solo angoli. Di solito servono da tre a cinque volte: tra l'una e l'altra tieni il rompicapo con un altro angolo davanti e prova una delle due sequenze.",
  'masterskewb.corners.right': "In un senso",
  'masterskewb.corners.right.text': "Quattro angoli si scambiano di posto a due a due: `UFR DFL' UFR' DFL UBL DFL' UFR DFL UFR' UBL'`.",
  'masterskewb.corners.left': "Dall'altra parte",
  'masterskewb.corners.left.text': "Dall'altra parte: `UFR DFL' UFR' DFL UBL' DFL' UFR DFL UFR' UBL`.",
  'rex.method': "Spigoli, centri, petali",
  'rex.intro.title': "I pezzi del Rex Cube",
  'rex.intro.text': "Il Rex Cube gira attorno ai suoi otto angoli; i suoi tagli non sono piani ma disegnano archi sulle facce. Ha quarantadue pezzi: un centro in mezzo a ogni faccia, quattro petali attorno (un colore) e dodici spigoli (due colori). Un angolo non ha un pezzo suo; una mossa porta i tre centri, nove petali e tre spigoli attorno all'angolo. I pezzi si risolvono tipo per tipo.",
  'rex.intro.petals': "Petali",
  'rex.centres.text': "Obiettivo: anche i sei centri al loro posto, spigoli tenuti. Due angoli girati avanti e indietro due volte lasciano gli spigoli e spostano centri e petali.",
  'rex.centres.far': "Con angoli lontani",
  'rex.centres.far.text': "Due angoli che non si toccano, due volte: `(UFR DFL UFR' DFL')x2`; gli spigoli restano.",
  'rex.centres.other': "Un'altra coppia",
  'rex.centres.other.text': "Alto-fronte-destra e alto-dietro-sinistra due volte: `(UFR UBL UFR' UBL')x2`.",
  'rex.petals.title': "3. I petali",
  'rex.petals.text': "Obiettivo: tutto il rompicapo. Una coppia giocata contro un'altra sposta solo petali.",
  'rex.petals.right': "In un senso",
  'rex.petals.right.text': "I petali girano: `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'rex.petals.left': "Dall'altra parte",
  'rex.petals.left.text': "Dall'altra parte: `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  // ---------- Bicube ----------
  'bicube.method': "Solo le facce che possono girare, passo dopo passo all'indietro",
  'bicube.intro.title': "I pezzi del Bicube",
  'bicube.intro.text': "Il Bicube è un 3x3 i cui pezzi sono incollati in blocchi: sette angoli ciascuno con uno spigolo, quattro spigoli ciascuno con un centro e uno spigolo con due centri. L'unico pezzo libero è un angolo. Una faccia gira solo quando nessun blocco attraversa il suo taglio, quindi in ogni posizione girano solo poche facce.",
  'bicube.intro.blocks': "Blocchi",
  'bicube.intro.free': "L'angolo libero",
  'bicube.notation.title': "Come si scrivono le mosse",
  'bicube.notation.text': "Le mosse si scrivono come su un 3x3: `U` sopra, `R` destra, `F` davanti, «D» sotto, «L» sinistra, «B» dietro; «'» al contrario, «2» mezzo giro. Sul cubo risolto girano solo sopra, destra e davanti; le altre sono bloccate perché un blocco attraversa il loro taglio.",
  'move.bicube.U': "`U`: lo strato superiore, in senso orario visto dall'alto.",
  'move.bicube.Ui': "`U'`: lo strato superiore al contrario.",
  'move.bicube.R': "`R`: lo strato destro, in senso orario visto da destra.",
  'move.bicube.F': "`F`: lo strato frontale, in senso orario visto di fronte.",
  'bicube.solve.title': "1. Il cubo intero",
  'bicube.solve.text': "Obiettivo: il cubo intero. A causa dei blocchi, gli algoritmi brevi non si possono fare nella maggior parte delle posizioni; l'app trova la strada più breve tra le facce che girano in ogni momento. Disfare a mano mescolamenti brevi insegna quale faccia si apre e quando.",
  'bicube.solve.two': "Due mosse",
  'bicube.solve.two.text': "Mescolato con due mosse: `R U` lo riporta.",
  'bicube.solve.three': "Tre mosse",
  'bicube.solve.three.text': "Mescolato con tre mosse: «R F' U'» lo riporta; dopo ogni mossa, guardare quali facce si sono aperte.",
};
