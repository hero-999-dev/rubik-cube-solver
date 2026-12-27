// Le lezioni in italiano (chiavi: core/lessons/index.js; formato: core/lessons/words.js).
export default {
  'cube3.method': 'Strato per strato (metodo per principianti)',
  'cube2.method': 'Strato per strato: lo strato bianco, poi gli angoli gialli',

  'cube3.intro.title': 'I pezzi del cubo',
  'cube3.intro.text': `Un 3x3 ha tre tipi di pezzi. Scegline uno qui sotto e guarda le mosse: i pezzi di quel tipo restano colorati, gli altri sono grigi.

- Centri (6): un colore ciascuno. Ruotano su se stessi ma non lasciano mai il loro posto, quindi il centro dice il colore di tutta la sua faccia: la faccia con il centro rosso sarà rossa.
- Spigoli (12): due colori, tra due centri.
- Angoli (8): tre colori, negli angoli.

Colori opposti: bianco e giallo, verde e blu, rosso e arancione. Risolviamo il cubo strato per strato: prima lo strato bianco (una croce, poi gli angoli), poi lo strato centrale, infine quello giallo in quattro brevi passi. Ogni passo mostra i suoi casi: scegline uno, guardalo e poi fai lo stesso sul tuo cubo.`,
  'cube3.intro.centres': 'Centri',
  'cube3.intro.edges': 'Spigoli',
  'cube3.intro.corners': 'Angoli',

  'cube3.notation.title': 'Come si scrivono le mosse',
  'cube3.notation.text': `Tieni il cubo con una faccia verso di te: è la faccia frontale. Una lettera ruota una faccia esterna di un quarto di giro in senso orario, come la vedi guardando quella faccia di fronte.

- \`R\` destra, \`L\` sinistra, \`U\` sopra, \`D\` sotto, \`F\` fronte, \`B\` retro.
- Un ' dopo la lettera (si dice "primo") ruota in senso antiorario: \`R'\`. Un 2 indica mezzo giro: \`R2\`.
- x, y e z ruotano tutto il cubo nello stesso verso di \`R\`, \`U\` e \`F\`; \`M\` ruota lo strato di mezzo tra \`L\` e \`R\` nello stesso verso di \`L\`.

Premi ogni mossa qui sotto per vederla. Un trucco: con \`R\` la colonna frontale della faccia destra sale, con \`R'\` scende.`,
  'cube2.notation.title': 'Come si scrivono le mosse',
  'cube2.notation.text': `Tieni il cubo con una faccia verso di te: è la faccia frontale. Una lettera ruota una faccia (metà del cubo) di un quarto di giro in senso orario, come la vedi guardando quella faccia di fronte.

- \`R\` destra, \`L\` sinistra, \`U\` sopra, \`D\` sotto, \`F\` fronte, \`B\` retro.
- Un ' dopo la lettera (si dice "primo") ruota in senso antiorario: \`R'\`. Un 2 indica mezzo giro: \`R2\`.
- x, y e z ruotano tutto il cubo nello stesso verso di \`R\`, \`U\` e \`F\`.

Premi ogni mossa qui sotto per vederla.`,
  'move.R': '`R`: la faccia destra di un quarto di giro in senso orario (vista da destra). La colonna frontale della faccia destra sale.',
  'move.Ri': "`R'` (R primo): la faccia destra in senso antiorario; la colonna frontale scende. `R` e poi `R'` riportano il cubo com'era.",
  'move.R2': '`R2`: la faccia destra di mezzo giro. Il verso non conta.',
  'move.L': '`L`: la faccia sinistra in senso orario vista da sinistra; la sua colonna frontale scende.',
  'move.U': '`U`: la faccia superiore in senso orario vista dall’alto: la fila frontale va a sinistra.',
  'move.D': '`D`: la faccia inferiore in senso orario vista dal basso: la fila frontale va a destra.',
  'move.F': '`F`: la faccia frontale in senso orario, così come la vedi.',
  'move.B': '`B`: la faccia posteriore in senso orario vista da dietro; vista da davanti sembra in senso antiorario.',

  'cube3.cross.title': '1. La croce bianca',
  'cube3.cross.text': `Obiettivo: i quattro spigoli bianchi in alto intorno al centro bianco, ognuno con l'altro colore uguale al centro del suo lato. In alto si vede una croce bianca e su ogni lato una piccola T.

Tieni il cubo con il bianco in alto. Trova uno spigolo bianco (bianco e un altro colore). L'altro colore dice dove va: sopra il centro di quel colore. Portalo sotto il suo posto o accanto girando lo strato inferiore o un lato, poi usa il caso adatto. I pezzi che ancora non contano sono grigi.

Molti fanno la croce a intuito; i casi aiutano quando non sai come sistemare un pezzo. Gira la faccia superiore solo se poi la riporti indietro, altrimenti gli spigoli già inseriti si spostano.`,
  'cube3.cross.down': 'In basso, bianco sotto',
  'cube3.cross.down.text': 'Gira `D` finché lo spigolo è sotto il suo posto (il suo colore sotto il suo centro), poi `F2`.',
  'cube3.cross.side': 'In mezzo, bianco di lato',
  'cube3.cross.side.text': "Lo spigolo è tra il fronte e la destra, bianco verso destra: `F'` lo solleva al suo posto.",
  'cube3.cross.front': 'In mezzo, bianco davanti',
  'cube3.cross.front.text': "Lo spigolo è tra il fronte e la destra, bianco verso di te: `U'` porta il posto vuoto sopra di esso, `R` inserisce lo spigolo, `U` riporta indietro la faccia superiore.",
  'cube3.cross.out': 'In basso, bianco verso l’esterno',
  'cube3.cross.out.text': "Sotto il suo posto, bianco verso di te: `F'` lo porta nello strato centrale, bianco sempre davanti; poi come prima, `U' R U`.",
  'cube3.cross.flip': 'In alto, capovolto',
  'cube3.cross.flip.text': "Al suo posto ma con il bianco davanti: `F` lo porta giù nello strato centrale, poi `U' R U` lo rimette nel verso giusto.",

  'cube3.corners.title': '2. Gli angoli bianchi',
  'cube3.corners.text': `Obiettivo: tutta la faccia bianca e, su ogni lato, una fila superiore completa del colore del centro di quel lato.

Tieni il bianco in alto. Trova un angolo bianco nello strato inferiore. I suoi altri due colori dicono dove va: tra i centri di quei due colori. Gira \`D\` finché l'angolo è proprio sotto il suo posto e tieni il cubo in modo che quel posto sia davanti a destra in alto. Poi ripeti \`R' D' R D\` finché l'angolo entra al suo posto con il bianco in alto: una, tre o cinque volte, a seconda di dove guarda il suo bianco.

Un angolo bianco in alto nel posto sbagliato o ruotato: mettilo davanti a destra e fai una volta \`R' D' R D\`; scende, e poi continui come sopra.`,
  'cube3.corners.right': 'Bianco a destra',
  'cube3.corners.right.text': "Sotto il suo posto, bianco verso destra: `R' D' R D` una volta.",
  'cube3.corners.down': 'Bianco sotto',
  'cube3.corners.down.text': "Sotto il suo posto, bianco verso il basso: `R' D' R D` tre volte.",
  'cube3.corners.front': 'Bianco davanti',
  'cube3.corners.front.text': "Sotto il suo posto, bianco verso di te: `R' D' R D` cinque volte.",
  'cube3.corners.stuck': 'Al suo posto, ruotato',
  'cube3.corners.stuck.text': "Al suo posto ma con il bianco non in alto: `R' D' R D` finché è giusto; qui quattro volte.",

  'cube3.middle.title': '3. Lo strato centrale',
  'cube3.middle.text': `Obiettivo: i primi due strati completi, con i quattro spigoli dello strato centrale al loro posto.

Capovolgi il cubo: giallo in alto, bianco in basso. Resta così fino alla fine. Trova in alto uno spigolo senza giallo. Gira \`U\` finché il suo colore frontale coincide con il centro frontale: il fronte mostra una linea verticale di un solo colore. Il colore superiore dello spigolo dice dove va:

- a destra (colore superiore = centro di destra): \`U R U' R' U' F' U F\`
- a sinistra (colore superiore = centro di sinistra): \`U' L' U L U F U' F'\`

Uno spigolo già nello strato centrale ma nel posto sbagliato o capovolto: metti al suo posto uno spigolo qualsiasi dello strato superiore con uno dei due algoritmi; così sale e lo inserisci di nuovo.`,
  'cube3.middle.right': 'Va a destra',
  'cube3.middle.right.text': "Il colore frontale coincide, quello superiore è del centro di destra: `U R U' R' U' F' U F`.",
  'cube3.middle.left': 'Va a sinistra',
  'cube3.middle.left.text': "Il colore frontale coincide, quello superiore è del centro di sinistra: `U' L' U L U F U' F'`.",
  'cube3.middle.stuck': 'Al suo posto, capovolto',
  'cube3.middle.stuck.text': "Al suo posto ma capovolto: una volta l'algoritmo per destra lo porta su, `U2` lo riallinea e l'algoritmo per destra lo inserisce nel verso giusto.",

  'cube3.ycross.title': '4. La croce gialla',
  'cube3.ycross.text': `Obiettivo: una croce gialla in alto. Ora conta solo la faccia superiore; i lati possono ancora non coincidere.

Guarda il giallo in alto, senza contare gli angoli. Vedi un punto, una L (due spigoli vicini), una linea o già la croce. Un solo algoritmo fa tutto: \`F R U R' U' F'\`.

- Linea: tienila da sinistra a destra e fai l'algoritmo una volta.
- L: tienila dietro e a sinistra, fai l'algoritmo; viene una linea, rifallo.
- Punto: fallo una volta per avere una L, gira \`U\` così che la L sia dietro e a sinistra, e continua.`,
  'cube3.ycross.line': 'Una linea',
  'cube3.ycross.line.text': "La linea va da sinistra a destra: `F R U R' U' F'` una volta.",
  'cube3.ycross.l': 'Una L',
  'cube3.ycross.l.text': "La L è dietro e a sinistra: l'algoritmo due volte (la prima volta ottieni una linea).",
  'cube3.ycross.dot': 'Un punto',
  'cube3.ycross.dot.text': "L'algoritmo una volta dà una L, `U2` la porta dietro a sinistra, poi altre due volte.",

  'cube3.yedges.title': '5. Gli spigoli gialli',
  'cube3.yedges.text': `Obiettivo: il colore laterale di ogni spigolo giallo coincide con il centro del suo lato.

Gira \`U\` finché almeno due spigoli coincidono con i loro centri (se lo fanno tutti e quattro, vai avanti).

- Due vicini: tienili dietro e a destra, fai \`R U R' U R U2 R'\`, poi \`U\`.
- Due opposti: tienili a sinistra e a destra, fai l'algoritmo una volta, poi \`U'\`, poi di nuovo l'algoritmo.`,
  'cube3.yedges.adjacent': 'Due vicini',
  'cube3.yedges.adjacent.text': "Coincidono lo spigolo dietro e quello a destra: `R U R' U R U2 R'` e poi `U`.",
  'cube3.yedges.opposite': 'Due opposti',
  'cube3.yedges.opposite.text': "Coincidono lo spigolo a sinistra e quello a destra: l'algoritmo, `U'`, di nuovo l'algoritmo.",

  'cube3.placed.title': '6. Gli angoli gialli al loro posto',
  'cube3.placed.text': `Obiettivo: ogni angolo giallo al suo posto, tra i tre centri dei suoi colori, anche se è ancora ruotato.

Un angolo è al suo posto quando i suoi tre colori sono quelli dei tre centri intorno; come è ruotato per ora non conta. Trova un angolo così, tieni il cubo in modo che sia davanti a destra in alto, e fai \`U R U' L' U R' U' L\`. Gli altri tre angoli girano tra loro; se non sono ancora al loro posto, rifallo.

Nessun angolo al suo posto: fai l'algoritmo una volta da un lato qualsiasi, poi guarda di nuovo.`,
  'cube3.placed.one': 'Uno al suo posto',
  'cube3.placed.one.text': "L'angolo davanti a destra è al suo posto: `U R U' L' U R' U' L` una volta.",
  'cube3.placed.twice': 'Due volte',
  'cube3.placed.twice.text': "Gli angoli girano nell'altro verso: l'algoritmo due volte.",
  'cube3.placed.none': 'Nessuno al suo posto',
  'cube3.placed.none.text': "L'algoritmo una volta mette un angolo al suo posto; `y` ruota tutto il cubo per portarlo davanti a destra; poi di nuovo l'algoritmo.",

  'cube3.turned.title': '7. Orientare gli angoli gialli',
  'cube3.turned.text': `Obiettivo: il cubo risolto.

Tieni il cubo con un angolo non risolto davanti a destra in alto, e da ora gira solo lo strato superiore, mai tutto il cubo. Ripeti \`R' D' R D\` finché il giallo di quell'angolo è in alto: due volte se il suo giallo guarda a destra, quattro se guarda verso di te. La parte sotto ora sembra in disordine; è normale. Gira \`U\` per portare il prossimo angolo non risolto davanti a destra e ripeti. Quando tutto il giallo è in alto, la parte sotto torna a posto: gira \`U\` finché i lati coincidono.`,
  'cube3.turned.two': 'Due angoli',
  'cube3.turned.two.text': "Giallo a destra: `R' D' R D` due volte; `U`; giallo davanti: quattro volte; `U'` per finire.",
  'cube3.turned.three': 'Tre angoli',
  'cube3.turned.three.text': 'Ognuno due volte, con una `U` tra uno e l’altro; `U2` alla fine allinea lo strato superiore.',

  'cube3.centres.title': '8. Orientare i centri',
  'cube3.centres.text': `Obiettivo: ogni centro nel verso giusto e il puzzle risolto.

Su questo puzzle si vede come è ruotato un centro, e i passi per strati non ne tengono conto. Tieni il giallo in alto.

- Il centro superiore girato di mezzo giro: \`(R U R' U)\` cinque volte.
- Il centro superiore girato di un quarto di giro in un verso e quello frontale di un quarto nell'altro: \`(M' U M U')\` cinque volte. \`M\` è lo strato di mezzo tra \`L\` e \`R\`.
- Un centro altrove: ruota tutto il cubo (x, y o z) per portarlo in alto o davanti, fai l'algoritmo e riporta il cubo com'era.
- Due centri girati di un quarto di giro nello stesso verso: il secondo algoritmo ne sistema uno e gira l'altro di mezzo giro; poi il primo.`,
  'cube3.centres.half': 'Sopra, mezzo giro',
  'cube3.centres.half.text': "Il centro superiore è capovolto: `(R U R' U)` cinque volte.",
  'cube3.centres.two': 'Sopra e fronte, un quarto ciascuno',
  'cube3.centres.two.text': "Il centro superiore girato di un quarto di giro in senso orario, quello frontale di un quarto in senso antiorario: `(M' U M U')` cinque volte.",
  'cube3.centres.side': 'Fronte, mezzo giro',
  'cube3.centres.side.text': "`x` porta il centro frontale in alto, `(R U R' U)` cinque volte lo ruota, `x'` rimette il cubo.",

  'cube2.intro.title': 'I pezzi del 2x2',
  'cube2.intro.text': `Il 2x2 ha solo otto angoli, di tre colori ciascuno, e nessun centro. Nient'altro dice dove va un colore: una volta fatto lo strato bianco, è lui a guidare il resto. I colori opposti sono quelli del 3x3: bianco e giallo, verde e blu, rosso e arancione.

Il metodo ha tre passi: lo strato bianco (come gli angoli bianchi del 3x3), poi gli angoli gialli al loro posto, poi orientati. Due brevi algoritmi fanno tutto.`,
  'cube2.intro.corners': 'Angoli',
  'cube2.layer.title': '1. Lo strato bianco',
  'cube2.layer.text': `Obiettivo: tutta la faccia bianca e, su ogni lato, i due adesivi in alto dello stesso colore.

Tieni il bianco in alto. Il primo angolo bianco può andare ovunque in alto: è il riferimento. Ogni angolo successivo va dove i suoi altri due colori coincidono con quelli dei vicini in alto. Gira \`D\` finché l'angolo è sotto il suo posto, tieni quel posto davanti a destra in alto, e ripeti \`R' D' R D\`: una, tre o cinque volte, a seconda di dove guarda il suo bianco.`,
  'cube2.placed.title': '2. Gli angoli gialli al loro posto',
  'cube2.placed.text': `Obiettivo: ogni angolo giallo al suo posto.

Capovolgi il cubo: giallo in alto. Il 2x2 non ha centri, quindi lo dice lo strato bianco sotto: un angolo è al suo posto quando i suoi due colori laterali coincidono con quelli sotto. Gira \`U\` finché esattamente un angolo è al suo posto, tienilo davanti a destra in alto, e fai \`U R U' L' U R' U' L\`, una o due volte.

Se nessuna rotazione di \`U\` ne dà esattamente uno (due al loro posto in diagonale, o nessuno), fai l'algoritmo una volta e guarda di nuovo.`,
  'cube2.placed.none': 'Due in diagonale',
  'cube2.placed.none.text': "Nessuna rotazione dello strato superiore ne dà uno solo: l'algoritmo una volta, `U'` perché un angolo sia al suo posto davanti a destra, poi di nuovo l'algoritmo.",
  'cube2.turned.title': '3. Orientare gli angoli gialli',
  'cube2.turned.text': `Obiettivo: il cubo risolto.

Tieni il cubo con un angolo non risolto davanti a destra in alto, e da ora gira solo lo strato superiore, mai tutto il cubo. Ripeti \`R' D' R D\` finché il giallo di quell'angolo è in alto: due volte se il suo giallo guarda a destra, quattro se guarda verso di te. La parte sotto ora sembra in disordine; è normale. Gira \`U\` per portare il prossimo angolo non risolto davanti a destra e ripeti. Quando tutto il giallo è in alto, gira \`U\` finché i lati coincidono.`,

  'mirror.intro.title': 'Il Mirror Cube',
  'mirror.intro.text': `I pezzi del Mirror Cube hanno tutti lo stesso colore: differiscono per la grandezza. Dentro è un 3x3, quindi il metodo del 3x3 lo risolve. Come leggerlo:

- Centri: i sei pezzi in mezzo alle facce. Ognuno ha il suo spessore e non lascia mai il suo posto.
- Uno spigolo o un angolo va dove i suoi lati sono a filo con quelli dei vicini, così che le facce diventino piatte.
- Nei passi, "bianco" è la faccia da cui inizi (per esempio quella con il centro più sottile) e "giallo" quella opposta; "coincide con il suo centro" vuol dire che il suo lato è alla stessa altezza del centro accanto.

Risolto, torna un cubo con le facce piatte. Il 3D mostra ogni passo sul Mirror Cube.`,
  'void.intro.title': 'Il Void Cube',
  'void.intro.text': `Il Void Cube non ha centri: il mezzo di ogni faccia è un buco. Ruota come un 3x3, quindi i passi del 3x3 lo risolvono, ma i colori delle facce li danno i pezzi stessi: ogni angolo mostra quali tre colori si incontrano, quindi gli angoli fissano il posto di ogni colore. Fai lo strato bianco seguendo gli angoli: uno spigolo bianco va tra i due angoli bianchi che hanno il suo altro colore.

Ha una sorpresa, la parità: i centri nascosti ruotano con gli strati di mezzo e alla fine può darsi che due pezzi vadano scambiati, cosa che su un cubo con i centri non succede mai. L'ultimo passo mostra il rimedio.`,
  'void.parity.title': '8. La parità del Void Cube',
  'void.parity.text': `Obiettivo: un ultimo strato che un cubo normale può avere.

La parità si vede in uno di due modi: al passo 6 esattamente due angoli vanno scambiati e l'algoritmo non li mette mai a posto, oppure tutto è risolto tranne due spigoli gialli da scambiare.

Con il giallo in alto fai \`U M' U M' U2 M' U M' U M' U' M' U' M'\` (\`M'\` ruota lo strato di mezzo nello stesso verso di \`R\`). L'algoritmo scambia gli spigoli gialli davanti e a sinistra e non tocca nient'altro. Se andavano scambiati due angoli, rifai il passo 5 (spigoli gialli): ora il passo 6 mette a posto gli angoli.`,
  'void.parity.swap': 'Due spigoli da scambiare',
  'void.parity.swap.text': "Tutto risolto tranne gli spigoli gialli davanti e a sinistra: l'algoritmo di parità li scambia.",
  'super.intro.title': 'Il Super Cube',
  'super.intro.text': `Un Super Cube è un 3x3 con un segno sui centri (una freccia o un'immagine), quindi un centro può essere ruotato anche se il suo colore è giusto. Risolvilo con i passi del 3x3 così come sono; alla fine alcuni centri possono essere ruotati, e l'ultimo passo li sistema, due alla volta o uno di mezzo giro.`,
  'fisher.intro.title': 'Il Fisher Cube',
  'fisher.intro.text': `Il Fisher Cube è un 3x3 tagliato a 45 gradi: sopra e sotto ruotano come al solito, ma i pezzi hanno un altro aspetto.

- I centri laterali (ruotano solo su se stessi) sono i pezzi lunghi sui quattro spigoli verticali.
- Sopra e sotto, quello che sembra un angolo è uno spigolo del 3x3, e quello che sembra il mezzo di un lato è un angolo.

Guarda come si muovono i pezzi, non come appaiono, e segui i passi del 3x3: il 3D mostra ognuno sul Fisher Cube. Si vede come sono ruotati i suoi centri: il passo 8 li sistema.`,
  'ghost.intro.title': `Il Ghost Cube`,
  'ghost.intro.text': `Il Ghost Cube è un 3x3 di un solo colore: il cubo è ruotato e spostato rispetto al 3x3 che ha dentro, quindi non ci sono due pezzi uguali. Risolto, è un cubo liscio.

- A cubo intero, i tagli degli strati sopra e sotto non sono allineati a quelli dello strato di mezzo: prima questi due vanno ruotati un po', così gli altri possono ruotare. Il 3D lo fa da solo alla prima mossa e mostra di nuovo il cubo intero quando è risolto.
- Non ci sono colori: la forma di un pezzo dice dove va.

Guarda come si muovono i pezzi, non come appaiono, e segui i passi del 3x3: il 3D mostra ognuno sul Ghost Cube. Si vede come sono ruotati i centri laterali: il passo 8 sistema i centri.`,
  'windmill.intro.title': `Il Windmill Cube`,
  'windmill.intro.text': `Il Windmill Cube è un 3x3 con i tagli ruotati fino a uscire dai quattro spigoli verticali: gli strati ruotano come al solito, ma i pezzi hanno un altro aspetto.

- Sopra e sotto, il triangolo è un angolo del 3x3; mostra due colori, non tre.
- I pezzi dello strato di mezzo mostrano un solo colore: il triangolo è uno spigolo del 3x3, quello a quattro lati un centro laterale (ruota solo su se stesso).

Guarda come si muovono i pezzi, non come appaiono, e segui i passi del 3x3: il 3D mostra ognuno sul Windmill Cube. Si vede come sono ruotati i suoi centri: il passo 8 li sistema.`,
  'fisher4.intro.title': `Il Fisher 4x4`,
  'fisher4.intro.text': `Il Fisher 4x4 è un 4x4 tagliato a 45 gradi: ogni strato ruota come su un 4x4, ma i pezzi hanno altre forme.

Si risolve come un 4x4 (centri, poi spigoli, poi come un 3x3), con un passo in più: qui ogni pezzo centrale ha un suo posto, che la sua forma mostra. Scegli qui sotto un tipo di pezzo e guarda le mosse.`,
  'fisher4.centres.title': `Ultimo passo: i centri al loro posto`,
  'fisher4.centres.text': `Obiettivo: ogni pezzo centrale al suo posto, il puzzle risolto.

I passi precedenti mettono i centri solo per colore. Uno scambio a tre sposta tre pezzi centrali e nient'altro: \`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\`.

- Ruota prima tutto il puzzle (x, y o z) o lo strato in alto, così che i pezzi da spostare siano tra i tre che scambia; fai lo scambio, poi annulla le prime mosse.
- Ripeti finché ogni pezzo centrale sta dove la sua forma combacia.`,
  'fisher4.centres.three': `Tre centri`,
  'fisher4.centres.three.text': `\`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\` scambia tre pezzi centrali.`,
  'axis.intro.title': 'L’Axis Cube',
  'axis.intro.text': `L'Axis Cube è un 3x3 tagliato di sbieco: cambia forma quando lo ruoti e ogni pezzo ha una forma tutta sua. Trova prima i centri: i pezzi che, girando una faccia, ruotano solo su se stessi. Uno spigolo o un angolo va dove i suoi colori e la sua forma continuano quelli dei vicini, così che le facce diventino piatte.

Segui i passi del 3x3; il 3D li mostra sull'Axis Cube. Si vede come sono ruotati i suoi centri: il passo 8 li sistema.`,
  'morphix.intro.title': 'Il Mastermorphix',
  'morphix.intro.text': `Il Mastermorphix è un 3x3 dentro una piramide a quattro colori.

- Le punte e i triangoli in mezzo alle facce sono gli angoli del 3x3.
- I pezzi a metà di ogni spigolo della piramide sono i suoi centri: ruotano solo su se stessi.
- Il resto sono i suoi spigoli.

I nomi dei colori nei passi sono quelli di un cubo: qui guarda i pezzi, che si muovono proprio come su un 3x3; il 3D mostra ogni passo sul Mastermorphix. Un triangolo non mostra come è ruotato; un centro sì, e il passo 8 sistema i centri. Nel 3D ogni triangolo e ogni centro porta una piccola freccia scura che ruota con lui, così vedi com'è orientato. Sul puzzle vero l'orientamento di un triangolo non si vede, quindi non devi preoccupartene.`,
  'octa.intro.title': 'L’ottaedro',
  'octa.intro.text': `Questo ottaedro è un 3x3 dentro un solido a otto facce, un colore per faccia.

- I triangoli in mezzo alle facce sono gli angoli del 3x3 (un colore ciascuno).
- Le sei punte sono i suoi centri (quattro colori ciascuna); ruotano solo su se stesse.
- I pezzi sugli spigoli del solido sono i suoi spigoli (due colori).

Guarda i pezzi, che si muovono proprio come su un 3x3; il 3D mostra ogni passo sull'ottaedro. Si vede come sono ruotate le punte: il passo 8 le sistema. Nel 3D ogni triangolo e ogni punta porta una piccola freccia scura che ruota con il pezzo. Sul puzzle vero si vede solo l'orientamento delle punte; di quello dei triangoli non devi preoccuparti.`,
  'barrel.intro.title': 'La botte',
  'barrel.intro.text': `La botte è un 3x3 con i quattro spigoli verticali tagliati; ogni taglio ha un colore suo. Leggila come un 3x3 secondo i sei colori principali: i colori in più mostrano solo a quale spigolo verticale appartiene un pezzo. I suoi centri sono quadrati, quindi non si vede come sono ruotati, e i passi del 3x3 la risolvono del tutto. Il 3D mostra ogni passo sulla botte.`,
  'pyramorphix.intro.title': 'Il Pyramorphix',
  'pyramorphix.intro.text': `Il Pyramorphix è un 2x2 dentro una piramide a quattro colori. Le sue quattro punte e i quattro pezzi in mezzo alle facce sono gli otto angoli del 2x2. Guarda i pezzi, che si muovono proprio come su un 2x2, e segui i passi del 2x2; il 3D mostra ognuno sul Pyramorphix. Nel 3D i pezzi in mezzo alle facce portano una piccola freccia scura che ruota con loro, così ne vedi l'orientamento; sul puzzle vero non si vede, quindi guarda le punte.`,
  'mirror2.intro.title': 'Il Mirror Cube 2x2',
  'mirror2.intro.text': `Il Mirror Cube 2x2 è un 2x2 i cui pezzi differiscono per la grandezza, non per il colore. Un angolo va dove i suoi lati sono a filo con quelli dei vicini. Nei passi, "bianco" è lo strato che fai per primo e "giallo" quello opposto. Segui i passi del 2x2: il 3D li mostra sul Mirror Cube.`,
  'mirrorbig.intro.title': 'Il Mirror Cube {size}',
  'mirrorbig.intro.text': `Il Mirror Cube {size} è un {size} i cui pezzi differiscono per la grandezza, non per il colore. Un pezzo va dove i suoi lati sono a filo con quelli dei vicini. Nei passi, un "colore" è la faccia a cui il pezzo appartiene: i pezzi di una stessa faccia hanno lo stesso spessore. Segui i passi del {size}: il 3D li mostra sul Mirror Cube.`,
  'dodeca2.intro.title': 'Il Dodecaedro 2x2',
  'dodeca2.intro.text': `Il Dodecaedro 2x2 è un 2x2 dentro un solido con dodici facce e dodici colori. I suoi otto pezzi sono gli angoli del 2x2; ognuno mostra metà di tre facce. Guarda i pezzi, che si muovono proprio come su un 2x2, e segui i passi del 2x2; il 3D mostra ognuno sul Dodecaedro. Nei passi, "bianco" è lo strato che fai per primo e "giallo" quello opposto.`,
  // Cubi grandi (4x4 … 15x15, big.js). {size} 5x5, {block} 3×3, {pieces} 3, {wide} la mossa larga fino a metà cubo.
  'big.method': 'Riduzione: centri, spigoli, poi come un 3x3',

  'big.intro.title': 'I pezzi di un {size}',
  'big.intro.text': `Un {size} ha gli stessi tre tipi di pezzi di un 3x3, solo in numero maggiore. Scegli un tipo qui sotto e guarda le mosse: quel tipo resta colorato, il resto è grigio.

- Centri: ogni faccia ha un blocco di {block} pezzi centrali. A differenza del 3x3, passano da una faccia all'altra.
- Spigoli: ognuno dei 12 spigoli è una fila di {pieces} pezzi di spigolo. Su un cubo risolto mostrano tutti gli stessi due colori.
- Angoli (8): tre colori, proprio come su un 3x3.

Il metodo si chiama metodo di riduzione. Prima rendi ogni centro di un solo colore, poi unisci i pezzi di spigolo in spigoli completi. Dopo, il cubo si comporta come un grande 3x3: lo risolvi con i passi del 3x3, girando solo le facce esterne.

Un cubo dispari (5x5, 7x7 …) ha su ogni faccia un pezzo in mezzo che dice il colore della faccia, come su un 3x3. Un cubo pari (4x4, 6x6 …) non ce l'ha, quindi scegli tu: i colori seguono lo stesso ordine del 3x3. Il bianco è opposto al giallo, il verde al blu, il rosso all'arancione, e con il bianco in alto e il verde davanti il rosso è a destra.`,

  'big.notation.title': 'Come si scrivono le mosse su un cubo grande',
  'big.notation.text': `Le lettere del 3x3 restano: \`R\` ruota la faccia destra di un quarto di giro in senso orario (vista da destra), \`R'\` in senso antiorario, \`R2\` di mezzo giro, e lo stesso vale per \`L\`, \`U\`, \`D\`, \`F\` e \`B\`. Un cubo grande ha anche strati interni, contati a partire dalla faccia:

- Un numero davanti indica solo quello strato: \`2R\` è il secondo strato da destra, \`3R\` il terzo.
- Una w (da wide, «largo») indica la faccia insieme agli strati sotto di essa: \`Rw\` sono i due strati di destra, \`3Rw\` i tre strati di destra.
- Un ' li ruota nell'altro verso, come con \`R'\`.

Uno strato interno ruota nello stesso verso della sua faccia: con \`2R\` la parte frontale del secondo strato sale. Premi ogni mossa qui sotto per vederla sul {size}.`,
  'move.Rw': '`Rw`: i due strati di destra insieme, in senso orario visti da destra.',
  'move.Rwi': "`Rw'`: i due strati di destra insieme, in senso antiorario.",
  'move.2R': '`2R`: solo il secondo strato da destra; la faccia destra resta ferma. La sua parte frontale sale, come con `R`.',
  'move.Uw': '`Uw`: i due strati superiori insieme, in senso orario visti dall’alto.',
  'move.2U': '`2U`: solo il secondo strato dall’alto. La sua parte frontale va a sinistra, come con `U`.',
  'move.3Rw': '`3Rw`: i tre strati di destra insieme.',
  'move.3R': '`3R`: solo il terzo strato da destra.',

  'big.c1.title': '1. Il centro bianco',
  'big.c1.text': `Obiettivo: tutto il blocco centrale di una faccia bianco ({block} pezzi). Tieni il cubo con quella faccia in alto.

Costruiscilo a barre. Una barra è una fila di pezzi centrali bianchi lunga quanto il lato del blocco. Raccogli pezzi bianchi in una colonna della faccia frontale: gira la faccia frontale e gli strati interni orizzontali (\`2U\`, \`2D\` …), che non toccano mai la faccia superiore. Per ora contano solo i pezzi centrali; gli altri sono grigi.

Per inserire una barra: la barra è in verticale in una colonna del centro frontale, e il buco in alto è la colonna speculare dall'altro lato. Lo strato interno (slice) solleva la barra (\`2R\`), \`U2\` la porta sopra il buco, e lo strato torna indietro (\`2R'\`). Il ritorno dello strato rimette al suo posto tutto il resto che lo strato aveva spostato, quindi i centri inferiore e posteriore non cambiano.

Viene scambiata l'intera colonna della faccia superiore, quindi riempila una colonna alla volta. Su un 4x4 una barra è di due pezzi; sui cubi più grandi è più lunga e lo strato è quello di quella colonna.`,
  'big.bar': 'Una barra in verticale',
  'big.bar.text': "La barra è in verticale nella colonna destra del centro frontale, il buco è la colonna sinistra del centro superiore: `2R` solleva la barra, `U2` la porta sopra il buco, `2R'` rimette a posto lo strato.",
  'big.bar.turn': 'Una barra in orizzontale',
  'big.bar.turn.text': "La barra è in orizzontale nella fila superiore del centro frontale: `F` la mette in verticale nella colonna destra, poi `2R U2 2R'`.",
  'big.bar.inner': 'Una barra più interna',
  'big.bar.inner.text': 'La barra è in verticale in una colonna più interna: la solleva lo strato di quella colonna, e il buco è la colonna speculare a sinistra. Le mosse sono le stesse, con quello strato.',

  'big.c2.title': '2. Il centro giallo',
  'big.c2.text': `Obiettivo: il centro giallo completo, sulla faccia opposta al bianco.

Capovolgi il cubo: giallo in alto, il centro bianco in basso. Costruisci barre gialle sul fronte e inseriscile esattamente come prima: lo strato su, \`U2\`, lo strato indietro. Queste mosse non cambiano mai il centro inferiore, quindi il bianco resta completo.

Raccogli i pezzi gialli sul fronte con \`F\` e gli strati interni orizzontali (\`2U\`, \`2D\` …): spostano solo i centri laterali. Non andare mai a prendere un pezzo con un solo strato verticale (\`2R\`, \`2L\` …) senza poi rimetterlo a posto: romperesti il centro bianco.`,

  'big.sides.title': '3. Il terzo e il quarto centro',
  'big.sides.text': `Obiettivo: due centri laterali completi, uno accanto all'altro nell'ordine giusto: con il bianco in alto e il verde davanti, il rosso è a destra.

Bianco in alto, giallo in basso. Ora le barre sono in orizzontale. Fai prima il verde: una barra verde nella fila superiore del centro frontale va in un centro laterale che ha il buco nella fila inferiore, come mostrano i casi. Poi tieni il cubo con il verde dietro e fai il rosso a sinistra: una barra rossa nella fila superiore del fronte, il buco nella fila inferiore del centro sinistro, e \`2U L2 2U'\`. Lo strato porta la barra a sinistra, \`L2\` la fa scendere nella fila del buco, lo strato torna indietro. I centri superiore, inferiore, posteriore e destro non cambiano.

Su un cubo pari controlla l'ordine prima di iniziare il rosso: con il bianco in alto e il verde dietro, il rosso va a sinistra.`,
  'big.row': 'Una barra orizzontale nella fila superiore',
  'big.row.text': 'La barra è in orizzontale nella fila superiore del centro frontale, il buco è la fila inferiore del lato dove va: lo strato porta la barra di là, il lato fa mezzo giro, lo strato torna indietro.',
  'big.row.turn': 'Una barra in verticale',
  'big.row.turn.text': 'La barra è in verticale nella colonna sinistra del centro frontale: `F` la mette in orizzontale nella fila superiore, poi come prima.',
  'big.row.inner': 'Una barra più interna',
  'big.row.inner.text': 'La barra è in orizzontale in una fila più in basso: la prende lo strato di quella fila, e il buco è la fila speculare vicino al fondo.',

  'big.last.title': '4. Gli ultimi due centri',
  'big.last.text': `Obiettivo: tutti e sei i centri completi.

Tieni il cubo con il bianco in alto e i due centri non finiti davanti e a destra. Le barre vanno dal fronte al lato destro: una barra nella fila superiore del fronte, il buco nella fila inferiore del centro destro, poi \`2U' R2 2U\`. I centri sinistro e posteriore restano come sono. Riempi il centro destro una barra alla volta; quando è completo, lo è anche il fronte.`,

  'big.edges.title': '5. Accoppiamento degli spigoli',
  'big.edges.text': `Obiettivo: i {pieces} pezzi di ogni spigolo uniti in un unico spigolo completo. In questo passo: tutti gli spigoli degli strati superiore e inferiore; quelli non finiti aspettano nello strato centrale.

Bianco in alto. Trova due pezzi di spigolo con gli stessi due colori. Mettine uno sullo spigolo frontale sinistro e l'altro sullo spigolo frontale destro, ad altezze diverse, con i colori incrociati: il colore che quello di sinistra mostra davanti, quello di destra lo mostra sul lato destro. Poi:

- lo strato all'altezza del pezzo di sinistra (\`2U'\` per la metà superiore) lo fa scorrere sullo spigolo destro, accanto al suo compagno;
- \`R U R'\` mette via in alto lo spigolo unito e porta giù davanti a destra uno spigolo non finito dall'alto;
- lo strato torna indietro (\`2U\`) e i centri sono di nuovo completi.

Per un pezzo nella metà inferiore lo strato è \`2D\`, e si torna con \`2D'\`. Su un cubo più grande unisci i pezzi allo stesso spigolo uno alla volta; su un cubo dispari il pezzo centrale di uno spigolo resta nella sua fila e gli altri si uniscono a lui. Riporta sempre indietro lo strato. Quando lo strato superiore è pieno, capovolgi il cubo e riempi quello inferiore allo stesso modo.`,
  'big.edges.top': 'Pezzo in alto',
  'big.edges.top.text': "Il pezzo di sinistra è nella metà superiore: `2U'` lo unisce allo spigolo destro, `R U R'` mette via lo spigolo in alto, `2U` rimette a posto i centri.",
  'big.edges.bottom': 'Pezzo in basso',
  'big.edges.bottom.text': "Il pezzo di sinistra è nella metà inferiore: `2D` lo unisce, `R U R'` mette via lo spigolo, `2D'` rimette a posto i centri.",
  'big.edges.inner': 'Un pezzo più interno',
  'big.edges.inner.text': 'Il pezzo è più vicino al centro: lo strato alla sua altezza lo porta di là; il resto è uguale.',

  'big.edges2.title': '6. Gli ultimi spigoli',
  'big.edges2.text': `Obiettivo: tutti gli spigoli accoppiati.

Quando restano solo gli spigoli dello strato centrale, \`R U R'\` non ha più uno spigolo non finito da prendere dall'alto. Usa invece le mosse degli ultimi spigoli: metti due spigoli non finiti davanti a sinistra e davanti a destra, in modo che le loro metà superiori vadano insieme e anche quelle inferiori, e fai \`2D R F' U R' F 2D'\`. Lo strato sposta le metà inferiori, \`R F' U R' F\` scambia gli spigoli senza rompere quelli già accoppiati, e il ritorno dello strato completa entrambi gli spigoli.

Se ne restano quattro, falli due alla volta. Su un cubo più grande usa lo strato all'altezza dei pezzi da scambiare.`,
  'big.edges2odd.title': '6. Gli ultimi spigoli',
  'big.edges2odd.text': `Obiettivo: tutti gli spigoli accoppiati.

Quando restano solo gli spigoli dello strato centrale, \`R U R'\` non ha più uno spigolo non finito da prendere dall'alto. Usa invece le mosse degli ultimi spigoli: metti due spigoli non finiti davanti a sinistra e davanti a destra, in modo che le loro metà superiori vadano insieme e anche quelle inferiori, e fai \`2D R F' U R' F 2D'\`. Lo strato sposta le metà inferiori, \`R F' U R' F\` scambia gli spigoli senza rompere quelli già accoppiati, e il ritorno dello strato completa entrambi gli spigoli.

Solo un cubo dispari ha un caso in più: l'ultimo spigolo ha il pezzo centrale giusto ma i pezzi ai suoi due lati scambiati, come se fosse capovolto a entrambe le estremità. Tienilo davanti in alto e fai le mosse del caso dello spigolo capovolto. Su un 7x7 e più grandi, \`Rw\` al posto della mossa larga scambia solo i due pezzi vicini agli angoli, \`3Rw\` anche i successivi, e così via.`,
  'big.edges2.two': 'Due spigoli mescolati',
  'big.edges2.two.text': "Gli spigoli davanti a sinistra e davanti a destra hanno l'uno i pezzi dell'altro; le metà superiori vanno insieme, e anche quelle inferiori: `2D R F' U R' F 2D'`.",
  'big.edges2.inner': 'Pezzi più interni',
  'big.edges2.inner.text': "Lo stesso, con lo strato all'altezza dei pezzi da scambiare.",
  'big.edges2.flip': 'Ultimo spigolo capovolto (cubo dispari)',
  'big.edges2.flip.text': 'Lo spigolo in alto davanti ha il pezzo centrale giusto e gli altri pezzi scambiati: queste mosse li rimettono a posto. Mescolano anche il resto dello strato superiore, che comunque risolverai dopo.',

  'big.as3.title': '7. Risolvilo come un 3x3',
  'big.as3.text': `Obiettivo: il cubo risolto.

Ogni centro è di un solo colore e ogni spigolo è completo. Da ora gira solo le facce esterne (\`R\`, \`U\`, \`F\` …, mai uno strato interno né una w) e il {size} si comporta come un 3x3. Risolvilo con i passi della lezione del 3x3: la croce bianca, gli angoli bianchi, lo strato centrale, poi lo strato giallo. I casi qui sono due passi del 3x3 eseguiti sul {size}.

Un cubo pari può mostrare due casi che un 3x3 non ha mai. Se, mentre fai la croce gialla, uno o tre spigoli gialli guardano in alto, vai al passo successivo (parità OLL). Se alla fine due spigoli sono scambiati e nient'altro è sbagliato, vai all'ultimo passo (parità PLL).`,
  'big.as3odd.title': '7. Risolvilo come un 3x3',
  'big.as3odd.text': `Obiettivo: il cubo risolto.

Ogni centro è di un solo colore e ogni spigolo è completo. Da ora gira solo le facce esterne (\`R\`, \`U\`, \`F\` …, mai uno strato interno né una w) e il {size} si comporta come un 3x3. Risolvilo con i passi della lezione del 3x3: la croce bianca, gli angoli bianchi, lo strato centrale, poi lo strato giallo. I casi qui sono due passi del 3x3 eseguiti sul {size}.

Un cubo dispari qui non ha parità: i pezzi in mezzo alle facce e agli spigoli tengono tutto al suo posto come su un 3x3, quindi ogni caso è uno che conosci dal 3x3.`,

  'big.oll.title': '8. Parità OLL: uno spigolo capovolto',
  'big.oll.text': `Obiettivo: un numero pari di spigoli gialli rivolti verso l'alto (0, 2 o 4), come su un 3x3.

Un 3x3 mostra sempre 0, 2 o 4 spigoli con il giallo in alto. Un {size} può mostrarne uno o tre: sembra che un solo spigolo sia capovolto, cosa impossibile su un 3x3. Non è un tuo errore: l'accoppiamento ha unito i pezzi di quello spigolo al contrario, e le mosse esterne non possono correggerlo.

Tieni il cubo con il giallo in alto e davanti uno spigolo il cui giallo non guarda in alto, e fai l'algoritmo. Capovolge quello spigolo e mescola anche il resto dello strato superiore, il che non importa: continua con la croce gialla. Le sue mosse larghe prendono tutti gli strati fino a metà cubo: sul {size} è \`{wide}\`.`,
  'big.oll.three': 'Tre spigoli in alto',
  'big.oll.three.text': "Tre spigoli gialli guardano in alto, quello davanti no: l'algoritmo lo capovolge, e tutti e quattro sono in alto.",
  'big.oll.one': 'Uno spigolo in alto',
  'big.oll.one.text': "Solo uno spigolo giallo guarda in alto; tieni davanti uno che non lo fa. Dopo l'algoritmo due guardano in alto e i passi del 3x3 vanno avanti.",

  'big.pll.title': '9. Parità PLL: due spigoli scambiati',
  'big.pll.text': `Obiettivo: il cubo risolto.

Alla fine un {size} può avere solo due spigoli scambiati, oppure negli ultimi passi gli spigoli o gli angoli gialli non vanno mai tutti a posto, per quante volte tu ripeta gli algoritmi del 3x3. Anche questa è una parità: un 3x3 non può mai scambiare solo due pezzi.

Tieni il cubo con il giallo in alto e i due spigoli scambiati davanti e dietro nello strato superiore, e fai l'algoritmo: scambia quei due spigoli e non cambia nient'altro. Se sono scambiati due spigoli vicini, fai comunque l'algoritmo una volta, poi finisci con i passi dell'ultimo strato del 3x3. Lo strato interno dell'algoritmo è l'insieme di tutti gli strati interni fino a metà cubo: su un 4x4 solo \`2R\`; sul {size} \`{wide}2 R2\` li ruota (la mossa larga, con la faccia esterna riportata indietro).`,
  'big.pll.swap': 'Spigoli davanti e dietro scambiati',
  'big.pll.swap.text': "Gli spigoli in alto davanti e in alto dietro si sono scambiati di posto: l'algoritmo li rimette a posto.",

  // The guided solve's own parts (core/lessons/guide.js, guidebig.js).
  'guide.hold': "Gira tutto il cubo",
  'guide.hold.text': "Cambia solo come lo tieni: gira tutto il cubo come mostrato, così il passo successivo parte dal lato giusto.",
  'guide.flip': "Capovolgi il cubo",
  'guide.flip.text': "Capovolgi tutto il cubo (z2): lo strato finito va in basso.",
  'guide.out': "Prepara il pezzo",
  'guide.out.text': "Queste mosse portano il pezzo (o la barra) dove comincia il caso successivo; non rompono niente di finito.",
  'guide.align': "Allinea lo strato superiore",
  'guide.align.text': "Gira la faccia superiore finché i suoi lati combaciano con gli strati sotto.",
  'guide.twist': "Gira l'angolo",
  'guide.twist.text': "`R' D' R D` due volte alla volta finché l'angolo in alto davanti a destra mostra il giallo sopra; gli strati sotto sembrano mescolati finché tutti e quattro non sono fatti.",
  'guide.next': "Angolo successivo",
  'guide.next.text': "Gira solo la faccia superiore: l'angolo successivo arriva davanti a destra.",
  'guide.piece': "Scambia tre pezzi centrali",
  'guide.piece.text': "Quando non resta nessuna barra da spostare, queste mosse scambiano tre pezzi centrali e nient'altro: un pezzo raggiunge la sua faccia.",
  'guide.wing': "Scambia tre pezzi di spigolo",
  'guide.wing.text': "Uno scambio breve (fetta, faccia, fetta indietro, faccia indietro) sposta tre pezzi di spigolo e niente di finito: un pezzo raggiunge il suo spigolo.",
  'guide.ring': "Scambia due pezzi di uno spigolo",
  'guide.ring.text': "Il ribaltamento su una sola fetta: i due pezzi di quella fetta nello spigolo in alto davanti si scambiano di posto; i centri restano come sono.",

  'morphix4.intro.title': "Mastermorphix 4x4",
  'morphix5.intro.title': "Mastermorphix 5x5",
  'morphix4.intro.text': "Il Mastermorphix 4x4 è un 4x4 dentro una piramide a quattro colori: ogni strato gira come in un 4x4, i pezzi hanno altre forme.\n\nSi risolve come un 4x4 (centri, spigoli, poi come un 3x3), con un passo in più: ogni pezzo di centro ha un posto suo, che la forma mostra.\n\nI nomi dei colori nei passi sono quelli di un cubo; qui guarda i pezzi. Il 3D mostra ogni passo su questo rompicapo.",
  'morphix5.intro.text': "Il Mastermorphix 5x5 è un 5x5 dentro una piramide a quattro colori: ogni strato gira come in un 5x5, i pezzi hanno altre forme.\n\nSi risolve come un 5x5 (centri, spigoli, poi come un 3x3), con un passo in più: ogni pezzo di centro ha un posto suo, che la forma mostra.\n\nI nomi dei colori nei passi sono quelli di un cubo; qui guarda i pezzi. Il 3D mostra ogni passo su questo rompicapo.",
  'morphix5.centres.title': "Ultimo passo: i centri al loro posto",
  'morphix5.centres.text': "Obiettivo: ogni pezzo di centro al suo posto e nel verso giusto, il rompicapo risolto.\n\n- Guarda prima il punto centrale di ogni faccia: sistema quello girato con i primi due casi.\n- Poi metti a posto i pezzi intorno con cicli di tre. Se serve, gira prima tutto il rompicapo (x, y, z) o una faccia, fai il ciclo, poi annulla quel giro.",
  'morphix5.centres.half': "Un centro girato di mezzo giro",
  'morphix5.centres.half.text': "Il centro in alto è girato di mezzo giro: `R U R' U` cinque volte.",
  'morphix5.centres.quarter': "Due centri girati di un quarto di giro",
  'morphix5.centres.quarter.text': "I centri in alto e davanti sono girati di un quarto di giro in versi opposti: `4Rw R' U 4Rw' R U'` cinque volte. `4Rw R'` gira insieme i tre strati centrali.",
  'morphix5.centres.corners': "Tre centri angolari",
  'morphix5.centres.corners.text': "Tre pezzi agli angoli del centro davanti girano e non si muove altro: `2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2`.",
  'morphix5.centres.beside': "Tre centri di spigolo",
  'morphix5.centres.beside.text': "Tre pezzi accanto al punto centrale davanti girano e non si muove altro: `2U2 3R2 F 2U2 F' 3R2 F 2U2 F' 2U2`.",
};
