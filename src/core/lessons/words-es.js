// Las lecciones en español (claves: core/lessons/index.js; formato: core/lessons/words.js).
export default {
  'cube3.method': 'Capa por capa (método para principiantes)',
  'cube2.method': 'Capa por capa: la capa blanca y luego las esquinas amarillas',

  'cube3.intro.title': 'Las piezas del cubo',
  'cube3.intro.text': `Un 3x3 tiene tres clases de piezas. Elige una abajo y mira los giros: las piezas de esa clase conservan sus colores y las demás se ven grises.

- Centros (6): un color cada uno. Giran sobre sí mismos pero nunca cambian de sitio, así que un centro indica el color de toda su cara: la cara del centro rojo será roja.
- Aristas (12): dos colores, entre dos centros.
- Esquinas (8): tres colores, en las esquinas.

Colores opuestos: blanco y amarillo, verde y azul, rojo y naranja. Resolvemos el cubo capa por capa: primero la capa blanca (una cruz y luego las esquinas), después la capa del medio y al final la amarilla en cuatro pasos cortos. Cada paso muestra sus casos: elige uno, mira cómo se hace y luego haz lo mismo en tu cubo.`,
  'cube3.intro.centres': 'Centros',
  'cube3.intro.edges': 'Aristas',
  'cube3.intro.corners': 'Esquinas',

  'cube3.notation.title': 'Cómo se escriben los movimientos',
  'cube3.notation.text': `Sujeta el cubo con una cara hacia ti: esa es la cara frontal. Una letra gira una cara exterior un cuarto de vuelta en sentido horario, tal como se ve al mirar esa cara de frente.

- \`R\` derecha, \`L\` izquierda, \`U\` arriba, \`D\` abajo, \`F\` frente, \`B\` atrás.
- Un ' tras la letra (se dice "prima") gira en sentido antihorario: \`R'\`. Un 2 gira media vuelta: \`R2\`.
- x, y, z giran todo el cubo en el mismo sentido que \`R\`, \`U\` y \`F\`; \`M\` gira la capa del medio, entre \`L\` y \`R\`, en el mismo sentido que \`L\`.

Pulsa cada movimiento de abajo para verlo. Un truco: con \`R\` la parte frontal de la cara derecha sube; con \`R'\` baja.`,
  'cube2.notation.title': 'Cómo se escriben los movimientos',
  'cube2.notation.text': `Sujeta el cubo con una cara hacia ti: esa es la cara frontal. Una letra gira una cara (la mitad del cubo) un cuarto de vuelta en sentido horario, tal como se ve al mirar esa cara de frente.

- \`R\` derecha, \`L\` izquierda, \`U\` arriba, \`D\` abajo, \`F\` frente, \`B\` atrás.
- Un ' tras la letra (se dice "prima") gira en sentido antihorario: \`R'\`. Un 2 gira media vuelta: \`R2\`.
- x, y, z giran todo el cubo en el mismo sentido que \`R\`, \`U\` y \`F\`.

Pulsa cada movimiento de abajo para verlo.`,
  'move.R': '`R`: la cara derecha un cuarto de vuelta en sentido horario (vista desde la derecha). La columna frontal de la cara derecha sube.',
  'move.Ri': "`R'` (R prima): la cara derecha en sentido antihorario; la columna frontal baja. `R` y luego `R'` dejan el cubo como estaba.",
  'move.R2': '`R2`: la cara derecha media vuelta. Da igual hacia qué lado.',
  'move.L': '`L`: la cara izquierda en sentido horario vista desde la izquierda; así que su columna frontal baja.',
  'move.U': '`U`: la cara de arriba en sentido horario vista desde arriba: la fila frontal va a la izquierda.',
  'move.D': '`D`: la cara de abajo en sentido horario vista desde abajo: la fila frontal va a la derecha.',
  'move.F': '`F`: la cara frontal en sentido horario, tal como la ves.',
  'move.B': '`B`: la cara de atrás en sentido horario vista desde atrás; desde delante parece antihorario.',

  'cube3.cross.title': '1. La cruz blanca',
  'cube3.cross.text': `Objetivo: las cuatro aristas blancas arriba alrededor del centro blanco, cada una con su otro color igual al centro de su lado. Arriba se ve una cruz blanca y en cada lado una pequeña T.

Sujeta el cubo con el blanco arriba. Busca una arista blanca (blanco y otro color). Su otro color indica adónde va: encima del centro de ese color. Llévala debajo de su sitio o al lado girando la capa de abajo o un lado, y usa el caso que encaje. Las piezas que aún no importan se ven grises.

Mucha gente hace la cruz a ojo; los casos ayudan cuando una pieza se atasca. Gira la cara de arriba solo si luego la devuelves; si no, las aristas ya colocadas se descolocan.`,
  'cube3.cross.down': 'Abajo, blanco hacia abajo',
  'cube3.cross.down.text': 'Gira `D` hasta que la arista esté debajo de su sitio (su color bajo su centro) y luego `F2`.',
  'cube3.cross.side': 'En medio, blanco de lado',
  'cube3.cross.side.text': "La arista está entre el frente y la derecha, con el blanco a la derecha: `F'` la sube a su sitio.",
  'cube3.cross.front': 'En medio, blanco al frente',
  'cube3.cross.front.text': "La arista está entre el frente y la derecha, con el blanco hacia ti: `U'` pone el hueco encima de ella, `R` mete la arista, `U` devuelve la cara de arriba a su sitio.",
  'cube3.cross.out': 'Abajo, blanco hacia fuera',
  'cube3.cross.out.text': "Debajo de su sitio, con el blanco hacia ti: `F'` la lleva a la capa del medio, con el blanco aún al frente; luego como antes, `U' R U`.",
  'cube3.cross.flip': 'Arriba, al revés',
  'cube3.cross.flip.text': "En su sitio pero con el blanco al frente: `F` la baja a la capa del medio y luego `U' R U` la vuelve a poner bien orientada.",

  'cube3.corners.title': '2. Las esquinas blancas',
  'cube3.corners.text': `Objetivo: toda la cara blanca y, en cada lado, una fila superior completa del color del centro de ese lado.

Sigue con el blanco arriba. Busca una esquina blanca en la capa de abajo. Sus otros dos colores indican adónde va: entre los centros de esos dos colores. Gira \`D\` hasta que la esquina esté justo debajo de su sitio y sujeta el cubo de forma que ese sitio quede delante, a la derecha, arriba. Después repite \`R' D' R D\` hasta que la esquina entre en su sitio con el blanco arriba: una, tres o cinco veces, según hacia dónde mire su blanco.

Una esquina blanca arriba en un sitio equivocado o girada: ponla delante a la derecha y haz \`R' D' R D\` una vez; baja, y sigues como se explica arriba.`,
  'cube3.corners.right': 'Blanco a la derecha',
  'cube3.corners.right.text': "Debajo de su sitio, con el blanco a la derecha: `R' D' R D` una vez.",
  'cube3.corners.down': 'Blanco abajo',
  'cube3.corners.down.text': "Debajo de su sitio, con el blanco hacia abajo: `R' D' R D` tres veces.",
  'cube3.corners.front': 'Blanco al frente',
  'cube3.corners.front.text': "Debajo de su sitio, con el blanco hacia ti: `R' D' R D` cinco veces.",
  'cube3.corners.stuck': 'En su sitio, girada',
  'cube3.corners.stuck.text': "En su sitio pero sin el blanco arriba: `R' D' R D` hasta que quede bien; aquí cuatro veces.",

  'cube3.middle.title': '3. La capa del medio',
  'cube3.middle.text': `Objetivo: las dos primeras capas completas, con las cuatro aristas de la capa del medio en su sitio.

Da la vuelta al cubo: amarillo arriba, blanco abajo. Mantenlo así hasta el final. Busca arriba una arista sin amarillo. Gira \`U\` hasta que su color frontal coincida con el centro del frente: la cara frontal muestra una línea vertical de un solo color. El color de arriba de la arista indica adónde va:

- a la derecha (color de arriba = centro derecho): \`U R U' R' U' F' U F\`
- a la izquierda (color de arriba = centro izquierdo): \`U' L' U L U F U' F'\`

Una arista ya en la capa del medio pero en un sitio equivocado o al revés: mete en su sitio cualquier arista de arriba con uno de los dos algoritmos; así sale arriba y la vuelves a colocar.`,
  'cube3.middle.right': 'Va a la derecha',
  'cube3.middle.right.text': "El color frontal coincide y el de arriba es el del centro derecho: `U R U' R' U' F' U F`.",
  'cube3.middle.left': 'Va a la izquierda',
  'cube3.middle.left.text': "El color frontal coincide y el de arriba es el del centro izquierdo: `U' L' U L U F U' F'`.",
  'cube3.middle.stuck': 'En su sitio, al revés',
  'cube3.middle.stuck.text': 'En su sitio pero al revés: el algoritmo hacia la derecha, hecho una vez, la saca arriba, `U2` la vuelve a alinear y el algoritmo hacia la derecha la mete bien orientada.',

  'cube3.ycross.title': '4. La cruz amarilla',
  'cube3.ycross.text': `Objetivo: una cruz amarilla arriba. Ahora solo cuenta la cara de arriba; los lados aún pueden no coincidir.

Mira el amarillo de arriba sin contar las esquinas. Ves un punto, una L (dos aristas vecinas), una línea o ya la cruz. Un solo algoritmo sirve para todo: \`F R U R' U' F'\`.

- Línea: ponla de izquierda a derecha y haz el algoritmo una vez.
- L: ponla atrás y a la izquierda, haz el algoritmo; sale una línea, hazlo otra vez.
- Punto: hazlo una vez para obtener una L, gira \`U\` para que la L quede atrás y a la izquierda, y sigue.`,
  'cube3.ycross.line': 'Una línea',
  'cube3.ycross.line.text': "La línea va de izquierda a derecha: `F R U R' U' F'` una vez.",
  'cube3.ycross.l': 'Una L',
  'cube3.ycross.l.text': 'La L está atrás y a la izquierda: el algoritmo dos veces (la primera da una línea).',
  'cube3.ycross.dot': 'Un punto',
  'cube3.ycross.dot.text': 'Una primera vez da una L, `U2` la lleva atrás a la izquierda y luego dos veces más.',

  'cube3.yedges.title': '5. Las aristas amarillas',
  'cube3.yedges.text': `Objetivo: el color lateral de cada arista amarilla coincide con el centro de su lado.

Gira \`U\` hasta que al menos dos aristas coincidan con sus centros (si coinciden las cuatro, sigue).

- Dos vecinas: ponlas atrás y a la derecha, haz \`R U R' U R U2 R'\` y luego \`U\`.
- Dos opuestas: ponlas a la izquierda y a la derecha, haz el algoritmo una vez, luego \`U'\` y luego el algoritmo otra vez.`,
  'cube3.yedges.adjacent': 'Dos vecinas',
  'cube3.yedges.adjacent.text': "Coinciden la arista de atrás y la de la derecha: `R U R' U R U2 R'` y luego `U`.",
  'cube3.yedges.opposite': 'Dos opuestas',
  'cube3.yedges.opposite.text': "Coinciden la arista izquierda y la derecha: el algoritmo, `U'` y otra vez el algoritmo.",

  'cube3.placed.title': '6. Las esquinas amarillas en su sitio',
  'cube3.placed.text': `Objetivo: cada esquina amarilla en su sitio, entre los tres centros de sus colores, aunque todavía esté girada.

Una esquina está en su sitio cuando sus tres colores son los de los tres centros que la rodean; cómo esté girada aún no importa. Busca una así, sujeta el cubo para que quede delante, a la derecha, arriba, y haz \`U R U' L' U R' U' L\`. Las otras tres esquinas rotan entre sí; si aún no están en su sitio, hazlo otra vez.

Ninguna esquina en su sitio: haz el algoritmo una vez desde cualquier lado y vuelve a mirar.`,
  'cube3.placed.one': 'Una en su sitio',
  'cube3.placed.one.text': "La esquina de delante a la derecha está en su sitio: `U R U' L' U R' U' L` una vez.",
  'cube3.placed.twice': 'Dos veces',
  'cube3.placed.twice.text': 'Las esquinas rotan en el otro sentido: el algoritmo dos veces.',
  'cube3.placed.none': 'Ninguna en su sitio',
  'cube3.placed.none.text': 'El algoritmo una vez pone una esquina en su sitio; `y` gira todo el cubo para dejarla delante a la derecha; luego el algoritmo otra vez.',

  'cube3.turned.title': '7. Orientar las esquinas amarillas',
  'cube3.turned.text': `Objetivo: el cubo resuelto.

Sujeta el cubo con una esquina sin resolver delante, a la derecha, arriba, y desde ahora gira solo la capa de arriba, nunca todo el cubo. Repite \`R' D' R D\` hasta que el amarillo de esa esquina quede arriba: dos veces si su amarillo mira a la derecha, cuatro si mira hacia ti. Ahora la parte de abajo parece deshecha; es normal. Gira \`U\` para traer la siguiente esquina sin resolver delante a la derecha y vuelve a empezar. Cuando todo el amarillo está arriba, la parte de abajo vuelve a estar completa: gira \`U\` hasta que coincidan los lados.`,
  'cube3.turned.two': 'Dos esquinas',
  'cube3.turned.two.text': "Amarillo a la derecha: `R' D' R D` dos veces; `U`; amarillo al frente: cuatro veces; `U'` para terminar.",
  'cube3.turned.three': 'Tres esquinas',
  'cube3.turned.three.text': 'Cada una necesita dos veces, con un `U` entre ellas; `U2` al final alinea la capa de arriba.',

  'cube3.centres.title': '8. Orientar los centros',
  'cube3.centres.text': `Objetivo: cada centro bien orientado y el puzle resuelto.

En este puzle se ve cómo está girado un centro, y el método capa por capa no lo tiene en cuenta. Mantén el amarillo arriba.

- El centro de arriba girado media vuelta: \`(R U R' U)\` cinco veces.
- El centro de arriba un cuarto hacia un lado y el del frente un cuarto hacia el otro: \`(M' U M U')\` cinco veces. \`M\` es la capa del medio entre \`L\` y \`R\`.
- Un centro en otra cara: gira todo el cubo (x, y o z) para traerlo arriba o al frente, haz el algoritmo y devuelve el cubo a su posición.
- Dos centros girados un cuarto hacia el mismo lado: el segundo algoritmo arregla uno y deja el otro a media vuelta; luego el primero.`,
  'cube3.centres.half': 'Arriba, media vuelta',
  'cube3.centres.half.text': "El centro de arriba está al revés: `(R U R' U)` cinco veces.",
  'cube3.centres.two': 'Arriba y frente, un cuarto cada uno',
  'cube3.centres.two.text': "El centro de arriba un cuarto en sentido horario y el del frente un cuarto en sentido antihorario: `(M' U M U')` cinco veces.",
  'cube3.centres.side': 'Frente, media vuelta',
  'cube3.centres.side.text': "`x` lleva el centro del frente arriba, `(R U R' U)` cinco veces lo gira y `x'` devuelve el cubo.",

  'cube2.intro.title': 'Las piezas del 2x2',
  'cube2.intro.text': `El 2x2 solo tiene ocho esquinas, de tres colores cada una, y ningún centro. Nada más indica adónde va cada color: una vez hecha la capa blanca, sirve de referencia para el resto. Los colores opuestos son los del 3x3: blanco y amarillo, verde y azul, rojo y naranja.

El método tiene tres pasos: la capa blanca (como las esquinas blancas del 3x3), luego las esquinas amarillas a su sitio y luego orientadas. Dos algoritmos cortos lo hacen todo.`,
  'cube2.intro.corners': 'Esquinas',
  'cube2.layer.title': '1. La capa blanca',
  'cube2.layer.text': `Objetivo: toda la cara blanca y, en cada lado, las dos pegatinas de arriba del mismo color.

Pon el blanco arriba. La primera esquina blanca puede ir en cualquier sitio de arriba: es la referencia. Cada esquina siguiente va donde sus otros dos colores coinciden con sus vecinas de arriba. Gira \`D\` hasta que la esquina esté debajo de su sitio, pon ese sitio delante, a la derecha, arriba, y repite \`R' D' R D\`: una, tres o cinco veces, según hacia dónde mire su blanco.`,
  'cube2.placed.title': '2. Las esquinas amarillas en su sitio',
  'cube2.placed.text': `Objetivo: cada esquina amarilla en su sitio.

Da la vuelta al cubo: amarillo arriba. El 2x2 no tiene centros, así que la referencia es la capa blanca de abajo: una esquina está en su sitio cuando sus dos colores laterales coinciden con las pegatinas de debajo. Gira \`U\` hasta que exactamente una esquina esté en su sitio, ponla delante, a la derecha, arriba, y haz \`U R U' L' U R' U' L\`, una o dos veces.

Si ningún giro de \`U\` deja exactamente una (dos en su sitio en diagonal, o ninguna), haz el algoritmo una vez y vuelve a mirar.`,
  'cube2.placed.none': 'Dos en diagonal',
  'cube2.placed.none.text': "Ningún giro de arriba deja solo una: el algoritmo una vez, `U'` para que una esquina quede en su sitio delante a la derecha y luego el algoritmo otra vez.",
  'cube2.turned.title': '3. Orientar las esquinas amarillas',
  'cube2.turned.text': `Objetivo: el cubo resuelto.

Sujeta el cubo con una esquina sin resolver delante, a la derecha, arriba, y desde ahora gira solo la capa de arriba, nunca todo el cubo. Repite \`R' D' R D\` hasta que el amarillo de esa esquina quede arriba: dos veces si su amarillo mira a la derecha, cuatro si mira hacia ti. Ahora la parte de abajo parece deshecha; es normal. Gira \`U\` para traer la siguiente esquina sin resolver delante a la derecha y vuelve a empezar. Cuando todo el amarillo está arriba, gira \`U\` hasta que coincidan los lados.`,

  'mirror.intro.title': 'El Mirror Cube',
  'mirror.intro.text': `Todas las piezas del Mirror Cube tienen un solo color: se diferencian por el tamaño. Por dentro es un 3x3, así que el método del 3x3 lo resuelve. Cómo leerlo:

- Centros: las seis piezas del medio de las caras. Cada uno tiene su propio grosor y nunca deja su sitio.
- Una arista o una esquina va donde sus lados quedan a ras de sus vecinas, de modo que las caras quedan planas.
- En los pasos, "blanco" es la cara por la que empiezas (por ejemplo la del centro más fino) y "amarillo" la opuesta; "coincide con su centro" quiere decir que su lado queda a la misma altura que el centro de al lado.

Resuelto, vuelve a ser un cubo de caras planas. El 3D muestra cada paso en el Mirror Cube.`,
  'void.intro.title': 'El Void Cube',
  'void.intro.text': `El Void Cube no tiene centros: el medio de cada cara es un hueco. Gira como un 3x3, así que los pasos del 3x3 lo resuelven, pero los colores de las caras los dan las propias piezas: cada esquina muestra qué tres colores se juntan, así que las esquinas fijan el sitio de cada color. Construye la capa blanca alrededor de las esquinas: una arista blanca va entre las dos esquinas blancas que llevan su otro color.

Tiene una sorpresa, la paridad: los centros ocultos giran con las capas del medio y al final puede que dos piezas tengan que intercambiarse, algo que nunca pasa en un cubo con centros. El último paso muestra cómo solucionarlo.`,
  'void.parity.title': '8. La paridad del Void Cube',
  'void.parity.text': `Objetivo: una última capa que un cubo normal podría tener.

La paridad se nota de una de dos formas: en el paso 6 exactamente dos esquinas tienen que intercambiarse y el algoritmo nunca las coloca, o todo está resuelto menos dos aristas amarillas que hay que intercambiar.

Con el amarillo arriba haz \`U M' U M' U2 M' U M' U M' U' M' U' M'\` (\`M'\` gira la capa del medio como \`R\`). Intercambia las aristas amarillas del frente y de la izquierda y no toca nada más. Si había que intercambiar dos esquinas, repite el paso 5 (aristas amarillas): ahora el paso 6 coloca las esquinas.`,
  'void.parity.swap': 'Dos aristas para intercambiar',
  'void.parity.swap.text': 'Todo está resuelto menos las aristas amarillas del frente y de la izquierda: el algoritmo de paridad las intercambia.',
  'super.intro.title': 'El Super Cube',
  'super.intro.text': `Un Super Cube es un 3x3 cuyos centros llevan una marca (una flecha o un dibujo), así que un centro puede estar girado aunque su color sea el correcto. Resuélvelo con los pasos del 3x3 tal cual; al final algunos centros pueden quedar girados, y el último paso los orienta, de dos en dos o de media vuelta en media vuelta.`,
  'fisher.intro.title': 'El Fisher Cube',
  'fisher.intro.text': `El Fisher Cube es un 3x3 cortado a 45 grados: arriba y abajo giran como siempre, pero las piezas se ven distintas.

- Los centros laterales (solo giran en su sitio) son las piezas largas de las cuatro aristas verticales.
- Arriba y abajo, lo que parece una esquina es una arista del 3x3, y lo que parece el medio de un lado es una esquina.

Guíate por cómo se mueven las piezas, no por su aspecto, y sigue los pasos del 3x3: el 3D muestra cada uno en el Fisher Cube. Sus centros muestran hacia dónde están girados: el paso 8 los orienta.`,
  'ghost.intro.title': `El Ghost Cube`,
  'ghost.intro.text': `El Ghost Cube es un 3x3 de un solo color: el cubo está girado y desplazado respecto al 3x3 que lleva dentro, así que no hay dos piezas iguales. Resuelto, es un cubo liso.

- Con el cubo entero, los cortes de las capas de arriba y de abajo no coinciden con los de la capa del medio: primero se giran un poco estas dos para que las demás puedan girar. El 3D lo hace solo en el primer movimiento y vuelve a mostrar el cubo entero cuando está resuelto.
- No hay colores: la forma de una pieza dice dónde va.

Guíate por cómo se mueven las piezas, no por su aspecto, y sigue los pasos del 3x3: el 3D muestra cada uno en el Ghost Cube. Los centros laterales muestran hacia dónde están girados: el paso 8 orienta los centros.`,
  'windmill.intro.title': `El Windmill Cube`,
  'windmill.intro.text': `El Windmill Cube es un 3x3 cuyos cortes están girados hasta salir por las cuatro aristas verticales: las capas giran como siempre, pero las piezas se ven distintas.

- Arriba y abajo, el triángulo es una esquina del 3x3; muestra dos colores, no tres.
- Las piezas de la capa del medio muestran un solo color: el triángulo es una arista del 3x3, la de cuatro lados un centro lateral (solo gira en su sitio).

Guíate por cómo se mueven las piezas, no por su aspecto, y sigue los pasos del 3x3: el 3D muestra cada uno en el Windmill Cube. Sus centros muestran hacia dónde están girados: el paso 8 los orienta.`,
  'fisher4.intro.title': `El Fisher 4x4`,
  'fisher4.intro.text': `El Fisher 4x4 es un 4x4 cortado a 45 grados: cada capa gira como en un 4x4, pero las piezas tienen otras formas.

Se resuelve como un 4x4 (centros, luego aristas, luego como un 3x3), con un paso más: aquí cada pieza de centro tiene su propio sitio, que su forma muestra. Elige abajo un tipo de pieza y mira los giros.`,
  'fisher4.centres.title': `Último paso: los centros a su sitio`,
  'fisher4.centres.text': `Objetivo: cada pieza de centro en su propio sitio, el puzle resuelto.

Los pasos anteriores colocan los centros solo por color. Un intercambio de tres mueve tres piezas de centro y nada más: \`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\`.

- Gira antes todo el puzle (x, y o z) o la capa de arriba para que las piezas que hay que mover estén entre las tres que intercambia; haz el intercambio y deshaz después los primeros giros.
- Repite hasta que cada pieza de centro quede donde encaja su forma.`,
  'fisher4.centres.three': `Tres centros`,
  'fisher4.centres.three.text': `\`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\` intercambia tres piezas de centro.`,
  'axis.intro.title': 'El Axis Cube',
  'axis.intro.text': `El Axis Cube es un 3x3 cortado en diagonal: cambia de forma al girarlo y cada pieza tiene una forma propia. Busca primero los centros: las piezas que solo giran en su sitio al girar una cara. Una arista o una esquina va donde sus colores y su forma continúan los de sus vecinas, de modo que las caras quedan planas.

Sigue los pasos del 3x3; el 3D los muestra en el Axis Cube. Sus centros muestran hacia dónde están girados: el paso 8 los orienta.`,
  'morphix.intro.title': 'El Mastermorphix',
  'morphix.intro.text': `El Mastermorphix es un 3x3 dentro de una pirámide de cuatro colores.

- Las puntas y los triángulos del medio de las caras son las esquinas del 3x3.
- Las piezas del medio de cada arista de la pirámide son sus centros: solo giran en su sitio.
- El resto son sus aristas.

Los nombres de colores de los pasos son los de un cubo: aquí guíate por las piezas, que se mueven igual que en un 3x3; el 3D muestra cada paso en el Mastermorphix. Un triángulo no deja ver cómo está girado; un centro sí, y el paso 8 orienta los centros. En el 3D, cada triángulo y cada centro lleva una pequeña flecha oscura que gira con él, así ves cómo está orientado. En el puzle real la orientación de un triángulo no se ve, así que no tienes que preocuparte por ella.`,
  'octa.intro.title': 'El octaedro',
  'octa.intro.text': `Este octaedro es un 3x3 dentro de un sólido de ocho caras, un color por cara.

- Los triángulos del medio de las caras son las esquinas del 3x3 (un color cada uno).
- Las seis puntas son sus centros (cuatro colores cada una); solo giran en su sitio.
- Las piezas de las aristas del sólido son sus aristas (dos colores).

Guíate por las piezas, que se mueven igual que en un 3x3; el 3D muestra cada paso en el octaedro. Las puntas muestran hacia dónde están giradas: el paso 8 las orienta. En el 3D, cada triángulo y cada punta lleva una pequeña flecha oscura que gira con la pieza. En el puzle real solo se ve la orientación de las puntas; no tienes que preocuparte por la de los triángulos.`,
  'barrel.intro.title': 'El barril',
  'barrel.intro.text': `El barril es un 3x3 con sus cuatro aristas verticales recortadas; cada corte tiene su propio color. Léelo como un 3x3 por los seis colores principales: los colores adicionales solo indican a qué arista vertical pertenece una pieza. Sus centros son cuadrados, así que no se ve cómo están girados, y los pasos del 3x3 lo resuelven del todo. El 3D muestra cada paso en el barril.`,
  'pyramorphix.intro.title': 'El Pyramorphix',
  'pyramorphix.intro.text': `El Pyramorphix es un 2x2 dentro de una pirámide de cuatro colores. Sus cuatro puntas y las cuatro piezas del medio de las caras son las ocho esquinas del 2x2. Guíate por las piezas, que se mueven igual que en un 2x2, y sigue los pasos del 2x2; el 3D muestra cada uno en el Pyramorphix. En el 3D, las piezas del medio de las caras llevan una pequeña flecha oscura que gira con ellas, para que veas su orientación; en el puzle real no se ve: fíjate en las puntas.`,
  'mirror2.intro.title': 'El Mirror Cube 2x2',
  'mirror2.intro.text': `El Mirror Cube 2x2 es un 2x2 cuyas piezas se diferencian por el tamaño, no por el color. Una esquina va donde sus lados quedan a ras de sus vecinas. En los pasos, "blanco" es la capa que haces primero y "amarillo" la opuesta. Sigue los pasos del 2x2: el 3D los muestra en el Mirror Cube.`,
  'mirrorbig.intro.title': 'El Mirror Cube {size}',
  'mirrorbig.intro.text': `El Mirror Cube {size} es un {size} cuyas piezas se diferencian por el tamaño, no por el color. Una pieza va donde sus lados quedan a ras de sus vecinas. En los pasos, un "color" es la cara a la que pertenece la pieza: las piezas de una misma cara tienen el mismo grosor. Sigue los pasos del {size}: el 3D los muestra en el Mirror Cube.`,
  'dodeca2.intro.title': 'El Dodecaedro 2x2',
  'dodeca2.intro.text': `El Dodecaedro 2x2 es un 2x2 dentro de un sólido de doce caras y doce colores. Sus ocho piezas son las esquinas del 2x2; cada una muestra la mitad de tres caras. Guíate por las piezas, que se mueven igual que en un 2x2, y sigue los pasos del 2x2; el 3D muestra cada uno en el Dodecaedro. En los pasos, "blanco" es la capa que haces primero y "amarillo" la opuesta.`,

  // Cubos grandes (4x4 … 15x15, big.js). {size} 5x5, {block} 3×3, {pieces} 3, {wide} el giro ancho hasta el medio.
  'big.method': 'Reducción: centros, aristas y luego como un 3x3',

  'big.intro.title': 'Las piezas de un {size}',
  'big.intro.text': `Un {size} tiene las mismas tres clases de piezas que un 3x3, solo que en mayor número. Elige una abajo y mira los giros: esa clase conserva sus colores y el resto se ve gris.

- Centros: cada cara tiene un bloque de {block} piezas de centro. A diferencia del 3x3, pasan de una cara a otra.
- Aristas: cada una de las 12 aristas es una fila de {pieces} piezas de arista. Con el cubo resuelto, todas muestran los mismos dos colores.
- Esquinas (8): tres colores, igual que en un 3x3.

El método se llama reducción. Primero haz cada centro de un solo color y luego une las piezas de arista en aristas completas. Después el cubo se comporta como un 3x3 grande: lo resuelves con los pasos del 3x3, girando solo las caras exteriores.

Un cubo impar (5x5, 7x7 …) tiene en cada cara una pieza central que indica el color de la cara, como en un 3x3. Un cubo par (4x4, 6x6 …) no la tiene, así que eliges tú: los colores van en el mismo orden que en un 3x3. El blanco es opuesto al amarillo, el verde al azul y el rojo al naranja, y con el blanco arriba y el verde al frente, el rojo queda a la derecha.`,

  'big.notation.title': 'Cómo se escriben los movimientos en un cubo grande',
  'big.notation.text': `Las letras del 3x3 se mantienen: \`R\` gira la cara derecha un cuarto de vuelta en sentido horario (vista desde la derecha), \`R'\` en sentido antihorario, \`R2\` media vuelta, y lo mismo con \`L\`, \`U\`, \`D\`, \`F\` y \`B\`. Además, un cubo grande tiene capas interiores, que se cuentan desde la cara:

- Un número delante indica solo esa capa: \`2R\` es la segunda capa desde la derecha, \`3R\` la tercera.
- Una w (de wide, ancho) indica la cara junto con las capas que tiene debajo: \`Rw\` son las dos capas de la derecha, \`3Rw\` las tres capas de la derecha.
- Un ' las gira en el otro sentido, como con \`R'\`.

Una capa interior gira en el mismo sentido que su cara: con \`2R\` la parte frontal de la segunda capa sube. Pulsa cada movimiento de abajo para verlo en el {size}.`,
  'move.Rw': '`Rw`: las dos capas de la derecha juntas, en sentido horario vistas desde la derecha.',
  'move.Rwi': "`Rw'`: las dos capas de la derecha juntas, en sentido antihorario.",
  'move.2R': '`2R`: solo la segunda capa desde la derecha; la cara derecha no se mueve. Su parte frontal sube, como con `R`.',
  'move.Uw': '`Uw`: las dos capas de arriba juntas, en sentido horario vistas desde arriba.',
  'move.2U': '`2U`: solo la segunda capa desde arriba. Su parte frontal va a la izquierda, como con `U`.',
  'move.3Rw': '`3Rw`: las tres capas de la derecha juntas.',
  'move.3R': '`3R`: solo la tercera capa desde la derecha.',

  'big.c1.title': '1. El centro blanco',
  'big.c1.text': `Objetivo: todo el bloque central de una cara en blanco ({block} piezas). Sujeta el cubo con esa cara arriba.

Constrúyelo por barras. Una barra es una fila de piezas de centro blancas tan larga como el lado del bloque. Reúne piezas blancas en una columna de la cara frontal: gira el frente y las capas interiores horizontales (\`2U\`, \`2D\` …), que nunca tocan la cara de arriba. Ahora solo importan las piezas de centro; las demás se ven grises.

Para meter una barra: la barra está de pie en una columna del centro frontal, y el hueco de arriba es la columna simétrica del otro lado. La capa interior sube la barra (\`2R\`), \`U2\` la lleva encima del hueco y la capa interior vuelve (\`2R'\`). Al volver, todo lo demás que movió la capa interior regresa a su sitio, así que los centros de abajo y de atrás no cambian.

Se intercambia la columna entera de arriba, así que llena la cara de arriba columna a columna. En un 4x4 una barra tiene dos piezas; en cubos más grandes es más larga y la capa interior es la de esa columna.`,
  'big.bar': 'Una barra de pie',
  'big.bar.text': "La barra está de pie en la columna derecha del centro frontal y el hueco es la columna izquierda del centro de arriba: `2R` sube la barra, `U2` la lleva encima del hueco y `2R'` devuelve la capa interior a su sitio.",
  'big.bar.turn': 'Una barra tumbada',
  'big.bar.turn.text': "La barra está tumbada en la fila de arriba del centro frontal: `F` la pone de pie en la columna derecha y luego `2R U2 2R'`.",
  'big.bar.inner': 'Una barra más hacia dentro',
  'big.bar.inner.text': 'La barra está de pie en una columna más hacia dentro: la capa interior de esa columna la sube, y el hueco es la columna simétrica de la izquierda. Los movimientos son los mismos, con esa capa interior.',

  'big.c2.title': '2. El centro amarillo',
  'big.c2.text': `Objetivo: el centro amarillo completo, en la cara opuesta al blanco.

Da la vuelta al cubo: amarillo arriba, el centro blanco abajo. Construye barras amarillas en el frente y mételas exactamente igual que antes: la capa interior hacia arriba, \`U2\`, la capa interior de vuelta. Estos movimientos nunca cambian el centro de abajo, así que el blanco sigue completo.

Reúne piezas amarillas en el frente con \`F\` y las capas interiores horizontales (\`2U\`, \`2D\` …): solo mueven los centros laterales. Nunca traigas una pieza solo con una capa interior vertical (\`2R\`, \`2L\` …) sin deshacer el giro después: rompería el centro blanco.`,

  'big.sides.title': '3. El tercer y el cuarto centro',
  'big.sides.text': `Objetivo: dos centros laterales completos, uno al lado del otro y en el orden correcto: con el blanco arriba y el verde al frente, el rojo queda a la derecha.

Blanco arriba, amarillo abajo. Ahora las barras van tumbadas. Haz primero el verde: una barra verde en la fila de arriba del centro frontal entra en un lado cuyo hueco es su fila de abajo, como muestran los casos. Luego sujeta el cubo con el verde atrás y haz el rojo a la izquierda: una barra roja en la fila de arriba del frente, el hueco en la fila de abajo del centro izquierdo, y \`2U L2 2U'\`. La capa interior lleva la barra a la izquierda, \`L2\` la baja a la fila del hueco y la capa interior vuelve. Los centros de arriba, de abajo, de atrás y de la derecha no cambian.

En un cubo par, comprueba el orden antes de empezar el rojo: con el blanco arriba y el verde atrás, el rojo va a la izquierda.`,
  'big.row': 'Una barra tumbada en la fila de arriba',
  'big.row.text': 'La barra está tumbada en la fila de arriba del centro frontal y el hueco es la fila de abajo del lado al que va: la capa interior lleva la barra hasta allí, ese lado gira media vuelta y la capa interior vuelve.',
  'big.row.turn': 'Una barra de pie',
  'big.row.turn.text': 'La barra está de pie en la columna izquierda del centro frontal: `F` la tumba en la fila de arriba y luego como antes.',
  'big.row.inner': 'Una barra más hacia dentro',
  'big.row.inner.text': 'La barra está tumbada en una fila más abajo: la capa interior de esa fila la lleva, y el hueco es la fila simétrica cerca de abajo.',

  'big.last.title': '4. Los dos últimos centros',
  'big.last.text': `Objetivo: los seis centros completos.

Sujeta el cubo con el blanco arriba y los dos centros sin terminar al frente y a la derecha. Las barras pasan del frente al lado derecho: una barra en la fila de arriba del frente, el hueco en la fila de abajo del centro derecho, y luego \`2U' R2 2U\`. Los centros de la izquierda y de atrás se quedan como están. Llena el centro derecho barra a barra; cuando esté completo, el del frente también lo estará.`,

  'big.edges.title': '5. Emparejar las aristas',
  'big.edges.text': `Objetivo: las {pieces} piezas de cada arista unidas en una arista completa. En este paso: todas las aristas de las capas de arriba y de abajo; las que faltan esperan en la capa del medio.

Blanco arriba. Busca dos piezas de arista con los mismos dos colores. Pon una en la arista delantera izquierda y la otra en la delantera derecha, a alturas distintas y con los colores cruzados: el color que la izquierda muestra al frente, la derecha lo muestra en el lado derecho. Luego:

- la capa interior a la altura de la pieza izquierda (\`2U'\` para la mitad superior) la desliza a la arista derecha, junto a su pareja;
- \`R U R'\` guarda arriba la arista emparejada y baja desde arriba una arista sin terminar a la posición delantera derecha;
- la capa interior vuelve (\`2U\`) y los centros quedan completos otra vez.

Para una pieza de la mitad inferior la capa interior es \`2D\`, y se deshace con \`2D'\`. En un cubo más grande une las piezas a la misma arista una por una; en un cubo impar la pieza central de una arista se queda en su fila y las demás se unen a ella. Deshaz siempre el giro de la capa interior. Cuando la capa de arriba esté llena, da la vuelta al cubo y llena la de abajo de la misma forma.`,
  'big.edges.top': 'Pieza superior',
  'big.edges.top.text': "La pieza izquierda está en la mitad superior: `2U'` la une a la arista derecha, `R U R'` guarda la arista arriba y `2U` devuelve los centros a su sitio.",
  'big.edges.bottom': 'Pieza inferior',
  'big.edges.bottom.text': "La pieza izquierda está en la mitad inferior: `2D` la une, `R U R'` guarda la arista y `2D'` devuelve los centros a su sitio.",
  'big.edges.inner': 'Una pieza más hacia dentro',
  'big.edges.inner.text': 'La pieza está más cerca del medio: la capa interior a su altura la lleva al otro lado; el resto es igual.',

  'big.edges2.title': '6. Las últimas aristas',
  'big.edges2.text': `Objetivo: todas las aristas emparejadas.

Cuando solo quedan las aristas de la capa del medio, \`R U R'\` ya no tiene ninguna arista sin terminar que traer de arriba. Usa entonces los movimientos de las últimas aristas: pon dos aristas sin terminar delante a la izquierda y delante a la derecha, de modo que sus mitades superiores vayan juntas y sus mitades inferiores también, y haz \`2D R F' U R' F 2D'\`. La capa interior mueve las mitades inferiores, \`R F' U R' F\` intercambia las aristas sin romper las ya emparejadas, y al volver la capa interior se completan las dos aristas.

Si quedan cuatro, hazlas de dos en dos. En un cubo más grande usa la capa interior a la altura de las piezas que hay que intercambiar.`,
  'big.edges2odd.title': '6. Las últimas aristas',
  'big.edges2odd.text': `Objetivo: todas las aristas emparejadas.

Cuando solo quedan las aristas de la capa del medio, \`R U R'\` ya no tiene ninguna arista sin terminar que traer de arriba. Usa entonces los movimientos de las últimas aristas: pon dos aristas sin terminar delante a la izquierda y delante a la derecha, de modo que sus mitades superiores vayan juntas y sus mitades inferiores también, y haz \`2D R F' U R' F 2D'\`. La capa interior mueve las mitades inferiores, \`R F' U R' F\` intercambia las aristas sin romper las ya emparejadas, y al volver la capa interior se completan las dos aristas.

Solo un cubo impar tiene un caso más: la última arista tiene bien su pieza central, pero las piezas de ambos lados intercambiadas, como si estuviera volteada en los dos extremos. Ponla arriba al frente y haz los movimientos del caso de la arista volteada. En un 7x7 o mayor, \`Rw\` en lugar del giro ancho intercambia solo las dos piezas junto a las esquinas, \`3Rw\` también las siguientes, y así sucesivamente.`,
  'big.edges2.two': 'Dos aristas mezcladas',
  'big.edges2.two.text': "Las aristas delantera izquierda y delantera derecha tienen cada una las piezas de la otra; las mitades superiores van juntas, y las inferiores también: `2D R F' U R' F 2D'`.",
  'big.edges2.inner': 'Piezas más hacia dentro',
  'big.edges2.inner.text': 'Lo mismo, con la capa interior a la altura de las piezas que hay que intercambiar.',
  'big.edges2.flip': 'Última arista volteada (cubo impar)',
  'big.edges2.flip.text': 'La arista de arriba al frente tiene bien su pieza central y las demás piezas intercambiadas: estos movimientos las vuelven a intercambiar. También mezclan el resto de la capa de arriba, que de todos modos resolverás después.',

  'big.as3.title': '7. Resuélvelo como un 3x3',
  'big.as3.text': `Objetivo: el cubo resuelto.

Cada centro es de un solo color y cada arista está completa. A partir de ahora gira solo las caras exteriores (\`R\`, \`U\`, \`F\` …, nunca una capa interior ni una w) y el {size} se comporta como un 3x3. Resuélvelo con los pasos de la lección del 3x3: la cruz blanca, las esquinas blancas, la capa del medio y luego la cara amarilla. Los casos de aquí son dos pasos del 3x3 hechos en el {size}.

Un cubo par puede mostrar dos casos que un 3x3 nunca tiene. Si al hacer la cruz amarilla hay una o tres aristas amarillas hacia arriba, ve al paso siguiente (paridad OLL). Si al final hay dos aristas intercambiadas y nada más está mal, ve al último paso (paridad PLL).`,
  'big.as3odd.title': '7. Resuélvelo como un 3x3',
  'big.as3odd.text': `Objetivo: el cubo resuelto.

Cada centro es de un solo color y cada arista está completa. A partir de ahora gira solo las caras exteriores (\`R\`, \`U\`, \`F\` …, nunca una capa interior ni una w) y el {size} se comporta como un 3x3. Resuélvelo con los pasos de la lección del 3x3: la cruz blanca, las esquinas blancas, la capa del medio y luego la cara amarilla. Los casos de aquí son dos pasos del 3x3 hechos en el {size}.

Un cubo impar no tiene paridad aquí: las piezas centrales de las caras y de las aristas mantienen todo en su sitio como en un 3x3, así que cada caso es uno que ya conoces del 3x3.`,

  'big.oll.title': '8. Paridad OLL: una arista volteada',
  'big.oll.text': `Objetivo: un número par de aristas amarillas hacia arriba (0, 2 o 4), como en un 3x3.

Un 3x3 siempre muestra 0, 2 o 4 aristas con el amarillo arriba. Un {size} puede mostrar una o tres: parece que una sola arista está volteada, algo imposible en un 3x3. No es un error tuyo: al emparejar, las piezas de esa arista se unieron al revés, y los giros exteriores no pueden arreglarlo.

Sujeta el cubo con el amarillo arriba y, al frente, una arista cuyo amarillo no mire hacia arriba, y haz el algoritmo. Voltea esa arista y además mezcla el resto de la capa de arriba, lo cual no importa: sigue con la cruz amarilla. Sus giros anchos abarcan todas las capas hasta el medio: en el {size} eso es \`{wide}\`.`,
  'big.oll.three': 'Tres aristas arriba',
  'big.oll.three.text': 'Tres aristas amarillas miran hacia arriba y la del frente no: el algoritmo la voltea y quedan las cuatro hacia arriba.',
  'big.oll.one': 'Una arista arriba',
  'big.oll.one.text': 'Solo una arista amarilla mira hacia arriba; pon al frente una que no lo haga. Tras el algoritmo hay dos hacia arriba y siguen los pasos del 3x3.',

  'big.pll.title': '9. Paridad PLL: dos aristas intercambiadas',
  'big.pll.text': `Objetivo: el cubo resuelto.

Al final un {size} puede tener solo dos aristas intercambiadas, o en los últimos pasos las aristas o las esquinas amarillas nunca terminan de encajar todas por mucho que repitas los algoritmos del 3x3. Eso también es una paridad: un 3x3 nunca puede intercambiar solo dos piezas.

Sujeta el cubo con el amarillo arriba y las dos aristas intercambiadas al frente y atrás de la capa de arriba, y haz el algoritmo: intercambia esas dos aristas y no cambia nada más. Si las intercambiadas son dos aristas vecinas, haz el algoritmo una vez de todos modos y luego termina con los pasos de la última capa del 3x3. La capa interior del algoritmo son todas las capas interiores hasta el medio: en un 4x4, solo \`2R\`; en el {size}, las gira \`{wide}2 R2\` (el giro ancho y luego la cara exterior girada de vuelta).`,
  'big.pll.swap': 'Aristas de delante y de atrás intercambiadas',
  'big.pll.swap.text': 'Las aristas de arriba al frente y de arriba atrás han cambiado de sitio: el algoritmo las vuelve a intercambiar.',

  // The guided solve's own parts (core/lessons/guide.js, guidebig.js).
  'guide.hold': "Gira el cubo entero",
  'guide.hold.text': "Solo cambia cómo lo sostienes: gira el cubo entero como se muestra, para que el siguiente paso empiece por el lado correcto.",
  'guide.flip': "Pon el cubo boca abajo",
  'guide.flip.text': "Da la vuelta al cubo entero (z2): la capa terminada queda abajo.",
  'guide.out': "Prepara la pieza",
  'guide.out.text': "Estos giros llevan la pieza (o la barra) a donde empieza el siguiente caso; no rompen nada terminado.",
  'guide.align': "Alinea la capa superior",
  'guide.align.text': "Gira la cara superior hasta que sus lados coincidan con las capas de abajo.",
  'guide.twist': "Gira la esquina",
  'guide.twist.text': "`R' D' R D` de dos en dos hasta que la esquina superior delantera derecha muestre amarillo arriba; las capas de abajo parecen mezcladas hasta terminar las cuatro.",
  'guide.next': "Siguiente esquina",
  'guide.next.text': "Gira solo la cara superior: la siguiente esquina llega delante a la derecha.",
  'guide.piece': "Intercambia tres piezas centrales",
  'guide.piece.text': "Cuando no queda ninguna barra que mover, estos movimientos intercambian tres piezas centrales y nada más: una pieza llega a su cara.",
  'guide.wing': "Intercambia tres piezas de arista",
  'guide.wing.text': "Un intercambio corto (capa interior, cara, capa de vuelta, cara de vuelta) mueve tres piezas de arista y nada terminado: una pieza llega a su arista.",
  'guide.ring': "Intercambia dos piezas de una arista",
  'guide.ring.text': "El volteo en una sola capa interior: las dos piezas de esa capa en la arista superior delantera cambian de sitio; los centros quedan igual.",

  'morphix4.intro.title': "Mastermorphix 4x4",
  'morphix5.intro.title': "Mastermorphix 5x5",
  'morphix4.intro.text': "El Mastermorphix 4x4 es un 4x4 dentro de una pirámide de cuatro colores: cada capa gira como en un 4x4 y las piezas tienen otras formas.\n\nSe resuelve como un 4x4 (centros, aristas y luego como un 3x3), con un paso más: cada pieza de centro tiene su propio sitio, que su forma indica.\n\nLos nombres de colores de los pasos son los de un cubo; aquí fíjate en las piezas. El 3D muestra cada paso en este puzle.",
  'morphix5.intro.text': "El Mastermorphix 5x5 es un 5x5 dentro de una pirámide de cuatro colores: cada capa gira como en un 5x5 y las piezas tienen otras formas.\n\nSe resuelve como un 5x5 (centros, aristas y luego como un 3x3), con un paso más: cada pieza de centro tiene su propio sitio, que su forma indica.\n\nLos nombres de colores de los pasos son los de un cubo; aquí fíjate en las piezas. El 3D muestra cada paso en este puzle.",
  'morphix5.centres.title': "Último paso: los centros a su sitio",
  'morphix5.centres.text': "Objetivo: cada pieza de centro en su sitio y bien orientada, el puzle resuelto.\n\n- Mira primero el centro exacto de cada cara: arregla el que esté girado con los dos primeros casos.\n- Luego coloca las piezas de alrededor con ciclos de tres. Si hace falta, gira antes todo el puzle (x, y, z) o una cara, haz el ciclo y deshaz ese giro.",
  'morphix5.centres.half': "Un centro girado media vuelta",
  'morphix5.centres.half.text': "El centro de arriba está girado media vuelta: `R U R' U` cinco veces.",
  'morphix5.centres.quarter': "Dos centros girados un cuarto de vuelta",
  'morphix5.centres.quarter.text': "Los centros de arriba y de delante están girados un cuarto de vuelta en sentidos opuestos: `4Rw R' U 4Rw' R U'` cinco veces. `4Rw R'` gira juntas las tres capas del medio.",
  'morphix5.centres.corners': "Tres centros de esquina",
  'morphix5.centres.corners.text': "Dan la vuelta tres piezas de las esquinas del centro de delante y no se mueve nada más: `2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2`.",
  'morphix5.centres.beside': "Tres centros de arista",
  'morphix5.centres.beside.text': "Dan la vuelta tres piezas pegadas al medio del centro de delante y no se mueve nada más: `2U2 3R2 F 2U2 F' 3R2 F 2U2 F' 2U2`.",
};
