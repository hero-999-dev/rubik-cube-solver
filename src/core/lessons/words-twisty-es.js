// Las lecciones de los otros puzles en español (claves: core/lessons/twisty.js; formato: core/lessons/words.js).
export default {
  // ---------- Pyraminx ----------
  'pyraminx.method': 'Método para principiantes: puntas, centros, las aristas amarillas, las tres últimas aristas',
  'pyraminx.intro.title': 'Las piezas del Pyraminx',
  'pyraminx.intro.text': `El Pyraminx es una pirámide de cuatro caras: aquí verde al frente, azul a la derecha, rojo a la izquierda y amarillo abajo. Elige una clase de pieza abajo y mira los giros: esa clase conserva sus colores y el resto se ve gris.

- Puntas (4): las pequeñas pirámides de cada vértice. Cada una gira por sí sola y nunca deja su vértice.
- Centros (4): las piezas de tres colores justo debajo de cada punta. También se quedan en su vértice; solo giran ahí.
- Aristas (6): dos colores cada una, entre dos vértices. Son las piezas que de verdad cambian de sitio.

El plan: girar las puntas para que coincidan, alinear los centros alrededor de la cara amarilla, colocar las tres aristas amarillas y luego resolver las tres últimas aristas de arriba.`,
  'pyraminx.intro.tips': 'Puntas',
  'pyraminx.intro.axials': 'Centros',
  'pyraminx.intro.edges': 'Aristas',
  'pyraminx.notation.title': 'Cómo se escriben los movimientos',
  'pyraminx.notation.text': `Sujeta el Pyraminx con la cara amarilla abajo y una cara hacia ti. Cada vértice tiene una letra: \`U\` el de arriba, \`L\` el izquierdo, \`R\` el derecho, \`B\` el de atrás.

- Una mayúscula gira ese vértice con dos capas (la punta y el centro, con las aristas que los rodean) un tercio de vuelta, en sentido horario mirando el vértice desde fuera.
- Una minúscula gira solo la punta: \`u\`, \`l\`, \`r\`, \`b\`.
- Un ' gira en el otro sentido: \`U'\`.

Pulsa cada movimiento de abajo para verlo.`,
  'move.pyraminx.U': '`U`: el vértice de arriba con sus dos capas, en sentido horario visto desde arriba. Las tres aristas de arriba giran hacia la derecha.',
  'move.pyraminx.Ui': "`U'`: la misma parte de arriba en el otro sentido. `U` y luego `U'` lo dejan todo como estaba.",
  'move.pyraminx.u': '`u`: solo la punta de arriba, en sentido horario. No se mueve nada más, así que las puntas se arreglan cuando quieras.',
  'move.pyraminx.L': '`L`: el vértice izquierdo con sus dos capas, en sentido horario mirando ese vértice.',
  'move.pyraminx.R': '`R`: el vértice derecho con sus dos capas, en sentido horario mirando ese vértice.',
  'move.pyraminx.B': '`B`: el vértice de atrás con sus dos capas, en sentido horario mirándolo desde atrás.',

  'pyraminx.tips.title': '1. Las puntas',
  'pyraminx.tips.text': `Objetivo: cada punta muestra los mismos colores que el centro justo debajo de ella.

Mira un vértice: el centro bajo la punta tiene tres colores. Gira la punta (\`u\`, \`l\`, \`r\` o \`b\`, o lo mismo con ') hasta que sus colores continúen los del centro. Una punta nunca necesita más de un giro hacia un lado o el otro.

Es el paso más fácil y nunca se deshace después: los giros grandes llevan la punta y el centro juntos.`,
  'pyraminx.tips.one': 'Punta de arriba',
  'pyraminx.tips.one.text': 'La punta de arriba está girada respecto a su centro: `u` la devuelve.',
  'pyraminx.tips.back': 'Punta de atrás',
  'pyraminx.tips.back.text': "La punta de atrás está desalineada: `b'` la gira en sentido antihorario hasta que coincide con su centro.",
  'pyraminx.tips.all': 'Las cuatro',
  'pyraminx.tips.all.text': "Las cuatro puntas están desalineadas. Hazlas una tras otra: `u`, `l'`, `r` y `b`.",

  'pyraminx.centres.title': '2. Los centros alrededor de la cara amarilla',
  'pyraminx.centres.text': `Objetivo: los tres centros que tocan la cara amarilla (izquierdo, derecho y de atrás) muestran todos el amarillo hacia abajo, y sus otros colores coinciden entre sí.

Cada centro solo puede estar de tres maneras. Gira \`L\`, \`R\` o \`B\` hasta que el amarillo de ese centro mire hacia abajo. Las puntas se mueven con ellos y siguen coincidiendo. El vértice de arriba aún no importa.

Mira desde abajo: la cara amarilla muestra ahora un triángulo amarillo en el medio de cada vértice, y cada cara lateral muestra el mismo color en sus dos centros de abajo.`,
  'pyraminx.centres.one': 'Un centro mal girado',
  'pyraminx.centres.one.text': 'Solo el centro izquierdo está mal girado: `L` lo lleva a su sitio, junto con su punta.',
  'pyraminx.centres.two': 'Dos centros mal girados',
  'pyraminx.centres.two.text': "El centro derecho y el de atrás están mal girados: `R'` y luego `B`, uno cada vez.",

  'pyraminx.layer.title': '3. Las aristas amarillas',
  'pyraminx.layer.text': `Objetivo: toda la cara amarilla y, en cada lado, la fila de abajo de un solo color. Esa es la primera capa.

Busca una arista con amarillo. Su otro color indica adónde va: al lado cuyos centros muestran ese color. Gira \`U\` hasta que la arista esté arriba de ese lado, mira hacia dónde apunta su amarillo y usa el caso. Los casos mostrados llevan a su sitio la arista del frente (verde y amarillo); para las demás aristas, sujeta el puzle con ese lado al frente.

Una arista ya abajo pero mal colocada: sácala con uno de los casos y vuelve a meterla.`,
  'pyraminx.layer.left': 'Arriba, amarillo a la izquierda',
  'pyraminx.layer.left.text': "La arista está arriba a la izquierda del frente, verde al frente y amarillo en la cara izquierda: `R U' R'`.",
  'pyraminx.layer.right': 'Arriba, amarillo a la derecha',
  'pyraminx.layer.right.text': "La arista está arriba a la derecha del frente, verde al frente y amarillo en la cara derecha: `L' U L`.",
  'pyraminx.layer.front': 'Arriba, amarillo al frente',
  'pyraminx.layer.front.text': "La arista está arriba a la derecha con el amarillo al frente: `U R U' R'`.",

  'pyraminx.last.title': '4. Las tres últimas aristas',
  'pyraminx.last.text': `Objetivo: el puzle resuelto.

Solo queda la parte de arriba: su centro y las tres aristas de arriba. Primero gira \`U\` hasta que el centro de arriba coincida con las caras (el caso "Arriba girado"). Luego mira las aristas de arriba de las caras laterales:

- cada cara muestra arriba el color de la cara de su derecha: las aristas giran en un sentido;
- cada cara muestra el color de la cara de su izquierda: giran en el otro sentido;
- las aristas están en su sitio pero dos están volteadas: el caso de las aristas volteadas.

Si dos aristas están volteadas y además fuera de su sitio, haz primero uno de los ciclos y vuelve a mirar.`,
  'pyraminx.last.right': 'Ciclo, color de la derecha',
  'pyraminx.last.right.text': "Cada lado muestra en su arista de arriba el color de la cara de su derecha: `R U R' U R U R'`.",
  'pyraminx.last.left': 'Ciclo, color de la izquierda',
  'pyraminx.last.left.text': "Cada lado muestra en su arista de arriba el color de la cara de su izquierda: `R' U' R U' R' U' R`.",
  'pyraminx.last.flip': 'Dos aristas volteadas',
  'pyraminx.last.flip.text': "Las dos aristas de arriba del frente están en su sitio pero al revés: `R' L R L' U L' U' L`.",
  'pyraminx.last.turn': 'Arriba girado',
  'pyraminx.last.turn.text': 'El centro de arriba y sus aristas están un tercio desplazados: `U` devuelve la parte de arriba a su sitio.',

  // ---------- Skewb ----------
  'skewb.method': 'Método para principiantes: la cara amarilla, los centros, las esquinas',
  'skewb.intro.title': 'Las piezas del Skewb',
  'skewb.intro.text': `El Skewb parece un cubo, pero gira alrededor de sus esquinas: cada giro mueve la mitad del puzle, cortada en diagonal. Elige una clase de pieza abajo para verla moverse.

- Esquinas (8): tres colores cada una.
- Centros (6): el cuadrado del medio de cada cara, de un color. También se mueven, a diferencia del 3x3.

Colores: blanco arriba, amarillo abajo, verde al frente, rojo a la derecha. El plan: primero la cara amarilla (su centro y sus cuatro esquinas), luego los otros cinco centros y luego las esquinas de arriba.`,
  'skewb.intro.corners': 'Esquinas',
  'skewb.intro.centres': 'Centros',
  'skewb.notation.title': 'Cómo se escriben los movimientos',
  'skewb.notation.text': `Un giro se nombra por la esquina alrededor de la cual gira: \`UFR\` es la esquina de arriba-frente-derecha, \`DBL\` la de abajo-atrás-izquierda, y así con todas. El giro mueve la mitad del puzle que rodea esa esquina un tercio de vuelta, en sentido horario mirando la esquina de frente. Un ' gira en el otro sentido.

Otras guías dan a cuatro de las esquinas una sola letra (R, U, L, B); aquí cada esquina conserva su nombre completo, así que un movimiento siempre dice exactamente qué esquina sujetar.

Pulsa cada movimiento de abajo para verlo.`,
  'move.skewb.UFR': '`UFR`: la mitad alrededor de la esquina de arriba-frente-derecha, en sentido horario vista desde esa esquina. Las tres caras de la esquina pasan de una a otra.',
  'move.skewb.UFRi': "`UFR'`: la misma mitad en el otro sentido. `UFR` y luego `UFR'` dejan el puzle como estaba.",
  'move.skewb.UBL': '`UBL`: la mitad alrededor de la esquina de arriba-atrás-izquierda.',
  'move.skewb.DFR': '`DFR`: la mitad alrededor de la esquina de abajo-frente-derecha; mueve parte de la cara amarilla.',

  'skewb.layer.title': '1. La cara amarilla',
  'skewb.layer.text': `Objetivo: la cara amarilla completa (su centro y sus cuatro esquinas), y los colores laterales de cada esquina iguales a los centros de al lado.

Empieza con el centro amarillo abajo. Una esquina amarilla va entre los dos centros de sus otros colores. La mayoría de las esquinas entran con uno o dos giros: lleva la esquina encima de su sitio y luego bájala con un giro. Vigila las otras esquinas amarillas: un giro que levante una de ellas hay que deshacerlo.

Los casos muestran la última esquina (rojo-amarillo-verde, abajo delante a la derecha).`,
  'skewb.layer.left': 'Arriba, delante a la izquierda',
  'skewb.layer.left.text': "La esquina está arriba-frente-izquierda con el amarillo hacia la izquierda: `UFR'` la baja a su sitio.",
  'skewb.layer.back': 'Arriba, atrás a la derecha',
  'skewb.layer.back.text': 'La esquina está arriba-atrás-derecha con el amarillo hacia atrás: `UFR` la baja.',
  'skewb.layer.twisted': 'En su sitio, girada',
  'skewb.layer.twisted.text': "La esquina está en su sitio con el amarillo al frente: `UFL UFR UFL' UFR'` la orienta bien.",
  'skewb.layer.up': 'Arriba, amarillo arriba',
  'skewb.layer.up.text': "La esquina está arriba-atrás-derecha con el amarillo arriba: `UFR' UFL UFR' UFL'`.",

  'skewb.centres.title': '2. Los centros',
  'skewb.centres.text': `Objetivo: los seis centros en su sitio, con la cara amarilla todavía completa.

Mantén el amarillo abajo. Los cuatro centros laterales y el de arriba pueden estar mezclados; las esquinas no importan en este paso. La herramienta es el sledgehammer \`UFR' UFL UFR UFL'\` y su espejo: dos de ellos desde dos lados hacen un ciclo de tres centros y dejan la cara amarilla como estaba.

Busca tres centros que giren en ciclo (cada uno en el sitio del siguiente) y usa un caso. Si hay dos parejas intercambiadas, usa el último caso.`,
  'skewb.centres.right': 'Arriba, frente y atrás',
  'skewb.centres.right.text': "El azul está arriba, el blanco al frente y el verde atrás: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'skewb.centres.left': 'En el otro sentido',
  'skewb.centres.left.text': "El azul al frente, el blanco atrás y el verde arriba: `UFR' UFL UFR UFL' UBL' UBR UBL UBR'`.",
  'skewb.centres.pairs': 'Dos parejas intercambiadas',
  'skewb.centres.pairs.text': "Frente y atrás intercambiados, izquierda y derecha intercambiadas: `(UBL UBR UFL' UFR')x2 UFL UFR UBR UFL UBR' UFL' UBR' UFR'`.",

  'skewb.corners.title': '3. Las esquinas de arriba',
  'skewb.corners.text': `Objetivo: el puzle resuelto.

Ahora solo quedan las cuatro esquinas de arriba. Con la cara amarilla y los centros en su sitio, siempre están en su sitio; solo pueden estar giradas (sin el blanco arriba). El sledgehammer hecho dos veces, \`(UFR' UFL UFR UFL')x2\`, gira las cuatro esquinas de arriba y nada más.

Mira hacia dónde apuntan las pegatinas blancas de las esquinas de arriba y elige el caso. Si el tuyo no aparece, haz el primer caso una vez y vuelve a mirar.`,
  'skewb.corners.four': 'Cuatro giradas',
  'skewb.corners.four.text': "Ninguna esquina de arriba muestra el blanco arriba, como en la imagen: `(UFR' UFL UFR UFL')x2`.",
  'skewb.corners.other': 'Cuatro giradas, en el otro sentido',
  'skewb.corners.other.text': "Las cuatro están giradas en el otro sentido: `(UFL UFR' UFL' UFR)x2`.",
  'skewb.corners.two': 'Dos giradas',
  'skewb.corners.two.text': "Solo dos esquinas opuestas (delante a la derecha y atrás a la izquierda) están giradas: dos sledgehammers dobles, `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",

  // ---------- Skewb Diamond ----------
  'diamond.method': 'Método para principiantes: tres esquinas, las otras tres y luego los triángulos libres',
  'diamond.intro.title': 'Las piezas del Skewb Diamond',
  'diamond.intro.text': `El Skewb Diamond es un octaedro: ocho caras triangulares, cada una de su color. Gira como un Skewb: la mitad del puzle gira un tercio de vuelta alrededor del centro de una cara.

Este método solo gira cuatro caras: naranja (arriba, frente, izquierda), roja (arriba, atrás, derecha), verde (abajo, frente, derecha) y amarilla (abajo, atrás, izquierda). Ninguna pareja de ellas comparte una arista.

- Esquinas (6): las puntas, de cuatro colores cada una. Deben ir a su sitio y quedar del derecho.
- Triángulos fijos (4): los centros de las cuatro caras que giras. Solo giran sobre sí mismos, así que nunca se van: muestran adónde va cada color.
- Triángulos libres (4): los centros de las otras cuatro caras (blanca, morada, azul y rosa). Viajan de cara en cara.

El plan: las esquinas de arriba, de la izquierda y de atrás; luego las de delante, de la derecha y de abajo; luego los cuatro triángulos libres.`,
  'diamond.intro.corners': 'Esquinas',
  'diamond.intro.fixed': 'Triángulos fijos',
  'diamond.intro.free': 'Triángulos libres',
  'diamond.notation.title': 'Cómo se escriben los movimientos',
  'diamond.notation.text': `Un giro se nombra por la cara alrededor de la cual gira: \`UBR\` es la cara roja de arriba-atrás-derecha, \`DFR\` la cara verde de abajo-frente-derecha. La mitad del puzle que rodea esa cara gira un tercio de vuelta, en sentido horario mirando la cara de frente. Un ' gira en el otro sentido.

Esta lección solo gira cuatro caras: \`UFL\` (naranja), \`UBR\` (roja), \`DFR\` (verde) y \`DBL\` (amarilla). Pulsa cada movimiento de abajo para verlo.`,
  'move.diamond.UBR': '`UBR`: la mitad alrededor de la cara roja (arriba, atrás, derecha), en sentido horario vista desde esa cara.',
  'move.diamond.UBRi': "`UBR'`: la misma mitad en el otro sentido.",
  'move.diamond.UFL': '`UFL`: la mitad alrededor de la cara naranja (arriba, frente, izquierda).',
  'move.diamond.DFR': '`DFR`: la mitad alrededor de la cara verde (abajo, frente, derecha).',
  'move.diamond.DBL': '`DBL`: la mitad alrededor de la cara amarilla (abajo, atrás, izquierda).',

  'diamond.top.title': '1. Las esquinas de arriba, de la izquierda y de atrás',
  'diamond.top.text': `Objetivo: las tres esquinas alrededor de la cara morada (las puntas de arriba, de la izquierda y de atrás) en su sitio y del derecho. Una esquina está bien cuando cada uno de sus cuatro colores queda en la cara de ese color; los triángulos fijos muestran adónde va cada color.

Llena un sitio cada vez. Sujeta el puzle de modo que el sitio que llenas sea la punta de arriba: girar todo el puzle alrededor de la cara verde lleva allí la punta de la izquierda o la de atrás. Busca la esquina entre las de delante, derecha y abajo, y llévala a la punta de abajo con \`DFR\`. Tres movimientos la suben; cuáles, depende de cómo esté: \`UBR' DFR' UBR\` o \`UFL DFR UFL'\`. Si llega del revés, \`UBR' DBL DFR' UBR UFL'\` le da la vuelta en su sitio. Si la esquina que necesitas está en un sitio de arriba equivocado, sube antes allí cualquier esquina de abajo para sacarla.

Las esquinas de delante, derecha y abajo y los triángulos libres pueden mezclarse: vienen después.`,
  'diamond.top.right': 'Rojo sobre amarillo',
  'diamond.top.right.text': "La esquina está en la punta de abajo, con su pegatina roja (el color de la cara derecha) en la cara amarilla: `UBR' DFR' UBR`.",
  'diamond.top.left': 'Rojo sobre verde',
  'diamond.top.left.text': "Mismo sitio, con su pegatina roja en la cara verde: `UFL DFR UFL'`.",
  'diamond.top.turn': 'En la punta derecha',
  'diamond.top.turn.text': "La esquina está en la punta derecha: `DFR` la lleva a la punta de abajo, luego `UBR' DFR' UBR`.",
  'diamond.top.flip': 'Del revés',
  'diamond.top.flip.text': "La esquina está en la punta de arriba, pero del revés: `UBR' DBL DFR' UBR UFL'`.",

  'diamond.bottom.title': '2. Las esquinas de delante, de la derecha y de abajo',
  'diamond.bottom.text': `Objetivo: las seis esquinas en su sitio y del derecho.

Las tres esquinas que quedan están todas alrededor de la cara verde, así que \`DFR\` las mueve sin tocar las demás. Gírala hasta que estén en su sitio. Entonces ninguna o dos están del revés, nunca una. \`DFR UFL' DBL UBR DBL' UFL\` da la vuelta a la esquina de delante y a la de la derecha y conserva las demás esquinas: sujeta el puzle de modo que las dos que hay que girar estén delante y a la derecha (gíralo alrededor de la cara verde).`,
  'diamond.bottom.turn': 'Un giro',
  'diamond.bottom.turn.text': 'Las tres esquinas giran en ciclo: `DFR`.',
  'diamond.bottom.back': 'En el otro sentido',
  'diamond.bottom.back.text': "Giran en el otro sentido: `DFR'`.",
  'diamond.bottom.twist': 'Dos del revés',
  'diamond.bottom.twist.text': "Todas en su sitio, la esquina de delante y la de la derecha del revés: `DFR UFL' DBL UBR DBL' UFL`.",

  'diamond.centres.title': '3. Los triángulos libres',
  'diamond.centres.text': `Objetivo: el puzle resuelto.

Solo quedan los cuatro triángulos libres (blanco, morado, azul y rosa); las secuencias de abajo no mueven nada más. Si uno ya está en su cara, sujeta el puzle de modo que quede arriba-atrás-izquierda (enfrente de la cara verde, girando siempre las mismas cuatro caras). \`(UFL UBR' UFL' UBR')x2\` hace girar los otros tres en un sentido, \`(UBR UFL UBR UFL')x2\` en el otro.

Si ninguno está en su cara, están intercambiados en dos parejas: sujeta el puzle de modo que los triángulos de arriba-atrás-izquierda y arriba-frente-derecha formen una pareja y usa \`UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'\`.`,
  'diamond.centres.anti': 'Tres giran',
  'diamond.centres.anti.text': "El morado está bien; el blanco, el azul y el rosa giran: `(UFL UBR' UFL' UBR')x2`.",
  'diamond.centres.clock': 'En el otro sentido',
  'diamond.centres.clock.text': "El morado está bien; los otros tres giran en el otro sentido: `(UBR UFL UBR UFL')x2`.",
  'diamond.centres.swap': 'Dos parejas',
  'diamond.centres.swap.text': "Ninguno está bien: el morado y el blanco están intercambiados, y también el azul y el rosa: `UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'`.",

  // ---------- Dino ----------
  'dino.method': 'Método para principiantes: tres aristas alrededor de una esquina, las seis de al lado, las tres últimas',
  'dino.intro.title': 'Las piezas del Dino Cube',
  'dino.intro.text': `El Dino Cube solo tiene aristas: doce piezas de dos colores cada una. Un giro hace girar una esquina y las tres aristas que la rodean un tercio de vuelta. Los colores son como en un 3x3: blanco arriba, amarillo abajo, verde delante, rojo a la derecha.

Como no hay centros, son las aristas las que deciden adónde va cada color. Una arista nunca puede estar volteada en su propio sitio: si parece volteada, está en un sitio equivocado.

El plan: las tres aristas alrededor de la esquina de abajo-atrás-izquierda, las seis aristas de al lado y luego las tres últimas alrededor de la esquina de arriba-frente-derecha.`,
  'dino.intro.first': 'Las tres primeras',
  'dino.intro.middle': 'Las seis del medio',
  'dino.intro.last': 'Las tres últimas',
  'dino.notation.title': 'Cómo se escriben los movimientos',
  'dino.notation.text': `Un giro se nombra por su esquina: \`UFR\` arriba-frente-derecha, \`DFR\` abajo-frente-derecha. Hace girar las tres aristas alrededor de esa esquina un tercio de vuelta, en sentido horario mirando la esquina. Un ' gira en el otro sentido.

Pulsa cada movimiento de abajo para verlo.`,
  'move.dino.UFR': '`UFR`: las tres aristas alrededor de la esquina de arriba-frente-derecha giran en ciclo, en sentido horario vistas desde la esquina.',
  'move.dino.UFRi': "`UFR'`: las mismas tres aristas en el otro sentido.",
  'move.dino.UFL': '`UFL`: las tres aristas alrededor de la esquina de arriba-frente-izquierda.',
  'move.dino.UBL': '`UBL`: las tres aristas alrededor de la esquina de arriba-atrás-izquierda.',
  'move.dino.DFR': '`DFR`: las tres aristas alrededor de la esquina de abajo-frente-derecha.',

  'dino.first.title': '1. Tres aristas alrededor de una esquina',
  'dino.first.text': `Objetivo: las tres aristas alrededor de la esquina de abajo-atrás-izquierda: amarillo-azul (abajo atrás), amarillo-naranja (abajo izquierda) y azul-naranja (atrás izquierda).

Se colocan a ojo, una a una, con giros de esquinas que no tocan las ya colocadas. Comprueba que el amarillo, el azul y el naranja van alrededor de esa esquina en el mismo orden que en un cubo resuelto; en el orden de espejo, las últimas aristas no encajarán.

Los casos muestran la última de las tres, la azul-naranja.`,
  'dino.first.back': 'Arriba detrás',
  'dino.first.back.text': "La azul-naranja está arriba detrás, con el azul hacia arriba: `UBL'`.",
  'dino.first.left': 'Arriba a la izquierda',
  'dino.first.left.text': 'Está arriba a la izquierda, con el naranja hacia arriba: `UBL`.',
  'dino.first.far': 'Delante a la izquierda',
  'dino.first.far.text': 'Está delante a la izquierda, con el naranja a la izquierda: `UFL` la sube, luego `UBL`.',

  'dino.middle.title': '2. Las seis de al lado',
  'dino.middle.text': `Objetivo: las seis aristas que tocan a las tres primeras: abajo delante, abajo derecha, delante izquierda, arriba izquierda, arriba atrás y atrás derecha.

Cada una entra con tres giros, y las tres primeras aristas no se mueven nunca. Gira una esquina del sitio que llenas para que la arista equivocada que hay allí pase junto a una esquina libre; gira la esquina libre hasta que la arista correcta quede en ese sitio compartido; deshaz el giro de la primera esquina. Hacia el final, la esquina libre es la de arriba-frente-derecha (sus tres aristas aún no están resueltas):
- arriba izquierda: \`UFL\`, luego \`UFR\` o \`UFR'\`, luego \`UFL'\`;
- abajo delante: \`DFR\`, luego \`UFR\` o \`UFR'\`, luego \`DFR'\`.
Mientras quedan más sitios libres, una arista suele entrar con un solo giro.

Los casos muestran la última de las seis.`,
  'dino.middle.side': 'Desde delante a la derecha',
  'dino.middle.side.text': "La naranja-blanco (arriba izquierda) está delante a la derecha, con el naranja hacia ti: `UFL UFR UFL'`.",
  'dino.middle.top': 'Desde arriba a la derecha',
  'dino.middle.top.text': "La naranja-blanco está arriba a la derecha, con el blanco hacia arriba: `UFL UFR' UFL'`.",
  'dino.middle.down': 'Abajo delante',
  'dino.middle.down.text': "La amarillo-verde (abajo delante) está arriba delante, con el amarillo hacia arriba: `DFR UFR' DFR'`.",

  'dino.last.title': '3. Las tres últimas',
  'dino.last.text': `Objetivo: el puzle resuelto.

Solo quedan las tres aristas alrededor de la esquina de arriba-frente-derecha. Con todas las demás en su sitio, o están bien o están a un giro de esa esquina: \`UFR\` o \`UFR'\`. Si no encajan, las tres primeras aristas se pusieron en orden de espejo (mira el paso 1).`,
  'dino.last.clock': 'En un sentido',
  'dino.last.clock.text': 'Las tres giran en ciclo: `UFR`.',
  'dino.last.anti': 'En el otro sentido',
  'dino.last.anti.text': "Giran en el otro sentido: `UFR'`.",

  // ---------- 2x2x3 ----------
  'tower.method': 'Método para principiantes: la capa amarilla, el medio, la capa blanca',
  'tower.intro.title': 'Las piezas del 2x2x3',
  'tower.intro.text': `El 2x2x3 es un 2x2 con una capa del medio añadida. Arriba y abajo giran de cuarto en cuarto de vuelta; los cuatro lados solo media vuelta, o el puzle cambiaría de forma.

- Esquinas de abajo (4) con amarillo, esquinas de arriba (4) con blanco.
- Piezas del medio (4): dos colores cada una, entre las esquinas de arriba y las de abajo.

Como los lados solo giran media vuelta, el blanco o el amarillo de una esquina siempre mira hacia arriba o hacia abajo. El plan: la capa amarilla, luego el medio y luego las esquinas blancas.`,
  'tower.intro.bottom': 'Capa amarilla',
  'tower.intro.middle': 'Medio',
  'tower.intro.top': 'Capa blanca',
  'tower.notation.title': 'Cómo se escriben los movimientos',
  'tower.notation.text': `Como en un 3x3: \`U\` gira la capa de arriba un cuarto de vuelta en sentido horario visto desde arriba, \`D\` la de abajo (en sentido horario vista desde abajo), ' en el otro sentido. Los lados solo giran media vuelta: \`R2\`, \`L2\`, \`F2\`, \`B2\` (media vuelta de la mitad derecha, y así con las demás).

Pulsa cada movimiento de abajo para verlo.`,
  'move.tower.U': '`U`: la capa de arriba un cuarto de vuelta, en sentido horario vista desde arriba.',
  'move.tower.Ui': "`U'`: la capa de arriba en el otro sentido.",
  'move.tower.D': '`D`: la capa de abajo un cuarto de vuelta, en sentido horario vista desde abajo.',
  'move.tower.R2': '`R2`: toda la mitad derecha (arriba, medio y abajo) media vuelta: las esquinas de arriba a la derecha bajan y las de abajo suben.',
  'move.tower.F2': '`F2`: la mitad frontal media vuelta.',

  'tower.bottom.title': '1. La capa amarilla',
  'tower.bottom.text': `Objetivo: las cuatro esquinas amarillas abajo, cada una entre los colores correctos.

Coloca las primeras esquinas de forma intuitiva con medias vueltas. Para la última, llévala con \`U\` a la capa de arriba justo encima de su sitio y usa el caso: baja sin mover las otras esquinas amarillas.

Los casos muestran la última esquina, rojo-amarillo-verde (delante a la derecha, abajo).`,
  'tower.bottom.above': 'Justo encima',
  'tower.bottom.above.text': "La esquina está justo encima de su sitio, con el amarillo arriba: `R2 U R2 U' R2`.",
  'tower.bottom.back': 'Atrás',
  'tower.bottom.back.text': "Está arriba, atrás a la derecha: `U` la lleva encima de su sitio y luego `R2 U R2 U' R2`.",

  'tower.middle.title': '2. El medio',
  'tower.middle.text': `Objetivo: las cuatro piezas del medio en su sitio, con la capa amarilla todavía completa.

Una pieza del medio va entre los dos lados de sus colores. Dos algoritmos cortos conservan la capa amarilla: uno intercambia las dos piezas del medio de la derecha y el otro hace un ciclo de tres. Pueden mezclar la capa de arriba; eso viene después.`,
  'tower.middle.swap': 'Dos intercambiadas',
  'tower.middle.swap.text': 'Las dos piezas del lado derecho están intercambiadas: `R2 U2 R2 U2 R2 U2`.',
  'tower.middle.cycle': 'Tres en ciclo',
  'tower.middle.cycle.text': "Las piezas de delante a la derecha, atrás a la derecha y delante a la izquierda giran en ciclo: `R2 D' U F2 D U'`.",

  'tower.top.title': '3. La capa blanca',
  'tower.top.text': `Objetivo: el puzle resuelto.

Gira \`U\` hasta que al menos una esquina blanca esté en su sitio. Si entonces encajan las cuatro, has terminado; si no, tres giran en ciclo. Sujeta el puzle de forma que la bien colocada quede donde la muestra la imagen y usa el caso.`,
  'tower.top.turn': 'Capa de arriba girada',
  'tower.top.turn.text': 'Las esquinas blancas están en orden pero la capa de arriba está desplazada un cuarto de vuelta: `U`.',
  'tower.top.right': 'Bien colocada atrás a la derecha',
  'tower.top.right.text': "Solo la esquina de atrás a la derecha está bien colocada; las demás giran en ciclo: `F2 U F2 R2 D R2 D' R2 U R2`.",
  'tower.top.left': 'Bien colocada delante a la izquierda',
  'tower.top.left.text': "Solo la esquina de delante a la izquierda está bien colocada: `R2 U' F2 D R2 D' R2 U F2 R2`.",

  // ---------- Floppy ----------
  'floppy.method': 'Método para principiantes: la fila de atrás pieza a pieza, la arista derecha y luego el frente',
  'floppy.intro.title': 'Las piezas del Floppy Cube',
  'floppy.intro.text': `El Floppy Cube es una sola capa de un 3x3: blanco arriba, amarillo abajo. Cada fila lateral solo gira media vuelta, lo que le da la vuelta.

- Esquinas (4): pasan de un sitio a otro.
- Aristas (4): cada una se queda en su lado; un giro solo la voltea (blanco arriba o abajo).
- La pieza del medio nunca se mueve.

El plan: la esquina de atrás a la izquierda, las aristas de atrás y de la izquierda, la esquina de atrás a la derecha, la arista derecha y por último la fila del frente.`,
  'floppy.intro.corners': 'Esquinas',
  'floppy.intro.edges': 'Aristas',
  'floppy.notation.title': 'Cómo se escriben los movimientos',
  'floppy.notation.text': `\`R2\` da la vuelta a la fila derecha, \`L2\` a la izquierda, \`F2\` a la del frente y \`B2\` a la de atrás. Cada uno es media vuelta; no hay otros giros.

Pulsa cada movimiento de abajo para verlo.`,
  'move.floppy.R2': '`R2`: la fila derecha media vuelta. Sus dos esquinas se intercambian y se dan la vuelta, y su arista se voltea.',
  'move.floppy.L2': '`L2`: la fila izquierda media vuelta.',
  'move.floppy.F2': '`F2`: la fila del frente media vuelta.',
  'move.floppy.B2': '`B2`: la fila de atrás media vuelta.',

  'floppy.corner.title': '1. La esquina de atrás a la izquierda',
  'floppy.corner.text': `Objetivo: la esquina naranja-azul atrás a la izquierda.

Aún no hay nada resuelto, así que vale cualquier giro: media vuelta de una fila intercambia sus dos esquinas. Cuando la esquina está atrás a la izquierda siempre muestra el blanco arriba, y sus lados naranja y azul coinciden con las aristas de la izquierda y de atrás.`,
  'floppy.corner.left': 'Delante a la izquierda',
  'floppy.corner.left.text': 'La esquina está delante a la izquierda, con el amarillo arriba: `L2`.',
  'floppy.corner.back': 'Atrás a la derecha',
  'floppy.corner.back.text': 'Está atrás a la derecha: `B2`.',
  'floppy.corner.across': 'Delante a la derecha',
  'floppy.corner.across.text': 'Está delante a la derecha: `F2` la lleva delante a la izquierda, luego `L2`.',

  'floppy.edges.title': '2. Las aristas de atrás y de la izquierda',
  'floppy.edges.text': `Objetivo: las aristas de atrás y de la izquierda con el blanco arriba, y la esquina de atrás a la izquierda aún en su sitio.

Una arista nunca deja su lado; solo puede estar al revés (amarillo arriba). Una sola media vuelta la voltearía pero también movería la esquina, así que usa tres: \`L2 B2 L2\` voltea la arista de atrás, \`B2 L2 B2\` la de la izquierda. La esquina de atrás a la izquierda vuelve cada vez; la derecha y el frente pueden mezclarse, vienen después.`,
  'floppy.edges.back': 'Arista de atrás',
  'floppy.edges.back.text': 'La arista de atrás muestra el amarillo: `L2 B2 L2`.',
  'floppy.edges.left': 'Arista izquierda',
  'floppy.edges.left.text': 'La arista de la izquierda muestra el amarillo: `B2 L2 B2`.',
  'floppy.edges.both': 'Las dos',
  'floppy.edges.both.text': 'Las dos muestran el amarillo: una tras otra, `L2 B2 L2 B2 L2 B2`.',

  'floppy.corner2.title': '3. La esquina de atrás a la derecha',
  'floppy.corner2.text': `Objetivo: también la esquina rojo-azul atrás a la derecha.

Ahora está delante a la derecha o delante a la izquierda. Desde delante a la derecha, \`R2\` la mete; desde delante a la izquierda, \`F2\` la lleva antes delante a la derecha, así que \`F2 R2\`. Ninguno toca la esquina de atrás a la izquierda ni las aristas de atrás y de la izquierda.`,
  'floppy.corner2.front': 'Delante a la derecha',
  'floppy.corner2.front.text': 'La esquina está delante a la derecha, con el amarillo arriba: `R2`.',
  'floppy.corner2.left': 'Delante a la izquierda',
  'floppy.corner2.left.text': 'Está delante a la izquierda, con el blanco arriba: `F2 R2`.',

  'floppy.right.title': '4. La arista derecha',
  'floppy.right.text': `Objetivo: también la arista derecha con el blanco arriba.

Si muestra el amarillo, \`R2 F2 R2 F2 R2\` la voltea y conserva toda la fila de atrás. Solo cambia la fila del frente.`,
  'floppy.right.flip': 'Arista derecha volteada',
  'floppy.right.flip.text': 'La arista derecha muestra el amarillo: `R2 F2 R2 F2 R2`.',

  'floppy.front.title': '5. La fila del frente',
  'floppy.front.text': `Objetivo: el puzle resuelto.

Solo queda la fila del frente: su arista y sus dos esquinas. Quedan bien juntas: o ya lo están, o \`F2\` arregla las tres a la vez (la arista se voltea y las dos esquinas se intercambian a su sitio).`,
  'floppy.front.flip': 'Fila del frente',
  'floppy.front.flip.text': 'La arista del frente muestra el amarillo y las esquinas del frente están intercambiadas: `F2`.',

  // ---------- FTO ----------
  'fto.method': 'Método para principiantes: esquinas, aristas y luego centros con conmutadores',
  'fto.intro.title': 'Las piezas del FTO',
  'fto.intro.text': `El FTO (Face-Turning Octahedron, octaedro de caras giratorias) tiene ocho caras triangulares; cada cara gira un tercio de vuelta.

- Esquinas (6): las puntas, de cuatro colores cada una.
- Aristas (12): dos colores, entre dos caras.
- Centros (24): pequeños triángulos de un color, tres en cada cara.

El plan: colocar bien las esquinas con simples giros de cara, luego hacer ciclos de aristas de tres en tres y luego de centros de tres en tres. Cada ciclo deja todo lo demás intacto, así que lo hecho se queda hecho.`,
  'fto.intro.corners': 'Esquinas',
  'fto.intro.edges': 'Aristas',
  'fto.intro.centres': 'Centros',
  'fto.notation.title': 'Cómo se escriben los movimientos',
  'fto.notation.text': `Sujeta el FTO con la cara blanca arriba y la roja al frente. \`U\` es la cara de arriba, \`F\` la del frente, \`BR\` y \`BL\` las caras superiores de atrás a la derecha y atrás a la izquierda; \`R\`, \`L\` y \`B\` son las caras inferiores de la derecha, la izquierda y atrás, y \`D\` la de abajo. Una letra gira esa cara un tercio de vuelta en sentido horario mirándola de frente; ' en el otro sentido.

Pulsa cada movimiento de abajo para verlo.`,
  'move.fto.U': '`U`: la cara de arriba un tercio de vuelta, en sentido horario vista desde arriba.',
  'move.fto.Ui': "`U'`: la cara de arriba en el otro sentido.",
  'move.fto.F': '`F`: la cara del frente, en sentido horario tal como la ves.',
  'move.fto.R': '`R`: la cara inferior derecha.',
  'move.fto.BR': '`BR`: la cara superior de atrás a la derecha.',

  'fto.corners.title': '1. Las esquinas',
  'fto.corners.text': `Objetivo: las seis esquinas en su sitio y bien orientadas. Las aristas y los centros aún no importan.

Un giro de cara mueve en ciclo las tres esquinas de esa cara, así que la mayoría de las esquinas llegan a su sitio con uno o dos giros: lleva una esquina junto a su sitio y métela con un giro. Una esquina en su sitio pero girada se arregla junto con otra.`,
  'fto.corners.turn': 'Arriba girada',
  'fto.corners.turn.text': 'Las tres esquinas de arriba giran en ciclo: `U`.',
  'fto.corners.cycle': 'Tres esquinas',
  'fto.corners.cycle.text': "Dos esquinas de arriba y una de abajo giran en ciclo: `U F' U'`.",
  'fto.corners.twist': 'Dos giradas',
  'fto.corners.twist.text': "Dos esquinas de arriba están en su sitio pero giradas: `R U R' F' U'`.",

  'fto.edges.title': '2. Las aristas',
  'fto.edges.text': `Objetivo: las esquinas y las doce aristas en su sitio.

\`F U F U' F' U'\` mueve tres aristas en ciclo y deja cada esquina donde estaba. Úsalo una y otra vez: coloca una arista cada vez. Para llegar a aristas de otras zonas, gira una cara para que las aristas queden donde actúa el algoritmo, hazlo y devuelve la cara.`,
  'fto.edges.right': 'Tres aristas',
  'fto.edges.right.text': "Tres aristas cerca del frente y arriba giran en ciclo: `F U F U' F' U'`.",
  'fto.edges.left': 'En el otro sentido',
  'fto.edges.left.text': "Las mismas tres aristas en el otro sentido: `U F U F' U' F'`.",

  'fto.centres.title': '3. Los centros',
  'fto.centres.text': `Objetivo: el puzle resuelto.

Los centros se mueven con un conmutador: primero una serie corta de movimientos lleva un centro adonde otro giro de cara puede recogerlo, luego ese giro, luego se deshace la serie y luego se deshace el giro. Todas las esquinas y aristas vuelven a su sitio; solo tres centros cambian de lugar.

\`U F R F' U' L U F R' F' U' L'\` está construido así: (\`U F R F' U'\`) \`L\` (\`U F R' F' U'\`) \`L'\`.`,
  'fto.centres.right': 'Tres centros',
  'fto.centres.right.text': "Tres centros giran en ciclo: `U F R F' U' L U F R' F' U' L'`.",
  'fto.centres.left': 'En el otro sentido',
  'fto.centres.left.text': "Los mismos tres centros en el otro sentido: `L U F R F' U' L' U F R' F' U'`.",

  // ---------- Megaminx ----------
  'megaminx.method': 'Método para principiantes: capa por capa, como un 3x3',
  'megaminx.intro.title': 'Las piezas del Megaminx',
  'megaminx.intro.text': `El Megaminx es un dodecaedro: doce caras de cinco lados, cada una de un color. Se resuelve como un 3x3, capa por capa, solo que con más piezas.

- Centros (12): nunca cambian de sitio; indican el color de cada cara.
- Aristas (30): dos colores.
- Esquinas (20): tres colores.

Empezamos con la cara gris abajo y subimos hasta la cara blanca de arriba: la estrella gris, las esquinas grises, las capas intermedias y luego la cara blanca en cuatro pasos que quizá ya conozcas del 3x3.`,
  'megaminx.intro.centres': 'Centros',
  'megaminx.intro.edges': 'Aristas',
  'megaminx.intro.corners': 'Esquinas',
  'megaminx.notation.title': 'Cómo se escriben los movimientos',
  'megaminx.notation.text': `Sujétalo con el blanco arriba y el verde al frente. \`U\` es la cara de arriba, \`F\` la del frente; \`R\` (roja) y \`L\` (morada) son las caras superiores a los lados del frente, \`BR\` y \`BL\` las caras superiores de atrás. Debajo de ellas, \`DR\` (naranja) y \`DL\` (celeste) quedan bajo las esquinas inferiores del frente; \`D\` es la de abajo.

- Una letra gira la cara un quinto de vuelta, en sentido horario mirándola de frente.
- ' la gira en el otro sentido; 2 la gira dos quintos: \`U2\`, y \`U2'\` dos quintos en el otro sentido.

Pulsa cada movimiento de abajo para verlo.`,
  'move.megaminx.U': '`U`: la cara de arriba un quinto de vuelta, en sentido horario vista desde arriba.',
  'move.megaminx.Ui': "`U'`: la cara de arriba un quinto en el otro sentido.",
  'move.megaminx.U2': '`U2`: la cara de arriba dos quintos de vuelta.',
  'move.megaminx.R': '`R`: la cara roja, arriba a la derecha del frente, en sentido horario mirándola de frente.',
  'move.megaminx.F': '`F`: la cara del frente.',
  'move.megaminx.DR': '`DR`: la cara naranja, debajo y a la derecha del frente.',

  'megaminx.star.title': '1. La estrella gris',
  'megaminx.star.text': `Objetivo: las cinco aristas grises alrededor del centro gris de abajo, cada una con su otro color igual al centro de al lado. Vista desde abajo es una estrella.

Busca una arista gris; su otro color indica a qué cara pertenece. Llévala a esa cara y gira la cara para bajar la arista, con el gris hacia abajo. Los casos muestran la arista gris-naranja.`,
  'megaminx.star.side': 'En la cara naranja',
  'megaminx.star.side.text': "La arista está en la cara naranja, arriba a la izquierda junto al frente, con el naranja aún en la cara naranja: `DR2'` la baja.",
  'megaminx.star.between': 'Entre el frente y la derecha',
  'megaminx.star.between.text': "Está entre el frente y la cara roja, con el gris hacia el frente: `F` la lleva a la cara naranja y luego `DR2'`.",
  'megaminx.star.top': 'Arriba',
  'megaminx.star.top.text': "Está arriba al frente, con el naranja arriba: `F2` la baja a la cara naranja y luego `DR2'`.",

  'megaminx.corners.title': '2. Las esquinas grises',
  'megaminx.corners.text': `Objetivo: toda la cara gris y, a su alrededor, una fila del color correcto en cada cara inferior.

Una esquina gris va entre las caras de sus otros dos colores. Llévala a la esquina justo encima de su sitio (aquí la esquina más baja de la cara del frente) y usa el caso según hacia dónde mire su gris. Son los algoritmos de esquinas del 3x3, con las caras inferiores como lados.`,
  'megaminx.corners.right': 'Gris a la derecha',
  'megaminx.corners.right.text': "La esquina está justo encima de su sitio con el gris hacia la cara naranja de la derecha: `DR F DR'`.",
  'megaminx.corners.left': 'Gris a la izquierda',
  'megaminx.corners.left.text': "El gris mira hacia la cara celeste de la izquierda: `DL' F' DL`.",
  'megaminx.corners.front': 'Gris al frente',
  'megaminx.corners.front.text': "El gris mira hacia ti: `DR F2 DR' F' DR F DR'`.",
  'megaminx.corners.twisted': 'En su sitio, girada',
  'megaminx.corners.twisted.text': "En su sitio pero girada: `DR F2 DR' F2' DR F DR'`.",

  'megaminx.layers.title': '3. Las capas hasta arriba',
  'megaminx.layers.text': `Objetivo: todo menos la cara blanca.

Sube cara a cara como en las dos primeras capas de un 3x3: para cada hueco, primero su esquina y luego su arista. Una esquina entra desde arriba con tres movimientos; una arista entre dos caras, con los algoritmos de la capa del medio del 3x3. Los casos muestran el último hueco bajo la cara blanca (delante a la derecha): la esquina verde-rojo-naranja y la arista verde-rojo. Para cualquier otro hueco, sujeta el puzle con ese hueco al frente.`,
  'megaminx.layers.cornerRight': 'Esquina, desde la derecha',
  'megaminx.layers.cornerRight.text': "La esquina está arriba, encima de su hueco, con el color de su cara inferior (naranja) hacia la derecha: `R U R'`.",
  'megaminx.layers.cornerFront': 'Esquina, desde el frente',
  'megaminx.layers.cornerFront.text': "Arriba, encima de su hueco, con el naranja hacia el frente: `F' U' F`.",
  'megaminx.layers.edgeRight': 'Arista a la derecha',
  'megaminx.layers.edgeRight.text': "La arista verde-rojo está arriba, con el verde igual al frente y el rojo indicando que va a la derecha: `U R U' R' U' F' U F`.",
  'megaminx.layers.edgeLeft': 'Arista a la izquierda',
  'megaminx.layers.edgeLeft.text': "Para el hueco de la izquierda (verde-morado): `U' L' U L U F U' F'`.",

  'megaminx.eo.title': '4. Las aristas blancas hacia arriba',
  'megaminx.eo.text': `Objetivo: arriba, las cinco aristas blancas muestran el blanco hacia arriba (una estrella blanca), en cualquier orden.

Están mal orientadas de dos en dos. Busca las dos mal orientadas y sujétalas como en el caso: una al lado de la otra o separadas. Si hay cuatro mal orientadas, haz un caso y vuelve a mirar.`,
  'megaminx.eo.next': 'Dos juntas',
  'megaminx.eo.next.text': "Las aristas del frente y de la derecha no muestran blanco arriba: `F U R U' R' F'`.",
  'megaminx.eo.apart': 'Dos separadas',
  'megaminx.eo.apart.text': "La arista del frente y la de atrás a la derecha están mal orientadas: `F R U R' U' F'`.",

  'megaminx.ep.title': '5. Las aristas blancas en su sitio',
  'megaminx.ep.text': `Objetivo: la estrella blanca con cada arista igual a la cara de debajo.

Gira \`U\` hasta que encajen dos aristas vecinas. Sujétalas a la derecha y atrás a la derecha; las otras tres giran en ciclo en un sentido o en el otro.`,
  'megaminx.ep.right': 'Tres en ciclo',
  'megaminx.ep.right.text': "La arista del frente muestra el color de la cara izquierda (morado): `R U R' U R U2' R' U`.",
  'megaminx.ep.left': 'En el otro sentido',
  'megaminx.ep.left.text': "La arista del frente muestra el color de atrás a la izquierda (amarillo): `U' R U2 R' U' R U' R'`.",

  'megaminx.cp.title': '6. Las esquinas blancas en su sitio',
  'megaminx.cp.text': `Objetivo: cada esquina de arriba en su sitio, entre las tres caras correctas (aún puede estar girada).

Busca esquinas que ya estén en su sitio. Sujeta dos bien colocadas delante a la derecha y las otras tres giran en ciclo; elige el caso según el sentido en que giran.`,
  'megaminx.cp.right': 'Bien colocadas al frente',
  'megaminx.cp.right.text': "Las dos esquinas de delante a la derecha están en su sitio; las de la izquierda y de atrás giran en ciclo: `L' U2 R U2' L U2 R' U2'`.",
  'megaminx.cp.left': 'Bien colocadas a la izquierda',
  'megaminx.cp.left.text': "Las dos esquinas de la izquierda están en su sitio; la de la derecha y la de atrás a la derecha giran en ciclo: `R U2' L' U2 R' U2' L U2`.",

  'megaminx.co.title': '7. Orientar las esquinas blancas',
  'megaminx.co.text': `Objetivo: el puzle resuelto.

Como en un 3x3: sujeta una esquina girada delante a la derecha y repite \`R' DR' R DR\` hasta que su blanco quede arriba. Mientras lo haces el puzle parece mezclado; no te preocupes. Luego gira solo \`U\` para traer la siguiente esquina girada delante a la derecha, y repite. Al final gira \`U\` para devolver la capa de arriba a su sitio.`,
  'megaminx.co.two': 'Dos giradas',
  'megaminx.co.two.text': "La esquina de delante a la derecha y la que está detrás de ella: `(R' DR' R DR)x2 U (R' DR' R DR)x4 U'`.",
  'megaminx.co.three': 'Tres giradas',
  'megaminx.co.three.text': "Tres esquinas seguidas, cada una dos veces: `(R' DR' R DR)x2 U (R' DR' R DR)x2 U (R' DR' R DR)x2 U2'`.",

  // ---------- Kilominx ----------
  'gigaminx.method': "De tres en tres: primero las piezas de un solo color, luego las aristas, luego las esquinas",
  'gigaminx.intro.title': "Las piezas del Gigaminx",
  'gigaminx.intro.text': "El Gigaminx es un Megaminx con una capa más bajo cada cara: 242 piezas. En cada cara, diez piezas del mismo color rodean el centro; cada arista tiene tres piezas, una central y dos alas; las esquinas son como las de un Megaminx. En esta lección las piezas se colocan de tres en tres: primero las de un solo color, luego las aristas, luego las esquinas.",
  'gigaminx.intro.centres': "Piezas de un solo color",
  'gigaminx.intro.edges': "Piezas de arista",
  'gigaminx.intro.corners': 'Esquinas',
  'gigaminx.notation.title': 'Cómo se escriben los movimientos',
  'gigaminx.notation.text': "Las letras del Megaminx: `U` la cara superior, `F` la frontal, `R` y `L` las caras superiores junto a la frontal, `DR` y `DL` las de debajo. Una letra sola gira solo la cara; con una w, como `Uw`, la capa bajo la cara gira con ella. Un movimiento es un quinto de vuelta, en sentido horario mirando esa cara; ' en sentido contrario; 2 son dos quintos.",
  'move.gigaminx.U': "`U`: solo la cara superior, un quinto de vuelta en sentido horario vista desde arriba.",
  'move.gigaminx.Uw': "`Uw`: la cara superior junto con la capa de debajo.",
  'move.gigaminx.Uwi': "`Uw'`: las mismas dos capas en sentido contrario.",
  'move.gigaminx.DRw': "`DRw`: la cara naranja, abajo a la derecha de la frontal, junto con la capa de debajo.",
  'gigaminx.centres.title': "1. Las piezas de un solo color",
  'gigaminx.centres.text': "Objetivo: en cada cara, el centro y las diez piezas que lo rodean son de un solo color. Las piezas del mismo color son iguales, así que cada una puede estar en cualquier lugar de su cara. Todavía no hay que conservar nada más.",
  'gigaminx.centres.cross': "Piezas junto al centro",
  'gigaminx.centres.cross.text': "`F Uw F' Uw'` intercambia tres de las piezas que tocan un centro. También mueve otras piezas; se colocarán más adelante.",
  'gigaminx.centres.points': "Piezas entre ellas",
  'gigaminx.centres.points.text': "`F DRw F' Uw F DRw' F' Uw'` intercambia tres de las piezas que están entre ellas y no toca las piezas junto al centro.",
  'gigaminx.edges.title': "2. Las aristas",
  'gigaminx.edges.text': "Objetivo: cada arista completa: su pieza central y sus dos alas, en su lugar y bien orientadas. Las piezas de un solo color se quedan como están.",
  'gigaminx.edges.middle': "Piezas centrales",
  'gigaminx.edges.middle.text': "`F U F' U'` intercambia las piezas centrales de tres aristas. Solo giran caras, así que ninguna pieza de un solo color sale de su cara. También se mueven alas y esquinas; se colocarán más adelante.",
  'gigaminx.edges.wing': "Alas",
  'gigaminx.edges.wing.text': "`F DR F' Uw F DR' F' Uw'` intercambia tres alas y no toca las piezas centrales.",
  'gigaminx.corners.title': "3. Las esquinas",
  'gigaminx.corners.text': "Objetivo: el puzle entero. Solo quedan las esquinas; se intercambian de tres en tres sin que se mueva nada más.",
  'gigaminx.corners.three': "Tres esquinas",
  'gigaminx.corners.three.text': "`F DR F' U F DR' F' U'` intercambia tres esquinas; no se mueve nada más.",

  'kilominx.method': 'Método para principiantes: esquinas capa por capa, como un 2x2',
  'kilominx.intro.title': 'Las piezas del Kilominx',
  'kilominx.intro.text': `El Kilominx es un Megaminx con solo esquinas: veinte piezas de tres colores. No hay centros, así que son las propias esquinas las que indican adónde va cada color.

Empezamos con la cara gris abajo, llenamos las capas de encima y luego colocamos y orientamos las esquinas blancas, como en un 2x2 o un Megaminx.`,
  'kilominx.intro.first': 'Cara gris',
  'kilominx.intro.lower': 'Capas inferiores',
  'kilominx.intro.top': 'Cara blanca',
  'kilominx.notation.title': 'Cómo se escriben los movimientos',
  'kilominx.notation.text': `Las mismas letras que en un Megaminx: \`U\` la de arriba, \`F\` la del frente, \`R\` y \`L\` las caras superiores a los lados del frente, \`DR\` y \`DL\` debajo de ellas, \`D\` la de abajo. Una letra gira la cara un quinto de vuelta en sentido horario; ' en el otro sentido; 2, dos quintos.

Pulsa cada movimiento de abajo para verlo.`,
  'move.kilominx.U': '`U`: la cara de arriba un quinto de vuelta, en sentido horario vista desde arriba.',
  'move.kilominx.Ui': "`U'`: la cara de arriba en el otro sentido.",
  'move.kilominx.U2': '`U2`: dos quintos de vuelta.',
  'move.kilominx.R': '`R`: la cara roja.',
  'move.kilominx.DR': '`DR`: la cara naranja, debajo de la parte derecha del frente.',
  'kilominx.first.title': '1. La cara gris',
  'kilominx.first.text': `Objetivo: las cinco esquinas grises abajo, con sus colores laterales coincidiendo.

Coloca la primera esquina gris en cualquier sitio; esa esquina determina el sitio de cada color. Luego lleva cada esquina siguiente a la esquina justo encima de su sitio y usa un caso según hacia dónde mire su gris.`,
  'kilominx.layers.title': '2. Las capas hasta arriba',
  'kilominx.layers.text': `Objetivo: todas las esquinas menos las blancas.

Llena las capas una a una, cada esquina desde arriba, como en un 2x2. Los casos muestran la última esquina bajo la cara blanca, verde-rojo-naranja (delante a la derecha).`,
  'kilominx.cp.title': '3. Las esquinas blancas en su sitio',
  'kilominx.cp.text': `Objetivo: cada esquina blanca en su sitio (aún puede estar girada).

Busca dos esquinas vecinas que ya estén en su sitio, sujétalas delante a la derecha y haz un ciclo con las otras tres.`,
  'kilominx.co.title': '4. Orientar las esquinas blancas',
  'kilominx.co.text': `Objetivo: el puzle resuelto.

Sujeta una esquina girada delante a la derecha y repite \`R' DR' R DR\` hasta que el blanco quede arriba; gira solo \`U\` para traer la siguiente a ese sitio. Al final gira \`U\` para devolver la capa de arriba a su sitio.`,

  // ---------- Square-1 ----------
  'square1.method': 'Método para principiantes: primero la forma de cubo, luego colores, esquinas, aristas y paridad',
  'square1.intro.title': 'Las piezas del Square-1',
  'square1.intro.text': `El Square-1 tiene una capa de arriba, una de abajo y un medio delgado. Sus capas están cortadas en cuñas, así que al girarlo cambia de forma.

- Esquinas (8): cuñas anchas (60°).
- Aristas (8): cuñas estrechas (30°).
- El medio: dos mitades.

El plan: primero recuperar la forma de cubo (la forma importa antes que cualquier color), luego las piezas blancas arriba y las amarillas abajo, luego las esquinas, las aristas y un último arreglo (la paridad) si quedan dos aristas.`,
  'square1.intro.corners': 'Esquinas',
  'square1.intro.edges': 'Aristas',
  'square1.intro.middle': 'Medio',
  'square1.notation.title': 'Cómo se escriben los movimientos',
  'square1.notation.text': `\`(1,0)\` gira la capa de arriba un paso de 30° (el ancho de una arista estrecha), en sentido horario visto desde arriba. \`(0,1)\` gira la de abajo un paso, en sentido horario visto desde abajo. El signo menos gira en el otro sentido, y las dos pueden girar a la vez: \`(3,0)\` es un cuarto de vuelta de la capa de arriba.

\`/\` da la vuelta a la mitad derecha del puzle (180°). Solo funciona si ninguna pieza queda atravesando el corte, así que a menudo antes hay que girar las capas.

Pulsa cada movimiento de abajo para verlo.`,
  'move.square1.u1': '`(1,0)`: la capa de arriba un paso (30°), en sentido horario vista desde arriba.',
  'move.square1.d1': '`(0,1)`: la capa de abajo un paso, en sentido horario vista desde abajo.',
  'move.square1.u3': '`(3,0)`: la capa de arriba un cuarto de vuelta (tres pasos).',
  'move.square1.slash': '`/`: la mitad derecha da la vuelta; las piezas de arriba y de abajo de la derecha cambian de capa.',
  'move.square1.ud': '`(-1,0)`: la capa de arriba un paso en el otro sentido.',

  'square1.known.title': '1. A una forma conocida',
  'square1.known.text': `Objetivo: una forma desde la que conoces el camino al cubo. Los colores aún no importan, solo la forma.

Nombra cada capa por sus esquinas (piezas anchas) y aristas (piezas estrechas):
- Seis esquinas: la estrella. La otra capa tiene entonces dos esquinas y ocho aristas.
- Cuatro esquinas: cuadrado (esquina, arista, esquina, arista … todo alrededor), cometa, barril (dos pares de esquinas), concha (cuatro esquinas juntas), escudo, seta, puño y pata.
- Cinco esquinas: sus dos aristas juntas (emparejadas) o separadas (perpendiculares, paralelas).

Hay dos formas conocidas: la estrella en la capa de abajo (paso siguiente), o las dos capas iguales como cuadrado, cometa, barril o concha (el paso de después). Si tienes una, sigue.

Si no, junta esquinas abajo. \`/\` intercambia las mitades derechas de las dos capas. Una mitad mide seis pasos: tres esquinas, o dos esquinas y dos aristas, o una esquina y cuatro aristas, o seis aristas. Gira la capa de arriba para que su mitad derecha tenga más esquinas que la mitad derecha de abajo, y luego \`/\`: abajo gana esquinas. Repite hasta tener seis esquinas abajo. Los casos muestran tres comienzos típicos.`,
  'square1.known.three': 'Tres esquinas juntas arriba',
  'square1.known.three.text': 'Cinco esquinas abajo (sus dos aristas juntas) y tres esquinas juntas arriba. Gira arriba para que las tres esquinas llenen su mitad derecha, y abajo para que sus dos aristas queden en su mitad derecha, y luego slash: `(-4,0) /`. La estrella está abajo.',
  'square1.known.four': 'Cuatro y cuatro',
  'square1.known.four.text': 'Un escudo arriba y un puño abajo. El primer `/` solo los reordena, de modo que tres esquinas de arriba quedan juntas (una pata). Luego, con esas tres en la mitad derecha de arriba y solo una esquina en la mitad derecha de abajo, el segundo `/` las manda abajo: `(4,-2) / (-4,-2) /`.',
  'square1.known.starUp': 'La estrella arriba',
  'square1.known.starUp.text': 'Las seis esquinas están arriba. `/` baja tres de ellas, las dos capas dan media vuelta y `/` trae las otras tres: `/ (6,6) /`. (Con el puzle de verdad también puedes simplemente darle la vuelta.)',

  'square1.star.title': '2. De la estrella al cubo',
  'square1.star.text': `Objetivo: la forma de cubo: las dos capas cuadradas y el medio un rectángulo.

Abajo está la estrella; arriba hay dos esquinas y ocho aristas. Cuenta las aristas por el camino más corto entre las dos esquinas de arriba: 0, 1, 2, 3 o 4. Cada número tiene su secuencia. Gira arriba para que sus esquinas queden como en el 3D, abajo para que \`/\` sea posible, y hazla. Si el medio acaba doblado, el último caso del paso siguiente lo endereza.`,
  'square1.star.e0': 'Esquinas juntas',
  'square1.star.e0.text': 'No hay ninguna arista entre las dos esquinas de arriba. Están juntas delante, una a cada lado del corte: `/ (2,4) / (1,2) / (3,3) /`.',
  'square1.star.e1': 'Una arista en medio',
  'square1.star.e1.text': 'Una arista entre ellas. Las dos esquinas en la mitad derecha, la arista entre ellas a la derecha: `/ (-2,2) / (3,4) / (-4,3) / (5,4) / (-6,3) /`.',
  'square1.star.e2': 'Dos aristas en medio',
  'square1.star.e2.text': 'Dos aristas entre ellas, detrás; el corte pasa entre esas dos aristas: `/ (4,2) / (1,-4) / (3,0) /`.',
  'square1.star.e3': 'Tres aristas en medio',
  'square1.star.e3.text': 'Tres aristas entre ellas, de la derecha hacia atrás; la segunda esquina queda justo pasado el corte: `/ (4,0) / (-5,-4) / (-2,3) / (5,4) / (-6,3) /`.',
  'square1.star.e4': 'Cuatro y cuatro',
  'square1.star.e4.text': 'Cuatro aristas a cada lado: las dos esquinas una frente a otra, a la derecha y a la izquierda: `/ (-2,-2) / (0,1) / (-3,-3) /`.',

  'square1.twins.title': '3. De capas gemelas al cubo',
  'square1.twins.text': `Objetivo: la forma de cubo, como en el paso anterior.

Cuando las dos capas tienen la misma forma, un \`/\` en el sitio justo acerca las dos una forma al cuadrado: las conchas se vuelven barriles, los barriles cometas, las cometas cuadrados. Gira las dos capas para que el corte las cruce igual (como en el 3D) y luego \`/\`. Si las dos capas son cuadradas pero el medio está doblado, el último caso lo endereza.`,
  'square1.twins.kite': 'Dos cometas',
  'square1.twins.kite.text': 'Las dos capas son cometas. Alinéalas y slash: `(1,0) /`.',
  'square1.twins.barrel': 'Dos barriles',
  'square1.twins.barrel.text': '`/` hace dos cometas, `(-3,-3)` las alinea, `/` hace dos cuadrados: `/ (-3,-3) /`.',
  'square1.twins.scallop': 'Dos conchas',
  'square1.twins.scallop.text': 'Conchas, barriles, cometas, cuadrados: un `/` para cada paso: `/ (-2,-1) / (-3,-3) /`.',
  'square1.twins.middle': 'Medio doblado',
  'square1.twins.middle.text': 'Arriba y abajo son cuadradas pero el medio no: `/ (6,0) / (6,0) /`.',

  'square1.split.title': '4.Blanco arriba, amarillo abajo',
  'square1.split.text': `Objetivo: las ocho piezas blancas en la capa de arriba y todas las amarillas en la de abajo, sin perder la forma de cubo.

Gira las capas para que la mitad derecha contenga las piezas blancas que están abajo y las amarillas que están arriba, con la misma forma; entonces \`/\` las intercambia. Los casos muestran dos de estos intercambios.`,
  'square1.split.corner': 'Una esquina y una arista',
  'square1.split.corner.text': 'Una esquina blanca y una arista blanca están abajo: `/ (0,-3) / (0,-1)`.',
  'square1.split.edges': 'Dos aristas',
  'square1.split.edges.text': 'Dos aristas blancas están abajo y dos amarillas arriba: `/ (1,1) / (0,-1)`.',

  'square1.corners.title': '5.Las esquinas',
  'square1.corners.text': `Objetivo: todas las esquinas en su sitio en las dos capas (las aristas aún pueden estar mal).

Gira una capa hasta que al menos una esquina encaje. Entonces tres esquinas de esa capa giran en ciclo con un algoritmo; hay una versión para abajo y otra para arriba. También mueve algunas aristas de esa capa; esas vienen después.`,
  'square1.corners.down': 'Esquinas de abajo',
  'square1.corners.down.text': 'Tres esquinas de abajo giran en ciclo (la de delante a la izquierda está bien): `/ (3,-3) / (0,3) / (-3,0) / (3,0) / (-3,0) /`.',
  'square1.corners.up': 'Esquinas de arriba',
  'square1.corners.up.text': 'Tres esquinas de arriba giran en ciclo (la de atrás a la izquierda está bien): `/ (-3,3) / (3,0) / (0,-3) / (0,3) / (0,-3) /`.',

  'square1.edges.title': '6.Las aristas',
  'square1.edges.text': `Objetivo: el puzle resuelto.

Con las esquinas hechas, las aristas se intercambian de dos en dos: este algoritmo intercambia las aristas del frente y de la derecha de arriba y las mismas dos de abajo. Úsalo, girando las capas antes y después, hasta que encajen todas las aristas. Si solo quedan intercambiadas dos aristas de una capa, eso es la paridad: el paso siguiente.`,
  'square1.edges.swap': 'Dos parejas',
  'square1.edges.swap.text': 'Arriba, la arista del frente y la de la derecha intercambiadas, y lo mismo abajo: `(0,-2) / (0,3) / (-1,-1) / (1,-2) / (0,2)`.',

  'square1.parity.title': '7.Paridad',
  'square1.parity.text': `Objetivo: el puzle resuelto.

A veces solo están intercambiadas dos aristas de una capa. Ningún algoritmo corto hace solo eso: es la paridad del Square-1. Sujeta las dos aristas al frente y atrás de la capa de arriba y haz despacio el algoritmo largo de abajo; al final todo lo demás vuelve a su sitio.`,
  'square1.parity.two': 'Dos aristas intercambiadas',
  'square1.parity.two.text': 'Las aristas de arriba al frente y de arriba atrás están intercambiadas: `/ (-3,-3) / (-1,0) / (2,2) / (-2,0) / (-2,-2) / (1,0) / (3,3) / (2,0) / (-3,-3) / (-3,0) / (1,1) / (3,0) / (-1,-1) / (4,3)`.',
  'square2.method': "Un solo intercambio para todo: el medio, la capa de abajo pieza a pieza y luego la de arriba de tres en tres",
  'square2.intro.title': "Las piezas del Square-2",
  'square2.intro.text': "El Square-2 es un Square-1 con las esquinas cortadas en dos: cada capa tiene doce cuñas del mismo ancho (30°), así que `/` nunca queda bloqueado. La forma cambia igualmente por el camino; vuelve sola cuando cada pieza está en su sitio.\n\n- Medias esquinas (16): dos forman una esquina.\n- Aristas (8): entre las esquinas.\n- El medio: dos mitades.\n\nEl plan: primero el medio, luego la capa amarilla pieza a pieza y después la capa blanca de tres en tres.",
  'square2.intro.corners': "Medias esquinas",
  'square2.intro.edges': 'Aristas',
  'square2.intro.middle': 'Medio',
  'square2.notation.title': 'Cómo se escriben los movimientos',
  'square2.notation.text': "Como en el Square-1: `(1,0)` gira la capa de arriba un paso de 30° (una cuña), en sentido horario visto desde arriba; `(0,1)` gira la de abajo un paso, en sentido horario visto desde abajo. El signo menos gira en el otro sentido, y las dos pueden girar a la vez.\n\n`/` da la vuelta a la mitad derecha del puzle (180°). El corte pasa justo a la derecha de la arista frontal, y en este puzle ninguna pieza queda nunca sobre él.\n\nPulsa cada movimiento de abajo para verlo.",
  'move.square2.u1': '`(1,0)`: la capa de arriba un paso (30°), en sentido horario vista desde arriba.',
  'move.square2.d1': '`(0,1)`: la capa de abajo un paso, en sentido horario vista desde abajo.',
  'move.square2.slash': '`/`: la mitad derecha da la vuelta; las piezas de arriba y de abajo de la derecha cambian de capa.',
  'move.square2.ud': '`(-1,0)`: la capa de arriba un paso en el otro sentido.',
  'square2.middle.title': "1. El medio",
  'square2.middle.text': "Objetivo: la capa del medio como una sola pieza: un único color en su frente. Su mitad izquierda nunca se mueve. Si la mitad derecha está dada la vuelta, el frente del medio muestra dos colores; un `/` lo arregla. Las piezas de la mitad derecha cambian de capa con él; eso todavía no importa.",
  'square2.middle.over': "Mitad derecha dada la vuelta",
  'square2.middle.over.text': "`/` la devuelve a su sitio.",
  'square2.bottom.title': "2. La capa amarilla",
  'square2.bottom.text': "Objetivo: la capa amarilla entera, cada pieza en su sitio; el medio se conserva. Las piezas entran de una en una. Gira la capa de abajo para que el sitio que hay que llenar quede delante, en el centro (donde va la arista frontal), y la de arriba para que la pieza que va allí quede detrás, en el centro. La secuencia de abajo intercambia las dos; después devuelve la capa de abajo a su posición. Una pieza amarilla en un sitio equivocado de la capa de abajo sube del mismo modo: pon en su sitio cualquier pieza de arriba.",
  'square2.bottom.in': "De arriba detrás a abajo delante",
  'square2.bottom.in.text': "`/ (-1,0) / (-1,0) / (1,1) / (0,-1) / (1,0) /`: la pieza de detrás de la capa de arriba y la de delante de la capa de abajo se intercambian. También se intercambian dos piezas de delante de la capa de arriba; no se mueve nada más.",
  'square2.parity.title': "3. El orden de la capa de arriba",
  'square2.parity.text': "Objetivo: una capa de arriba que el último paso pueda terminar. El último paso hace rotar tres piezas, y por muchas veces que se repita nunca intercambia solo dos. No se ve a simple vista si quedarán dos: sigue con el último paso y, si al final exactamente dos piezas quedan intercambiadas, vuelve a este. Un paso de la capa de arriba, `(1,0)`, cambia el orden: cada pieza blanca queda entonces un sitio desplazada, y de tres en tres vuelven todas a su sitio.",
  'square2.parity.step': "Un paso",
  'square2.parity.step.text': "`(1,0)`: aquí toda la capa de arriba está un paso desplazada, así que el paso solo la termina. Si quedan dos piezas intercambiadas, da ese mismo paso y sigue de tres en tres.",
  'square2.top.title': "4. La capa blanca",
  'square2.top.text': "Objetivo: el puzle entero. `/ (-1,0) / (1,1) / (0,-1) /` intercambia en la capa de arriba el sitio de la arista frontal con el de su derecha, y también los dos sitios de debajo. Hecha dos veces con un paso de la capa de arriba en medio, la capa de abajo vuelve a quedar como estaba y tres piezas de arriba rotan: la de delante y las dos de su derecha. Gira la capa de arriba para llevar allí tres piezas, haz la secuencia y devuelve la capa de arriba.",
  'square2.top.round': "La pieza de delante, dos sitios a la derecha",
  'square2.top.round.text': "`/ (-1,0) / (1,1) / (0,-1) / (1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0)`: la pieza de delante va dos sitios a la derecha; las dos de su derecha se mueven un sitio a la izquierda cada una.",
  'square2.top.back': "La pieza de delante, un sitio a la derecha",
  'square2.top.back.text': "`(1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0) / (-1,0) / (1,1) / (0,-1) /`: la pieza de delante y la de su derecha se mueven un sitio a la derecha cada una; la tercera pasa delante.",

  // ---------- The twelve puzzles added with the Mini Pyraminx ----------
  'minipyraminx.method': "Cuatro puntas, un movimiento cada una",
  'minipyraminx.intro.title': "Las piezas del Mini Pyraminx",
  'minipyraminx.intro.text': "El Mini Pyraminx es la pirámide más pequeña: cuatro puntas alrededor de una pieza central que se ve en todas las caras. Los colores son los del Pyraminx: verde al frente, azul a la derecha, rojo a la izquierda, amarillo abajo. Cada punta gira por sí sola, así que un giro nunca mueve otra punta. Elige una clase de pieza abajo y mira los giros: esa clase conserva sus colores y el resto se ve gris.",
  'minipyraminx.intro.tips': "Puntas",
  'minipyraminx.intro.core': "Pieza central",
  'minipyraminx.notation.title': "Cómo se escriben los movimientos",
  'minipyraminx.notation.text': "Sujeta el puzle con la cara amarilla abajo y una cara hacia ti. Cada punta tiene una letra pequeña: `u` la de arriba, `l` la izquierda, `r` la derecha, `b` la de atrás. Una letra gira esa punta un tercio de vuelta, en sentido horario mirando la punta; un ' la gira en el otro sentido.\n\nPulsa cada movimiento de abajo para verlo.",
  'move.minipyraminx.u': "`u`: la punta de arriba, en sentido horario vista desde arriba. No se mueve nada más.",
  'move.minipyraminx.ui': "`u'`: la punta de arriba en el otro sentido.",
  'move.minipyraminx.l': "`l`: la punta izquierda, en sentido horario mirando la punta.",
  'move.minipyraminx.r': "`r`: la punta derecha, en sentido horario mirando la punta.",
  'move.minipyraminx.b': "`b`: la punta de atrás, en sentido horario mirándola desde atrás.",
  'minipyraminx.tips.title': "1. Las puntas",
  'minipyraminx.tips.text': "Objetivo: el puzle entero. Una punta está bien o desplazada un tercio de vuelta hacia un lado o hacia el otro, así que cada una necesita un movimiento como mucho, y el orden no importa.",
  'minipyraminx.tips.one': "Punta de arriba",
  'minipyraminx.tips.one.text': "Solo la punta de arriba está desplazada: `u` la devuelve a su sitio. Si estuviera desplazada hacia el otro lado, `u'` lo arreglaría.",
  'minipyraminx.tips.back': "Punta de atrás",
  'minipyraminx.tips.back.text': "Solo la punta de atrás está desplazada, hacia el otro lado: `b'`.",
  'minipyraminx.tips.all': "Las cuatro",
  'minipyraminx.tips.all.text': "Todas las puntas están desplazadas: un movimiento para cada una, `u l' r b`.",
  'masterpyraminx.method': "Piezas de esquina y puntas, las aristas del medio y luego las alas de tres en tres",
  'masterpyraminx.intro.title': "Las piezas del Master Pyraminx",
  'masterpyraminx.intro.text': "El Master Pyraminx es un Pyraminx de cuatro capas. En cada vértice hay una punta y, debajo, una pieza de esquina; cada cara tiene una pieza en su centro; cada arista son tres piezas: una pieza central entre dos alas. Colores: verde al frente, azul a la derecha, rojo a la izquierda, amarillo abajo. Elige una clase de pieza abajo y mira los giros: esa clase conserva sus colores y el resto se ve gris.",
  'masterpyraminx.intro.tips': "Puntas",
  'masterpyraminx.intro.corners': "Piezas de esquina",
  'masterpyraminx.intro.centres': "Centros de cara",
  'masterpyraminx.intro.middles': "Aristas del medio",
  'masterpyraminx.intro.wings': "Alas",
  'masterpyraminx.notation.title': "Cómo se escriben los movimientos",
  'masterpyraminx.notation.text': "Los vértices tienen las letras del Pyraminx: `U` el de arriba, `L` el izquierdo, `R` el derecho, `B` el de atrás. Una letra minúscula, como `u`, gira solo la punta. Una mayúscula gira dos capas: la punta, la pieza de esquina y las tres alas de al lado. Con una w, como `Uw`, giran tres capas. Todo movimiento es un tercio de vuelta, en sentido horario mirando ese vértice; un ' lo gira en el otro sentido.\n\nPulsa cada movimiento de abajo para verlo.",
  'move.masterpyraminx.u': "`u`: solo la punta de arriba.",
  'move.masterpyraminx.U': "`U`: las dos capas de arriba: la punta, la pieza de esquina y tres alas.",
  'move.masterpyraminx.Uw': "`Uw`: las tres capas de arriba; las piezas centrales de tres aristas también giran.",
  'move.masterpyraminx.Uwi': "`Uw'`: las mismas tres capas en el otro sentido.",
  'move.masterpyraminx.L': "`L`: las dos capas del vértice izquierdo, en sentido horario mirando ese vértice.",
  'masterpyraminx.first.title': "1. Piezas de esquina y puntas",
  'masterpyraminx.first.text': "Objetivo: en cada vértice, la pieza de esquina y su punta muestran los colores de las caras en que están, como dicen las piezas del centro de las caras. Una pieza de esquina nunca deja su vértice; solo gira.",
  'masterpyraminx.first.corner': "Una pieza de esquina girada",
  'masterpyraminx.first.corner.text': "La pieza de esquina de arriba está girada respecto a los centros de las caras: `U` la devuelve a su sitio, y su punta con ella.",
  'masterpyraminx.first.tip': "Solo una punta",
  'masterpyraminx.first.tip.text': "Solo la punta de arriba está desplazada: `u`.",
  'masterpyraminx.middles.title': "2. Las aristas del medio",
  'masterpyraminx.middles.text': "Objetivo: las seis piezas centrales de arista en su sitio. Las piezas de esquina y los centros de cara se quedan; las alas siguen mezcladas.",
  'masterpyraminx.middles.right': "Tres en ciclo",
  'masterpyraminx.middles.right.text': "`(Lw Uw Lw' Uw')x2` hace girar en ciclo tres piezas del medio, con sus alas: la de delante a la izquierda pasa a la arista de abajo a la izquierda, la de abajo a la izquierda a la de delante a la derecha, y esta a la de delante a la izquierda.",
  'masterpyraminx.middles.left': "En el otro sentido",
  'masterpyraminx.middles.left.text': "`(Uw Lw Uw' Lw')x2` hace girar las mismas tres en el otro sentido: de delante a la izquierda a delante a la derecha, de delante a la derecha a abajo a la izquierda, de abajo a la izquierda a delante a la izquierda.",
  'masterpyraminx.wings.title': "3. Las alas",
  'masterpyraminx.wings.text': "Objetivo: el puzle entero. Tres alas cambian de sitio a la vez y no se mueve nada más.",
  'masterpyraminx.wings.right': "Tres alas",
  'masterpyraminx.wings.right.text': "`L Uw L' Uw'`: el ala de la arista de delante a la izquierda, junto al vértice izquierdo, pasa a la arista de delante a la derecha, junto al vértice derecho; esa pasa a la arista de abajo a la izquierda, junto al vértice izquierdo; y esa llega a la arista de delante a la izquierda.",
  'masterpyraminx.wings.left': "En el otro sentido",
  'masterpyraminx.wings.left.text': "`Uw L Uw' L'` hace girar las mismas tres alas en el otro sentido.",
  'professorpyraminx.method': "De dentro hacia fuera: esquinas, piezas de un solo color, piezas interiores de arista, aristas del medio y alas",
  'professorpyraminx.intro.title': "Las piezas del Professor Pyraminx",
  'professorpyraminx.intro.text': "El Professor Pyraminx tiene cinco capas. En cada vértice hay una punta y una pieza de esquina; cada cara tiene cuatro piezas de un solo color, una en el medio y tres alrededor; cada arista son cinco piezas: una pieza central, una pieza interior a cada lado y un ala en cada extremo. Colores: verde al frente, azul a la derecha, rojo a la izquierda, amarillo abajo. Elige una clase de pieza abajo y mira los giros: esa clase conserva sus colores y el resto se ve gris.",
  'professorpyraminx.intro.tips': "Puntas",
  'professorpyraminx.intro.corners': "Piezas de esquina",
  'professorpyraminx.intro.centres': "Piezas de un solo color",
  'professorpyraminx.intro.edges': "Piezas de arista",
  'professorpyraminx.notation.title': "Cómo se escriben los movimientos",
  'professorpyraminx.notation.text': "Las letras del Pyraminx: `U` el vértice de arriba, `L` el izquierdo, `R` el derecho, `B` el de atrás. `u` gira solo la punta, `U` dos capas, `Uw` tres capas y `4Uw` cuatro capas: todo menos la capa de abajo. Todo movimiento es un tercio de vuelta, en sentido horario mirando ese vértice; un ' lo gira en el otro sentido.\n\nPulsa cada movimiento de abajo para verlo.",
  'move.professorpyraminx.u': "`u`: solo la punta de arriba.",
  'move.professorpyraminx.U': "`U`: las dos capas de arriba.",
  'move.professorpyraminx.Uw': "`Uw`: las tres capas de arriba.",
  'move.professorpyraminx.4Uw': "`4Uw`: las cuatro capas de arriba; solo se queda la capa de abajo.",
  'move.professorpyraminx.4Uwi': "`4Uw'`: las mismas cuatro capas en el otro sentido.",
  'professorpyraminx.centres.title': "2. Las piezas de un solo color",
  'professorpyraminx.centres.text': "Objetivo: en cada cara, las tres piezas alrededor del centro muestran el color de la cara. Las piezas de un mismo color son iguales, así que cada una puede estar en cualquiera de los tres sitios de su cara. Las esquinas se quedan.",
  'professorpyraminx.centres.three': "Tres en ciclo",
  'professorpyraminx.centres.three.text': "`4Lw Uw 4Lw' Uw 4Lw Uw' 4Lw' Uw'` hace girar en ciclo tres de ellas: una de la cara izquierda a la de abajo, una de la de abajo a la cara derecha, una de la cara derecha a la cara izquierda. También se mueven piezas de arista; se colocan más adelante.",
  'professorpyraminx.inner.title': "3. Las piezas interiores de arista",
  'professorpyraminx.inner.text': "Objetivo: las doce piezas interiores de arista, las que están junto al medio de cada arista, en su sitio. Lo hecho se queda.",
  'professorpyraminx.inner.three': "Tres en ciclo",
  'professorpyraminx.inner.three.text': "`(4Lw Uw 4Bw Uw 4Bw' Uw' 4Lw' Uw')x2` hace girar en ciclo tres piezas interiores, cada una con la pieza central y el ala de al lado: de la arista de delante a la izquierda a la de abajo a la derecha, de ahí a la de delante a la derecha, y de ahí a la de delante a la izquierda.",
  'professorpyraminx.edges.title': "4. Las aristas del medio y las alas",
  'professorpyraminx.edges.text': "Objetivo: el puzle entero. Las piezas centrales y las alas cambian de sitio de tres en tres, y no se mueve nada más.",
  'professorpyraminx.edges.middle': "Tres piezas centrales",
  'professorpyraminx.edges.middle.text': "`Lw Uw Lw' Uw'`: la pieza central de la arista de delante a la izquierda pasa a la de delante a la derecha, esa a la de abajo a la izquierda, y esa a la de delante a la izquierda.",
  'professorpyraminx.edges.wing': "Tres alas",
  'professorpyraminx.edges.wing.text': "`4Lw U 4Lw' U'`: el ala de arriba de la arista de delante a la izquierda pasa a la parte de arriba de la de delante a la derecha, esa al extremo de atrás de la arista de abajo a la izquierda, y esa a la de delante a la izquierda.",
  'ultimate.method': "El método del Skewb, luego las piezas grandes que están dadas la vuelta",
  'ultimate.intro.title': "Las piezas del Skewb Ultimate",
  'ultimate.intro.text': "El Skewb Ultimate es un Skewb con forma de bola de doce caras. Sus ocho piezas pequeñas (de tres colores cada una) son las esquinas del Skewb, sus seis piezas grandes (de cuatro colores cada una) son los centros, y gira igual: cada giro mueve la mitad del puzle. Una pieza grande encaja en su sitio de dos maneras, así que puede estar dada la vuelta. Elige una clase de pieza abajo para verla moverse.",
  'ultimate.intro.small': "Piezas pequeñas",
  'ultimate.intro.big': "Piezas grandes",
  'ultimate.notation.title': "Cómo se escriben los movimientos",
  'ultimate.notation.text': "Un giro se nombra por la pieza pequeña alrededor de la cual gira: `UFR` es la de arriba-frente-derecha, `DBL` la de abajo-atrás-izquierda, y así con todas. El giro mueve la mitad del puzle que rodea esa pieza un tercio de vuelta, en sentido horario mirándola de frente. Un ' gira en el otro sentido.\n\nPulsa cada movimiento de abajo para verlo.",
  'move.ultimate.UFR': "`UFR`: la mitad alrededor de la pieza pequeña de arriba-frente-derecha, en sentido horario vista desde esa pieza. La propia pieza gira en su sitio.",
  'move.ultimate.UFRi': "`UFR'`: la misma mitad en el otro sentido. `UFR` y luego `UFR'` dejan el puzle como estaba.",
  'move.ultimate.UBL': "`UBL`: la mitad alrededor de la pieza pequeña de arriba-atrás-izquierda.",
  'move.ultimate.DFR': "`DFR`: la mitad alrededor de la pieza pequeña de abajo-frente-derecha.",
  'ultimate.layer.title': "1. La parte de abajo",
  'ultimate.layer.text': "Objetivo: la pieza grande de abajo y las cuatro piezas pequeñas que la rodean, con sus colores coincidiendo.",
  'ultimate.layer.left': "Arriba, delante a la izquierda",
  'ultimate.layer.left.text': "La pieza pequeña está arriba-frente-izquierda: `UFR'` la baja a su sitio, delante a la derecha.",
  'ultimate.layer.back': "Arriba, atrás a la derecha",
  'ultimate.layer.back.text': "La pieza pequeña está arriba-atrás-derecha: `UFR` la baja delante a la derecha.",
  'ultimate.layer.twisted': "En su sitio, girada",
  'ultimate.layer.twisted.text': "La pieza pequeña está en su sitio, abajo delante a la derecha, pero girada: `UFL UFR UFL' UFR'` la orienta bien.",
  'ultimate.big.title': "2. Las piezas grandes",
  'ultimate.big.text': "Objetivo: cada pieza grande en su sitio. Puede estar todavía dada la vuelta; eso es el último paso. La parte de abajo se queda.",
  'ultimate.big.three': "Tres en ciclo",
  'ultimate.big.three.text': "La pieza de atrás pasa al frente, la del frente arriba y la de arriba atrás: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'ultimate.big.pairs': "Dos parejas intercambiadas",
  'ultimate.big.pairs.text': "Atrás e izquierda cambian de sitio, y arriba y frente también: `UFR UBR UFR' UFL' UBR' UFL' UBR UFL`.",
  'ultimate.small.title': "3. Las piezas pequeñas de arriba",
  'ultimate.small.text': "Objetivo: cada pieza pequeña girada del lado correcto. Las piezas grandes se quedan en su sitio; algunas se dan la vuelta por el camino.",
  'ultimate.small.four': "Cuatro giradas",
  'ultimate.small.four.text': "Las cuatro piezas pequeñas de arriba están giradas: `(UFR' UFL UFR UFL')x2`. Las piezas grandes de la derecha, la izquierda, arriba y el frente se dan la vuelta con ellas.",
  'ultimate.small.two': "Dos giradas",
  'ultimate.small.two.text': "Solo dos opuestas, delante a la derecha y atrás a la izquierda, están giradas: `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",
  'ultimate.flips.title': "4. Piezas grandes dadas la vuelta",
  'ultimate.flips.text': "Objetivo: el puzle entero. Cada pieza grande muestra cuatro colores y encaja en su sitio de dos maneras; las que están al revés se dan la vuelta de dos en dos.",
  'ultimate.flips.top': "Arriba y frente",
  'ultimate.flips.top.text': "La pieza de arriba y la del frente están dadas la vuelta: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR UFL UFR' UFL' UFR UBR UBL' UBR' UBL`.",
  'ultimate.flips.side': "Frente y derecha",
  'ultimate.flips.side.text': "La pieza del frente y la de la derecha están dadas la vuelta: `DFL' UFL DFL UFL' UFR' DFR UFR DFR' UFR' DFR UFR DFR' DFL' UFL DFL UFL'`.",
  'ultimate.flips.four': "Cuatro a la vez",
  'ultimate.flips.four.text': "Las piezas de la derecha, la izquierda, arriba y el frente están todas dadas la vuelta: `(UFR' UFL UFR UFL')x6`.",
  'dino4.method': "Un color cada vez: verde, azul, y luego amarillo y rojo",
  'dino4.intro.title': "Las piezas del Dino de cuatro colores",
  'dino4.intro.text': "Este Dino tiene cuatro colores en lugar de seis. Cada una de sus doce aristas muestra un color por los dos lados, tres aristas de cada color, y está resuelto cuando las tres aristas alrededor de una esquina comparten color: aquí rojo alrededor de la esquina de arriba-frente-derecha, azul alrededor de la de arriba-atrás-izquierda, amarillo alrededor de la de abajo-frente-izquierda y verde alrededor de la de abajo-atrás-derecha. Las aristas de un mismo color son iguales, así que cualquiera de las tres puede estar en cualquier sitio de su color. Elige un color abajo y mira los giros.",
  'dino4.intro.green': "Verde",
  'dino4.intro.blue': "Azul",
  'dino4.intro.yellow': "Amarillo",
  'dino4.intro.red': "Rojo",
  'dino4.first.title': "1. Verde",
  'dino4.first.text': "Objetivo: las tres aristas verdes juntas alrededor de una esquina, aquí la de abajo-atrás-derecha.",
  'dino4.first.top': "Arriba atrás",
  'dino4.first.top.text': "Una arista verde está arriba atrás: `UBR` la baja hasta atrás a la derecha.",
  'dino4.first.front': "Abajo delante",
  'dino4.first.front.text': "Una arista verde está abajo delante: `DFR'` la devuelve abajo a la derecha.",
  'dino4.second.title': "2. Azul",
  'dino4.second.text': "Objetivo: las tres aristas azules alrededor de la esquina de arriba-atrás-izquierda, con el verde todavía completo. `UBL` hace girar los tres sitios azules entre sí, así que siempre se puede llevar una arista libre arriba a la izquierda o arriba atrás.",
  'dino4.second.left': "Desde arriba a la derecha",
  'dino4.second.left.text': "Una arista azul arriba a la derecha pasa arriba a la izquierda: `UFL UFR' UFL'`. La arista de arriba a la izquierda pasa delante a la derecha, y la de delante a la derecha pasa arriba a la derecha; ninguna arista verde se mueve.",
  'dino4.second.back': "Desde arriba delante",
  'dino4.second.back.text': "Una arista azul arriba delante pasa arriba atrás: `UBR' UFR UBR`. La arista de arriba atrás pasa delante a la derecha, y la de delante a la derecha pasa arriba delante.",
  'dino4.last.title': "3. Amarillo y rojo",
  'dino4.last.text': "Objetivo: el puzle entero. Quedan seis aristas, tres amarillas y tres rojas. Cuando el amarillo está completo alrededor de la esquina de abajo-frente-izquierda, el rojo también lo está. `DFL` hace girar los tres sitios amarillos entre sí.",
  'dino4.last.left': "Desde delante a la derecha",
  'dino4.last.left.text': "Una arista amarilla delante a la derecha pasa delante a la izquierda: `UFL' UFR UFL`. La arista de delante a la izquierda pasa arriba a la derecha, y la de arriba a la derecha pasa delante a la derecha.",
  'dino4.last.down': "Desde arriba delante",
  'dino4.last.down.text': "Una arista amarilla arriba delante pasa abajo delante: `DFR UFR' DFR'`. La arista de abajo delante pasa arriba a la derecha, y la de arriba a la derecha pasa arriba delante.",
  'redi.method': "Primero las esquinas, luego las aristas de tres en tres",
  'redi.intro.title': "Las piezas del Redi Cube",
  'redi.intro.text': "El Redi Cube gira alrededor de sus esquinas como un Dino, pero sus esquinas también son piezas: ocho esquinas (tres colores) y doce aristas (dos colores). Un giro hace girar una esquina en su sitio y las tres aristas que la rodean un tercio de vuelta. Una esquina nunca deja su sitio. Los colores son como en un 3x3: blanco arriba, amarillo abajo, verde delante, rojo a la derecha. Elige una clase de pieza abajo para verla moverse.",
  'redi.intro.corners': "Esquinas",
  'redi.intro.edges': "Aristas",
  'redi.corners.title': "1. Las esquinas",
  'redi.corners.text': "Objetivo: cada esquina girada de modo que sus colores queden en las caras correctas. Una esquina nunca deja su sitio, así que un giro propio la deja bien; las aristas que la rodean se ordenan en el paso siguiente.",
  'redi.corners.clock': "Girada en sentido horario",
  'redi.corners.clock.text': "La esquina de arriba-frente-derecha está girada en sentido horario: `UFR'` la devuelve a su sitio.",
  'redi.corners.anti': "Girada en el otro sentido",
  'redi.corners.anti.text': "La esquina de arriba-frente-derecha está girada en sentido antihorario: `UFR` la devuelve a su sitio.",
  'redi.edges.title': "2. Las aristas",
  'redi.edges.text': "Objetivo: el puzle entero. Tres aristas giran en ciclo a la vez; las esquinas giran por el camino y vuelven.",
  'redi.edges.right': "Tres en ciclo",
  'redi.edges.right.text': "La arista de arriba delante pasa atrás a la derecha, la de atrás a la derecha pasa arriba a la derecha, y la de arriba a la derecha pasa arriba delante: `UBR UFR UBR' UFR'`.",
  'redi.edges.left': "En el otro sentido",
  'redi.edges.left.text': "La arista de arriba delante pasa arriba a la derecha, la de arriba a la derecha pasa atrás a la derecha, y la de atrás a la derecha pasa arriba delante: `UFR UBR UFR' UBR'`.",
  'ivy.method': "Primero las esquinas, luego las hojas de tres en tres",
  'ivy.intro.title': "Las piezas del Ivy Cube",
  'ivy.intro.text': "El Ivy Cube gira solo alrededor de cuatro de sus esquinas. Tiene diez piezas: las cuatro esquinas que giran (tres colores) y una hoja en cada cara (un color, seis en total); las puntas de las hojas se juntan en las cuatro esquinas que no giran. Un giro hace girar una esquina en su sitio y las tres hojas que la rodean un tercio de vuelta. Una esquina nunca deja su sitio. Los colores son como en un 3x3: blanco arriba, amarillo abajo, verde delante, rojo a la derecha. Elige una clase de pieza abajo para verla moverse.",
  'ivy.intro.corners': "Esquinas",
  'ivy.intro.leaves': "Hojas",
  'ivy.notation.title': "Cómo se escriben los movimientos",
  'ivy.notation.text': "Un giro se nombra por su esquina: `UFR` arriba-frente-derecha, `DBR` abajo-atrás-derecha, `UBL` arriba-atrás-izquierda, `DFL` abajo-frente-izquierda. Hace girar esa esquina y las tres hojas que la rodean un tercio de vuelta, en sentido horario mirando la esquina. Un ' gira en el otro sentido.\n\nPulsa cada movimiento de abajo para verlo.",
  'move.ivy.UFR': "`UFR`: la esquina de arriba-frente-derecha y las tres hojas que la rodean giran, en sentido horario vistas desde la esquina.",
  'move.ivy.UFRi': "`UFR'`: la misma esquina y las mismas hojas en el otro sentido.",
  'move.ivy.UBL': "`UBL`: la esquina de arriba-atrás-izquierda y sus tres hojas.",
  'move.ivy.DFL': "`DFL`: la esquina de abajo-frente-izquierda y sus tres hojas.",
  'move.ivy.DBR': "`DBR`: la esquina de abajo-atrás-derecha y sus tres hojas.",
  'ivy.corners.title': "1. Las esquinas",
  'ivy.corners.text': "Objetivo: cada esquina girada de modo que sus colores queden en las caras correctas. Una esquina nunca deja su sitio, así que un giro propio la deja bien; las hojas se ordenan en el paso siguiente.",
  'ivy.corners.clock': "Girada en sentido horario",
  'ivy.corners.clock.text': "La esquina de arriba-frente-derecha está girada en sentido horario: `UFR'` la devuelve a su sitio.",
  'ivy.corners.anti': "Girada en el otro sentido",
  'ivy.corners.anti.text': "La esquina de arriba-frente-derecha está girada en sentido antihorario: `UFR` la devuelve a su sitio.",
  'ivy.leaves.title': "2. Las hojas",
  'ivy.leaves.text': "Objetivo: el puzle entero. Tres hojas cambian de sitio a la vez; las esquinas giran por el camino y vuelven.",
  'ivy.leaves.right': "Tres en ciclo",
  'ivy.leaves.right.text': "La hoja de arriba pasa atrás, la de atrás pasa delante, y la de delante pasa arriba: `UFR UBL UFR' UBL'`.",
  'ivy.leaves.left': "En el otro sentido",
  'ivy.leaves.left.text': "La hoja de arriba pasa delante, la de delante pasa atrás, y la de atrás pasa arriba: `UBL UFR UBL' UFR'`.",
  'domino.method': "Primero las esquinas, luego las aristas",
  'domino.intro.title': "Las piezas del 2x3x3",
  'domino.intro.text': "El 2x3x3 es un 3x3 sin su capa del medio: una capa blanca arriba y una amarilla abajo, cada una con un centro, cuatro aristas y cuatro esquinas. Arriba y abajo giran de cuarto en cuarto de vuelta; los cuatro lados solo media vuelta, o el puzle cambiaría de forma. Así que ninguna pieza queda nunca girada ni volteada: solo tiene que llegar a su sitio. Elige una clase de pieza abajo para verla moverse.",
  'domino.intro.corners': "Esquinas",
  'domino.intro.edges': "Aristas",
  'domino.notation.title': "Cómo se escriben los movimientos",
  'domino.notation.text': "`U` gira la capa de arriba un cuarto de vuelta, en sentido horario visto desde arriba; `D` la capa de abajo, en sentido horario vista desde abajo; un ' gira en el otro sentido, un 2 hace media vuelta. Los cuatro lados solo giran media vuelta: `R2`, `L2`, `F2`, `B2`.\n\nPulsa cada movimiento de abajo para verlo.",
  'move.domino.R2': "`R2`: el lado derecho media vuelta: sus piezas de arriba bajan y sus piezas de abajo suben.",
  'domino.corners.title': "1. Las esquinas",
  'domino.corners.text': "Objetivo: las ocho esquinas en su sitio: las blancas arriba, las amarillas abajo, con los colores laterales coincidiendo. Las aristas vienen después.",
  'domino.corners.down': "Un lado del revés",
  'domino.corners.down.text': "Las esquinas de la derecha están en la capa equivocada, amarillo arriba y blanco abajo: `R2`.",
  'domino.corners.turn': "Una capa girada",
  'domino.corners.turn.text': "La capa de arriba está desplazada un cuarto de vuelta: `U` la devuelve a su sitio.",
  'domino.corners.three': "Tres en ciclo",
  'domino.corners.three.text': "Tres esquinas giran en ciclo y no se mueve nada más: la de arriba-atrás-izquierda pasa a abajo-atrás-derecha, la de abajo-atrás-derecha a arriba-atrás-derecha, y la de arriba-atrás-derecha a arriba-atrás-izquierda: `R2 U F2 U' R2 U R2 U F2 U' R2 U'`.",
  'domino.edges.title': "2. Las aristas",
  'domino.edges.text': "Objetivo: el puzle entero. Las esquinas se quedan.",
  'domino.edges.three': "Tres en ciclo",
  'domino.edges.three.text': "Tres aristas giran en ciclo y no se mueve nada más: la de arriba atrás pasa arriba a la derecha, la de arriba a la derecha pasa abajo delante, y la de abajo delante pasa arriba atrás: `(R2 U F2 U F2 U' R2 U')x2`.",
  'domino.edges.swap': "Dos cambian de sitio",
  'domino.edges.swap.text': "La arista de arriba delante y la de arriba atrás cambian de sitio: `U2 R2 U2 R2 U2 R2`.",
  'cuboid334.method': "Del medio hacia fuera: aristas verticales, centros laterales, esquinas, aristas de arriba y de abajo",
  'cuboid334.intro.title': "Las piezas del 3x3x4",
  'cuboid334.intro.text': "El 3x3x4 es un 3x3 con cuatro capas de altura. Las capas de arriba y de abajo son las de un 3x3. Las dos capas del medio tienen ocho aristas verticales, en las cuatro esquinas verticales del puzle, y ocho centros laterales, dos en cada lado. Las capas giran de cuarto en cuarto de vuelta; los cuatro lados solo media vuelta. Elige una clase de pieza abajo para verla moverse.",
  'cuboid334.intro.inner': "Aristas verticales",
  'cuboid334.intro.centres': "Centros",
  'cuboid334.intro.corners': "Esquinas",
  'cuboid334.intro.outer': "Aristas de arriba y de abajo",
  'cuboid334.notation.title': "Cómo se escriben los movimientos",
  'cuboid334.notation.text': "`U` gira la capa de arriba y `D` la de abajo un cuarto de vuelta; con una w, como `Uw`, también gira la capa de al lado. Así, `Uw U'` gira sola una capa del medio. Un ' gira en el otro sentido, un 2 hace media vuelta. Los cuatro lados solo giran media vuelta: `R2`, `L2`, `F2`, `B2`.\n\nPulsa cada movimiento de abajo para verlo.",
  'move.cuboid334.Uw': "`Uw`: las dos capas de arriba juntas, un cuarto de vuelta en sentido horario visto desde arriba.",
  'move.cuboid334.Uwi': "`Uw'`: las mismas dos capas en el otro sentido.",
  'cuboid334.inner.title': "1. Las aristas verticales",
  'cuboid334.inner.text': "Objetivo: las ocho aristas verticales de las dos capas del medio en su sitio. Todavía no hay que conservar nada más.",
  'cuboid334.inner.layer': "Una capa del medio girada",
  'cuboid334.inner.layer.text': "La capa del medio de arriba está desplazada un cuarto de vuelta: `Uw U'` la gira sola.",
  'cuboid334.inner.half': "Un lado al revés",
  'cuboid334.inner.half.text': "Las cuatro aristas verticales de la derecha están cambiadas de lado, las de delante atrás y las de atrás delante: `R2`.",
  'cuboid334.inner.three': "Tres en ciclo",
  'cuboid334.inner.three.text': "Tres aristas verticales giran en ciclo: la alta de atrás a la izquierda pasa a la baja de atrás a la derecha, esa a la alta de atrás a la derecha, y esa a la alta de atrás a la izquierda: `R2 Uw F2 Uw' R2 Uw R2 Uw F2 Uw' R2 Uw'`. También se mueven tres esquinas; se colocan más adelante.",
  'cuboid334.centres.title': "2. Los centros laterales",
  'cuboid334.centres.text': "Objetivo: cada lado muestra su color en sus dos centros. Las aristas verticales se quedan. Gira todo el puzle de modo que los dos centros que hay que intercambiar estén en la capa del medio de arriba, uno delante y otro atrás.",
  'cuboid334.centres.swap': "Delante y atrás intercambiados",
  'cuboid334.centres.swap.text': "Los centros de la capa del medio de arriba, el de delante y el de atrás, cambian de sitio: `Uw2 R2 Uw2 R2 Uw2 R2`. Dos aristas de arriba cambian de sitio con ellos; se colocan más adelante.",
  'cuboid334.corners.title': "3. Las esquinas",
  'cuboid334.corners.text': "Objetivo: las ocho esquinas en su sitio. Las dos capas del medio se quedan como están.",
  'cuboid334.outer.title': "4. Las aristas de arriba y de abajo",
  'cuboid334.outer.text': "Objetivo: el puzle entero. Las esquinas y las capas del medio se quedan.",
  'cuboid334.outer.swap': "Dos cambian de sitio",
  'cuboid334.outer.swap.text': "La arista de arriba a la derecha y la de abajo a la derecha cambian de sitio: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid344.method': "Piezas de un solo color, la capa del medio, las esquinas, las otras aristas",
  'cuboid344.intro.title': "Las piezas del 3x4x4",
  'cuboid344.intro.text': "El 3x4x4 tiene tres capas de ancho y cuatro de alto y de fondo. La cara derecha y la izquierda son de 4x4 y giran de cuarto en cuarto de vuelta; los otros cuatro lados solo giran media vuelta. Sus piezas: dieciséis piezas de un solo color dentro de las caras, las cuatro aristas de la capa del medio entre la derecha y la izquierda, ocho esquinas y dieciséis aristas más. Elige una clase de pieza abajo para verla moverse.",
  'cuboid344.intro.centres': "Piezas de un solo color",
  'cuboid344.intro.slice': "Aristas de la capa del medio",
  'cuboid344.intro.corners': "Esquinas",
  'cuboid344.intro.edges': "Otras aristas",
  'cuboid344.notation.title': "Cómo se escriben los movimientos",
  'cuboid344.notation.text': "`R` y `L` giran la cara derecha y la izquierda un cuarto de vuelta, en sentido horario mirando la cara; un ' gira en el otro sentido. Los otros lados solo giran media vuelta: `U2`, `D2`, `F2`, `B2`. Con una w, como `Uw2`, la capa bajo la cara gira con ella.\n\nPulsa cada movimiento de abajo para verlo.",
  'move.cuboid344.R': "`R`: la cara derecha un cuarto de vuelta, en sentido horario vista desde la derecha.",
  'move.cuboid344.Ri': "`R'`: la cara derecha en el otro sentido.",
  'move.cuboid344.U2': "`U2`: la capa de arriba media vuelta.",
  'move.cuboid344.Uw2': "`Uw2`: las dos capas de arriba juntas media vuelta.",
  'cuboid344.centres.title': "1. Las piezas de un solo color",
  'cuboid344.centres.text': "Objetivo: las piezas dentro de cada cara muestran el color de la cara: cuatro a la derecha y a la izquierda, dos en cada uno de los otros lados. Todavía no hay que conservar nada más.",
  'cuboid344.centres.outer': "Frente y atrás",
  'cuboid344.centres.outer.text': "La pieza de arriba dentro del frente pasa atrás, y una pieza de atrás viene al frente: `U2 F2 Uw2 F2 U2 Uw2`. También se mueven otras piezas; se colocan más adelante.",
  'cuboid344.centres.side': "Derecha e izquierda",
  'cuboid344.centres.side.text': "Una pieza dentro de la cara derecha, la de arriba atrás, pasa a la cara izquierda, y una de la cara izquierda ocupa su lugar: `U2 R Uw2 L' Uw2 L Uw2 R' U2 Uw2`. También se mueven otras piezas; se colocan más adelante.",
  'cuboid344.slice.title': "2. La capa del medio",
  'cuboid344.slice.text': "Objetivo: las cuatro aristas de la capa del medio, entre la cara derecha y la izquierda, en su sitio. Solo cambian de sitio entre sí.",
  'cuboid344.slice.three': "Tres en ciclo",
  'cuboid344.slice.three.text': "Tres aristas de la capa del medio giran en ciclo y no se mueve nada más: la de arriba atrás pasa a abajo delante, la de abajo delante a arriba delante, y la de arriba delante a arriba atrás: `R2 F2 R2 U2 R2 F2 R2 U2`.",
  'cuboid344.corners.title': "3. Las esquinas",
  'cuboid344.corners.text': "Objetivo: las ocho esquinas en su sitio. Las piezas de un solo color y la capa del medio se quedan.",
  'cuboid344.corners.turn': "Una cara girada",
  'cuboid344.corners.turn.text': "La cara derecha está desplazada un cuarto de vuelta: `R` la devuelve a su sitio.",
  'cuboid344.corners.three': "Tres en ciclo",
  'cuboid344.corners.three.text': "Tres esquinas giran en ciclo y no se mueve nada más: la de arriba-atrás-derecha pasa a arriba-frente-izquierda, la de arriba-frente-izquierda a abajo-frente-izquierda, y la de abajo-frente-izquierda a arriba-atrás-derecha: `R D2 R' U2 R D2 R' U2`.",
  'cuboid344.edges.title': "4. Las otras aristas",
  'cuboid344.edges.text': "Objetivo: el puzle entero. Todo lo hecho hasta ahora se queda.",
  'cuboid344.edges.three': "Tres en ciclo",
  'cuboid344.edges.three.text': "Tres aristas giran en ciclo y no se mueve nada más: la de arriba, atrás a la izquierda, pasa a arriba a la izquierda, mitad de delante; esa pasa al sitio de arriba delante a la derecha; y esa a atrás a la izquierda: `R U2 R' U2 Uw2 R U2 R' U2 Uw2`.",
  'cuboid344.edges.four': "Arriba y abajo intercambiados",
  'cuboid344.edges.four.text': "Las dos aristas de arriba a la derecha cambian de sitio con las dos de abajo a la derecha: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid355.method': "Piezas de un solo color, la capa del medio, las esquinas, las otras aristas",
  'cuboid355.intro.title': "Las piezas del 3x5x5",
  'cuboid355.intro.text': "El 3x5x5 tiene tres capas de ancho y cinco de alto y de fondo. La cara derecha y la izquierda son de 5x5 y giran de cuarto en cuarto de vuelta; los otros cuatro lados giran media vuelta (un cuarto de vuelta deforma el cubo). Sus piezas: treinta piezas de un solo color dentro de las caras (la del centro exacto de cada cara nunca deja su sitio), las cuatro aristas de la capa del medio entre la derecha y la izquierda, ocho esquinas y veinticuatro aristas más. Elige una clase de pieza abajo para verla moverse.",
  'cuboid355.intro.centres': "Piezas de un solo color",
  'cuboid355.intro.slice': "Aristas de la capa del medio",
  'cuboid355.intro.corners': "Esquinas",
  'cuboid355.intro.edges': "Otras aristas",
  'cuboid355.notation.title': "Cómo se escriben los movimientos",
  'cuboid355.notation.text': "`R` y `L` giran la cara derecha y la izquierda un cuarto de vuelta, en sentido horario mirando la cara; un ' gira en el otro sentido. Los otros lados giran aquí media vuelta: `U2`, `D2`, `F2`, `B2`; un cuarto de vuelta como `U` deforma el cubo y no se usa en esta lección. Con una w, como `Uw2`, la capa bajo la cara gira con ella.\n\nPulsa cada movimiento de abajo para verlo.",
  'move.cuboid355.R': "`R`: la cara derecha un cuarto de vuelta, en sentido horario vista desde la derecha.",
  'move.cuboid355.Ri': "`R'`: la cara derecha en el otro sentido.",
  'move.cuboid355.U2': "`U2`: la capa de arriba media vuelta.",
  'move.cuboid355.Uw2': "`Uw2`: las dos capas de arriba juntas media vuelta.",
  'cuboid355.centres.title': "1. Las piezas de un solo color",
  'cuboid355.centres.text': "Objetivo: las piezas dentro de cada cara muestran el color de la cara: nueve a la derecha y a la izquierda, tres en cada uno de los otros lados. Todavía no hay que conservar nada más.",
  'cuboid355.centres.beside': "Junto al centro",
  'cuboid355.centres.beside.text': "En la cara derecha, la pieza justo detrás del centro pasa al sitio justo delante de él, la de delante pasa a la cara izquierda y una de la cara izquierda viene a la derecha: `Uw2 R2 Uw2 Fw2 Uw2 R2 Uw2 Fw2`. También se mueven otras piezas; se colocan más adelante.",
  'cuboid355.slice.title': "2. La capa del medio",
  'cuboid355.slice.text': "Objetivo: las cuatro aristas de la capa del medio, entre la cara derecha y la izquierda, en su sitio. Solo cambian de sitio entre sí.",
  'cuboid355.slice.two': "Dos cambiadas",
  'cuboid355.slice.two.text': "Las dos aristas de arriba de la capa del medio han cambiado de sitio: `U2` las devuelve. El interior de las caras conserva sus colores.",
  'cuboid355.corners.title': "3. Las esquinas",
  'cuboid355.corners.text': "Objetivo: las ocho esquinas en su sitio. Las piezas de un solo color y la capa del medio se quedan.",
  'cuboid355.edges.title': "4. Las otras aristas",
  'cuboid355.edges.text': "Objetivo: el puzle entero. Todo lo hecho hasta ahora se queda.",
  'cuboid355.edges.middle': "Tres del medio",
  'cuboid355.edges.middle.text': "Tres aristas a media altura giran en ciclo y no se mueve nada más: la de atrás a la derecha pasa a delante a la derecha, esa a delante a la izquierda y esa a atrás a la derecha: `Uw2 R2 Uw2 F2 Uw2 R2 Uw2 F2`.",
  'cuboid355.edges.swap': "Arriba y abajo cambiadas",
  'cuboid355.edges.swap.text': "Las tres aristas de arriba a la derecha cambian de sitio con las tres de abajo a la derecha, y a media altura también la de delante a la derecha con la de delante a la izquierda: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`. Si de tres en tres siempre quedan solo dos aristas por cambiar, hazlo una vez y sigue de tres en tres.",
  'crystal.method': "Las esquinas como en un Kilominx, luego las aristas de tres en tres",
  'crystal.intro.title': "Las piezas del Pyraminx Crystal",
  'crystal.intro.text': "El Pyraminx Crystal tiene doce caras como un Megaminx, pero no tiene centros: veinte esquinas (tres colores) y treinta aristas (dos colores), y sus giros cortan más hondo. Las esquinas solas son un Kilominx y se resuelven igual; luego las aristas giran en ciclo de tres en tres. Elige una clase de pieza abajo para verla moverse.",
  'crystal.intro.corners': "Esquinas",
  'crystal.intro.edges': "Aristas",
  'crystal.co.title': "4. Esquinas blancas giradas",
  'crystal.co.text': "Objetivo: las veinte esquinas bien. Las aristas siguen mezcladas.",
  'crystal.edges.title': "5. Las aristas",
  'crystal.edges.text': "Objetivo: el puzle entero. Tres aristas giran en ciclo a la vez y ninguna esquina se mueve.",
  'crystal.edges.right': "Tres en ciclo",
  'crystal.edges.right.text': "`DR U DR' U'`: la arista entre el frente y la cara roja pasa entre la cara roja y la que está detrás de ella (`BR`); esa pasa entre el frente y la cara celeste (`DL`); y esa llega entre el frente y la cara roja.",
  'crystal.edges.left': "En el otro sentido",
  'crystal.edges.left.text': "`U DR U' DR'` hace girar las mismas tres aristas en el otro sentido.",
  'teraminx.method': "De tres en tres: las piezas de un solo color, luego las aristas, luego las esquinas",
  'teraminx.intro.title': "Las piezas del Teraminx",
  'teraminx.intro.text': "El Teraminx es un Megaminx con dos capas más bajo cada cara. En cada cara, treinta piezas del mismo color rodean el centro en dos anillos; cada arista son cinco piezas: una pieza central, una pieza interior a cada lado y una pieza exterior en cada extremo; las esquinas son como en un Megaminx. Como en el Gigaminx, las piezas se colocan de tres en tres: primero las de un solo color, luego las aristas, luego las esquinas.",
  'teraminx.intro.centres': "Piezas de un solo color",
  'teraminx.intro.edges': "Piezas de arista",
  'teraminx.intro.corners': "Esquinas",
  'teraminx.notation.title': "Cómo se escriben los movimientos",
  'teraminx.notation.text': "Las letras del Megaminx: `U` la cara de arriba, `F` la del frente, `R` y `L` las caras superiores junto a la del frente, `DR` y `DL` las de debajo. Una letra sola gira solo la cara; con una w, como `Uw`, la capa bajo la cara gira con ella; `3Uw` gira la cara y las dos capas de debajo. Un movimiento es un quinto de vuelta, en sentido horario visto desde esa cara; ' en el otro sentido; 2, dos quintos.",
  'move.teraminx.U': "`U`: solo la cara de arriba, un quinto de vuelta en sentido horario visto desde arriba.",
  'move.teraminx.Uw': "`Uw`: la cara de arriba junto con la capa de debajo.",
  'move.teraminx.3Uw': "`3Uw`: la cara de arriba junto con las dos capas de debajo.",
  'move.teraminx.3Uwi': "`3Uw'`: las mismas tres capas en el otro sentido.",
  'teraminx.centres.title': "1. Las piezas de un solo color",
  'teraminx.centres.text': "Objetivo: en cada cara, el centro y las treinta piezas que lo rodean muestran un solo color. Las piezas de un mismo color y una misma clase son iguales, así que cada una puede estar en cualquier sitio de esa clase de su cara. Trabaja del centro hacia fuera, en el orden de los casos de abajo: cada secuencia solo descoloca clases que vienen después.",
  'teraminx.centres.cross': "Tocando el centro",
  'teraminx.centres.cross.text': "`F 3Uw F' 3Uw'` hace girar en ciclo tres de las piezas que tocan un centro.",
  'teraminx.centres.points': "Entre ellas",
  'teraminx.centres.points.text': "`F 3DRw F' 3Uw F 3DRw' F' 3Uw'` hace girar en ciclo tres de las otras piezas del anillo interior, las de las esquinas del centro.",
  'teraminx.centres.outerCross': "Anillo exterior, medio de un lado",
  'teraminx.centres.outerCross.text': "`F Uw F' Uw'` hace girar en ciclo tres de las piezas del anillo exterior que están en el medio de un lado.",
  'teraminx.centres.between': "Anillo exterior, junto al medio",
  'teraminx.centres.between.text': "`F 3DRw F' Uw F 3DRw' F' Uw'` hace girar en ciclo tres de las piezas del anillo exterior que están junto al medio de un lado.",
  'teraminx.centres.betweenOther': "Al otro lado del medio",
  'teraminx.centres.betweenOther.text': "`F DRw F' 3Uw F DRw' F' 3Uw'` hace lo mismo con las piezas del otro lado del medio.",
  'teraminx.centres.outerPoints': "Anillo exterior, esquinas",
  'teraminx.centres.outerPoints.text': "`F DRw F' Uw F DRw' F' Uw'` hace girar en ciclo tres de las piezas de esquina del anillo exterior.",
  'teraminx.edges.title': "2. Las aristas",
  'teraminx.edges.text': "Objetivo: cada arista completa: sus cinco piezas en su sitio y bien orientadas. Las piezas de un solo color se quedan como están.",
  'teraminx.edges.middle': "Piezas centrales",
  'teraminx.edges.middle.text': "`F U F' U'` hace girar en ciclo tres piezas centrales de aristas.",
  'teraminx.edges.inner': "Piezas interiores",
  'teraminx.edges.inner.text': "`F DR F' 3Uw F DR' F' 3Uw'` hace girar en ciclo tres de las piezas junto a la pieza central.",
  'teraminx.edges.outer': "Piezas exteriores",
  'teraminx.edges.outer.text': "`F DR F' Uw F DR' F' Uw'` hace girar en ciclo tres de las piezas junto a las esquinas.",
  'square0.method': "De vuelta a un cubo, el medio, luego la capa amarilla y la blanca",
  'square0.intro.title': "Las piezas del Square-0",
  'square0.intro.text': "El Square-0 es el más sencillo de los puzles Square: cada capa son cuatro bloques de esquina, y el medio son dos mitades. Arriba y abajo giran de cuarto en cuarto de vuelta, y `/` da la vuelta a la mitad derecha del puzle. Los bloques no son simétricos, así que un bloque que cae en la otra capa queda allí en espejo, y la forma de cubo se pierde hasta que todos los bloques vuelven a su propia capa. Elige una clase de pieza abajo para verla moverse.",
  'square0.intro.blocks': "Bloques de esquina",
  'square0.intro.middle': "Medio",
  'square0.notation.title': "Cómo se escriben los movimientos",
  'square0.notation.text': "`U` gira la capa de arriba un cuarto de vuelta, en sentido horario visto desde arriba; `D` la capa de abajo, en sentido horario vista desde abajo; un ' gira en el otro sentido, un 2 hace media vuelta. `/` da la vuelta a la mitad derecha del puzle: dos bloques de arriba y dos de abajo cambian de capa, y la mitad derecha del medio se da la vuelta con ellos.\n\nPulsa cada movimiento de abajo para verlo.",
  'move.square0.U': "`U`: la capa de arriba un cuarto de vuelta, en sentido horario visto desde arriba.",
  'move.square0.Ui': "`U'`: la capa de arriba en el otro sentido.",
  'move.square0.D': "`D`: la capa de abajo un cuarto de vuelta, en sentido horario vista desde abajo.",
  'move.square0.slash': "`/`: la mitad derecha se da la vuelta; los bloques de arriba y de abajo de la derecha cambian de capa.",
  'square0.split.title': "1. De vuelta a un cubo",
  'square0.split.text': "Objetivo: cada bloque en su propia capa, los blancos arriba y los amarillos abajo; el puzle vuelve a ser un cubo.",
  'square0.split.two': "Dos y dos",
  'square0.split.two.text': "Los dos bloques de la derecha de cada capa están en la equivocada: `/` los devuelve.",
  'square0.split.one': "Uno y uno",
  'square0.split.one.text': "Un bloque blanco está abajo, delante a la derecha, y un bloque amarillo arriba, delante a la izquierda: `/ U' /`. El primer `/` deja dos bloques de cada color en la capa equivocada, `U'` lleva los dos amarillos de arriba a la derecha, y el segundo `/` hace volver a casa a los cuatro.",
  'square0.middle.title': "2. El medio",
  'square0.middle.text': "Objetivo: el medio completo, con su mitad derecha del derecho. Las capas conservan su forma.",
  'square0.middle.flip': "Mitad dada la vuelta",
  'square0.middle.flip.text': "La mitad derecha del medio está boca abajo: `/ U2 / U2 / U2` la da la vuelta y no se mueve nada más.",
  'square0.bottom.title': "3. La capa amarilla",
  'square0.bottom.text': "Objetivo: los cuatro bloques amarillos en su sitio, con sus colores laterales coincidiendo con el medio.",
  'square0.bottom.turn': "La capa girada",
  'square0.bottom.turn.text': "La capa amarilla está desplazada un cuarto de vuelta: `D` la devuelve a su sitio.",
  'square0.bottom.three': "Tres en ciclo",
  'square0.bottom.three.text': "Tres bloques amarillos giran en ciclo y no se mueve nada más: el de delante a la derecha pasa delante a la izquierda, el de delante a la izquierda pasa atrás a la izquierda, y el de atrás a la izquierda pasa delante a la derecha: `/ D U' / D / D' / U / D' /`.",
  'square0.top.title': "4. La capa blanca",
  'square0.top.text': "Objetivo: el puzle entero.",
  'square0.top.turn': "La capa girada",
  'square0.top.turn.text': "La capa blanca está desplazada un cuarto de vuelta: `U` la devuelve a su sitio.",
  'square0.top.right': "Tres en ciclo",
  'square0.top.right.text': "Tres bloques blancos giran en ciclo y no se mueve nada más: el de atrás a la derecha pasa atrás a la izquierda, el de atrás a la izquierda pasa delante a la izquierda, y el de delante a la izquierda pasa atrás a la derecha: `/ U D' / U / U' / D / U' /`.",
  'square0.top.left': "Otros tres",
  'square0.top.left.text': "El de delante a la derecha pasa atrás a la izquierda, el de atrás a la izquierda pasa atrás a la derecha, y el de atrás a la derecha pasa delante a la derecha: `/ U D' / U' / D / D' / D /`.",

  // ---------- Fadi (Mosaic) cube ----------
  'fadi.method': "Primero las esquinas, luego los medios de las aristas, luego las alas, de tres en tres",
  'fadi.intro.title': "Las piezas del Fadi Cube",
  'fadi.intro.text': "El Fadi Cube (también llamado Mosaic Cube) parece un 4x4, pero gira alrededor de sus esquinas, a dos profundidades. Tiene ocho esquinas (tres colores), doce medios (dos colores; los cuadrados apoyados en una punta en el medio de cada arista) y veinticuatro alas (dos colores; los triángulos pequeños junto a las esquinas). Un giro superficial hace girar una esquina en su sitio y lleva en ciclo sus tres alas; un giro profundo se lleva también los tres medios que la rodean y las tres alas de más allá. Una esquina nunca deja su sitio. Los colores son como en un 3x3: blanco arriba, amarillo abajo, verde delante, rojo a la derecha. Elige una clase de pieza abajo para verla moverse.",
  'fadi.intro.corners': "Esquinas",
  'fadi.intro.middles': "Medios",
  'fadi.intro.wings': "Alas",
  'fadi.notation.title': "Cómo se escriben los movimientos",
  'fadi.notation.text': "Un giro lleva el nombre de su esquina: `UFR` arriba-frente-derecha. El nombre solo es el giro superficial: la esquina y sus tres alas, un tercio de vuelta, en sentido horario mirando la esquina. Una w detrás del nombre hace el giro profundo: `UFRw` se lleva también los tres medios que rodean la esquina y las tres alas de más allá. Un ' gira en el otro sentido.\n\nPulsa cada movimiento de abajo para verlo.",
  'move.fadi.UFR': "`UFR`: la esquina de arriba-frente-derecha gira en su sitio con sus tres alas, en sentido horario vista desde la esquina.",
  'move.fadi.UFRi': "`UFR'`: la misma esquina y las mismas alas en el otro sentido.",
  'move.fadi.UFRw': "`UFRw`: el giro profundo: la esquina, sus tres alas, los tres medios que la rodean y las tres alas de más allá.",
  'move.fadi.UFRwi': "`UFRw'`: el mismo giro profundo en el otro sentido.",
  'move.fadi.UBRw': "`UBRw`: el giro profundo de la esquina de arriba-atrás-derecha.",
  'fadi.corners.title': "1. Las esquinas",
  'fadi.corners.text': "Objetivo: cada esquina girada de modo que sus colores queden en las caras correctas. Una esquina nunca deja su sitio, así que un giro superficial propio la deja bien; las alas y los medios se ordenan en los pasos siguientes.",
  'fadi.corners.clock': "Girada en sentido horario",
  'fadi.corners.clock.text': "La esquina de arriba-frente-derecha está girada en sentido horario: `UFR'` la devuelve a su sitio.",
  'fadi.corners.anti': "Girada en el otro sentido",
  'fadi.corners.anti.text': "La esquina de arriba-frente-derecha está girada en sentido antihorario: `UFR` la devuelve a su sitio.",
  'fadi.middles.title': "2. Los medios",
  'fadi.middles.text': "Objetivo: cada medio en su sitio, conservando las esquinas. Dos giros profundos y sus inversos llevan tres medios en ciclo. Las alas giran con ellos; se ordenan en el último paso.",
  'fadi.middles.right': "Tres en ciclo",
  'fadi.middles.right.text': "El medio de arriba delante pasa arriba a la derecha, el de arriba a la derecha pasa atrás a la derecha, y el de atrás a la derecha pasa arriba delante: `UFRw UBRw UFRw' UBRw'`.",
  'fadi.middles.left': "En el otro sentido",
  'fadi.middles.left.text': "El medio de arriba delante pasa atrás a la derecha, el de atrás a la derecha pasa arriba a la derecha, y el de arriba a la derecha pasa arriba delante: `UBRw UFRw UBRw' UFRw'`.",
  'fadi.wings.title': "3. Las alas",
  'fadi.wings.text': "Objetivo: el puzle entero. Un giro superficial, el giro profundo de la esquina vecina y sus inversos llevan en ciclo solo tres alas. Las alas forman dos familias de doce que nunca se mezclan: las que están junto a cuatro esquinas (arriba-frente-derecha, arriba-atrás-izquierda, abajo-frente-izquierda, abajo-atrás-derecha) y las que están junto a las otras cuatro.",
  'fadi.wings.right': "Tres en ciclo",
  'fadi.wings.right.text': "El ala de la arista de arriba delante, junto a la esquina de arriba-frente-derecha, pasa a la arista de arriba a la derecha junto a la misma esquina; la que está allí pasa a la mitad inferior de la arista de atrás a la derecha, y esta viene arriba delante: `UFR UBRw UFR' UBRw'`.",
  'fadi.wings.left': "En el otro sentido",
  'fadi.wings.left.text': "El ala de la arista de arriba delante, junto a la esquina de arriba-frente-derecha, pasa a la mitad inferior de la arista de atrás a la derecha; la que está allí pasa a la arista de arriba a la derecha junto a la misma esquina, y esta viene arriba delante: `UBRw UFR UBRw' UFR'`.",
  'fadi.wings.other': "La otra familia",
  'fadi.wings.other.text': "El ala de la arista de arriba delante, junto a la esquina de arriba-frente-izquierda, pasa a la mitad superior de la arista de atrás a la derecha; la que está allí pasa a la arista de arriba a la derecha junto a la esquina de arriba-atrás-derecha, y esta viene arriba delante: `UBR UFRw UBR' UFRw'`.",
  'clock.method': "Primero la primera cara, luego la de atrás",
  'clock.intro.title': "Las partes del Rubik's Clock",
  'clock.intro.text': "Cada cara del reloj tiene nueve esferas; en sus esquinas hay cuatro pines y cuatro ruedas. La rueda de un pin levantado gira juntas las cuatro esferas de esa esquina en la cara de delante. Las esferas de las esquinas están unidas por engranajes a las de detrás: cuando gira una esquina de delante, la esquina de detrás gira en sentido contrario.\n\nLos movimientos se escriben como los escribe la WCA: primero los pines levantados (uno como «UR», dos como «U», los cuatro «ALL»), luego cuántas horas y en qué sentido: `UR3+` tres horas en sentido horario, `ALL2-` dos horas en sentido antihorario. `y2` da la vuelta al reloj; izquierda y derecha cambian de lugar.",
  'clock.intro.dials': "Esferas",
  'clock.intro.pins': "Pines y ruedas",
  'clock.cross.title': "1. Los centros de la primera cara",
  'clock.cross.text': "Meta: el centro y los cuatro centros de arista de delante en las 12. Primero pon los centros a la misma hora, luego gira las nueve juntas a las 12 con «ALL».",
  'clock.cross.top': "El centro de arriba es distinto",
  'clock.cross.top.text': "El centro de arriba marca la 1, los otros cuatro las 11: `D2+` pone también los de abajo en la 1, `ALL1-` los gira todos a las 12.",
  'clock.corners.title': "2. Las esquinas de la primera cara",
  'clock.corners.text': "Meta: las nueve esferas de delante en las 12, los centros se quedan. Una esquina se arregla llevando las otras ocho esferas a su hora y girando las nueve juntas de vuelta. Las esquinas de detrás están unidas a estas por engranajes, así que también quedan bien.",
  'clock.corners.right': "Esquina de arriba a la derecha",
  'clock.corners.right.text': "La esquina de arriba a la derecha marca las 2: `DL2-` `D2+` `L2+` ponen también las otras ocho esferas en las 2, `ALL2-` gira las nueve a las 12.",
  'clock.corners.left': "Esquina de arriba a la izquierda",
  'clock.corners.left.text': "La esquina de arriba a la izquierda marca las 11: `DR1+` `R1-` `D1-` ponen también las otras ocho en las 11, `ALL1+` gira las nueve a las 12.",
  'clock.back.title': "3. La cara de atrás",
  'clock.back.text': "Meta: todo el reloj. Da la vuelta al reloj con `y2`; los centros de atrás se arreglan como los de la primera cara. Las esquinas de la primera cara giran con las de atrás y llegan a las 12 con ellas; al final `y2` vuelve a poner delante la primera cara.",
  'clock.back.all': "Toda la parte de atrás igual",
  'clock.back.all.text': "Las nueve esferas de atrás marcan las 3, las esquinas de delante las 9: `y2` da la vuelta al reloj, `ALL3-` pone las nueve en las 12 (las esquinas de delante giran con ellas), `y2` pone delante la primera cara.",
  'clock.back.plus': "Un más detrás",
  'clock.back.plus.text': "Los cuatro centros de arista de atrás marcan la 1, el centro las 2: tras `y2`, `U1-` `R1-` `D1-` `L1-` ponen las nueve esferas en las 10, `ALL2+` las gira a las 12, `y2` pone delante la primera cara.",
  // ---------- Pyraminx Duo, Master Skewb, Rex ----------
  'pyraminxduo.method': "Primero las esquinas, luego los centros por parejas",
  'pyraminxduo.intro.title': "Las piezas del Pyraminx Duo",
  'pyraminxduo.intro.text': "El Pyraminx Duo gira alrededor de sus cuatro esquinas. Tiene ocho piezas: cuatro esquinas (tres colores) y un centro en medio de cada cara (un color). Un giro hace girar una esquina en su sitio y lleva los tres centros vecinos un tercio de vuelta; el cuarto centro y las demás esquinas se quedan. Una esquina nunca deja su sitio.",
  'pyraminxduo.intro.corners': "Esquinas",
  'pyraminxduo.intro.centres': "Centros",
  'pyraminxduo.notation.title': "Cómo se escriben los movimientos",
  'pyraminxduo.notation.text': "Un giro lleva la letra de su esquina: `U` la de arriba, `L` la izquierda, `R` la derecha, `B` la de atrás. Gira esa esquina y los tres centros vecinos un tercio de vuelta, en sentido horario mirando la esquina. Un ' gira al otro lado. Pulsa cada movimiento de abajo para verlo.",
  'move.pyraminxduo.U': "`U`: la esquina de arriba y los tres centros vecinos giran, en sentido horario desde la esquina.",
  'move.pyraminxduo.Ui': "`U'`: la misma esquina y centros al otro lado.",
  'move.pyraminxduo.L': "`L`: la esquina izquierda y sus tres centros.",
  'move.pyraminxduo.R': "`R`: la esquina derecha y sus tres centros.",
  'move.pyraminxduo.B': "`B`: la esquina de atrás y sus tres centros.",
  'pyraminxduo.corners.title': "1. Las esquinas",
  'pyraminxduo.corners.text': "Objetivo: cada esquina girada para que sus colores queden en las caras correctas. Una esquina nunca deja su sitio, así que su propio giro la arregla; los centros, en el paso siguiente.",
  'pyraminxduo.corners.clock': "Girada en sentido horario",
  'pyraminxduo.corners.clock.text': "La esquina de arriba está girada en sentido horario: `U'` la devuelve.",
  'pyraminxduo.corners.anti': "Girada al otro lado",
  'pyraminxduo.corners.anti.text': "La esquina de arriba está girada en sentido antihorario: `U` la devuelve.",
  'pyraminxduo.centres.title': "2. Los centros",
  'pyraminxduo.centres.text': "Objetivo: todo el puzle. Una esquina, la siguiente, ambas de vuelta: los cuatro centros cambian de sitio por parejas; las esquinas giran por el camino y vuelven.",
  'pyraminxduo.centres.right': "Dos parejas",
  'pyraminxduo.centres.right.text': "Los cuatro centros cambian de sitio en dos parejas: `U L U' L'`.",
  'pyraminxduo.centres.left': "Las otras parejas",
  'pyraminxduo.centres.left.text': "Aquí han cambiado de sitio otras parejas: `U R U' R'`. La tercera posibilidad se resuelve con `U B U' B'`.",
  'masterskewb.notation.title': "Cómo se escriben los movimientos",
  'masterskewb.notation.text': "Un giro lleva el nombre de su esquina: `UFR` arriba-delante-derecha, `UBR` arriba-atrás-derecha, `DFL` abajo-delante-izquierda. Giran las ocho esquinas. Un giro lleva las piezas alrededor de la esquina un tercio de vuelta, en sentido horario mirando la esquina; un ' al otro lado. «(…)x2» juega dos veces lo que está entre paréntesis. Pulsa cada movimiento de abajo para verlo.",
  'move.masterskewb.UFR': "`UFR`: las piezas alrededor de la esquina arriba-delante-derecha giran, en sentido horario desde la esquina.",
  'move.masterskewb.UFRi': "`UFR'`: las mismas piezas al otro lado.",
  'move.masterskewb.UBR': "`UBR`: alrededor de la esquina arriba-atrás-derecha.",
  'move.masterskewb.DFL': "`DFL`: alrededor de la esquina abajo-delante-izquierda.",
  'masterskewb.places.title': "1. Los grupos de esquinas",
  'masterskewb.places.text': "Las ocho esquinas forman dos grupos de cuatro; las de un mismo grupo nunca comparten una arista, siempre están en diagonal. En cada grupo cuenta las esquinas que están en su sitio (giradas o no). Si lo están las cuatro, o ninguna, el grupo está listo. Si solo lo está una, gira una vez la esquina justo opuesta en el puzle, en un sentido o en el otro: las cuatro vuelven a su sitio. Los pasos siguientes conservan este orden; sin él, el último puede no terminar nunca.",
  'masterskewb.places.clock': "Sentido horario",
  'masterskewb.places.clock.text': "En su grupo solo la esquina abajo-atrás-izquierda está en su sitio; gira la esquina opuesta: `UFR`.",
  'masterskewb.places.anti': "Al otro lado",
  'masterskewb.places.anti.text': "Lo mismo, al otro lado: `UFR'`.",
  'masterskewb.edges.title': "2. Las aristas",
  'masterskewb.edges.text': "Objetivo: las doce aristas en su sitio, colores en las caras correctas. El sitio de las aristas es fácil de ver; las demás piezas vienen después. Un par de esquinas girado de ida y vuelta una vez mueve aristas.",
  'masterskewb.edges.one': "Una vez",
  'masterskewb.edges.one.text': "Las aristas las mezcló un par de esquinas: `UFR UBR UFR' UBR'` las devuelve.",
  'masterskewb.edges.two': "Dos veces",
  'masterskewb.edges.two.text': "El mismo par dos veces: `(UFR UBR UFR' UBR')x2`.",
  'masterskewb.intro.edges': "Aristas",
  'masterskewb.intro.centres': "Centros",
  'masterskewb.centres.title': "3. Los centros",
  'rex.notation.title': "Cómo se escriben los movimientos",
  'rex.notation.text': "Un giro lleva el nombre de su esquina: `UFR` arriba-delante-derecha, `UBR` arriba-atrás-derecha, `DFL` abajo-delante-izquierda. Giran las ocho esquinas. Un giro lleva las piezas alrededor de la esquina un tercio de vuelta, en sentido horario mirando la esquina; un ' al otro lado. «(…)x2» juega dos veces lo que está entre paréntesis. Pulsa cada movimiento de abajo para verlo.",
  'move.rex.UFR': "`UFR`: las piezas alrededor de la esquina arriba-delante-derecha giran, en sentido horario desde la esquina.",
  'move.rex.UFRi': "`UFR'`: las mismas piezas al otro lado.",
  'move.rex.UBR': "`UBR`: alrededor de la esquina arriba-atrás-derecha.",
  'move.rex.DFL': "`DFL`: alrededor de la esquina abajo-delante-izquierda.",
  'rex.edges.title': "1. Las aristas",
  'rex.edges.text': "Objetivo: las doce aristas en su sitio, colores en las caras correctas. Las aristas tienen dos colores, así que son las más fáciles de colocar; las demás piezas vienen después. Un par de esquinas girado de ida y vuelta una vez mueve aristas.",
  'rex.edges.one': "Una vez",
  'rex.edges.one.text': "Las aristas las mezcló un par de esquinas: `UFR UBR UFR' UBR'` las devuelve.",
  'rex.edges.two': "Dos veces",
  'rex.edges.two.text': "El mismo par dos veces: `(UFR UBR UFR' UBR')x2`.",
  'rex.intro.edges': "Aristas",
  'rex.intro.centres': "Centros",
  'rex.centres.title': "2. Los centros",
  'masterskewb.method': "Grupos de esquinas, aristas, centros, alas, esquinas",
  'masterskewb.intro.title': "Las piezas del Master Skewb",
  'masterskewb.intro.text': "El Master Skewb gira alrededor de sus ocho esquinas como un Skewb, pero cada cara está cortada en más piezas: ocho esquinas (tres colores), doce aristas (dos colores), un centro en medio de cada cara y cuatro alas alrededor (un color). Ningún giro deja el resto en paz, así que las piezas se resuelven tipo por tipo, con giros que dejan los tipos ya hechos como estaban.",
  'masterskewb.intro.corners': "Esquinas",
  'masterskewb.intro.wings': "Alas",
  'masterskewb.centres.text': "Objetivo: también los seis centros en su sitio, sin tocar las aristas. Un par de esquinas girado de ida y vuelta tres veces devuelve las aristas y mueve centros y alas.",
  'masterskewb.centres.three': "Tres veces",
  'masterskewb.centres.three.text': "El par tres veces, las aristas se quedan: `(UFR UBR UFR' UBR')x3`.",
  'masterskewb.centres.far': "Con esquinas lejanas",
  'masterskewb.centres.far.text': "Dos esquinas que no se tocan, dos veces: `(UFR DFL UFR' DFL')x2`; las aristas se quedan.",
  'masterskewb.wings.title': "4. Las alas",
  'masterskewb.wings.text': "Objetivo: también las veinticuatro alas en su sitio, sin tocar aristas ni centros. Un par jugado contra otro solo mueve alas y esquinas; las esquinas van al final.",
  'masterskewb.wings.right': "En un sentido",
  'masterskewb.wings.right.text': "Las alas dan la vuelta: `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'masterskewb.wings.left': "Al otro lado",
  'masterskewb.wings.left.text': "Al otro lado: `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  'masterskewb.corners.title': "5. Las esquinas",
  'masterskewb.corners.text': "Objetivo: todo el puzle. El mismo juego contra un par, con su último giro en una esquina lejana, solo mueve esquinas. Suelen hacer falta de tres a cinco veces: entre ellas, sujeta el puzle con otra esquina delante y prueba una de las dos secuencias.",
  'masterskewb.corners.right': "En un sentido",
  'masterskewb.corners.right.text': "Cuatro esquinas cambian de sitio de dos en dos: `UFR DFL' UFR' DFL UBL DFL' UFR DFL UFR' UBL'`.",
  'masterskewb.corners.left': "Al otro lado",
  'masterskewb.corners.left.text': "Al otro lado: `UFR DFL' UFR' DFL UBL' DFL' UFR DFL UFR' UBL`.",
  'rex.method': "Aristas, centros, pétalos",
  'rex.intro.title': "Las piezas del Rex Cube",
  'rex.intro.text': "El Rex Cube gira alrededor de sus ocho esquinas; sus cortes no son planos sino que dibujan arcos sobre las caras. Tiene cuarenta y dos piezas: un centro en medio de cada cara, cuatro pétalos alrededor (un color) y doce aristas (dos colores). Una esquina no tiene pieza propia; un giro lleva los tres centros, nueve pétalos y tres aristas alrededor de la esquina. Las piezas se resuelven tipo por tipo.",
  'rex.intro.petals': "Pétalos",
  'rex.centres.text': "Objetivo: también los seis centros en su sitio, sin tocar las aristas. Dos esquinas giradas de ida y vuelta dos veces dejan las aristas y mueven centros y pétalos.",
  'rex.centres.far': "Con esquinas lejanas",
  'rex.centres.far.text': "Dos esquinas que no se tocan, dos veces: `(UFR DFL UFR' DFL')x2`; las aristas se quedan.",
  'rex.centres.other': "Otro par",
  'rex.centres.other.text': "Arriba-delante-derecha y arriba-atrás-izquierda dos veces: `(UFR UBL UFR' UBL')x2`.",
  'rex.petals.title': "3. Los pétalos",
  'rex.petals.text': "Objetivo: todo el puzle. Un par jugado contra otro solo mueve pétalos.",
  'rex.petals.right': "En un sentido",
  'rex.petals.right.text': "Los pétalos dan la vuelta: `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'rex.petals.left': "Al otro lado",
  'rex.petals.left.text': "Al otro lado: `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  // ---------- Bicube ----------
  'bicube.method': "Solo las caras que pueden girar, paso a paso hacia atrás",
  'bicube.intro.title': "Las piezas del Bicube",
  'bicube.intro.text': "El Bicube es un 3x3 cuyas piezas están pegadas en bloques: siete esquinas cada una con una arista, cuatro aristas cada una con un centro y una arista con dos centros. La única pieza suelta es una esquina. Una cara solo gira cuando ningún bloque cruza su corte, así que en cada posición solo giran unas pocas caras.",
  'bicube.intro.blocks': "Bloques",
  'bicube.intro.free': "La esquina libre",
  'bicube.notation.title': "Cómo se escriben los movimientos",
  'bicube.notation.text': "Los movimientos se escriben como en un 3x3: `U` arriba, `R` derecha, `F` frente, «D» abajo, «L» izquierda, «B» atrás; «'» al revés, «2» media vuelta. En el cubo resuelto solo giran arriba, derecha y frente; las demás están bloqueadas porque un bloque cruza su corte.",
  'move.bicube.U': "`U`: la capa superior, en sentido horario vista desde arriba.",
  'move.bicube.Ui': "`U'`: la capa superior al revés.",
  'move.bicube.R': "`R`: la capa derecha, en sentido horario vista desde la derecha.",
  'move.bicube.F': "`F`: la capa frontal, en sentido horario vista de frente.",
  'bicube.solve.title': "1. El cubo entero",
  'bicube.solve.text': "Objetivo: el cubo entero. Por los bloques, los algoritmos cortos no se pueden hacer en la mayoría de las posiciones; la aplicación encuentra el camino más corto entre las caras que giran en cada momento. Deshacer a mano mezclas cortas enseña qué cara se abre y cuándo.",
  'bicube.solve.two': "Dos movimientos",
  'bicube.solve.two.text': "Mezclado con dos movimientos: `R U` lo devuelve.",
  'bicube.solve.three': "Tres movimientos",
  'bicube.solve.three.text': "Mezclado con tres movimientos: «R F' U'» lo devuelve; tras cada movimiento, mira qué caras se han abierto.",
};
