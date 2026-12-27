// Die Lektionen auf Deutsch (Schlüssel: core/lessons/index.js; Format: core/lessons/words.js).
export default {
  'cube3.method': 'Ebene für Ebene (Anfängermethode)',
  'cube2.method': 'Ebene für Ebene: die weiße Ebene, dann die gelben Ecken',

  'cube3.intro.title': 'Die Steine des Würfels',
  'cube3.intro.text': `Ein 3x3 hat drei Arten von Steinen. Wähle unten eine davon und sieh dir die Drehungen an: die Steine dieser Art behalten ihre Farben, die anderen sind grau.

- Mittelstücke (6): je eine Farbe. Sie drehen sich auf der Stelle, verlassen ihren Platz aber nie; das Mittelstück sagt also, welche Farbe seine ganze Seite bekommt: die Seite mit dem roten Mittelstück wird rot.
- Kanten (12): zwei Farben, zwischen zwei Mittelstücken.
- Ecken (8): drei Farben, an den Ecken.

Gegenüberliegende Farben: Weiß und Gelb, Grün und Blau, Rot und Orange. Wir lösen den Würfel Ebene für Ebene: zuerst die weiße Ebene (ein Kreuz, dann die Ecken), dann die mittlere Ebene, zuletzt die gelbe in vier kurzen Schritten. Jeder Schritt zeigt seine Fälle: wähle einen, sieh ihn dir an und mach dann dasselbe an deinem Würfel.`,
  'cube3.intro.centres': 'Mittelstücke',
  'cube3.intro.edges': 'Kanten',
  'cube3.intro.corners': 'Ecken',

  'cube3.notation.title': 'Wie Züge geschrieben werden',
  'cube3.notation.text': `Halte den Würfel so, dass eine Seite zu dir zeigt: das ist vorne. Ein Buchstabe dreht eine äußere Seite um eine Vierteldrehung im Uhrzeigersinn, so wie du es siehst, wenn du direkt auf diese Seite schaust.

- \`R\` rechts, \`L\` links, \`U\` oben, \`D\` unten, \`F\` vorne, \`B\` hinten.
- Ein ' nach dem Buchstaben (sprich "Strich") dreht gegen den Uhrzeigersinn: \`R'\`. Eine 2 bedeutet eine halbe Drehung: \`R2\`.
- x, y und z drehen den ganzen Würfel in Richtung von \`R\`, \`U\` und \`F\`; \`M\` dreht die mittlere Scheibe zwischen \`L\` und \`R\` in Richtung von \`L\`.

Tippe unten auf jeden Zug, um ihn zu sehen. Ein Tipp: bei \`R\` geht die vordere Spalte der rechten Seite nach oben, bei \`R'\` nach unten.`,
  'cube2.notation.title': 'Wie Züge geschrieben werden',
  'cube2.notation.text': `Halte den Würfel so, dass eine Seite zu dir zeigt: das ist vorne. Ein Buchstabe dreht eine Seite (die Hälfte des Würfels) um eine Vierteldrehung im Uhrzeigersinn, so wie du es siehst, wenn du direkt auf diese Seite schaust.

- \`R\` rechts, \`L\` links, \`U\` oben, \`D\` unten, \`F\` vorne, \`B\` hinten.
- Ein ' nach dem Buchstaben (sprich "Strich") dreht gegen den Uhrzeigersinn: \`R'\`. Eine 2 bedeutet eine halbe Drehung: \`R2\`.
- x, y und z drehen den ganzen Würfel in Richtung von \`R\`, \`U\` und \`F\`.

Tippe unten auf jeden Zug, um ihn zu sehen.`,
  'move.R': '`R`: die rechte Seite eine Vierteldrehung im Uhrzeigersinn (von rechts gesehen). Die vordere Spalte der rechten Seite geht nach oben.',
  'move.Ri': "`R'` (R Strich): die rechte Seite gegen den Uhrzeigersinn; die vordere Spalte geht nach unten. `R` und dann `R'` stellen den Würfel wieder her.",
  'move.R2': '`R2`: die rechte Seite eine halbe Drehung. Die Richtung ist egal.',
  'move.L': '`L`: die linke Seite im Uhrzeigersinn von links gesehen; ihre vordere Spalte geht nach unten.',
  'move.U': '`U`: die obere Seite im Uhrzeigersinn von oben gesehen: die vordere Reihe geht nach links.',
  'move.D': '`D`: die untere Seite im Uhrzeigersinn von unten gesehen: die vordere Reihe geht nach rechts.',
  'move.F': '`F`: die vordere Seite im Uhrzeigersinn, so wie du sie siehst.',
  'move.B': '`B`: die hintere Seite im Uhrzeigersinn von hinten gesehen; von vorne sieht es gegen den Uhrzeigersinn aus.',

  'cube3.cross.title': '1. Das weiße Kreuz',
  'cube3.cross.text': `Ziel: die vier weißen Kanten oben um das weiße Mittelstück, jede mit ihrer anderen Farbe passend zum Mittelstück ihrer Seite. Oben sieht man ein weißes Kreuz und an jeder Seite ein kleines T.

Halte den Würfel mit Weiß oben. Suche eine weiße Kante (Weiß und eine andere Farbe). Ihre andere Farbe sagt, wohin sie gehört: über das Mittelstück dieser Farbe. Bring sie unter ihren Platz oder daneben, indem du die untere Ebene oder eine Seite drehst, und nimm dann den passenden Fall. Steine, die noch nicht zählen, sind grau.

Viele lösen das Kreuz intuitiv; die Fälle helfen, wenn du bei einem Stein nicht weiterkommst. Dreh die obere Seite nur, wenn du sie danach zurückdrehst, sonst wandern die schon gesetzten Kanten weg.`,
  'cube3.cross.down': 'Unten, Weiß nach unten',
  'cube3.cross.down.text': 'Dreh `D`, bis die Kante unter ihrem Platz ist (ihre Farbe unter ihrem Mittelstück), dann `F2`.',
  'cube3.cross.side': 'Mitte, Weiß zur Seite',
  'cube3.cross.side.text': "Die Kante ist zwischen vorne und rechts, Weiß zeigt nach rechts: `F'` hebt sie an ihren Platz.",
  'cube3.cross.front': 'Mitte, Weiß nach vorne',
  'cube3.cross.front.text': "Die Kante ist zwischen vorne und rechts, Weiß zeigt zu dir: `U'` bringt den freien Platz über sie, `R` setzt die Kante ein, `U` dreht die obere Seite zurück.",
  'cube3.cross.out': 'Unten, Weiß nach außen',
  'cube3.cross.out.text': "Unter ihrem Platz, Weiß zeigt zu dir: `F'` bringt sie in die mittlere Ebene, Weiß weiterhin vorne; dann wie eben, `U' R U`.",
  'cube3.cross.flip': 'Oben, gekippt',
  'cube3.cross.flip.text': "An ihrem Platz, aber Weiß vorne: `F` bringt sie in die mittlere Ebene, dann setzt `U' R U` sie richtig herum wieder ein.",

  'cube3.corners.title': '2. Die weißen Ecken',
  'cube3.corners.text': `Ziel: die ganze weiße Seite und an jeder Seite eine volle obere Reihe in der Farbe des Mittelstücks dieser Seite.

Weiß bleibt oben. Suche eine weiße Ecke in der unteren Ebene. Ihre beiden anderen Farben sagen, wohin sie gehört: zwischen die Mittelstücke dieser Farben. Dreh \`D\`, bis die Ecke genau unter ihrem Platz ist, und halte den Würfel so, dass der Platz vorne rechts oben ist. Wiederhole dann \`R' D' R D\`, bis die Ecke mit Weiß oben an ihrem Platz sitzt: ein-, drei- oder fünfmal, je nachdem, wohin ihr Weiß zeigt.

Eine weiße Ecke oben am falschen Platz oder verdreht: halte sie vorne rechts und mach einmal \`R' D' R D\`; sie kommt nach unten, und du machst weiter wie oben.`,
  'cube3.corners.right': 'Weiß nach rechts',
  'cube3.corners.right.text': "Unter ihrem Platz, Weiß zeigt nach rechts: `R' D' R D` einmal.",
  'cube3.corners.down': 'Weiß nach unten',
  'cube3.corners.down.text': "Unter ihrem Platz, Weiß zeigt nach unten: `R' D' R D` dreimal.",
  'cube3.corners.front': 'Weiß nach vorne',
  'cube3.corners.front.text': "Unter ihrem Platz, Weiß zeigt zu dir: `R' D' R D` fünfmal.",
  'cube3.corners.stuck': 'Am Platz, verdreht',
  'cube3.corners.stuck.text': "An ihrem Platz, aber Weiß nicht oben: `R' D' R D`, bis sie stimmt; hier viermal.",

  'cube3.middle.title': '3. Die mittlere Ebene',
  'cube3.middle.text': `Ziel: die ersten zwei Ebenen vollständig, die vier Kanten der mittleren Ebene an ihrem Platz.

Dreh den Würfel um: Gelb oben, Weiß unten. So bleibt er bis zum Schluss. Suche oben eine Kante ohne Gelb. Dreh \`U\`, bis ihre vordere Farbe zum vorderen Mittelstück passt: vorne steht eine senkrechte Linie einer Farbe. Die obere Farbe der Kante sagt, wohin sie gehört:

- nach rechts (obere Farbe = rechtes Mittelstück): \`U R U' R' U' F' U F\`
- nach links (obere Farbe = linkes Mittelstück): \`U' L' U L U F U' F'\`

Eine Kante schon in der mittleren Ebene, aber am falschen Platz oder gekippt: setz mit einem der beiden Algorithmen irgendeine obere Kante an ihren Platz; so kommt sie nach oben, und du setzt sie neu ein.`,
  'cube3.middle.right': 'Gehört nach rechts',
  'cube3.middle.right.text': "Vordere Farbe passt, obere Farbe ist die des rechten Mittelstücks: `U R U' R' U' F' U F`.",
  'cube3.middle.left': 'Gehört nach links',
  'cube3.middle.left.text': "Vordere Farbe passt, obere Farbe ist die des linken Mittelstücks: `U' L' U L U F U' F'`.",
  'cube3.middle.stuck': 'Am Platz, gekippt',
  'cube3.middle.stuck.text': 'An ihrem Platz, aber gekippt: einmal der Algorithmus für rechts holt sie nach oben, `U2` richtet sie wieder aus, und der Algorithmus für rechts setzt sie richtig herum ein.',

  'cube3.ycross.title': '4. Das gelbe Kreuz',
  'cube3.ycross.text': `Ziel: ein gelbes Kreuz oben. Jetzt zählt nur die obere Seite; die Seiten dürfen noch abweichen.

Achte auf das Gelb oben; die Ecken zählen dabei nicht. Du siehst einen Punkt, ein L (zwei benachbarte Kanten), eine Linie oder schon das Kreuz. Ein einziger Algorithmus macht alles: \`F R U R' U' F'\`.

- Linie: halte sie von links nach rechts und mach den Algorithmus einmal.
- L: halte es hinten und links, mach den Algorithmus; es wird eine Linie, mach ihn noch einmal.
- Punkt: einmal ausgeführt ergibt er ein L; dreh \`U\`, bis das L hinten und links ist, und mach weiter.`,
  'cube3.ycross.line': 'Eine Linie',
  'cube3.ycross.line.text': "Die Linie läuft von links nach rechts: `F R U R' U' F'` einmal.",
  'cube3.ycross.l': 'Ein L',
  'cube3.ycross.l.text': 'Das L ist hinten und links: der Algorithmus zweimal (beim ersten Mal entsteht eine Linie).',
  'cube3.ycross.dot': 'Ein Punkt',
  'cube3.ycross.dot.text': 'Einmal der Algorithmus ergibt ein L, `U2` bringt es nach hinten links, dann noch zweimal.',

  'cube3.yedges.title': '5. Die gelben Kanten',
  'cube3.yedges.text': `Ziel: die Seitenfarbe jeder gelben Kante passt zum Mittelstück ihrer Seite.

Dreh \`U\`, bis mindestens zwei Kanten zu ihren Mittelstücken passen (passen alle vier, geht es weiter).

- Zwei nebeneinander: halte sie hinten und rechts, mach \`R U R' U R U2 R'\`, dann \`U\`.
- Zwei gegenüber: halte sie links und rechts, mach den Algorithmus einmal, dann \`U'\`, dann den Algorithmus noch einmal.`,
  'cube3.yedges.adjacent': 'Zwei nebeneinander',
  'cube3.yedges.adjacent.text': "Die hintere und die rechte Kante passen: `R U R' U R U2 R'` und dann `U`.",
  'cube3.yedges.opposite': 'Zwei gegenüber',
  'cube3.yedges.opposite.text': "Die linke und die rechte Kante passen: der Algorithmus, `U'`, noch einmal der Algorithmus.",

  'cube3.placed.title': '6. Die gelben Ecken an ihren Platz',
  'cube3.placed.text': `Ziel: jede gelbe Ecke an ihrem Platz, zwischen den drei Mittelstücken ihrer Farben, auch wenn sie noch verdreht ist.

Eine Ecke ist an ihrem Platz, wenn ihre drei Farben die der drei Mittelstücke um sie herum sind; wie sie verdreht ist, zählt noch nicht. Suche so eine Ecke, halte den Würfel so, dass sie vorne rechts oben ist, und mach \`U R U' L' U R' U' L\`. Die anderen drei Ecken tauschen reihum; sind sie noch nicht an ihrem Platz, mach es noch einmal.

Keine Ecke an ihrem Platz: mach den Algorithmus einmal von irgendeiner Seite und sieh noch einmal hin.`,
  'cube3.placed.one': 'Eine am Platz',
  'cube3.placed.one.text': "Die Ecke vorne rechts ist an ihrem Platz: `U R U' L' U R' U' L` einmal.",
  'cube3.placed.twice': 'Zweimal',
  'cube3.placed.twice.text': 'Die Ecken wandern andersherum: der Algorithmus zweimal.',
  'cube3.placed.none': 'Keine am Platz',
  'cube3.placed.none.text': 'Einmal der Algorithmus bringt eine Ecke an ihren Platz; `y` dreht den ganzen Würfel, damit sie vorne rechts ist; dann noch einmal der Algorithmus.',

  'cube3.turned.title': '7. Die gelben Ecken drehen',
  'cube3.turned.text': `Ziel: der gelöste Würfel.

Halte den Würfel mit einer ungelösten Ecke vorne rechts oben, und dreh ab jetzt nur noch die obere Ebene, nie den ganzen Würfel. Wiederhole \`R' D' R D\`, bis das Gelb dieser Ecke oben ist: zweimal, wenn ihr Gelb nach rechts zeigt, viermal, wenn es zu dir zeigt. Unten sieht es jetzt durcheinander aus; das ist normal. Dreh \`U\`, um die nächste ungelöste Ecke nach vorne rechts zu bringen, und wiederhole das Ganze. Wenn alles Gelb oben ist, ist auch die untere Ebene wieder heil: dreh \`U\`, bis die Seiten passen.`,
  'cube3.turned.two': 'Zwei Ecken',
  'cube3.turned.two.text': "Gelb nach rechts: `R' D' R D` zweimal; `U`; Gelb nach vorne: viermal; zum Schluss `U'`.",
  'cube3.turned.three': 'Drei Ecken',
  'cube3.turned.three.text': 'Jede braucht zwei Durchgänge, mit einem `U` dazwischen; `U2` am Ende richtet die obere Ebene aus.',

  'cube3.centres.title': '8. Die Mittelstücke drehen',
  'cube3.centres.text': `Ziel: jedes Mittelstück richtig herum und das Puzzle gelöst.

An diesem Puzzle sieht man, wie ein Mittelstück gedreht ist, und die Ebenen-Schritte achten nicht darauf. Gelb bleibt oben.

- Das obere Mittelstück steht eine halbe Drehung falsch: \`(R U R' U)\` fünfmal.
- Das obere Mittelstück steht eine Vierteldrehung in die eine, das vordere eine Vierteldrehung in die andere Richtung falsch: \`(M' U M U')\` fünfmal. \`M\` ist die mittlere Scheibe zwischen \`L\` und \`R\`.
- Ein Mittelstück woanders: dreh den ganzen Würfel (x, y oder z), bis es oben oder vorne ist, mach den Algorithmus und dreh zurück.
- Zwei Mittelstücke stehen eine Vierteldrehung in dieselbe Richtung falsch: der zweite Algorithmus richtet eines und dreht das andere um eine halbe Drehung; dann der erste.`,
  'cube3.centres.half': 'Oben, halbe Drehung',
  'cube3.centres.half.text': "Das obere Mittelstück steht auf dem Kopf: `(R U R' U)` fünfmal.",
  'cube3.centres.two': 'Oben und vorne, je eine Vierteldrehung',
  'cube3.centres.two.text': "Das obere Mittelstück eine Vierteldrehung im Uhrzeigersinn, das vordere eine Vierteldrehung dagegen: `(M' U M U')` fünfmal.",
  'cube3.centres.side': 'Vorne, halbe Drehung',
  'cube3.centres.side.text': "`x` bringt das vordere Mittelstück nach oben, `(R U R' U)` fünfmal dreht es, `x'` dreht den Würfel zurück.",

  'cube2.intro.title': 'Die Steine des 2x2',
  'cube2.intro.text': `Der 2x2 hat nur acht Ecken mit je drei Farben und keine Mittelstücke. Nichts anderes sagt, wohin eine Farbe gehört: ist die weiße Ebene fertig, dient sie als Bezug für den Rest. Die gegenüberliegenden Farben sind wie beim 3x3: Weiß und Gelb, Grün und Blau, Rot und Orange.

Die Methode hat drei Schritte: die weiße Ebene (wie die weißen Ecken des 3x3), dann die gelben Ecken an ihren Platz, dann richtig gedreht. Zwei kurze Algorithmen erledigen alles.`,
  'cube2.intro.corners': 'Ecken',
  'cube2.layer.title': '1. Die weiße Ebene',
  'cube2.layer.text': `Ziel: die ganze weiße Seite und an jeder Seite die beiden oberen Aufkleber in einer Farbe.

Halte Weiß oben. Die erste weiße Ecke darf oben irgendwohin: sie ist der Bezugspunkt. Jede weitere kommt dorthin, wo ihre beiden anderen Farben zu den Nachbarn oben passen. Dreh \`D\`, bis die Ecke unter ihrem Platz ist, halte den Platz vorne rechts oben und wiederhole \`R' D' R D\`: ein-, drei- oder fünfmal, je nachdem, wohin ihr Weiß zeigt.`,
  'cube2.placed.title': '2. Die gelben Ecken an ihren Platz',
  'cube2.placed.text': `Ziel: jede gelbe Ecke an ihrem Platz.

Dreh den Würfel um: Gelb oben. Der 2x2 hat keine Mittelstücke, also entscheidet die weiße Ebene darunter: eine Ecke ist an ihrem Platz, wenn ihre beiden Seitenfarben zu den Farben darunter passen. Dreh \`U\`, bis genau eine Ecke an ihrem Platz ist, halte sie vorne rechts oben und mach \`U R U' L' U R' U' L\`, ein- oder zweimal.

Ergibt keine Stellung von \`U\` genau eine (zwei diagonal am Platz oder keine), mach den Algorithmus einmal und sieh noch einmal hin.`,
  'cube2.placed.none': 'Zwei diagonal',
  'cube2.placed.none.text': "Keine Stellung der oberen Ebene ergibt genau eine: der Algorithmus einmal, `U'`, damit eine Ecke vorne rechts an ihrem Platz ist, dann noch einmal der Algorithmus.",
  'cube2.turned.title': '3. Die gelben Ecken drehen',
  'cube2.turned.text': `Ziel: der gelöste Würfel.

Halte den Würfel mit einer ungelösten Ecke vorne rechts oben, und dreh ab jetzt nur noch die obere Ebene, nie den ganzen Würfel. Wiederhole \`R' D' R D\`, bis das Gelb dieser Ecke oben ist: zweimal, wenn ihr Gelb nach rechts zeigt, viermal, wenn es zu dir zeigt. Unten sieht es jetzt durcheinander aus; das ist normal. Dreh \`U\`, um die nächste ungelöste Ecke nach vorne rechts zu bringen, und wiederhole das Ganze. Wenn alles Gelb oben ist, dreh \`U\`, bis die Seiten passen.`,

  'mirror.intro.title': 'Der Mirror Cube',
  'mirror.intro.text': `Die Steine des Mirror Cube haben alle dieselbe Farbe: sie unterscheiden sich in der Größe. Innen ist er ein 3x3, also löst ihn die 3x3-Methode. So liest du ihn:

- Mittelstücke: die sechs Steine in der Mitte der Seiten. Jedes hat seine eigene Dicke und verlässt nie seinen Platz.
- Eine Kante oder Ecke gehört dorthin, wo ihre Seiten bündig mit den Nachbarn liegen, sodass die Seiten eben werden.
- In den Schritten ist "Weiß" die Seite, mit der du anfängst (zum Beispiel die mit dem dünnsten Mittelstück), und "Gelb" die gegenüber; "passt zum Mittelstück" heißt, ihre Seite ist so hoch wie das Mittelstück daneben.

Gelöst ist er wieder ein Würfel mit ebenen Seiten. Die 3D-Ansicht zeigt jeden Schritt am Mirror Cube.`,
  'void.intro.title': 'Der Void Cube',
  'void.intro.text': `Der Void Cube hat keine Mittelstücke: die Mitte jeder Seite ist ein Loch. Er dreht sich wie ein 3x3, also lösen ihn die 3x3-Schritte, aber die Farben der Seiten geben die Steine selbst vor: jede Ecke zeigt, welche drei Farben sich treffen, also legen die Ecken den Platz jeder Farbe fest. Richte die weiße Ebene nach den Ecken aus: eine weiße Kante gehört zwischen die beiden weißen Ecken, die ihre andere Farbe tragen.

Er hat eine Überraschung, die Parität: die verborgenen Mittelstücke drehen sich mit den mittleren Scheiben, und am Ende müssen vielleicht zwei Steine tauschen, was es bei einem Würfel mit Mittelstücken nie gibt. Der letzte Schritt zeigt die Abhilfe.`,
  'void.parity.title': '8. Die Parität des Void Cube',
  'void.parity.text': `Ziel: eine letzte Ebene, die ein normaler Würfel haben kann.

Die Parität zeigt sich auf eine von zwei Arten: in Schritt 6 müssen genau zwei Ecken tauschen und der Algorithmus bringt sie nie an ihren Platz, oder alles ist gelöst bis auf zwei gelbe Kanten, die tauschen müssen.

Halte Gelb oben und mach \`U M' U M' U2 M' U M' U M' U' M' U' M'\` (\`M'\` dreht die mittlere Scheibe in Richtung von \`R\`). Der Algorithmus tauscht die vordere und die linke gelbe Kante und lässt alles andere, wie es ist. Mussten zwei Ecken tauschen, mach Schritt 5 (gelbe Kanten) noch einmal: jetzt setzt Schritt 6 die Ecken.`,
  'void.parity.swap': 'Zwei Kanten zu tauschen',
  'void.parity.swap.text': 'Alles gelöst bis auf die vordere und die linke gelbe Kante: der Paritäts-Algorithmus tauscht sie.',
  'super.intro.title': 'Der Super Cube',
  'super.intro.text': `Ein Super Cube ist ein 3x3, dessen Mittelstücke ein Zeichen tragen (einen Pfeil oder ein Bild); ein Mittelstück kann also verdreht sein, obwohl seine Farbe stimmt. Löse ihn mit den 3x3-Schritten, wie sie sind; am Ende können manche Mittelstücke verdreht sein, und der letzte Schritt dreht sie richtig, jeweils zwei auf einmal oder eines um eine halbe Drehung.`,
  'fisher.intro.title': 'Der Fisher Cube',
  'fisher.intro.text': `Der Fisher Cube ist ein 3x3, der um 45 Grad versetzt geschnitten ist: oben und unten drehen sich wie gewohnt, aber die Steine sehen anders aus.

- Die seitlichen Mittelstücke (sie drehen sich nur auf der Stelle) sind die langen Steine an den vier senkrechten Kanten.
- Oben und unten ist, was wie eine Ecke aussieht, eine Kante des 3x3, und was wie die Mitte einer Seite aussieht, eine Ecke.

Richte dich danach, wie sich die Steine bewegen, nicht wie sie aussehen, und folge den 3x3-Schritten: die 3D-Ansicht zeigt jeden am Fisher Cube. Man sieht, wie seine Mittelstücke gedreht sind: Schritt 8 richtet sie.`,
  'ghost.intro.title': `Der Ghost Cube`,
  'ghost.intro.text': `Der Ghost Cube ist ein 3x3 in einer Farbe: der Würfel steht gedreht und versetzt um das 3x3 in seinem Inneren, deshalb gleicht kein Stein einem anderen. Gelöst ist er ein glatter Würfel.

- Am ganzen Würfel liegen die Schnitte der oberen und der unteren Ebene nicht in einer Linie mit denen der mittleren: diese beiden werden zuerst ein Stück gedreht, damit sich die anderen drehen lassen. Die 3D-Ansicht macht das beim ersten Zug von selbst und zeigt den Würfel wieder ganz, sobald er gelöst ist.
- Es gibt keine Farben: die Form eines Steins sagt, wohin er gehört.

Richte dich danach, wie sich die Steine bewegen, nicht wie sie aussehen, und folge den 3x3-Schritten: die 3D-Ansicht zeigt jeden am Ghost Cube. Man sieht, wie die seitlichen Mittelstücke gedreht sind: Schritt 8 richtet die Mittelstücke.`,
  'windmill.intro.title': `Der Windmill Cube`,
  'windmill.intro.text': `Der Windmill Cube ist ein 3x3, dessen Schnitte so weit gedreht sind, dass sie durch die vier senkrechten Kanten laufen: die Ebenen drehen sich wie gewohnt, aber die Steine sehen anders aus.

- Oben und unten ist das Dreieck eine Ecke des 3x3; es zeigt zwei Farben, nicht drei.
- Die Steine der mittleren Ebene zeigen eine Farbe: das Dreieck ist eine Kante des 3x3, der viereckige Stein ein seitliches Mittelstück (es dreht sich nur auf der Stelle).

Richte dich danach, wie sich die Steine bewegen, nicht wie sie aussehen, und folge den 3x3-Schritten: die 3D-Ansicht zeigt jeden am Windmill Cube. Man sieht, wie seine Mittelstücke gedreht sind: Schritt 8 richtet sie.`,
  'fisher4.intro.title': `Der Fisher 4x4`,
  'fisher4.intro.text': `Der Fisher 4x4 ist ein um 45 Grad versetzt geschnittener 4x4: jede Schicht dreht sich wie beim 4x4, aber die Steine haben andere Formen.

Er wird wie ein 4x4 gelöst (Mitten, dann Kanten, dann wie ein 3x3), mit einem Schritt mehr: hier hat jeder Mittelstein seinen eigenen Platz, den seine Form zeigt. Wähle unten eine Art von Steinen und sieh den Drehungen zu.`,
  'fisher4.centres.title': `Letzter Schritt: Mitten an ihren eigenen Platz`,
  'fisher4.centres.text': `Ziel: jeder Mittelstein an seinem eigenen Platz, das Puzzle gelöst.

Die Schritte davor setzen die Mitten nur nach Farbe. Ein Dreiertausch bewegt drei Mittelsteine und sonst nichts: \`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\`.

- Drehe zuerst das ganze Puzzle (x, y oder z) oder die obere Schicht, sodass die zu bewegenden Steine unter den dreien sind, die er tauscht; mache den Tausch und nimm dann die ersten Drehungen zurück.
- Wiederhole, bis jeder Mittelstein dort sitzt, wo seine Form passt.`,
  'fisher4.centres.three': `Drei Mitten`,
  'fisher4.centres.three.text': `\`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\` tauscht drei Mittelsteine.`,
  'axis.intro.title': 'Der Axis Cube',
  'axis.intro.text': `Der Axis Cube ist ein schräg geschnittener 3x3: er ändert beim Drehen seine Form, und jeder Stein hat eine eigene Form. Suche zuerst die Mittelstücke: die Steine, die sich beim Drehen einer Seite nur auf der Stelle drehen. Eine Kante oder Ecke gehört dorthin, wo ihre Farben und ihre Form die der Nachbarn fortsetzen, sodass die Seiten eben werden.

Folge den 3x3-Schritten; die 3D-Ansicht zeigt sie am Axis Cube. Man sieht, wie seine Mittelstücke gedreht sind: Schritt 8 richtet sie.`,
  'morphix.intro.title': 'Der Mastermorphix',
  'morphix.intro.text': `Der Mastermorphix ist ein 3x3 in einer vierfarbigen Pyramide.

- Die Spitzen und die Dreiecke in der Mitte der Flächen sind die Ecken des 3x3.
- Die Steine in der Mitte jeder Pyramidenkante sind seine Mittelstücke: sie drehen sich nur auf der Stelle.
- Der Rest sind seine Kanten.

Die Farbnamen der Schritte sind die eines Würfels: richte dich hier nach den Steinen, die sich genau wie bei einem 3x3 bewegen; die 3D-Ansicht zeigt jeden Schritt am Mastermorphix. Ein Dreieck zeigt nicht, wie es gedreht ist; ein Mittelstück schon, und Schritt 8 richtet die Mittelstücke. In der 3D-Ansicht trägt jedes Dreieck und jedes Mittelstück einen kleinen dunklen Pfeil, der sich mit ihm dreht, so siehst du seine Ausrichtung. Am echten Puzzle sieht man die Drehung eines Dreiecks nicht, darum musst du dich nicht kümmern.`,
  'octa.intro.title': 'Das Oktaeder',
  'octa.intro.text': `Dieses Oktaeder ist ein 3x3 in einem Körper mit acht Flächen, jede in einer Farbe.

- Die Dreiecke in der Mitte der Flächen sind die Ecken des 3x3 (je eine Farbe).
- Die sechs Spitzen sind seine Mittelstücke (je vier Farben); sie drehen sich nur auf der Stelle.
- Die Steine auf den Kanten des Körpers sind seine Kanten (je zwei Farben).

Richte dich nach den Steinen, die sich genau wie bei einem 3x3 bewegen; die 3D-Ansicht zeigt jeden Schritt am Oktaeder. Man sieht, wie die Spitzen gedreht sind: Schritt 8 richtet sie. In der 3D-Ansicht trägt jedes Dreieck und jede Spitze einen kleinen dunklen Pfeil, der sich mit dem Stein dreht. Am echten Puzzle sieht man nur die Drehung der Spitzen; um die der Dreiecke musst du dich nicht kümmern.`,
  'barrel.intro.title': 'Das Fass',
  'barrel.intro.text': `Das Fass ist ein 3x3, dessen vier senkrechte Kanten abgeschnitten sind; jeder Schnitt hat eine eigene Farbe. Lies es als 3x3 nach den sechs Hauptfarben: die zusätzlichen Farben zeigen nur, zu welcher senkrechten Kante ein Stein gehört. Seine Mittelstücke sind quadratisch, man sieht also nicht, wie sie gedreht sind, und die 3x3-Schritte lösen es ganz. Die 3D-Ansicht zeigt jeden Schritt am Fass.`,
  'pyramorphix.intro.title': 'Der Pyramorphix',
  'pyramorphix.intro.text': `Der Pyramorphix ist ein 2x2 in einer vierfarbigen Pyramide. Seine vier Spitzen und die vier Steine in der Mitte der Flächen sind die acht Ecken des 2x2. Richte dich nach den Steinen, die sich genau wie bei einem 2x2 bewegen, und folge den 2x2-Schritten; die 3D-Ansicht zeigt jeden am Pyramorphix. In der 3D-Ansicht tragen die Steine in der Mitte der Flächen einen kleinen dunklen Pfeil, der sich mit ihnen dreht, so siehst du ihre Ausrichtung; am echten Puzzle sieht man sie nicht, achte also auf die Spitzen.`,
  'mirror2.intro.title': 'Der Mirror Cube 2x2',
  'mirror2.intro.text': `Der Mirror Cube 2x2 ist ein 2x2, dessen Steine sich in der Größe unterscheiden, nicht in der Farbe. Eine Ecke gehört dorthin, wo ihre Seiten bündig mit den Nachbarn liegen. In den Schritten ist "Weiß" die Ebene, die du zuerst baust, und "Gelb" die gegenüber. Folge den 2x2-Schritten: die 3D-Ansicht zeigt sie am Mirror Cube.`,
  'mirrorbig.intro.title': 'Der Mirror Cube {size}',
  'mirrorbig.intro.text': `Der Mirror Cube {size} ist ein {size}, dessen Steine sich in der Größe unterscheiden, nicht in der Farbe. Ein Stein gehört dorthin, wo seine Seiten bündig mit den Nachbarn liegen. In den Schritten ist eine "Farbe" die Fläche, zu der ein Stein gehört: die Steine einer Fläche sind gleich dick. Folge den {size}-Schritten: die 3D-Ansicht zeigt sie am Mirror Cube.`,
  'dodeca2.intro.title': 'Der Dodekaeder 2x2',
  'dodeca2.intro.text': `Der Dodekaeder 2x2 ist ein 2x2 in einem Körper mit zwölf Flächen und zwölf Farben. Seine acht Steine sind die Ecken des 2x2; jeder zeigt die Hälfte von drei Flächen. Richte dich nach den Steinen, die sich genau wie bei einem 2x2 bewegen, und folge den 2x2-Schritten; die 3D-Ansicht zeigt jeden am Dodekaeder. In den Schritten ist "Weiß" die Ebene, die du zuerst baust, und "Gelb" die gegenüber.`,

  // Große Würfel (4x4 … 15x15, big.js). {size} 5x5, {block} 3×3, {pieces} 3, {wide} die breite Drehung bis zur Mitte.
  'big.method': 'Reduktion: Zentren, Kanten, dann wie ein 3x3',

  'big.intro.title': 'Die Steine eines {size}',
  'big.intro.text': `Ein {size} hat dieselben drei Arten von Steinen wie ein 3x3, nur mehr davon. Wähle unten eine Art und sieh dir die Drehungen an: diese Art behält ihre Farben, der Rest ist grau.

- Zentren: jede Seite hat einen Block aus {block} Mittelstücken. Anders als beim 3x3 wandern sie von Seite zu Seite.
- Kanten: jede der 12 Kanten ist eine Reihe aus {pieces} Kantensteinen. Am gelösten Würfel zeigen sie alle dieselben zwei Farben.
- Ecken (8): drei Farben, genau wie beim 3x3.

Die Methode heißt Reduktionsmethode. Zuerst wird jedes Zentrum einfarbig, dann fügst du die Kantensteine zu ganzen Kanten zusammen. Danach verhält sich der Würfel wie ein großer 3x3: du löst ihn mit den 3x3-Schritten und drehst dabei nur die äußeren Seiten.

Ein ungerader Würfel (5x5, 7x7 …) hat genau in der Mitte jeder Seite einen festen Stein, der wie beim 3x3 die Farbe der Seite angibt. Ein gerader Würfel (4x4, 6x6 …) hat keinen, also wählst du selbst: die Farben liegen in derselben Anordnung wie beim 3x3. Weiß liegt gegenüber von Gelb, Grün gegenüber von Blau, Rot gegenüber von Orange, und mit Weiß oben und Grün vorne ist Rot rechts.`,

  'big.notation.title': 'Wie Züge auf einem großen Würfel geschrieben werden',
  'big.notation.text': `Die Buchstaben des 3x3 bleiben: \`R\` dreht die rechte Seite eine Vierteldrehung im Uhrzeigersinn (von rechts gesehen), \`R'\` gegen den Uhrzeigersinn, \`R2\` eine halbe Drehung, und ebenso \`L\`, \`U\`, \`D\`, \`F\` und \`B\`. Ein großer Würfel hat außerdem innere Ebenen, von der Seite aus gezählt:

- Eine Zahl davor meint nur diese Ebene: \`2R\` ist die zweite Ebene von rechts, \`3R\` die dritte.
- Ein w (für wide, breit) meint die Seite und die Ebenen dahinter zusammen: \`Rw\` sind die zwei rechten Ebenen, \`3Rw\` die drei rechten Ebenen.
- Ein ' dreht sie andersherum, wie bei \`R'\`.

Eine innere Ebene dreht sich in dieselbe Richtung wie ihre Seite: bei \`2R\` geht der vordere Teil der zweiten Ebene nach oben. Tippe unten auf jeden Zug, um ihn am {size} zu sehen.`,
  'move.Rw': '`Rw`: die zwei rechten Ebenen zusammen, im Uhrzeigersinn von rechts gesehen.',
  'move.Rwi': "`Rw'`: die zwei rechten Ebenen zusammen, gegen den Uhrzeigersinn.",
  'move.2R': '`2R`: nur die zweite Ebene von rechts; die rechte Seite bleibt stehen. Ihr vorderer Teil geht nach oben, wie bei `R`.',
  'move.Uw': '`Uw`: die zwei oberen Ebenen zusammen, im Uhrzeigersinn von oben gesehen.',
  'move.2U': '`2U`: nur die zweite Ebene von oben. Ihr vorderer Teil geht nach links, wie bei `U`.',
  'move.3Rw': '`3Rw`: die drei rechten Ebenen zusammen.',
  'move.3R': '`3R`: nur die dritte Ebene von rechts.',

  'big.c1.title': '1. Das weiße Zentrum',
  'big.c1.text': `Ziel: der ganze Zentrumsblock einer Seite weiß ({block} Steine). Halte den Würfel mit dieser Seite nach oben.

Baue ihn aus Balken. Ein Balken ist eine Reihe weißer Mittelstücke, so lang wie die Seite des Blocks. Sammle weiße Steine in einer Spalte der Vorderseite: dreh die vordere Seite und die waagerechten inneren Ebenen (\`2U\`, \`2D\` …), die die obere Seite nie berühren. Jetzt zählen nur die Mittelstücke; die anderen sind grau.

So setzt du einen Balken ein: der Balken steht senkrecht in einer Spalte des vorderen Zentrums, die Lücke oben ist die gespiegelte Spalte auf der anderen Seite. Die Scheibe hebt den Balken an (\`2R\`), \`U2\` dreht ihn über die Lücke, und die Scheibe geht zurück (\`2R'\`). Das Zurückdrehen bringt alles andere, was die Scheibe bewegt hat, wieder an seinen Platz, also ändern sich das untere und das hintere Zentrum nicht.

Die ganze Spalte oben wird getauscht, also füll die obere Seite Spalte für Spalte. Beim 4x4 ist ein Balken zwei Steine lang; bei größeren Würfeln ist er länger, und die Scheibe ist die dieser Spalte.`,
  'big.bar': 'Ein stehender Balken',
  'big.bar.text': "Der Balken steht in der rechten Spalte des vorderen Zentrums, die Lücke ist die linke Spalte des oberen Zentrums: `2R` hebt den Balken an, `U2` bringt ihn über die Lücke, `2R'` dreht die Scheibe zurück.",
  'big.bar.turn': 'Ein liegender Balken',
  'big.bar.turn.text': "Der Balken liegt in der oberen Reihe des vorderen Zentrums: `F` stellt ihn in der rechten Spalte auf, dann `2R U2 2R'`.",
  'big.bar.inner': 'Ein Balken weiter innen',
  'big.bar.inner.text': 'Der Balken steht in einer Spalte weiter innen: die Scheibe dieser Spalte hebt ihn an, und die Lücke ist die gespiegelte Spalte links. Die Züge sind dieselben, nur mit dieser Scheibe.',

  'big.c2.title': '2. Das gelbe Zentrum',
  'big.c2.text': `Ziel: das gelbe Zentrum ganz, auf der Seite gegenüber von Weiß.

Dreh den Würfel um: Gelb oben, das weiße Zentrum unten. Baue gelbe Balken auf der Vorderseite und setz sie genau wie vorher ein: die Scheibe hoch, \`U2\`, die Scheibe zurück. Diese Züge ändern das untere Zentrum nie, also bleibt Weiß ganz.

Sammle gelbe Steine auf der Vorderseite mit \`F\` und den waagerechten inneren Ebenen (\`2U\`, \`2D\` …): sie bewegen nur die seitlichen Zentren. Hol nie einen Stein mit einer senkrechten Scheibe allein (\`2R\`, \`2L\` …), ohne sie zurückzudrehen: das würde das weiße Zentrum zerstören.`,

  'big.sides.title': '3. Das dritte und vierte Zentrum',
  'big.sides.text': `Ziel: zwei seitliche Zentren ganz, nebeneinander in der richtigen Anordnung: mit Weiß oben und Grün vorne ist Rot rechts.

Weiß oben, Gelb unten. Jetzt liegen die Balken waagerecht. Bau zuerst Grün: ein grüner Balken in der oberen Reihe des vorderen Zentrums kommt in ein seitliches Zentrum, dessen Lücke in der unteren Reihe liegt, wie die Fälle zeigen. Halte dann den Würfel mit Grün hinten und bau Rot links: ein roter Balken in der oberen Reihe vorne, die Lücke in der unteren Reihe des linken Zentrums, und \`2U L2 2U'\`. Die Scheibe bringt den Balken nach links, \`L2\` setzt ihn in die Reihe der Lücke, die Scheibe kommt zurück. Das obere, untere, hintere und rechte Zentrum ändern sich nicht.

Bei einem geraden Würfel prüf die Anordnung, bevor du mit Rot anfängst: mit Weiß oben und Grün hinten kommt Rot nach links.`,
  'big.row': 'Ein Balken in der oberen Reihe',
  'big.row.text': 'Der Balken liegt in der oberen Reihe des vorderen Zentrums, die Lücke ist die untere Reihe der Seite, in die er kommt: die Scheibe bringt den Balken hinüber, die Seite macht eine halbe Drehung, die Scheibe kommt zurück.',
  'big.row.turn': 'Ein stehender Balken',
  'big.row.turn.text': 'Der Balken steht in der linken Spalte des vorderen Zentrums: `F` legt ihn in die obere Reihe, dann wie vorher.',
  'big.row.inner': 'Ein Balken weiter innen',
  'big.row.inner.text': 'Der Balken liegt in einer Reihe weiter unten: die Scheibe dieser Reihe nimmt ihn mit, und die Lücke ist die gespiegelte Reihe nahe am unteren Rand.',

  'big.last.title': '4. Die letzten zwei Zentren',
  'big.last.text': `Ziel: alle sechs Zentren ganz.

Halte den Würfel mit Weiß oben und den zwei unfertigen Zentren vorne und rechts. Die Balken gehen von vorne in die rechte Seite: ein Balken in der oberen Reihe vorne, die Lücke in der unteren Reihe des rechten Zentrums, dann \`2U' R2 2U\`. Das linke und das hintere Zentrum bleiben, wie sie sind. Füll das rechte Zentrum Balken für Balken; sobald es ganz ist, ist auch das vordere ganz.`,

  'big.edges.title': '5. Kantenpaarung',
  'big.edges.text': `Ziel: die {pieces} Steine jeder Kante zu einer ganzen Kante verbunden. In diesem Schritt: alle Kanten der oberen und der unteren Ebene; die unfertigen warten in der mittleren Ebene.

Weiß oben. Suche zwei Kantensteine mit denselben zwei Farben. Setz einen an die Kante vorne links und den anderen an die Kante vorne rechts, in unterschiedlicher Höhe und mit gekreuzten Farben: die Farbe, die der linke vorne zeigt, zeigt der rechte auf der rechten Seite. Dann:

- die Scheibe in der Höhe des linken Steins (\`2U'\` für die obere Hälfte) schiebt ihn an die rechte Kante, neben seinen Partner;
- \`R U R'\` legt die verbundene Kante oben ab und bringt eine unfertige Kante von oben nach vorne rechts herunter;
- die Scheibe geht zurück (\`2U\`), und die Zentren sind wieder ganz.

Für einen Stein in der unteren Hälfte ist die Scheibe \`2D\`, zurück mit \`2D'\`. Bei einem größeren Würfel fügst du die Steine derselben Kante einzeln hinzu; bei einem ungeraden Würfel bleibt der mittlere Stein einer Kante in seiner Reihe, und die anderen kommen zu ihm. Dreh die Scheibe immer zurück. Wenn oben alles voll ist, dreh den Würfel um und füll unten genauso.`,
  'big.edges.top': 'Oberer Stein',
  'big.edges.top.text': "Der linke Stein ist in der oberen Hälfte: `2U'` verbindet ihn mit der rechten Kante, `R U R'` legt die Kante oben ab, `2U` stellt die Zentren wieder her.",
  'big.edges.bottom': 'Unterer Stein',
  'big.edges.bottom.text': "Der linke Stein ist in der unteren Hälfte: `2D` verbindet ihn, `R U R'` legt die Kante ab, `2D'` stellt die Zentren wieder her.",
  'big.edges.inner': 'Ein Stein weiter innen',
  'big.edges.inner.text': 'Der Stein liegt näher an der Mitte: die Scheibe in seiner Höhe bringt ihn hinüber; der Rest ist gleich.',

  'big.edges2.title': '6. Die letzten Kanten',
  'big.edges2.text': `Ziel: jede Kante gepaart.

Wenn nur noch die Kanten der mittleren Ebene übrig sind, findet \`R U R'\` oben keine unfertige Kante mehr zum Holen. Nimm stattdessen die Züge für die letzten Kanten: setz zwei unfertige Kanten nach vorne links und vorne rechts, sodass ihre oberen Hälften zusammengehören und ihre unteren Hälften auch, und mach \`2D R F' U R' F 2D'\`. Die Scheibe bewegt die unteren Hälften, \`R F' U R' F\` tauscht die Kanten, ohne die gepaarten zu zerstören, und das Zurückdrehen der Scheibe vervollständigt beide Kanten.

Sind noch vier übrig, mach sie paarweise. Bei einem größeren Würfel nimm die Scheibe in der Höhe der Steine, die getauscht werden.`,
  'big.edges2odd.title': '6. Die letzten Kanten',
  'big.edges2odd.text': `Ziel: jede Kante gepaart.

Wenn nur noch die Kanten der mittleren Ebene übrig sind, findet \`R U R'\` oben keine unfertige Kante mehr zum Holen. Nimm stattdessen die Züge für die letzten Kanten: setz zwei unfertige Kanten nach vorne links und vorne rechts, sodass ihre oberen Hälften zusammengehören und ihre unteren Hälften auch, und mach \`2D R F' U R' F 2D'\`. Die Scheibe bewegt die unteren Hälften, \`R F' U R' F\` tauscht die Kanten, ohne die gepaarten zu zerstören, und das Zurückdrehen der Scheibe vervollständigt beide Kanten.

Nur ein ungerader Würfel hat noch einen Fall: an der letzten Kante sitzt der mittlere Stein richtig, aber die Steine auf beiden Seiten von ihm sind vertauscht, als wäre die Kante an beiden Enden gekippt. Halte sie oben vorne und mach die Züge des Kipp-Falls. Beim 7x7 und größer tauscht \`Rw\` statt der breiten Drehung nur die zwei Steine neben den Ecken, \`3Rw\` auch die nächsten, und so weiter.`,
  'big.edges2.two': 'Zwei Kanten vermischt',
  'big.edges2.two.text': "Die Kanten vorne links und vorne rechts haben jeweils die Steine der anderen; die oberen Hälften gehören zusammen, die unteren auch: `2D R F' U R' F 2D'`.",
  'big.edges2.inner': 'Steine weiter innen',
  'big.edges2.inner.text': 'Dasselbe mit der Scheibe in der Höhe der zu tauschenden Steine.',
  'big.edges2.flip': 'Letzte Kante gekippt (ungerader Würfel)',
  'big.edges2.flip.text': 'An der Kante oben vorne sitzt der mittlere Stein richtig, die anderen Steine sind vertauscht: diese Züge tauschen sie zurück. Sie vermischen auch den Rest der oberen Ebene, den du später sowieso löst.',

  'big.as3.title': '7. Als 3x3 lösen',
  'big.as3.text': `Ziel: der gelöste Würfel.

Jedes Zentrum ist einfarbig und jede Kante ganz. Dreh ab jetzt nur noch die äußeren Seiten (\`R\`, \`U\`, \`F\` …, nie eine Scheibe oder ein w), dann verhält sich der {size} wie ein 3x3. Löse ihn mit den Schritten der 3x3-Lektion: das weiße Kreuz, die weißen Ecken, die mittlere Ebene, dann die gelbe Seite. Die Fälle hier sind zwei 3x3-Schritte, am {size} vorgeführt.

Ein gerader Würfel kann zwei Fälle zeigen, die es beim 3x3 nie gibt. Zeigen beim gelben Kreuz eine oder drei gelbe Kanten nach oben, geh zum nächsten Schritt (OLL-Parität). Sind am Ende zwei Kanten vertauscht und sonst ist nichts falsch, geh zum letzten Schritt (PLL-Parität).`,
  'big.as3odd.title': '7. Als 3x3 lösen',
  'big.as3odd.text': `Ziel: der gelöste Würfel.

Jedes Zentrum ist einfarbig und jede Kante ganz. Dreh ab jetzt nur noch die äußeren Seiten (\`R\`, \`U\`, \`F\` …, nie eine Scheibe oder ein w), dann verhält sich der {size} wie ein 3x3. Löse ihn mit den Schritten der 3x3-Lektion: das weiße Kreuz, die weißen Ecken, die mittlere Ebene, dann die gelbe Seite. Die Fälle hier sind zwei 3x3-Schritte, am {size} vorgeführt.

Ein ungerader Würfel hat hier keine Parität: die festen Steine in der Mitte der Seiten und der Kanten halten alles an seinem Platz wie beim 3x3, also ist jeder Fall einer, den du vom 3x3 kennst.`,

  'big.oll.title': '8. OLL-Parität: eine Kante gekippt',
  'big.oll.text': `Ziel: eine gerade Anzahl gelber Kanten nach oben (0, 2 oder 4), wie beim 3x3.

Ein 3x3 zeigt immer 0, 2 oder 4 Kanten mit Gelb oben. Ein {size} kann eine oder drei zeigen: es sieht aus, als wäre eine einzelne Kante gekippt, was beim 3x3 nicht vorkommen kann. Das ist nicht dein Fehler: die Kantenpaarung hat die Steine dieser Kante andersherum zusammengefügt, und Drehungen der äußeren Seiten können das nicht beheben.

Halte den Würfel mit Gelb oben und einer Kante, deren Gelb nicht nach oben zeigt, vorne, und mach den Algorithmus. Er kippt diese Kante und vermischt auch den Rest der oberen Ebene, was egal ist: mach mit dem gelben Kreuz weiter. Seine breiten Drehungen nehmen alle Ebenen bis zur Mitte mit: am {size} ist das \`{wide}\`.`,
  'big.oll.three': 'Drei Kanten oben',
  'big.oll.three.text': 'Drei gelbe Kanten zeigen nach oben, die vordere nicht: der Algorithmus kippt sie, und alle vier sind oben.',
  'big.oll.one': 'Eine Kante oben',
  'big.oll.one.text': 'Nur eine gelbe Kante zeigt nach oben; halte eine, die nicht nach oben zeigt, vorne. Nach dem Algorithmus zeigen zwei nach oben, und die 3x3-Schritte gehen weiter.',

  'big.pll.title': '9. PLL-Parität: zwei Kanten vertauscht',
  'big.pll.text': `Ziel: der gelöste Würfel.

Am Ende kann ein {size} genau zwei vertauschte Kanten haben, oder in den letzten Schritten passen die gelben Kanten oder Ecken nie alle, egal wie oft du die 3x3-Algorithmen wiederholst. Auch das ist eine Parität: ein 3x3 kann nie nur zwei Steine tauschen.

Halte den Würfel mit Gelb oben und den zwei vertauschten Kanten oben vorne und oben hinten, und mach den Algorithmus: er tauscht diese zwei Kanten und ändert sonst nichts. Sind zwei nebeneinanderliegende Kanten vertauscht, mach den Algorithmus trotzdem einmal und beende dann mit den 3x3-Schritten für die letzte Ebene. Die innere Scheibe des Algorithmus besteht aus allen inneren Ebenen bis zur Mitte: beim 4x4 nur \`2R\`; am {size} dreht \`{wide}2 R2\` sie (die breite Drehung, dann die äußere Seite zurückgedreht).`,
  'big.pll.swap': 'Vordere und hintere Kante vertauscht',
  'big.pll.swap.text': 'Die Kanten oben vorne und oben hinten haben die Plätze getauscht: der Algorithmus tauscht sie zurück.',

  // The guided solve's own parts (core/lessons/guide.js, guidebig.js).
  'guide.hold': "Den ganzen Würfel drehen",
  'guide.hold.text': "Nur die Haltung ändert sich: Dreh den ganzen Würfel wie gezeigt, damit der nächste Schritt von der richtigen Seite beginnt.",
  'guide.flip': "Würfel umdrehen",
  'guide.flip.text': "Dreh den ganzen Würfel um (z2): die fertige Ebene kommt nach unten.",
  'guide.out': "Stein vorbereiten",
  'guide.out.text': "Diese Drehungen bringen den Stein (oder den Balken) dorthin, wo der nächste Fall beginnt; nichts Fertiges geht kaputt.",
  'guide.align': "Obere Ebene ausrichten",
  'guide.align.text': "Dreh die obere Ebene, bis ihre Seiten zu den Ebenen darunter passen.",
  'guide.twist': "Ecke drehen",
  'guide.twist.text': "`R' D' R D` jeweils zweimal, bis die Ecke vorne rechts oben Gelb oben zeigt; die Ebenen darunter sehen durcheinander aus, bis alle vier fertig sind.",
  'guide.next': "Nächste Ecke",
  'guide.next.text': "Dreh nur die obere Ebene: die nächste Ecke kommt nach vorne rechts.",
  'guide.piece': "Drei Mittelsteine tauschen",
  'guide.piece.text': "Wenn kein Balken mehr zu bewegen ist, tauschen diese Züge drei Mittelsteine und sonst nichts: ein Stein kommt auf seine Seite.",
  'guide.wing': "Drei Kantensteine tauschen",
  'guide.wing.text': "Ein kurzer Tausch (Scheibe, Seite, Scheibe zurück, Seite zurück) bewegt drei Kantensteine und nichts Fertiges: ein Stein kommt an seine Kante.",
  'guide.ring': "Zwei Steine einer Kante tauschen",
  'guide.ring.text': "Das Umdrehen auf einer einzigen Scheibe: die zwei Steine dieser Scheibe in der Kante oben vorne tauschen die Plätze; die Mitten bleiben, wie sie sind.",

  'morphix4.intro.title': "Mastermorphix 4x4",
  'morphix5.intro.title': "Mastermorphix 5x5",
  'morphix4.intro.text': "Der Mastermorphix 4x4 ist ein 4x4 in einer vierfarbigen Pyramide: Jede Schicht dreht sich wie beim 4x4, die Teile haben andere Formen.\n\nEr wird wie ein 4x4 gelöst (Zentren, Kanten, dann wie ein 3x3), mit einem Schritt mehr: Jedes Zentrumsteil hat seinen eigenen Platz, den seine Form zeigt.\n\nDie Farbnamen der Schritte sind die eines Würfels; hier gehe nach den Teilen. Das 3D spielt jeden Schritt an diesem Puzzle.",
  'morphix5.intro.text': "Der Mastermorphix 5x5 ist ein 5x5 in einer vierfarbigen Pyramide: Jede Schicht dreht sich wie beim 5x5, die Teile haben andere Formen.\n\nEr wird wie ein 5x5 gelöst (Zentren, Kanten, dann wie ein 3x3), mit einem Schritt mehr: Jedes Zentrumsteil hat seinen eigenen Platz, den seine Form zeigt.\n\nDie Farbnamen der Schritte sind die eines Würfels; hier gehe nach den Teilen. Das 3D spielt jeden Schritt an diesem Puzzle.",
  'morphix5.centres.title': "Letzter Schritt: die Zentren an ihren Platz",
  'morphix5.centres.text': "Ziel: Jedes Zentrumsteil am eigenen Platz und richtig herum, das Puzzle gelöst.\n\n- Sieh zuerst auf die genaue Mitte jedes Zentrums: ein verdrehtes mit den ersten zwei Fällen richten.\n- Setze dann die Teile darum mit Dreierzyklen. Wenn nötig, erst das ganze Puzzle (x, y, z) oder eine Seite drehen, den Zyklus machen und diese Drehung zurücknehmen.",
  'morphix5.centres.half': "Ein Zentrum um eine halbe Drehung verdreht",
  'morphix5.centres.half.text': "Das obere Zentrum ist um eine halbe Drehung verdreht: `R U R' U` fünfmal.",
  'morphix5.centres.quarter': "Zwei Zentren um eine Vierteldrehung verdreht",
  'morphix5.centres.quarter.text': "Das obere und das vordere Zentrum sind um eine Vierteldrehung in Gegenrichtungen verdreht: `4Rw R' U 4Rw' R U'` fünfmal. `4Rw R'` dreht die drei mittleren Schichten zusammen.",
  'morphix5.centres.corners': "Drei Eck-Zentren",
  'morphix5.centres.corners.text': "Drei Teile an den Ecken des vorderen Zentrums wandern im Kreis, sonst bewegt sich nichts: `2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2`.",
  'morphix5.centres.beside': "Drei Kanten-Zentren",
  'morphix5.centres.beside.text': "Drei Teile direkt neben der Mitte des vorderen Zentrums wandern im Kreis, sonst bewegt sich nichts: `2U2 3R2 F 2U2 F' 3R2 F 2U2 F' 2U2`.",
};
