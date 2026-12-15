// Die Lektionen der Twisty-Puzzles auf Deutsch (Schlüssel: core/lessons/twisty.js; Format: core/lessons/words.js).
export default {
  // ---------- Pyraminx ----------
  'pyraminx.method': 'Anfängermethode: Spitzen, Mittelstücke, die gelben Kanten, die letzten drei Kanten',
  'pyraminx.intro.title': 'Die Steine des Pyraminx',
  'pyraminx.intro.text': `Der Pyraminx ist eine Pyramide mit vier Seiten: hier Grün vorne, Blau rechts, Rot links und Gelb unten. Wähle unten eine Art von Steinen und sieh dir die Drehungen an: diese Art behält ihre Farben, der Rest ist grau.

- Spitzen (4): die kleinen Spitzen ganz außen. Jede dreht sich für sich und verlässt nie ihre Ecke.
- Mittelstücke (4): die dreifarbigen Steine direkt unter jeder Spitze. Auch sie bleiben an ihrer Ecke; sie drehen sich nur dort.
- Kanten (6): je zwei Farben, zwischen zwei Ecken. Das sind die Steine, die wirklich herumwandern.

Der Plan: die Spitzen passend drehen, die Mittelstücke um die gelbe Seite ausrichten, die drei gelben Kanten einsetzen, dann die letzten drei Kanten oben lösen.`,
  'pyraminx.intro.tips': 'Spitzen',
  'pyraminx.intro.axials': 'Mittelstücke',
  'pyraminx.intro.edges': 'Kanten',
  'pyraminx.notation.title': 'Wie Züge geschrieben werden',
  'pyraminx.notation.text': `Halte den Pyraminx mit der gelben Seite nach unten und einer Seite zu dir. Jede Ecke hat einen Buchstaben: \`U\` oben, \`L\` links, \`R\` rechts, \`B\` hinten.

- Ein Großbuchstabe dreht diese Ecke mit zwei Ebenen (die Spitze und das Mittelstück mit den Kanten rundherum) um eine Dritteldrehung, im Uhrzeigersinn, wenn du von außen auf die Ecke schaust.
- Ein Kleinbuchstabe dreht nur die Spitze: \`u\`, \`l\`, \`r\`, \`b\`.
- Ein ' dreht andersherum: \`U'\`.

Tippe unten auf jeden Zug, um ihn zu sehen.`,
  'move.pyraminx.U': '`U`: die obere Ecke mit ihren zwei Ebenen, im Uhrzeigersinn von oben gesehen. Die drei oberen Kanten wandern nach rechts.',
  'move.pyraminx.Ui': "`U'`: derselbe obere Teil andersherum. `U` und dann `U'` stellen alles wieder her.",
  'move.pyraminx.u': '`u`: nur die obere Spitze, im Uhrzeigersinn. Sonst bewegt sich nichts, also kannst du Spitzen jederzeit richten.',
  'move.pyraminx.L': '`L`: die linke Ecke mit ihren zwei Ebenen, im Uhrzeigersinn, wenn du auf diese Ecke schaust.',
  'move.pyraminx.R': '`R`: die rechte Ecke mit ihren zwei Ebenen, im Uhrzeigersinn, wenn du auf diese Ecke schaust.',
  'move.pyraminx.B': '`B`: die hintere Ecke mit ihren zwei Ebenen, im Uhrzeigersinn, wenn du von hinten auf sie schaust.',

  'pyraminx.tips.title': '1. Die Spitzen',
  'pyraminx.tips.text': `Ziel: jede Spitze zeigt dieselben Farben wie das Mittelstück direkt darunter.

Sieh dir eine Ecke an: das Mittelstück unter der Spitze hat drei Farben. Dreh die Spitze (\`u\`, \`l\`, \`r\` oder \`b\`, oder dasselbe mit '), bis ihre Farben die des Mittelstücks fortsetzen. Eine Spitze braucht immer nur eine Drehung in die eine oder die andere Richtung.

Das ist der leichteste Schritt, und er wird später nie zerstört: die großen Drehungen nehmen Spitze und Mittelstück zusammen mit.`,
  'pyraminx.tips.one': 'Obere Spitze',
  'pyraminx.tips.one.text': 'Die obere Spitze ist gegen ihr Mittelstück verdreht: `u` dreht sie zurück.',
  'pyraminx.tips.back': 'Hintere Spitze',
  'pyraminx.tips.back.text': "Die hintere Spitze stimmt nicht: `b'` dreht sie gegen den Uhrzeigersinn, bis sie zu ihrem Mittelstück passt.",
  'pyraminx.tips.all': 'Alle vier',
  'pyraminx.tips.all.text': "Alle vier Spitzen stimmen nicht. Mach sie nacheinander: `u`, `l'`, `r` und `b`.",

  'pyraminx.centres.title': '2. Die Mittelstücke um die gelbe Seite',
  'pyraminx.centres.text': `Ziel: die drei Mittelstücke, die die gelbe Seite berühren (links, rechts und hinten), zeigen alle Gelb nach unten, und ihre anderen Farben passen zueinander.

Jedes Mittelstück kann nur auf drei Arten stehen. Dreh \`L\`, \`R\` oder \`B\`, bis das Gelb dieses Mittelstücks nach unten zeigt. Die Spitzen drehen sich mit und bleiben passend. Die obere Ecke ist noch egal.

Sieh von unten hin: die gelbe Seite zeigt jetzt in der Mitte jeder Ecke ein gelbes Dreieck, und jede Seitenfläche zeigt auf ihren zwei unteren Mittelstücken dieselbe Farbe.`,
  'pyraminx.centres.one': 'Ein Mittelstück falsch',
  'pyraminx.centres.one.text': 'Nur das linke Mittelstück ist falsch gedreht: `L` dreht es samt Spitze an seinen Platz.',
  'pyraminx.centres.two': 'Zwei Mittelstücke falsch',
  'pyraminx.centres.two.text': "Das rechte und das hintere Mittelstück sind falsch: `R'` und dann `B`, eins nach dem anderen.",

  'pyraminx.layer.title': '3. Die gelben Kanten',
  'pyraminx.layer.text': `Ziel: die ganze gelbe Seite und an jeder Seite die untere Reihe in einer Farbe. Das ist die erste Ebene.

Suche eine Kante mit Gelb. Ihre andere Farbe sagt, wohin sie gehört: an die Seite, deren Mittelstücke diese Farbe zeigen. Dreh \`U\`, bis die Kante oben an dieser Seite ist, sieh dann, wohin ihr Gelb zeigt, und nimm den passenden Fall. Die gezeigten Fälle bringen die vordere Kante (Grün und Gelb) an ihren Platz; für die anderen Kanten halte das Puzzle mit dieser Seite vorne.

Eine Kante schon unten, aber falsch: hol sie mit einem der Fälle heraus und setz sie neu ein.`,
  'pyraminx.layer.left': 'Oben, Gelb nach links',
  'pyraminx.layer.left.text': "Die Kante ist oben links an der Vorderseite, Grün vorne, Gelb auf der linken Seite: `R U' R'`.",
  'pyraminx.layer.right': 'Oben, Gelb nach rechts',
  'pyraminx.layer.right.text': "Die Kante ist oben rechts an der Vorderseite, Grün vorne, Gelb auf der rechten Seite: `L' U L`.",
  'pyraminx.layer.front': 'Oben, Gelb nach vorne',
  'pyraminx.layer.front.text': "Die Kante ist oben rechts, Gelb vorne: `U R U' R'`.",

  'pyraminx.last.title': '4. Die letzten drei Kanten',
  'pyraminx.last.text': `Ziel: das ganze Puzzle.

Nur der obere Teil fehlt noch: sein Mittelstück und die drei oberen Kanten. Dreh zuerst \`U\`, bis das obere Mittelstück zu den Seiten passt (der Fall "Oben verdreht"). Sieh dir dann die oberen Kanten der Seitenflächen an:

- jede Seite zeigt oben die Farbe der Seite rechts von ihr: die Kanten wandern in die eine Richtung;
- jede Seite zeigt die Farbe der Seite links von ihr: sie wandern in die andere Richtung;
- die Kanten sind an ihrem Platz, aber zwei sind gekippt: der Kipp-Fall.

Sind zwei Kanten gekippt und auch verschoben, mach zuerst einen der Zyklen und sieh noch einmal hin.`,
  'pyraminx.last.right': 'Zyklus, Farbe von rechts',
  'pyraminx.last.right.text': "Jede Seite zeigt oben die Farbe der Seite rechts von ihr: `R U R' U R U R'`.",
  'pyraminx.last.left': 'Zyklus, Farbe von links',
  'pyraminx.last.left.text': "Jede Seite zeigt oben die Farbe der Seite links von ihr: `R' U' R U' R' U' R`.",
  'pyraminx.last.flip': 'Zwei Kanten gekippt',
  'pyraminx.last.flip.text': "Die zwei vorderen oberen Kanten sind an ihrem Platz, aber falsch herum: `R' L R L' U L' U' L`.",
  'pyraminx.last.turn': 'Oben verdreht',
  'pyraminx.last.turn.text': 'Das obere Mittelstück und seine Kanten stehen eine Dritteldrehung falsch: `U` dreht den oberen Teil passend zurück.',

  // ---------- Skewb ----------
  'skewb.method': 'Anfängermethode: die gelbe Seite, die Mittelstücke, die Ecken',
  'skewb.intro.title': 'Die Steine des Skewb',
  'skewb.intro.text': `Der Skewb sieht aus wie ein Würfel, dreht sich aber um seine Ecken: jede Drehung bewegt eine Hälfte des Puzzles, diagonal geschnitten. Wähle unten eine Art von Steinen, um sie in Bewegung zu sehen.

- Ecken (8): je drei Farben.
- Mittelstücke (6): das Quadrat in der Mitte jeder Seite, eine Farbe. Anders als beim 3x3 bewegen auch sie sich.

Farben: Weiß oben, Gelb unten, Grün vorne, Rot rechts. Der Plan: zuerst die gelbe Seite (ihr Mittelstück und vier Ecken), dann die fünf anderen Mittelstücke, dann die oberen Ecken.`,
  'skewb.intro.corners': 'Ecken',
  'skewb.intro.centres': 'Mittelstücke',
  'skewb.notation.title': 'Wie Züge geschrieben werden',
  'skewb.notation.text': `Eine Drehung heißt nach der Ecke, um die sie sich dreht: \`UFR\` ist die Ecke oben-vorne-rechts, \`DBL\` unten-hinten-links und so weiter. Die Drehung bewegt die Hälfte des Puzzles um diese Ecke um eine Dritteldrehung, im Uhrzeigersinn, wenn du direkt auf die Ecke schaust. Ein ' dreht andersherum.

Andere Anleitungen geben vier der Ecken einen einzelnen Buchstaben (R, U, L, B); hier behält jede Ecke ihren vollen Namen, also sagt ein Zug immer genau, welche Ecke du halten musst.

Tippe unten auf jeden Zug, um ihn zu sehen.`,
  'move.skewb.UFR': '`UFR`: die Hälfte um die Ecke oben-vorne-rechts, im Uhrzeigersinn von dieser Ecke aus gesehen. Die drei Seiten an der Ecke wandern reihum ineinander.',
  'move.skewb.UFRi': "`UFR'`: dieselbe Hälfte andersherum. `UFR` und dann `UFR'` stellen das Puzzle wieder her.",
  'move.skewb.UBL': '`UBL`: die Hälfte um die Ecke oben-hinten-links.',
  'move.skewb.DFR': '`DFR`: die Hälfte um die Ecke unten-vorne-rechts; sie bewegt einen Teil der gelben Seite.',

  'skewb.layer.title': '1. Die gelbe Seite',
  'skewb.layer.text': `Ziel: die gelbe Seite ganz (ihr Mittelstück und vier Ecken), und die Seitenfarben jeder Ecke passen zu den Mittelstücken daneben.

Fang mit dem gelben Mittelstück unten an. Eine gelbe Ecke gehört zwischen die zwei Mittelstücke ihrer anderen Farben. Die meisten Ecken kommen mit ein oder zwei Drehungen hinein: bring die Ecke über ihren Platz und dreh sie dann nach unten. Achte auf die anderen gelben Ecken: eine Drehung, die eine von ihnen anhebt, musst du wieder rückgängig machen.

Die Fälle zeigen die letzte Ecke (Rot-Gelb-Grün, vorne rechts unten).`,
  'skewb.layer.left': 'Oben vorne links',
  'skewb.layer.left.text': "Die Ecke ist oben-vorne-links, ihr Gelb zeigt nach links: `UFR'` dreht sie nach unten an ihren Platz.",
  'skewb.layer.back': 'Oben hinten rechts',
  'skewb.layer.back.text': 'Die Ecke ist oben-hinten-rechts, ihr Gelb zeigt nach hinten: `UFR` dreht sie nach unten.',
  'skewb.layer.twisted': 'Am Platz, verdreht',
  'skewb.layer.twisted.text': "Die Ecke ist an ihrem Platz, Gelb zeigt nach vorne: `UFL UFR UFL' UFR'` dreht sie richtig.",
  'skewb.layer.up': 'Oben, Gelb oben',
  'skewb.layer.up.text': "Die Ecke ist oben-hinten-rechts mit Gelb oben: `UFR' UFL UFR' UFL'`.",

  'skewb.centres.title': '2. Die Mittelstücke',
  'skewb.centres.text': `Ziel: alle sechs Mittelstücke an ihrem Platz, die gelbe Seite noch ganz.

Gelb bleibt unten. Die vier seitlichen Mittelstücke und das obere können vertauscht sein; die Ecken zählen in diesem Schritt nicht. Das Werkzeug ist der Sledgehammer \`UFR' UFL UFR UFL'\` und sein Spiegelbild: zwei davon von zwei Seiten lassen drei Mittelstücke reihum wandern und lassen die gelbe Seite, wie sie war.

Suche drei Mittelstücke, die reihum wandern (jedes am Platz des nächsten), und nimm einen Fall. Sind zwei Paare vertauscht, nimm den letzten Fall.`,
  'skewb.centres.right': 'Oben, vorne und hinten',
  'skewb.centres.right.text': "Blau ist oben, Weiß vorne, Grün hinten: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'skewb.centres.left': 'Andersherum',
  'skewb.centres.left.text': "Blau vorne, Weiß hinten, Grün oben: `UFR' UFL UFR UFL' UBL' UBR UBL UBR'`.",
  'skewb.centres.pairs': 'Zwei Paare vertauscht',
  'skewb.centres.pairs.text': "Vorne und hinten vertauscht, links und rechts vertauscht: `(UBL UBR UFL' UFR')x2 UFL UFR UBR UFL UBR' UFL' UBR' UFR'`.",

  'skewb.corners.title': '3. Die oberen Ecken',
  'skewb.corners.text': `Ziel: das ganze Puzzle.

Jetzt sind nur noch die vier oberen Ecken übrig. Mit der gelben Seite und den Mittelstücken an ihrem Platz stehen sie immer an den richtigen Plätzen; sie können nur verdreht sein (Weiß nicht oben). Der doppelte Sledgehammer, \`(UFR' UFL UFR UFL')x2\`, dreht alle vier oberen Ecken und sonst nichts.

Sieh dir an, wohin die weißen Aufkleber der oberen Ecken zeigen, und wähle den Fall. Ist deiner nicht dabei, mach den ersten Fall einmal und sieh noch einmal hin.`,
  'skewb.corners.four': 'Vier verdreht',
  'skewb.corners.four.text': "Keine der oberen Ecken zeigt Weiß oben, wie im Bild: `(UFR' UFL UFR UFL')x2`.",
  'skewb.corners.other': 'Vier verdreht, andersherum',
  'skewb.corners.other.text': "Alle vier sind andersherum verdreht: `(UFL UFR' UFL' UFR)x2`.",
  'skewb.corners.two': 'Zwei verdreht',
  'skewb.corners.two.text': "Nur zwei gegenüberliegende Ecken (vorne rechts und hinten links) sind verdreht: zwei doppelte Sledgehammer, `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",

  // ---------- Skewb Diamond ----------
  'diamond.method': 'Anfängermethode: drei Ecken, die anderen drei, dann die freien Dreiecke',
  'diamond.intro.title': 'Die Steine des Skewb Diamond',
  'diamond.intro.text': `Der Skewb Diamond ist ein Oktaeder: acht dreieckige Flächen, jede in ihrer eigenen Farbe. Er dreht sich wie ein Skewb: eine Hälfte des Puzzles dreht sich um ein Drittel um die Mitte einer Fläche.

Diese Methode dreht nur vier Flächen: Orange (oben, vorne, links), Rot (oben, hinten, rechts), Grün (unten, vorne, rechts) und Gelb (unten, hinten, links). Keine zwei davon teilen sich eine Kante.

- Ecken (6): die Spitzen, je vier Farben. Sie müssen an ihren Platz und richtig herum stehen.
- Feste Dreiecke (4): die Mitten der vier Flächen, die du drehst. Sie drehen sich nur auf der Stelle und gehen nie weg: sie zeigen, wohin jede Farbe gehört.
- Freie Dreiecke (4): die Mitten der anderen vier Flächen (Weiß, Lila, Blau und Rosa). Sie wandern von Fläche zu Fläche.

Der Plan: die obere, linke und hintere Ecke; dann die vordere, rechte und untere; dann die vier freien Dreiecke.`,
  'diamond.intro.corners': 'Ecken',
  'diamond.intro.fixed': 'Feste Dreiecke',
  'diamond.intro.free': 'Freie Dreiecke',
  'diamond.notation.title': 'Wie Züge geschrieben werden',
  'diamond.notation.text': `Eine Drehung heißt nach der Fläche, um die sie sich dreht: \`UBR\` ist die rote Fläche oben-hinten-rechts, \`DFR\` die grüne Fläche unten-vorne-rechts. Die Hälfte des Puzzles um diese Fläche dreht sich um ein Drittel, im Uhrzeigersinn, wenn du direkt auf die Fläche schaust. Ein ' dreht andersherum.

Diese Lektion dreht nur vier Flächen: \`UFL\` (Orange), \`UBR\` (Rot), \`DFR\` (Grün) und \`DBL\` (Gelb). Tippe unten auf jeden Zug, um ihn zu sehen.`,
  'move.diamond.UBR': '`UBR`: die Hälfte um die rote Fläche (oben, hinten, rechts), im Uhrzeigersinn von dieser Fläche aus gesehen.',
  'move.diamond.UBRi': "`UBR'`: dieselbe Hälfte andersherum.",
  'move.diamond.UFL': '`UFL`: die Hälfte um die orange Fläche (oben, vorne, links).',
  'move.diamond.DFR': '`DFR`: die Hälfte um die grüne Fläche (unten, vorne, rechts).',
  'move.diamond.DBL': '`DBL`: die Hälfte um die gelbe Fläche (unten, hinten, links).',

  'diamond.top.title': '1. Die obere, linke und hintere Ecke',
  'diamond.top.text': `Ziel: die drei Ecken um die lila Fläche (die obere, linke und hintere Spitze) an ihrem Platz und richtig herum. Eine Ecke stimmt, wenn jede ihrer vier Farben auf der Fläche dieser Farbe liegt; die festen Dreiecke zeigen, wohin jede Farbe gehört.

Füll einen Platz nach dem anderen. Halte das Puzzle so, dass der Platz, den du füllst, die obere Spitze ist: dreh das ganze Puzzle um die grüne Fläche, dann kommt die linke oder hintere Spitze dorthin. Such die Ecke unter der vorderen, rechten und unteren und bring sie mit \`DFR\` zur unteren Spitze. Drei Züge bringen sie hoch; welche drei, hängt davon ab, wie sie steht: \`UBR' DFR' UBR\` oder \`UFL DFR UFL'\`. Kommt sie verkehrt herum an, dreht \`UBR' DBL DFR' UBR UFL'\` sie an ihrem Platz um. Steht die gesuchte Ecke auf einem falschen oberen Platz, bring zuerst irgendeine untere Ecke dorthin, um sie herauszuschlagen.

Die vordere, rechte und untere Ecke und die freien Dreiecke dürfen durcheinander geraten: sie kommen später.`,
  'diamond.top.right': 'Rot auf Gelb',
  'diamond.top.right.text': "Die Ecke ist an der unteren Spitze, ihr roter Aufkleber (die Farbe der rechten Fläche) auf der gelben Fläche: `UBR' DFR' UBR`.",
  'diamond.top.left': 'Rot auf Grün',
  'diamond.top.left.text': "Gleicher Platz, ihr roter Aufkleber auf der grünen Fläche: `UFL DFR UFL'`.",
  'diamond.top.turn': 'An der rechten Spitze',
  'diamond.top.turn.text': "Die Ecke ist an der rechten Spitze: `DFR` bringt sie zur unteren Spitze, dann `UBR' DFR' UBR`.",
  'diamond.top.flip': 'Verkehrt herum',
  'diamond.top.flip.text': "Die Ecke ist an der oberen Spitze, aber verkehrt herum: `UBR' DBL DFR' UBR UFL'`.",

  'diamond.bottom.title': '2. Die vordere, rechte und untere Ecke',
  'diamond.bottom.text': `Ziel: alle sechs Ecken an ihrem Platz und richtig herum.

Die drei übrigen Ecken liegen alle um die grüne Fläche, also bewegt \`DFR\` sie und keine andere. Dreh, bis sie an ihren Plätzen sind. Dann stehen keine oder zwei verkehrt herum, nie eine. \`DFR UFL' DBL UBR DBL' UFL\` dreht die vordere und die rechte Ecke um und lässt die anderen Ecken stehen: halte das Puzzle so, dass die beiden umzudrehenden vorne und rechts sind (dreh es um die grüne Fläche).`,
  'diamond.bottom.turn': 'Eine Drehung',
  'diamond.bottom.turn.text': 'Die drei Ecken wandern reihum: `DFR`.',
  'diamond.bottom.back': 'Andersherum',
  'diamond.bottom.back.text': "Sie wandern andersherum: `DFR'`.",
  'diamond.bottom.twist': 'Zwei verkehrt herum',
  'diamond.bottom.twist.text': "Alle an ihrem Platz, die vordere und die rechte Ecke verkehrt herum: `DFR UFL' DBL UBR DBL' UFL`.",

  'diamond.centres.title': '3. Die freien Dreiecke',
  'diamond.centres.text': `Ziel: das ganze Puzzle.

Nur die vier freien Dreiecke sind übrig (Weiß, Lila, Blau und Rosa); die Folgen unten bewegen nichts anderes. Ist eines schon auf seiner Fläche, halte das Puzzle so, dass es oben-hinten-links ist (gegenüber der grünen Fläche, du drehst weiter dieselben vier Flächen). \`(UFL UBR' UFL' UBR')x2\` lässt die anderen drei in eine Richtung wandern, \`(UBR UFL UBR UFL')x2\` in die andere.

Ist keines auf seiner Fläche, sind sie in zwei Paaren vertauscht: halte das Puzzle so, dass das Dreieck oben-hinten-links und das oben-vorne-rechts ein Paar sind, und nimm \`UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'\`.`,
  'diamond.centres.anti': 'Drei wandern',
  'diamond.centres.anti.text': "Lila stimmt; Weiß, Blau und Rosa wandern reihum: `(UFL UBR' UFL' UBR')x2`.",
  'diamond.centres.clock': 'Andersherum',
  'diamond.centres.clock.text': "Lila stimmt; die anderen drei wandern andersherum: `(UBR UFL UBR UFL')x2`.",
  'diamond.centres.swap': 'Zwei Paare',
  'diamond.centres.swap.text': "Keines stimmt: Lila und Weiß sind vertauscht, ebenso Blau und Rosa: `UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'`.",

  // ---------- Dino ----------
  'dino.method': 'Anfängermethode: drei Kanten um eine Ecke, die sechs daneben, die letzten drei',
  'dino.intro.title': 'Die Steine des Dino Cube',
  'dino.intro.text': `Der Dino Cube hat nur Kanten: zwölf Steine mit je zwei Farben. Eine Drehung dreht eine Ecke und die drei Kanten um sie herum um ein Drittel. Die Farben sind wie beim 3x3: Weiß oben, Gelb unten, Grün vorne, Rot rechts.

Da es keine Mittelstücke gibt, entscheiden die Kanten, wohin jede Farbe gehört. Eine Kante kann an ihrem eigenen Platz nie gekippt stehen: eine, die gekippt aussieht, steht an einem falschen Platz.

Der Plan: die drei Kanten um die Ecke unten-hinten-links, die sechs Kanten daneben, dann die letzten drei um die Ecke oben-vorne-rechts.`,
  'dino.intro.first': 'Die ersten drei',
  'dino.intro.middle': 'Die sechs in der Mitte',
  'dino.intro.last': 'Die letzten drei',
  'dino.notation.title': 'Wie Züge geschrieben werden',
  'dino.notation.text': `Eine Drehung heißt nach ihrer Ecke: \`UFR\` oben-vorne-rechts, \`DFR\` unten-vorne-rechts. Sie dreht die drei Kanten um diese Ecke um ein Drittel, im Uhrzeigersinn, wenn du auf die Ecke schaust. Ein ' dreht andersherum.

Tippe unten auf jeden Zug, um ihn zu sehen.`,
  'move.dino.UFR': '`UFR`: die drei Kanten um die Ecke oben-vorne-rechts wandern reihum, im Uhrzeigersinn von der Ecke aus gesehen.',
  'move.dino.UFRi': "`UFR'`: dieselben drei Kanten andersherum.",
  'move.dino.UFL': '`UFL`: die drei Kanten um die Ecke oben-vorne-links.',
  'move.dino.UBL': '`UBL`: die drei Kanten um die Ecke oben-hinten-links.',
  'move.dino.DFR': '`DFR`: die drei Kanten um die Ecke unten-vorne-rechts.',

  'dino.first.title': '1. Drei Kanten um eine Ecke',
  'dino.first.text': `Ziel: die drei Kanten um die Ecke unten-hinten-links: Gelb-Blau (unten hinten), Gelb-Orange (unten links) und Blau-Orange (hinten links).

Sie kommen nach Augenmaß hinein, eine nach der anderen, mit Drehungen von Ecken, die die schon gesetzten nicht berühren. Prüf, dass Gelb, Blau und Orange um diese Ecke in derselben Reihenfolge liegen wie auf einem gelösten Würfel; in der Spiegelreihenfolge passen die letzten Kanten nicht.

Die Fälle zeigen die letzte der drei, Blau-Orange.`,
  'dino.first.back': 'Oben hinten',
  'dino.first.back.text': "Blau-Orange ist oben hinten, Blau zeigt nach oben: `UBL'`.",
  'dino.first.left': 'Oben links',
  'dino.first.left.text': 'Sie ist oben links, Orange zeigt nach oben: `UBL`.',
  'dino.first.far': 'Vorne links',
  'dino.first.far.text': 'Sie ist vorne links, Orange zeigt nach links: `UFL` bringt sie hoch, dann `UBL`.',

  'dino.middle.title': '2. Die sechs daneben',
  'dino.middle.text': `Ziel: die sechs Kanten, die die ersten drei berühren: unten vorne, unten rechts, vorne links, oben links, oben hinten und hinten rechts.

Jede kommt mit drei Drehungen hinein, und die ersten drei Kanten bewegen sich nie. Dreh eine Ecke des Platzes, den du füllst, so dass die falsche Kante dort neben eine freie Ecke kommt; dreh die freie Ecke, bis die richtige Kante auf diesem gemeinsamen Platz steht; dreh die erste Ecke zurück. Gegen Ende ist die freie Ecke die oben-vorne-rechts (ihre drei Kanten sind noch nicht gelöst):
- oben links: \`UFL\`, dann \`UFR\` oder \`UFR'\`, dann \`UFL'\`;
- unten vorne: \`DFR\`, dann \`UFR\` oder \`UFR'\`, dann \`DFR'\`.
Solange mehr Plätze frei sind, kommt eine Kante oft mit einer einzigen Drehung hinein.

Die Fälle zeigen die letzte der sechs.`,
  'dino.middle.side': 'Von vorne rechts',
  'dino.middle.side.text': "Orange-Weiß (oben links) ist vorne rechts, Orange zeigt zu dir: `UFL UFR UFL'`.",
  'dino.middle.top': 'Von oben rechts',
  'dino.middle.top.text': "Orange-Weiß ist oben rechts, Weiß zeigt nach oben: `UFL UFR' UFL'`.",
  'dino.middle.down': 'Unten vorne',
  'dino.middle.down.text': "Gelb-Grün (unten vorne) ist oben vorne, Gelb zeigt nach oben: `DFR UFR' DFR'`.",

  'dino.last.title': '3. Die letzten drei',
  'dino.last.text': `Ziel: das ganze Puzzle.

Nur die drei Kanten um die Ecke oben-vorne-rechts sind übrig. Wenn alle anderen stimmen, stimmen sie entweder auch oder sind eine Drehung dieser Ecke entfernt: \`UFR\` oder \`UFR'\`. Passen sie nicht, wurden die ersten drei Kanten in Spiegelreihenfolge gesetzt (siehe Schritt 1).`,
  'dino.last.clock': 'In eine Richtung',
  'dino.last.clock.text': 'Die drei wandern reihum: `UFR`.',
  'dino.last.anti': 'Andersherum',
  'dino.last.anti.text': "Sie wandern andersherum: `UFR'`.",

  // ---------- 2x2x3 ----------
  'tower.method': 'Anfängermethode: die gelbe Ebene, die Mitte, die weiße Ebene',
  'tower.intro.title': 'Die Steine des 2x2x3',
  'tower.intro.text': `Der 2x2x3 ist ein 2x2 mit einer zusätzlichen mittleren Ebene. Oben und unten drehen sich in Vierteldrehungen; die vier Seiten nur in halben Drehungen, sonst würde das Puzzle seine Form ändern.

- Untere Ecken (4) mit Gelb, obere Ecken (4) mit Weiß.
- Mittelsteine (4): je zwei Farben, zwischen den oberen und den unteren Ecken.

Weil sich die Seiten nur halb drehen, zeigt das Weiß oder Gelb einer Ecke immer nach oben oder nach unten. Der Plan: die gelbe Ebene, dann die Mitte, dann die weißen Ecken.`,
  'tower.intro.bottom': 'Gelbe Ebene',
  'tower.intro.middle': 'Mitte',
  'tower.intro.top': 'Weiße Ebene',
  'tower.notation.title': 'Wie Züge geschrieben werden',
  'tower.notation.text': `Wie beim 3x3: \`U\` dreht die obere Ebene eine Vierteldrehung im Uhrzeigersinn von oben gesehen, \`D\` die untere (im Uhrzeigersinn von unten gesehen), ' andersherum. Die Seiten drehen sich nur in halben Drehungen: \`R2\`, \`L2\`, \`F2\`, \`B2\` (eine halbe Drehung der rechten Hälfte und so weiter).

Tippe unten auf jeden Zug, um ihn zu sehen.`,
  'move.tower.U': '`U`: die obere Ebene eine Vierteldrehung, im Uhrzeigersinn von oben gesehen.',
  'move.tower.Ui': "`U'`: die obere Ebene andersherum.",
  'move.tower.D': '`D`: die untere Ebene eine Vierteldrehung, im Uhrzeigersinn von unten gesehen.',
  'move.tower.R2': '`R2`: die ganze rechte Hälfte (oben, Mitte und unten) eine halbe Drehung: die oberen rechten Ecken gehen nach unten und die unteren nach oben.',
  'move.tower.F2': '`F2`: die vordere Hälfte eine halbe Drehung.',

  'tower.bottom.title': '1. Die gelbe Ebene',
  'tower.bottom.text': `Ziel: die vier gelben Ecken unten, jede zwischen den richtigen Farben.

Setz die ersten Ecken intuitiv mit halben Drehungen ein. Bring die letzte mit \`U\` in der oberen Ebene genau über ihren Platz und nimm dann den Fall: sie kommt nach unten, ohne die anderen gelben Ecken zu bewegen.

Die Fälle zeigen die letzte Ecke, Rot-Gelb-Grün (vorne rechts, unten).`,
  'tower.bottom.above': 'Genau darüber',
  'tower.bottom.above.text': "Die Ecke ist genau über ihrem Platz, Gelb oben: `R2 U R2 U' R2`.",
  'tower.bottom.back': 'Hinten',
  'tower.bottom.back.text': "Sie ist oben hinten rechts: `U` bringt sie über ihren Platz, dann `R2 U R2 U' R2`.",

  'tower.middle.title': '2. Die Mitte',
  'tower.middle.text': `Ziel: die vier Mittelsteine an ihrem Platz, die gelbe Ebene noch ganz.

Ein Mittelstein gehört zwischen die zwei Seiten seiner Farben. Zwei kurze Algorithmen lassen die gelbe Ebene stehen: einer tauscht die beiden rechten Mittelsteine, der andere lässt drei reihum wandern. Die obere Ebene kann dabei durcheinanderkommen; sie ist als Nächstes dran.`,
  'tower.middle.swap': 'Zwei vertauscht',
  'tower.middle.swap.text': 'Die zwei Steine auf der rechten Seite sind vertauscht: `R2 U2 R2 U2 R2 U2`.',
  'tower.middle.cycle': 'Drei wandern reihum',
  'tower.middle.cycle.text': "Die Steine vorne rechts, hinten rechts und vorne links wandern reihum: `R2 D' U F2 D U'`.",

  'tower.top.title': '3. Die weiße Ebene',
  'tower.top.text': `Ziel: das ganze Puzzle.

Dreh \`U\`, bis mindestens eine weiße Ecke an ihrem Platz ist. Passen dann alle vier, bist du fertig; sonst wandern drei reihum. Halte das Puzzle so, dass die richtige Ecke dort ist, wo das Bild sie zeigt, und nimm den Fall.`,
  'tower.top.turn': 'Oben verdreht',
  'tower.top.turn.text': 'Die weißen Ecken sind in der richtigen Reihenfolge, aber die obere Ebene steht eine Vierteldrehung falsch: `U`.',
  'tower.top.right': 'Hinten rechts stimmt',
  'tower.top.right.text': "Nur die Ecke hinten rechts stimmt; die anderen wandern reihum: `F2 U F2 R2 D R2 D' R2 U R2`.",
  'tower.top.left': 'Vorne links stimmt',
  'tower.top.left.text': "Nur die Ecke vorne links stimmt: `R2 U' F2 D R2 D' R2 U F2 R2`.",

  // ---------- Floppy ----------
  'floppy.method': 'Anfängermethode: die hintere Reihe Stein für Stein, die rechte Kante, dann vorne',
  'floppy.intro.title': 'Die Steine des Floppy Cube',
  'floppy.intro.text': `Der Floppy Cube ist eine einzige Ebene eines 3x3: Weiß oben, Gelb unten. Jede seitliche Reihe dreht sich nur in halben Drehungen, wodurch sie umgedreht wird.

- Ecken (4): sie wandern von Platz zu Platz.
- Kanten (4): jede bleibt auf ihrer Seite; eine Drehung kippt sie nur (Weiß oben oder unten).
- Das Mittelstück bewegt sich nie.

Der Plan: die Ecke hinten links, die hintere und die linke Kante, die Ecke hinten rechts, die rechte Kante und zuletzt die vordere Reihe.`,
  'floppy.intro.corners': 'Ecken',
  'floppy.intro.edges': 'Kanten',
  'floppy.notation.title': 'Wie Züge geschrieben werden',
  'floppy.notation.text': `\`R2\` dreht die rechte Reihe um, \`L2\` die linke, \`F2\` die vordere und \`B2\` die hintere. Jede ist eine halbe Drehung; andere Drehungen gibt es nicht.

Tippe unten auf jeden Zug, um ihn zu sehen.`,
  'move.floppy.R2': '`R2`: die rechte Reihe eine halbe Drehung. Ihre zwei Ecken tauschen und drehen sich um, ihre Kante kippt.',
  'move.floppy.L2': '`L2`: die linke Reihe eine halbe Drehung.',
  'move.floppy.F2': '`F2`: die vordere Reihe eine halbe Drehung.',
  'move.floppy.B2': '`B2`: die hintere Reihe eine halbe Drehung.',

  'floppy.corner.title': '1. Die Ecke hinten links',
  'floppy.corner.text': `Ziel: die Ecke Orange-Blau hinten links.

Noch ist nichts gelöst, also geht jede Drehung: eine halbe Drehung einer Reihe tauscht ihre zwei Ecken. Steht die Ecke hinten links, zeigt sie immer Weiß oben, und ihre orange und blaue Seite passen zur linken und zur hinteren Kante.`,
  'floppy.corner.left': 'Vorne links',
  'floppy.corner.left.text': 'Die Ecke ist vorne links, Gelb oben: `L2`.',
  'floppy.corner.back': 'Hinten rechts',
  'floppy.corner.back.text': 'Sie ist hinten rechts: `B2`.',
  'floppy.corner.across': 'Vorne rechts',
  'floppy.corner.across.text': 'Sie ist vorne rechts: `F2` bringt sie nach vorne links, dann `L2`.',

  'floppy.edges.title': '2. Die hintere und die linke Kante',
  'floppy.edges.text': `Ziel: die hintere und die linke Kante mit Weiß oben, die Ecke hinten links noch an ihrem Platz.

Eine Kante verlässt nie ihre Seite; sie kann nur verkehrt herum liegen (Gelb oben). Eine halbe Drehung würde sie kippen, aber auch die Ecke bewegen, also nimm drei: \`L2 B2 L2\` kippt die hintere Kante, \`B2 L2 B2\` die linke. Die Ecke hinten links kommt jedes Mal zurück; rechts und vorne dürfen durcheinander geraten, sie kommen später.`,
  'floppy.edges.back': 'Hintere Kante',
  'floppy.edges.back.text': 'Die hintere Kante zeigt Gelb: `L2 B2 L2`.',
  'floppy.edges.left': 'Linke Kante',
  'floppy.edges.left.text': 'Die linke Kante zeigt Gelb: `B2 L2 B2`.',
  'floppy.edges.both': 'Beide',
  'floppy.edges.both.text': 'Beide zeigen Gelb: eine nach der anderen, `L2 B2 L2 B2 L2 B2`.',

  'floppy.corner2.title': '3. Die Ecke hinten rechts',
  'floppy.corner2.text': `Ziel: auch die Ecke Rot-Blau hinten rechts.

Sie ist jetzt vorne rechts oder vorne links. Von vorne rechts bringt \`R2\` sie hinein; von vorne links bringt \`F2\` sie zuerst nach vorne rechts, also \`F2 R2\`. Keiner der beiden berührt die Ecke hinten links oder die hintere und die linke Kante.`,
  'floppy.corner2.front': 'Vorne rechts',
  'floppy.corner2.front.text': 'Die Ecke ist vorne rechts, Gelb oben: `R2`.',
  'floppy.corner2.left': 'Vorne links',
  'floppy.corner2.left.text': 'Sie ist vorne links, Weiß oben: `F2 R2`.',

  'floppy.right.title': '4. Die rechte Kante',
  'floppy.right.text': `Ziel: auch die rechte Kante mit Weiß oben.

Zeigt sie Gelb, kippt \`R2 F2 R2 F2 R2\` sie und lässt die ganze hintere Reihe stehen. Nur die vordere Reihe ändert sich.`,
  'floppy.right.flip': 'Rechte Kante gekippt',
  'floppy.right.flip.text': 'Die rechte Kante zeigt Gelb: `R2 F2 R2 F2 R2`.',

  'floppy.front.title': '5. Die vordere Reihe',
  'floppy.front.text': `Ziel: das ganze Puzzle.

Nur die vordere Reihe ist übrig: ihre Kante und ihre zwei Ecken. Sie stimmen gemeinsam: entweder schon jetzt, oder \`F2\` richtet alle drei auf einmal (die Kante kippt, und die zwei Ecken tauschen an ihren Platz).`,
  'floppy.front.flip': 'Vordere Reihe',
  'floppy.front.flip.text': 'Die vordere Kante zeigt Gelb, und die vorderen Ecken sind vertauscht: `F2`.',

  // ---------- FTO ----------
  'fto.method': 'Anfängermethode: Ecken, Kanten, dann Mittelstücke mit Kommutatoren',
  'fto.intro.title': 'Die Steine des FTO',
  'fto.intro.text': `Der FTO (Face-Turning Octahedron) hat acht dreieckige Flächen; jede Fläche dreht sich um eine Dritteldrehung.

- Ecken (6): die Spitzen, je vier Farben.
- Kanten (12): zwei Farben, zwischen zwei Flächen.
- Mittelstücke (24): kleine einfarbige Dreiecke, drei auf jeder Fläche.

Der Plan: die Ecken mit einfachen Flächendrehungen richten, dann Kanten zu dritt reihum wandern lassen, dann Mittelstücke zu dritt. Jeder Zyklus lässt alles andere stehen, also bleibt Fertiges fertig.`,
  'fto.intro.corners': 'Ecken',
  'fto.intro.edges': 'Kanten',
  'fto.intro.centres': 'Mittelstücke',
  'fto.notation.title': 'Wie Züge geschrieben werden',
  'fto.notation.text': `Halte den FTO mit der weißen Fläche oben und der roten Fläche vorne. \`U\` ist die obere Fläche, \`F\` die vordere, \`BR\` und \`BL\` die oberen Flächen hinten rechts und hinten links; \`R\`, \`L\` und \`B\` sind die unteren Flächen rechts, links und hinten, \`D\` die untere. Ein Buchstabe dreht diese Fläche eine Dritteldrehung im Uhrzeigersinn, wenn du auf sie schaust; ' andersherum.

Tippe unten auf jeden Zug, um ihn zu sehen.`,
  'move.fto.U': '`U`: die obere Fläche eine Dritteldrehung, im Uhrzeigersinn von oben gesehen.',
  'move.fto.Ui': "`U'`: die obere Fläche andersherum.",
  'move.fto.F': '`F`: die vordere Fläche, im Uhrzeigersinn, so wie du sie siehst.',
  'move.fto.R': '`R`: die untere rechte Fläche.',
  'move.fto.BR': '`BR`: die obere Fläche hinten rechts.',

  'fto.corners.title': '1. Die Ecken',
  'fto.corners.text': `Ziel: alle sechs Ecken an ihrem Platz und richtig gedreht. Kanten und Mittelstücke zählen noch nicht.

Eine Flächendrehung lässt die drei Ecken dieser Fläche reihum wandern, also kommen die meisten Ecken mit ein oder zwei Drehungen an ihren Platz: bring eine Ecke neben ihren Platz und dreh sie hinein. Eine Ecke am Platz, aber verdreht, wird zusammen mit einer anderen gerichtet.`,
  'fto.corners.turn': 'Oben verdreht',
  'fto.corners.turn.text': 'Die drei oberen Ecken wandern reihum: `U`.',
  'fto.corners.cycle': 'Drei Ecken',
  'fto.corners.cycle.text': "Zwei obere Ecken und eine untere wandern reihum: `U F' U'`.",
  'fto.corners.twist': 'Zwei verdreht',
  'fto.corners.twist.text': "Zwei obere Ecken sind an ihrem Platz, aber verdreht: `R U R' F' U'`.",

  'fto.edges.title': '2. Die Kanten',
  'fto.edges.text': `Ziel: die Ecken und alle zwölf Kanten an ihrem Platz.

Der Algorithmus \`F U F U' F' U'\` lässt drei Kanten reihum wandern und jede Ecke, wo sie war. Wende ihn immer wieder an: setz jedes Mal eine Kante richtig. Um Kanten anderswo zu erreichen, dreh eine Fläche so, dass die Kanten dorthin kommen, wo der Algorithmus wirkt, mach den Algorithmus und dreh die Fläche zurück.`,
  'fto.edges.right': 'Drei Kanten',
  'fto.edges.right.text': "Drei Kanten nahe vorne-oben wandern reihum: `F U F U' F' U'`.",
  'fto.edges.left': 'Andersherum',
  'fto.edges.left.text': "Dieselben drei Kanten andersherum: `U F U F' U' F'`.",

  'fto.centres.title': '3. Die Mittelstücke',
  'fto.centres.text': `Ziel: das ganze Puzzle.

Mittelstücke bewegt man mit einem Kommutator: zuerst bringt eine kurze Zugfolge ein Mittelstück dorthin, wo eine andere Flächendrehung es mitnehmen kann, dann diese Drehung, dann die Zugfolge rückgängig, dann die Drehung rückgängig. Alle Ecken und Kanten kommen zurück; nur drei Mittelstücke tauschen die Plätze.

\`U F R F' U' L U F R' F' U' L'\` ist so aufgebaut: (\`U F R F' U'\`) \`L\` (\`U F R' F' U'\`) \`L'\`.`,
  'fto.centres.right': 'Drei Mittelstücke',
  'fto.centres.right.text': "Drei Mittelstücke wandern reihum: `U F R F' U' L U F R' F' U' L'`.",
  'fto.centres.left': 'Andersherum',
  'fto.centres.left.text': "Dieselben drei Mittelstücke andersherum: `L U F R F' U' L' U F R' F' U'`.",

  // ---------- Megaminx ----------
  'megaminx.method': 'Anfängermethode: Ebene für Ebene, wie ein 3x3',
  'megaminx.intro.title': 'Die Steine des Megaminx',
  'megaminx.intro.text': `Der Megaminx ist ein Dodekaeder: zwölf fünfeckige Seiten, jede in einer Farbe. Er wird wie ein 3x3 gelöst, Ebene für Ebene, nur mit mehr Steinen.

- Mittelstücke (12): sie verlassen nie ihren Platz; sie geben die Farbe jeder Seite an.
- Kanten (30): zwei Farben.
- Ecken (20): drei Farben.

Wir beginnen mit der grauen Seite unten und arbeiten uns hoch bis zur weißen Seite oben: der graue Stern, die grauen Ecken, die Ebenen dazwischen, dann die weiße Seite in vier Schritten, die du vielleicht vom 3x3 kennst.`,
  'megaminx.intro.centres': 'Mittelstücke',
  'megaminx.intro.edges': 'Kanten',
  'megaminx.intro.corners': 'Ecken',
  'megaminx.notation.title': 'Wie Züge geschrieben werden',
  'megaminx.notation.text': `Halte ihn mit Weiß oben und Grün vorne. \`U\` ist die obere Seite, \`F\` die vordere; \`R\` (Rot) und \`L\` (Violett) sind die oberen Seiten neben der vorderen, \`BR\` und \`BL\` die oberen Seiten hinten. Darunter liegen \`DR\` (Orange) und \`DL\` (Hellblau) unter den unteren Ecken der Vorderseite; \`D\` ist die untere Seite.

- Ein Buchstabe dreht die Seite um eine Fünfteldrehung, im Uhrzeigersinn, wenn du auf sie schaust.
- ' dreht andersherum; 2 dreht um zwei Fünftel: \`U2\`, und \`U2'\` zwei Fünftel andersherum.

Tippe unten auf jeden Zug, um ihn zu sehen.`,
  'move.megaminx.U': '`U`: die obere Seite eine Fünfteldrehung, im Uhrzeigersinn von oben gesehen.',
  'move.megaminx.Ui': "`U'`: die obere Seite ein Fünftel andersherum.",
  'move.megaminx.U2': '`U2`: die obere Seite um zwei Fünftel einer Drehung.',
  'move.megaminx.R': '`R`: die rote Seite, oben rechts neben der vorderen, im Uhrzeigersinn, so wie du sie siehst.',
  'move.megaminx.F': '`F`: die vordere Seite.',
  'move.megaminx.DR': '`DR`: die orangefarbene Seite, unterhalb und rechts von der vorderen.',

  'megaminx.star.title': '1. Der graue Stern',
  'megaminx.star.text': `Ziel: die fünf grauen Kanten um das graue Mittelstück unten, jede mit ihrer anderen Farbe passend zum Mittelstück daneben. Von unten gesehen ist es ein Stern.

Suche eine graue Kante; ihre andere Farbe sagt, zu welcher Seite sie gehört. Bring sie auf diese Seite und dreh die Seite, um die Kante nach unten zu setzen, Grau nach unten. Die Fälle zeigen die Kante Grau-Orange.`,
  'megaminx.star.side': 'Auf der orangefarbenen Seite',
  'megaminx.star.side.text': "Die Kante ist auf der orangefarbenen Seite, oben links neben der vorderen, Orange noch auf der orangefarbenen Seite: `DR2'` dreht sie nach unten.",
  'megaminx.star.between': 'Zwischen vorne und rechts',
  'megaminx.star.between.text': "Sie ist zwischen der vorderen und der roten Seite, Grau zeigt nach vorne: `F` bringt sie auf die orangefarbene Seite, dann `DR2'`.",
  'megaminx.star.top': 'Oben',
  'megaminx.star.top.text': "Sie ist oben vorne, Orange oben: `F2` bringt sie hinunter auf die orangefarbene Seite, dann `DR2'`.",

  'megaminx.corners.title': '2. Die grauen Ecken',
  'megaminx.corners.text': `Ziel: die ganze graue Seite und darum auf jeder unteren Seite eine Reihe in der richtigen Farbe.

Eine graue Ecke gehört zwischen die Seiten ihrer zwei anderen Farben. Bring sie an die Ecke genau über ihrem Platz (hier die unterste Ecke der vorderen Seite) und nimm den Fall danach, wohin ihr Grau zeigt. Das sind die Eckenzüge des 3x3, mit den unteren Seiten als Seitenflächen.`,
  'megaminx.corners.right': 'Grau nach rechts',
  'megaminx.corners.right.text': "Die Ecke ist genau über ihrem Platz, Grau zeigt zur orangefarbenen Seite rechts: `DR F DR'`.",
  'megaminx.corners.left': 'Grau nach links',
  'megaminx.corners.left.text': "Grau zeigt zur hellblauen Seite links: `DL' F' DL`.",
  'megaminx.corners.front': 'Grau nach vorne',
  'megaminx.corners.front.text': "Grau zeigt zu dir: `DR F2 DR' F' DR F DR'`.",
  'megaminx.corners.twisted': 'Am Platz, verdreht',
  'megaminx.corners.twisted.text': "An ihrem Platz, aber verdreht: `DR F2 DR' F2' DR F DR'`.",

  'megaminx.layers.title': '3. Die Ebenen bis nach oben',
  'megaminx.layers.text': `Ziel: alles außer der weißen Seite.

Arbeite dich Seite für Seite hoch wie bei den ersten Ebenen eines 3x3: für jeden Slot zuerst seine Ecke, dann seine Kante. Eine Ecke kommt mit drei Zügen von oben hinein; eine Kante zwischen zwei Seiten mit den Algorithmen der mittleren Ebene des 3x3. Die Fälle zeigen den letzten Slot unter der weißen Seite (vorne rechts): die Ecke Grün-Rot-Orange und die Kante Grün-Rot. Für jeden anderen Slot halte das Puzzle so, dass der Slot vorne ist.`,
  'megaminx.layers.cornerRight': 'Ecke, von rechts',
  'megaminx.layers.cornerRight.text': "Die Ecke ist oben über ihrem Slot, die Farbe ihrer unteren Seite (Orange) zeigt nach rechts: `R U R'`.",
  'megaminx.layers.cornerFront': 'Ecke, von vorne',
  'megaminx.layers.cornerFront.text': "Oben über ihrem Slot, Orange zeigt nach vorne: `F' U' F`.",
  'megaminx.layers.edgeRight': 'Kante nach rechts',
  'megaminx.layers.edgeRight.text': "Die Kante Grün-Rot ist oben, Grün passt zur vorderen Seite, Rot gehört nach rechts: `U R U' R' U' F' U F`.",
  'megaminx.layers.edgeLeft': 'Kante nach links',
  'megaminx.layers.edgeLeft.text': "Für den Slot links (Grün-Violett): `U' L' U L U F U' F'`.",

  'megaminx.eo.title': '4. Weiße Kanten nach oben',
  'megaminx.eo.text': `Ziel: oben zeigen alle fünf weißen Kanten Weiß nach oben (ein weißer Stern), in beliebiger Reihenfolge.

Sie sind paarweise falsch. Suche die zwei falschen und halte sie wie im Fall: nebeneinander oder auseinander. Sind vier falsch, mach einen Fall und sieh noch einmal hin.`,
  'megaminx.eo.next': 'Zwei nebeneinander',
  'megaminx.eo.next.text': "Die vordere und die rechte Kante zeigen oben kein Weiß: `F U R U' R' F'`.",
  'megaminx.eo.apart': 'Zwei auseinander',
  'megaminx.eo.apart.text': "Die vordere Kante und die Kante hinten rechts sind falsch: `F R U R' U' F'`.",

  'megaminx.ep.title': '5. Weiße Kanten an ihren Platz',
  'megaminx.ep.text': `Ziel: der weiße Stern, und jede Kante passt zur Seite darunter.

Dreh \`U\`, bis zwei benachbarte Kanten passen. Halte sie rechts und hinten rechts; die drei anderen wandern reihum in die eine oder die andere Richtung.`,
  'megaminx.ep.right': 'Drei wandern reihum',
  'megaminx.ep.right.text': "Die vordere Kante zeigt die Farbe der linken Seite (Violett): `R U R' U R U2' R' U`.",
  'megaminx.ep.left': 'Andersherum',
  'megaminx.ep.left.text': "Die vordere Kante zeigt die Farbe hinten links (Gelb): `U' R U2 R' U' R U' R'`.",

  'megaminx.cp.title': '6. Weiße Ecken an ihren Platz',
  'megaminx.cp.text': `Ziel: jede obere Ecke an ihrem Platz, zwischen den richtigen drei Seiten (sie darf noch verdreht sein).

Suche Ecken, die schon an ihrem Platz sind. Halte zwei richtige vorne rechts, dann wandern drei reihum; wähle den Fall danach, in welche Richtung sie wandern.`,
  'megaminx.cp.right': 'Richtige vorne',
  'megaminx.cp.right.text': "Die zwei Ecken vorne rechts sind an ihrem Platz; die linken und die hinteren wandern reihum: `L' U2 R U2' L U2 R' U2'`.",
  'megaminx.cp.left': 'Richtige links',
  'megaminx.cp.left.text': "Die zwei linken Ecken sind an ihrem Platz; die rechte und die Ecke hinten rechts wandern reihum: `R U2' L' U2 R' U2' L U2`.",

  'megaminx.co.title': '7. Weiße Ecken drehen',
  'megaminx.co.text': `Ziel: das ganze Puzzle.

Wie beim 3x3: halte eine verdrehte Ecke vorne rechts und wiederhole \`R' DR' R DR\`, bis ihr Weiß oben ist. Das Puzzle sieht dabei durcheinander aus; keine Sorge. Dreh dann nur \`U\`, um die nächste verdrehte Ecke nach vorne rechts zu bringen, und wiederhole das Ganze. Zum Schluss dreh \`U\` zurück.`,
  'megaminx.co.two': 'Zwei verdreht',
  'megaminx.co.two.text': "Die Ecke vorne rechts und die dahinter: `(R' DR' R DR)x2 U (R' DR' R DR)x4 U'`.",
  'megaminx.co.three': 'Drei verdreht',
  'megaminx.co.three.text': "Drei Ecken nacheinander, jede zweimal: `(R' DR' R DR)x2 U (R' DR' R DR)x2 U (R' DR' R DR)x2 U2'`.",

  // ---------- Kilominx ----------
  'gigaminx.method': "Je drei Steine: erst die einfarbigen, dann die Kanten, dann die Ecken",
  'gigaminx.intro.title': "Die Steine des Gigaminx",
  'gigaminx.intro.text': "Der Gigaminx ist ein Megaminx mit einer weiteren Ebene unter jeder Seite: 242 Steine. Auf jeder Seite liegen um das Mittelstück zehn weitere Steine in derselben Farbe; jede Kante besteht aus drei Steinen, einem Mittelstein und zwei Flügeln; die Ecken sind wie beim Megaminx. In dieser Lektion kommen die Steine zu dritt an ihren Platz: erst die einfarbigen, dann die Kanten, dann die Ecken.",
  'gigaminx.intro.centres': "Einfarbige Steine",
  'gigaminx.intro.edges': "Kantensteine",
  'gigaminx.intro.corners': 'Ecken',
  'gigaminx.notation.title': 'Wie Züge geschrieben werden',
  'gigaminx.notation.text': "Die Buchstaben des Megaminx: `U` oben, `F` vorne, `R` und `L` die oberen Seiten neben der vorderen, `DR` und `DL` die darunter. Ein Buchstabe allein dreht nur die Seite; mit einem w, wie bei `Uw`, dreht sich die Ebene unter der Seite mit. Ein Zug ist eine Fünfteldrehung im Uhrzeigersinn, von dieser Seite aus gesehen; ' andersherum; 2 sind zwei Fünftel.",
  'move.gigaminx.U': "`U`: nur die obere Seite, eine Fünfteldrehung im Uhrzeigersinn von oben gesehen.",
  'move.gigaminx.Uw': "`Uw`: die obere Seite zusammen mit der Ebene darunter.",
  'move.gigaminx.Uwi': "`Uw'`: dieselben zwei Ebenen andersherum.",
  'move.gigaminx.DRw': "`DRw`: die orangefarbene Seite, unterhalb und rechts von der vorderen, zusammen mit der Ebene darunter.",
  'gigaminx.centres.title': "1. Die einfarbigen Steine",
  'gigaminx.centres.text': "Ziel: Auf jeder Seite haben das Mittelstück und die zehn Steine darum eine Farbe. Steine derselben Farbe sehen gleich aus, also darf jeder an jedem Platz seiner Seite stehen. Sonst muss noch nichts erhalten bleiben.",
  'gigaminx.centres.cross': "Steine am Mittelstück",
  'gigaminx.centres.cross.text': "`F Uw F' Uw'` tauscht drei der Steine, die an einem Mittelstück anliegen, im Kreis. Dabei bewegen sich auch andere Steine; sie kommen später an ihren Platz.",
  'gigaminx.centres.points': "Steine dazwischen",
  'gigaminx.centres.points.text': "`F DRw F' Uw F DRw' F' Uw'` tauscht drei der Steine dazwischen im Kreis und lässt die Steine am Mittelstück, wo sie sind.",
  'gigaminx.edges.title': "2. Die Kanten",
  'gigaminx.edges.text': "Ziel: jede Kante ganz: ihr Mittelstein und ihre zwei Flügel am richtigen Platz und richtig herum. Die einfarbigen Steine bleiben, wie sie sind.",
  'gigaminx.edges.middle': "Mittelsteine",
  'gigaminx.edges.middle.text': "`F U F' U'` tauscht die Mittelsteine von drei Kanten im Kreis. Es drehen sich nur Seiten, also verlässt kein einfarbiger Stein seine Seite. Auch Flügel und Ecken bewegen sich; sie kommen später an ihren Platz.",
  'gigaminx.edges.wing': "Flügel",
  'gigaminx.edges.wing.text': "`F DR F' Uw F DR' F' Uw'` tauscht drei Flügel im Kreis und lässt die Mittelsteine in Ruhe.",
  'gigaminx.corners.title': "3. Die Ecken",
  'gigaminx.corners.text': "Ziel: das ganze Puzzle. Übrig sind nur die Ecken; sie tauschen zu dritt die Plätze, ohne dass sich sonst etwas bewegt.",
  'gigaminx.corners.three': "Drei Ecken",
  'gigaminx.corners.three.text': "`F DR F' U F DR' F' U'` tauscht drei Ecken im Kreis; sonst bewegt sich nichts.",

  'kilominx.method': 'Anfängermethode: Ecken Ebene für Ebene, wie ein 2x2',
  'kilominx.intro.title': 'Die Steine des Kilominx',
  'kilominx.intro.text': `Der Kilominx ist ein Megaminx nur mit Ecken: zwanzig Steine mit je drei Farben. Es gibt keine Mittelstücke, also sagen die Ecken selbst, wohin jede Farbe gehört.

Wir beginnen mit der grauen Seite unten, füllen die Ebenen darüber, setzen dann die weißen Ecken an ihren Platz und drehen sie, wie beim 2x2 oder beim Megaminx.`,
  'kilominx.intro.first': 'Graue Seite',
  'kilominx.intro.lower': 'Untere Ebenen',
  'kilominx.intro.top': 'Weiße Seite',
  'kilominx.notation.title': 'Wie Züge geschrieben werden',
  'kilominx.notation.text': `Dieselben Buchstaben wie beim Megaminx: \`U\` oben, \`F\` vorne, \`R\` und \`L\` die oberen Seiten neben der vorderen, \`DR\` und \`DL\` darunter, \`D\` unten. Ein Buchstabe dreht die Seite eine Fünfteldrehung im Uhrzeigersinn; ' andersherum; 2 um zwei Fünftel.

Tippe unten auf jeden Zug, um ihn zu sehen.`,
  'move.kilominx.U': '`U`: die obere Seite eine Fünfteldrehung, im Uhrzeigersinn von oben gesehen.',
  'move.kilominx.Ui': "`U'`: die obere Seite andersherum.",
  'move.kilominx.U2': '`U2`: um zwei Fünftel einer Drehung.',
  'move.kilominx.R': '`R`: die rote Seite.',
  'move.kilominx.DR': '`DR`: die orangefarbene Seite unten rechts von der vorderen.',
  'kilominx.first.title': '1. Die graue Seite',
  'kilominx.first.text': `Ziel: die fünf grauen Ecken unten, und ihre Seitenfarben passen zueinander.

Setz die erste graue Ecke irgendwohin; sie legt fest, welche Farben wohin gehören. Bring dann jede weitere Ecke an die Ecke genau über ihrem Platz und nimm einen Fall danach, wohin ihr Grau zeigt.`,
  'kilominx.layers.title': '2. Die Ebenen bis nach oben',
  'kilominx.layers.text': `Ziel: alle Ecken außer den weißen.

Füll die Ebenen eine nach der anderen, jede Ecke von oben, wie beim 2x2. Die Fälle zeigen die letzte Ecke unter der weißen Seite, Grün-Rot-Orange (vorne rechts).`,
  'kilominx.cp.title': '3. Weiße Ecken an ihren Platz',
  'kilominx.cp.text': `Ziel: jede weiße Ecke an ihrem Platz (sie darf noch verdreht sein).

Suche zwei benachbarte Ecken, die schon an ihrem Platz sind, halte sie vorne rechts und lass die anderen drei reihum wandern.`,
  'kilominx.co.title': '4. Weiße Ecken drehen',
  'kilominx.co.text': `Ziel: das ganze Puzzle.

Halte eine verdrehte Ecke vorne rechts und wiederhole \`R' DR' R DR\`, bis Weiß oben ist; dreh nur \`U\`, um die nächste dorthin zu bringen. Zum Schluss dreh \`U\` zurück.`,

  // ---------- Square-1 ----------
  'square1.method': 'Anfängermethode: zuerst die Würfelform, dann Farben, Ecken, Kanten und Parität',
  'square1.intro.title': 'Die Steine des Square-1',
  'square1.intro.text': `Der Square-1 hat eine obere und eine untere Ebene und eine dünne Mitte. Seine Ebenen sind in Keile geteilt, darum ändert er beim Drehen seine Form.

- Ecken (8): breite Keile (60°).
- Kanten (8): schmale Keile (30°).
- Die Mitte: zwei Hälften.

Der Plan: zuerst die Würfelform zurückholen (die Form kommt vor jeder Farbe), dann weiße Steine oben und gelbe unten, dann die Ecken, die Kanten und eine letzte Korrektur (Parität), falls zwei Kanten übrig sind.`,
  'square1.intro.corners': 'Ecken',
  'square1.intro.edges': 'Kanten',
  'square1.intro.middle': 'Mitte',
  'square1.notation.title': 'Wie Züge geschrieben werden',
  'square1.notation.text': `\`(1,0)\` dreht die obere Ebene um einen Schritt von 30° (die Breite einer schmalen Kante), im Uhrzeigersinn von oben gesehen. \`(0,1)\` dreht die untere Ebene um einen Schritt, im Uhrzeigersinn von unten gesehen. Ein Minus dreht andersherum, und beide können gleichzeitig drehen: \`(3,0)\` ist eine Vierteldrehung der oberen Ebene.

\`/\` dreht die rechte Hälfte des Puzzles um (180°). Das geht nur, wenn kein Stein über dem Schnitt liegt, also kommt oft zuerst eine Drehung der Ebenen.

Tippe unten auf jeden Zug, um ihn zu sehen.`,
  'move.square1.u1': '`(1,0)`: die obere Ebene einen Schritt (30°), im Uhrzeigersinn von oben gesehen.',
  'move.square1.d1': '`(0,1)`: die untere Ebene einen Schritt, im Uhrzeigersinn von unten gesehen.',
  'move.square1.u3': '`(3,0)`: die obere Ebene eine Vierteldrehung (drei Schritte).',
  'move.square1.slash': '`/`: die rechte Hälfte dreht sich um; obere und untere Steine auf der rechten Seite wechseln die Ebene.',
  'move.square1.ud': '`(-1,0)`: die obere Ebene einen Schritt andersherum.',

  'square1.known.title': '1. In eine bekannte Form',
  'square1.known.text': `Ziel: eine Form, von der aus du den Weg zum Würfel kennst. Farben zählen noch nicht, nur die Form.

Benenne jede Ebene nach ihren Ecken (breite Steine) und Kanten (schmale Steine):
- Sechs Ecken: der Stern. Die andere Ebene hat dann zwei Ecken und acht Kanten.
- Vier Ecken: Quadrat (Ecke, Kante, Ecke, Kante … rundherum), Drachen, Fass (zwei Eckenpaare), Muschel (vier Ecken nebeneinander), Schild, Pilz, Faust und Pfote.
- Fünf Ecken: ihre zwei Kanten nebeneinander (gepaart) oder getrennt (senkrecht, parallel).

Zwei Formen sind bekannt: der Stern in der unteren Ebene (nächster Schritt) oder beide Ebenen gleich als Quadrat, Drachen, Fass oder Muschel (der Schritt danach). Hast du eine davon, mach weiter.

Sonst sammle Ecken unten. \`/\` tauscht die rechten Hälften der beiden Ebenen. Eine Hälfte ist sechs Schritte breit: drei Ecken, oder zwei Ecken und zwei Kanten, oder eine Ecke und vier Kanten, oder sechs Kanten. Dreh die obere Ebene so, dass ihre rechte Hälfte mehr Ecken hat als die rechte Hälfte der unteren, dann \`/\`: unten kommen Ecken dazu. Wiederhole das, bis unten sechs Ecken sind. Die Fälle zeigen drei typische Anfänge.`,
  'square1.known.three': 'Drei Ecken nebeneinander oben',
  'square1.known.three.text': 'Unten fünf Ecken (ihre zwei Kanten nebeneinander), oben drei Ecken nebeneinander. Dreh oben so, dass die drei Ecken die rechte Hälfte füllen, und unten so, dass die zwei Kanten in der rechten Hälfte liegen, dann Slash: `(-4,0) /`. Der Stern ist unten.',
  'square1.known.four': 'Vier und vier',
  'square1.known.four.text': 'Oben ein Schild, unten eine Faust. Der erste `/` ordnet sie nur um, sodass drei obere Ecken nebeneinander stehen (eine Pfote). Dann, mit diesen drei in der rechten Hälfte oben und nur einer Ecke in der rechten Hälfte unten, schickt der zweite `/` sie nach unten: `(4,-2) / (-4,-2) /`.',
  'square1.known.starUp': 'Stern oben',
  'square1.known.starUp.text': 'Die sechs Ecken sind oben. `/` bringt drei davon nach unten, beide Ebenen drehen sich halb herum, und `/` holt die anderen drei: `/ (6,6) /`. (Das echte Puzzle kannst du auch einfach umdrehen.)',

  'square1.star.title': '2. Vom Stern zum Würfel',
  'square1.star.text': `Ziel: die Würfelform: beide Ebenen Quadrate und die Mitte ein Rechteck.

Unten ist der Stern; oben sind zwei Ecken und acht Kanten. Zähl die Kanten auf dem kürzeren Weg zwischen den zwei oberen Ecken: 0, 1, 2, 3 oder 4. Jede Zahl hat ihre eigene Folge. Dreh oben so, dass die Ecken wie im 3D stehen, unten so, dass \`/\` möglich ist, und spiel sie. Ist die Mitte am Ende geknickt, richtet der letzte Fall des nächsten Schritts sie gerade.`,
  'square1.star.e0': 'Ecken nebeneinander',
  'square1.star.e0.text': 'Keine Kante zwischen den zwei oberen Ecken. Sie stehen zusammen vorne, je eine auf jeder Seite des Schnitts: `/ (2,4) / (1,2) / (3,3) /`.',
  'square1.star.e1': 'Eine Kante dazwischen',
  'square1.star.e1.text': 'Eine Kante zwischen ihnen. Beide Ecken in der rechten Hälfte, die Kante dazwischen rechts: `/ (-2,2) / (3,4) / (-4,3) / (5,4) / (-6,3) /`.',
  'square1.star.e2': 'Zwei Kanten dazwischen',
  'square1.star.e2.text': 'Zwei Kanten zwischen ihnen, hinten; der Schnitt läuft zwischen diesen zwei Kanten: `/ (4,2) / (1,-4) / (3,0) /`.',
  'square1.star.e3': 'Drei Kanten dazwischen',
  'square1.star.e3.text': 'Drei Kanten zwischen ihnen, von rechts nach hinten; die zweite Ecke steht gleich hinter dem Schnitt: `/ (4,0) / (-5,-4) / (-2,3) / (5,4) / (-6,3) /`.',
  'square1.star.e4': 'Vier und vier',
  'square1.star.e4.text': 'Vier Kanten auf jeder Seite: die zwei Ecken stehen sich gegenüber, rechts und links: `/ (-2,-2) / (0,1) / (-3,-3) /`.',

  'square1.twins.title': '3. Von Zwillingsebenen zum Würfel',
  'square1.twins.text': `Ziel: die Würfelform, wie im Schritt davor.

Haben beide Ebenen dieselbe Form, bringt ein \`/\` an der richtigen Stelle beide eine Form näher ans Quadrat: aus Muscheln werden Fässer, aus Fässern Drachen, aus Drachen Quadrate. Dreh beide Ebenen so, dass der Schnitt sie gleich teilt (wie im 3D), dann \`/\`. Sind beide Ebenen Quadrate, aber die Mitte ist geknickt, richtet der letzte Fall sie gerade.`,
  'square1.twins.kite': 'Zwei Drachen',
  'square1.twins.kite.text': 'Beide Ebenen sind Drachen. Richte sie aus und Slash: `(1,0) /`.',
  'square1.twins.barrel': 'Zwei Fässer',
  'square1.twins.barrel.text': '`/` macht zwei Drachen, `(-3,-3)` richtet sie aus, `/` macht zwei Quadrate: `/ (-3,-3) /`.',
  'square1.twins.scallop': 'Zwei Muscheln',
  'square1.twins.scallop.text': 'Muscheln, Fässer, Drachen, Quadrate: je ein `/`: `/ (-2,-1) / (-3,-3) /`.',
  'square1.twins.middle': 'Mitte geknickt',
  'square1.twins.middle.text': 'Oben und unten sind quadratisch, die Mitte aber nicht: `/ (6,0) / (6,0) /`.',

  'square1.split.title': '4.Weiß oben, Gelb unten',
  'square1.split.text': `Ziel: alle acht weißen Steine in der oberen Ebene und alle gelben in der unteren, immer noch ein Würfel.

Dreh die Ebenen so, dass die rechte Hälfte die weißen Steine enthält, die unten sind, und die gelben, die oben sind, in derselben Form; dann tauscht \`/\` sie. Die Fälle zeigen zwei solche Tausche.`,
  'square1.split.corner': 'Eine Ecke und eine Kante',
  'square1.split.corner.text': 'Eine weiße Ecke und eine weiße Kante sind unten: `/ (0,-3) / (0,-1)`.',
  'square1.split.edges': 'Zwei Kanten',
  'square1.split.edges.text': 'Zwei weiße Kanten sind unten und zwei gelbe oben: `/ (1,1) / (0,-1)`.',

  'square1.corners.title': '5.Die Ecken',
  'square1.corners.text': `Ziel: alle Ecken in beiden Ebenen an ihrem Platz (Kanten dürfen noch falsch sein).

Dreh eine Ebene, bis mindestens eine Ecke passt. Drei Ecken einer Ebene wandern dann mit einem Algorithmus reihum; für unten und für oben gibt es je eine Version. Er bewegt auch einige Kanten dieser Ebene; die sind als Nächstes dran.`,
  'square1.corners.down': 'Untere Ecken',
  'square1.corners.down.text': 'Drei untere Ecken wandern reihum (vorne links stimmt): `/ (3,-3) / (0,3) / (-3,0) / (3,0) / (-3,0) /`.',
  'square1.corners.up': 'Obere Ecken',
  'square1.corners.up.text': 'Drei obere Ecken wandern reihum (hinten links stimmt): `/ (-3,3) / (3,0) / (0,-3) / (0,3) / (0,-3) /`.',

  'square1.edges.title': '6.Die Kanten',
  'square1.edges.text': `Ziel: das ganze Puzzle.

Sind die Ecken fertig, werden die Kanten paarweise getauscht: dieser Algorithmus tauscht die vordere und die rechte Kante oben und dieselben zwei unten. Nimm ihn, mit Drehungen der Ebenen davor und danach, bis jede Kante passt. Sind nur noch zwei Kanten einer Ebene vertauscht, ist das die Parität: der nächste Schritt.`,
  'square1.edges.swap': 'Zwei Paare',
  'square1.edges.swap.text': 'Oben vorne und oben rechts vertauscht, und dasselbe unten: `(0,-2) / (0,3) / (-1,-1) / (1,-2) / (0,2)`.',

  'square1.parity.title': '7.Parität',
  'square1.parity.text': `Ziel: das ganze Puzzle.

Manchmal sind nur zwei Kanten einer Ebene vertauscht. Kein kurzer Algorithmus macht das allein: das ist die Parität des Square-1. Halte die zwei Kanten oben vorne und oben hinten und mach den langen Algorithmus unten, langsam; am Ende ist alles andere wieder an seinem Platz.`,
  'square1.parity.two': 'Zwei Kanten vertauscht',
  'square1.parity.two.text': 'Die obere vordere und die obere hintere Kante sind vertauscht: `/ (-3,-3) / (-1,0) / (2,2) / (-2,0) / (-2,-2) / (1,0) / (3,3) / (2,0) / (-3,-3) / (-3,0) / (1,1) / (3,0) / (-1,-1) / (4,3)`.',
  'square2.method': "Ein Tausch für alles: die Mitte, die untere Ebene Stein für Stein, dann die obere zu dritt",
  'square2.intro.title': "Die Steine des Square-2",
  'square2.intro.text': "Der Square-2 ist ein Square-1 mit halbierten Ecken: jede Ebene besteht aus zwölf gleich breiten Keilen (30°), deshalb ist `/` nie blockiert. Die Form ändert sich unterwegs trotzdem; sie kommt von selbst zurück, wenn jeder Stein an seinem Platz ist.\n\n- Eckhälften (16): zwei ergeben eine Ecke.\n- Kanten (8): zwischen den Ecken.\n- Die Mitte: zwei Hälften.\n\nDer Plan: zuerst die Mitte, dann die gelbe Ebene Stein für Stein, dann die weiße Ebene mit je drei Steinen.",
  'square2.intro.corners': "Eckhälften",
  'square2.intro.edges': 'Kanten',
  'square2.intro.middle': 'Mitte',
  'square2.notation.title': 'Wie Züge geschrieben werden',
  'square2.notation.text': "Wie beim Square-1: `(1,0)` dreht die obere Ebene um einen Schritt von 30° (einen Keil), im Uhrzeigersinn von oben gesehen; `(0,1)` dreht die untere Ebene um einen Schritt, im Uhrzeigersinn von unten gesehen. Ein Minus dreht andersherum, und beide können gleichzeitig drehen.\n\n`/` dreht die rechte Hälfte des Puzzles um (180°). Der Schnitt läuft gleich rechts neben der vorderen Kante, und bei diesem Puzzle liegt nie ein Stein darüber.\n\nTippe unten auf jeden Zug, um ihn zu sehen.",
  'move.square2.u1': '`(1,0)`: die obere Ebene einen Schritt (30°), im Uhrzeigersinn von oben gesehen.',
  'move.square2.d1': '`(0,1)`: die untere Ebene einen Schritt, im Uhrzeigersinn von unten gesehen.',
  'move.square2.slash': '`/`: die rechte Hälfte dreht sich um; obere und untere Steine auf der rechten Seite wechseln die Ebene.',
  'move.square2.ud': '`(-1,0)`: die obere Ebene einen Schritt andersherum.',
  'square2.middle.title': "1. Die Mitte",
  'square2.middle.text': "Ziel: die mittlere Ebene wie aus einem Stück: vorn eine einzige Farbe. Ihre linke Hälfte bewegt sich nie. Ist die rechte Hälfte umgedreht, zeigt die Mitte vorn zwei Farben; ein `/` behebt das. Die Steine der rechten Hälfte wechseln dabei die Ebene; das spielt noch keine Rolle.",
  'square2.middle.over': "Rechte Hälfte umgedreht",
  'square2.middle.over.text': "`/` dreht sie zurück.",
  'square2.bottom.title': "2. Die gelbe Ebene",
  'square2.bottom.text': "Ziel: die ganze gelbe Ebene, jeder Stein an seinem Platz; die Mitte bleibt. Die Steine kommen einzeln hinein. Die untere Ebene so drehen, dass der zu füllende Platz vorn in der Mitte liegt (wo die vordere Kante hingehört), und die obere so, dass der Stein, der dorthin gehört, hinten in der Mitte liegt. Die Folge unten lässt beide die Plätze tauschen; danach die untere Ebene zurückdrehen. Ein gelber Stein an einem falschen Platz der unteren Ebene kommt auf demselben Weg nach oben: einen beliebigen oberen Stein an seinen Platz setzen.",
  'square2.bottom.in': "Oben hinten nach unten vorn",
  'square2.bottom.in.text': "`/ (-1,0) / (-1,0) / (1,1) / (0,-1) / (1,0) /`: der Stein hinten in der oberen Ebene und der Stein vorn in der unteren tauschen die Plätze. Auch zwei Steine vorn in der oberen Ebene tauschen; sonst bewegt sich nichts.",
  'square2.parity.title': "3. Die Reihenfolge der oberen Ebene",
  'square2.parity.text': "Ziel: eine obere Ebene, die der letzte Schritt lösen kann. Der letzte Schritt tauscht drei Steine im Kreis, und noch so viele solcher Kreise vertauschen nie nur zwei Steine. Ob zwei übrig bleiben, ist nicht auf einen Blick zu sehen: mit dem letzten Schritt weitermachen und hierher zurückkommen, wenn am Ende genau zwei Steine vertauscht sind. Ein Schritt der oberen Ebene, `(1,0)`, ändert die Reihenfolge: jeder weiße Stein liegt dann einen Platz daneben, und zu dritt kommen alle an ihren Platz.",
  'square2.parity.step': "Ein Schritt",
  'square2.parity.step.text': "`(1,0)`: hier liegt die ganze obere Ebene einen Schritt daneben, der Schritt allein löst sie also. Sind zwei Steine vertauscht übrig, denselben Schritt machen und zu dritt weitermachen.",
  'square2.top.title': "4. Die weiße Ebene",
  'square2.top.text': "Ziel: das ganze Puzzle. `/ (-1,0) / (1,1) / (0,-1) /` tauscht in der oberen Ebene den Platz der vorderen Kante mit dem Platz rechts daneben, dazu die beiden Plätze darunter. Zweimal gemacht, mit einem Schritt der oberen Ebene dazwischen, ist die untere Ebene wieder wie zuvor und drei Steine der oberen wandern im Kreis: der vordere und die beiden rechts daneben. Die obere Ebene drehen, um drei Steine dorthin zu bringen, die Folge machen, die obere Ebene zurückdrehen.",
  'square2.top.round': "Vorderer Stein zwei Plätze nach rechts",
  'square2.top.round.text': "`/ (-1,0) / (1,1) / (0,-1) / (1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0)`: der vordere Stein geht zwei Plätze nach rechts; die beiden rechts daneben rücken je einen Platz nach links.",
  'square2.top.back': "Vorderer Stein einen Platz nach rechts",
  'square2.top.back.text': "`(1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0) / (-1,0) / (1,1) / (0,-1) /`: der vordere Stein und der rechts daneben rücken je einen Platz nach rechts; der dritte kommt nach vorn.",
};
