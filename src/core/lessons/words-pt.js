// As lições em português (chaves: core/lessons/index.js; formato: core/lessons/words.js).
// Os nomes das peças são os que os cubistas usam: centro, aresta, quina.
export default {
  'cube3.method': 'Camada por camada (método para iniciantes)',
  'cube2.method': 'Camada por camada: a camada branca, depois as quinas amarelas',

  'cube3.intro.title': 'As peças do cubo',
  'cube3.intro.text': `Um 3x3 tem três tipos de peças. Escolha um abaixo e veja os giros: as peças desse tipo ficam coloridas, as outras ficam cinza.

- Centros (6): uma cor cada. Giram no lugar mas nunca saem dele, então o centro diz a cor da face inteira: a face do centro vermelho será vermelha.
- Arestas (12): duas cores, entre dois centros.
- Quinas (8): três cores, nos cantos.

Cores opostas: branco e amarelo, verde e azul, vermelho e laranja. Resolvemos o cubo camada por camada: primeiro a camada branca (uma cruz, depois as quinas), depois a camada do meio e por fim a amarela em quatro passos curtos. Cada passo mostra seus casos: escolha um, assista e depois faça o mesmo no seu cubo.`,
  'cube3.intro.centres': 'Centros',
  'cube3.intro.edges': 'Arestas',
  'cube3.intro.corners': 'Quinas',

  'cube3.notation.title': 'Como os movimentos são escritos',
  'cube3.notation.text': `Segure o cubo com uma face voltada para você: essa é a frente. Uma letra gira uma face externa um quarto de volta no sentido horário, como você vê olhando essa face de frente.

- \`R\` direita, \`L\` esquerda, \`U\` cima, \`D\` baixo, \`F\` frente, \`B\` trás.
- Um ' depois da letra (diga "linha") gira no sentido anti-horário: \`R'\`. Um 2 gira meia volta: \`R2\`.
- x, y e z giram o cubo inteiro como \`R\`, \`U\` e \`F\`; \`M\` gira a camada do meio entre \`L\` e \`R\` como \`L\`.

Toque em cada movimento abaixo para vê-lo. Uma dica: com \`R\` a frente da face direita sobe; com \`R'\` desce.`,
  'cube2.notation.title': 'Como os movimentos são escritos',
  'cube2.notation.text': `Segure o cubo com uma face voltada para você: essa é a frente. Uma letra gira uma face (metade do cubo) um quarto de volta no sentido horário, como você vê olhando essa face de frente.

- \`R\` direita, \`L\` esquerda, \`U\` cima, \`D\` baixo, \`F\` frente, \`B\` trás.
- Um ' depois da letra (diga "linha") gira no sentido anti-horário: \`R'\`. Um 2 gira meia volta: \`R2\`.
- x, y e z giram o cubo inteiro como \`R\`, \`U\` e \`F\`.

Toque em cada movimento abaixo para vê-lo.`,
  'move.R': '`R`: a face direita um quarto de volta no sentido horário (vista da direita). A coluna da frente da face direita sobe.',
  'move.Ri': "`R'` (R linha): a face direita no sentido anti-horário; a coluna da frente desce. `R` e depois `R'` deixam o cubo como estava.",
  'move.R2': '`R2`: a face direita meia volta. Tanto faz o sentido.',
  'move.L': '`L`: a face esquerda no sentido horário vista da esquerda; a coluna da frente desce.',
  'move.U': '`U`: a face de cima no sentido horário vista de cima: a fileira da frente vai para a esquerda.',
  'move.D': '`D`: a face de baixo no sentido horário vista de baixo: a fileira da frente vai para a direita.',
  'move.F': '`F`: a face da frente no sentido horário, como você a vê.',
  'move.B': '`B`: a face de trás no sentido horário vista de trás; de frente parece anti-horário.',

  'cube3.cross.title': '1. A cruz branca',
  'cube3.cross.text': `Objetivo: as quatro arestas brancas em cima, em volta do centro branco, cada uma com a outra cor igual ao centro do seu lado. Em cima aparece uma cruz branca e em cada lado um pequeno T.

Segure o cubo com o branco em cima. Ache uma aresta branca (branco e mais uma cor). A outra cor diz para onde ela vai: acima do centro dessa cor. Leve-a para baixo do seu lugar ou para perto dele girando a camada de baixo ou uma face lateral, e use o caso que servir. As peças que ainda não importam ficam cinza.

Muita gente faz a cruz no olho; os casos ajudam quando uma peça fica presa. Só gire a face de cima se for desfazer depois, senão as arestas já colocadas saem do lugar.`,
  'cube3.cross.down': 'Embaixo, branco para baixo',
  'cube3.cross.down.text': 'Gire `D` até a aresta ficar embaixo do seu lugar (a cor dela sob o seu centro) e depois `F2`.',
  'cube3.cross.side': 'No meio, branco de lado',
  'cube3.cross.side.text': "A aresta está entre a frente e a direita, branco para a direita: `F'` a leva para o lugar.",
  'cube3.cross.front': 'No meio, branco na frente',
  'cube3.cross.front.text': "A aresta está entre a frente e a direita, branco para você: `U'` coloca o lugar vazio em cima dela, `R` encaixa a aresta, `U` volta a face de cima.",
  'cube3.cross.out': 'Embaixo, branco para fora',
  'cube3.cross.out.text': "Embaixo do lugar, branco para você: `F'` a leva para a camada do meio, branco ainda na frente; depois como antes, `U' R U`.",
  'cube3.cross.flip': 'Em cima, invertida',
  'cube3.cross.flip.text': "No lugar mas com o branco na frente: `F` a desce para a camada do meio, depois `U' R U` a coloca de volta do jeito certo.",

  'cube3.corners.title': '2. As quinas brancas',
  'cube3.corners.text': `Objetivo: a face branca inteira e, em cada lado, uma fileira de cima completa da cor do centro desse lado.

Mantenha o branco em cima. Ache uma quina branca na camada de baixo. As outras duas cores dela dizem para onde vai: entre os centros dessas duas cores. Gire \`D\` até a quina ficar logo abaixo do seu lugar e segure o cubo de modo que esse lugar fique na frente, à direita, em cima. Então repita \`R' D' R D\` até a quina entrar no lugar com o branco em cima: uma, três ou cinco vezes, conforme para onde o branco dela aponta.

Uma quina branca em cima no lugar errado ou girada: coloque-a na frente à direita e faça \`R' D' R D\` uma vez; ela desce, e você segue como acima.`,
  'cube3.corners.right': 'Branco à direita',
  'cube3.corners.right.text': "Embaixo do lugar, branco para a direita: `R' D' R D` uma vez.",
  'cube3.corners.down': 'Branco para baixo',
  'cube3.corners.down.text': "Embaixo do lugar, branco para baixo: `R' D' R D` três vezes.",
  'cube3.corners.front': 'Branco na frente',
  'cube3.corners.front.text': "Embaixo do lugar, branco para você: `R' D' R D` cinco vezes.",
  'cube3.corners.stuck': 'No lugar, girada',
  'cube3.corners.stuck.text': "No lugar mas sem o branco em cima: `R' D' R D` até ficar certa; aqui quatro vezes.",

  'cube3.middle.title': '3. A camada do meio',
  'cube3.middle.text': `Objetivo: as duas primeiras camadas completas, com as quatro arestas da camada do meio no lugar.

Vire o cubo: amarelo em cima, branco embaixo. Mantenha-o assim até o fim. Ache em cima uma aresta sem amarelo. Gire \`U\` até a cor da frente dela coincidir com o centro da frente: a frente mostra uma linha vertical de uma só cor. A cor de cima da aresta diz para onde ela vai:

- para a direita (cor de cima = centro da direita): \`U R U' R' U' F' U F\`
- para a esquerda (cor de cima = centro da esquerda): \`U' L' U L U F U' F'\`

Uma aresta já na camada do meio mas no lugar errado ou invertida: coloque no lugar dela qualquer aresta de cima com um dos dois algoritmos; assim ela sobe e você a encaixa de novo.`,
  'cube3.middle.right': 'Vai para a direita',
  'cube3.middle.right.text': "A cor da frente coincide e a de cima é a do centro da direita: `U R U' R' U' F' U F`.",
  'cube3.middle.left': 'Vai para a esquerda',
  'cube3.middle.left.text': "A cor da frente coincide e a de cima é a do centro da esquerda: `U' L' U L U F U' F'`.",
  'cube3.middle.stuck': 'No lugar, invertida',
  'cube3.middle.stuck.text': 'No lugar mas invertida: o algoritmo da direita uma vez a tira para cima, `U2` a alinha de novo e o algoritmo da direita a encaixa do jeito certo.',

  'cube3.ycross.title': '4. A cruz amarela',
  'cube3.ycross.text': `Objetivo: uma cruz amarela em cima. Agora só a face de cima conta; os lados ainda podem não bater.

Olhe o amarelo em cima, sem contar as quinas. Você vê um ponto, um L (duas arestas vizinhas), uma linha ou já a cruz. Um único algoritmo resolve tudo: \`F R U R' U' F'\`.

- Linha: deixe-a da esquerda para a direita e faça o algoritmo uma vez.
- L: deixe-o atrás e à esquerda, faça o algoritmo; vira uma linha, faça de novo.
- Ponto: faça uma vez para ter um L, gire \`U\` para o L ficar atrás e à esquerda, e continue.`,
  'cube3.ycross.line': 'Uma linha',
  'cube3.ycross.line.text': "A linha vai da esquerda para a direita: `F R U R' U' F'` uma vez.",
  'cube3.ycross.l': 'Um L',
  'cube3.ycross.l.text': 'O L está atrás e à esquerda: o algoritmo duas vezes (a primeira dá uma linha).',
  'cube3.ycross.dot': 'Um ponto',
  'cube3.ycross.dot.text': 'Uma vez dá um L, `U2` o leva para trás e para a esquerda, e depois mais duas vezes.',

  'cube3.yedges.title': '5. As arestas amarelas',
  'cube3.yedges.text': `Objetivo: a cor lateral de cada aresta amarela coincide com o centro do seu lado.

Gire \`U\` até pelo menos duas arestas coincidirem com os seus centros (se as quatro coincidirem, siga em frente).

- Duas vizinhas: deixe-as atrás e à direita, faça \`R U R' U R U2 R'\` e depois \`U\`.
- Duas opostas: deixe-as à esquerda e à direita, faça o algoritmo uma vez, depois \`U'\` e depois o algoritmo de novo.`,
  'cube3.yedges.adjacent': 'Duas vizinhas',
  'cube3.yedges.adjacent.text': "As arestas de trás e da direita coincidem: `R U R' U R U2 R'` e depois `U`.",
  'cube3.yedges.opposite': 'Duas opostas',
  'cube3.yedges.opposite.text': "As arestas da esquerda e da direita coincidem: o algoritmo, `U'` e o algoritmo de novo.",

  'cube3.placed.title': '6. As quinas amarelas no lugar',
  'cube3.placed.text': `Objetivo: cada quina amarela no seu lugar, entre os três centros das suas cores, mesmo que ainda esteja girada.

Uma quina está no lugar quando as suas três cores são as dos três centros em volta dela; como ela está girada ainda não importa. Ache uma quina assim, segure o cubo para ela ficar na frente, à direita, em cima, e faça \`U R U' L' U R' U' L\`. As outras três quinas trocam de lugar entre si; se ainda não estiverem no lugar, faça mais uma vez.

Nenhuma quina no lugar: faça o algoritmo uma vez de qualquer lado e olhe de novo.`,
  'cube3.placed.one': 'Uma no lugar',
  'cube3.placed.one.text': "A quina da frente à direita está no lugar: `U R U' L' U R' U' L` uma vez.",
  'cube3.placed.twice': 'Duas vezes',
  'cube3.placed.twice.text': 'As quinas giram no outro sentido: o algoritmo duas vezes.',
  'cube3.placed.none': 'Nenhuma no lugar',
  'cube3.placed.none.text': 'O algoritmo uma vez coloca uma quina no lugar; `y` gira o cubo inteiro para ela ficar na frente à direita; depois o algoritmo de novo.',

  'cube3.turned.title': '7. Orientar as quinas amarelas',
  'cube3.turned.text': `Objetivo: o cubo resolvido.

Segure o cubo com uma quina não resolvida na frente, à direita, em cima, e daqui em diante gire só a camada de cima, nunca o cubo inteiro. Repita \`R' D' R D\` até o amarelo dessa quina ficar em cima: duas vezes se o amarelo aponta para a direita, quatro se aponta para você. A parte de baixo parece bagunçada agora; é normal. Gire \`U\` para trazer a próxima quina não resolvida para a frente à direita e repita de novo. Quando todo o amarelo estiver em cima, a parte de baixo volta ao normal: gire \`U\` até os lados baterem.`,
  'cube3.turned.two': 'Duas quinas',
  'cube3.turned.two.text': "Amarelo à direita: `R' D' R D` duas vezes; `U`; amarelo na frente: quatro vezes; `U'` para terminar.",
  'cube3.turned.three': 'Três quinas',
  'cube3.turned.three.text': 'Cada uma duas vezes, com um `U` entre elas; `U2` no fim alinha a camada de cima.',

  'cube3.centres.title': '8. Orientar os centros',
  'cube3.centres.text': `Objetivo: cada centro na posição certa e o quebra-cabeça resolvido.

Neste quebra-cabeça dá para ver como um centro está girado, e os passos por camadas não olham isso. Mantenha o amarelo em cima.

- O centro de cima com meia volta errada: \`(R U R' U)\` cinco vezes.
- O centro de cima um quarto para um lado e o da frente um quarto para o outro: \`(M' U M U')\` cinco vezes. \`M\` é a camada do meio entre \`L\` e \`R\`.
- Um centro em outra face: gire o cubo inteiro (x, y ou z) para trazê-lo para cima ou para a frente, faça o algoritmo e volte.
- Dois centros um quarto para o mesmo lado: o segundo algoritmo acerta um e deixa o outro com meia volta errada; depois o primeiro.`,
  'cube3.centres.half': 'Cima, meia volta',
  'cube3.centres.half.text': "O centro de cima está de cabeça para baixo: `(R U R' U)` cinco vezes.",
  'cube3.centres.two': 'Cima e frente, um quarto cada',
  'cube3.centres.two.text': "O centro de cima um quarto no sentido horário e o da frente um quarto no anti-horário: `(M' U M U')` cinco vezes.",
  'cube3.centres.side': 'Frente, meia volta',
  'cube3.centres.side.text': "`x` traz o centro da frente para cima, `(R U R' U)` cinco vezes o gira e `x'` volta o cubo.",

  'cube2.intro.title': 'As peças do 2x2',
  'cube2.intro.text': `O 2x2 tem só oito quinas, de três cores cada, e nenhum centro. Nada mais diz para onde vai uma cor: quando a camada branca está pronta, é ela que guia o resto. As cores opostas são as do 3x3: branco e amarelo, verde e azul, vermelho e laranja.

O método tem três passos: a camada branca (como as quinas brancas do 3x3), depois as quinas amarelas no lugar e depois orientadas. Dois algoritmos curtos fazem tudo.`,
  'cube2.intro.corners': 'Quinas',
  'cube2.layer.title': '1. A camada branca',
  'cube2.layer.text': `Objetivo: a face branca inteira e, em cada lado, os dois adesivos de cima da mesma cor.

Deixe o branco em cima. A primeira quina branca pode ir em qualquer lugar em cima: ela é a referência. Cada quina seguinte vai onde as suas outras duas cores combinam com as vizinhas de cima. Gire \`D\` até a quina ficar embaixo do seu lugar, deixe esse lugar na frente, à direita, em cima, e repita \`R' D' R D\`: uma, três ou cinco vezes, conforme para onde o branco dela aponta.`,
  'cube2.placed.title': '2. As quinas amarelas no lugar',
  'cube2.placed.text': `Objetivo: cada quina amarela no seu lugar.

Vire o cubo: amarelo em cima. O 2x2 não tem centros, então quem diz é a camada branca embaixo: uma quina está no lugar quando as duas cores laterais dela combinam com as de baixo. Gire \`U\` até exatamente uma quina estar no lugar, deixe-a na frente, à direita, em cima, e faça \`U R U' L' U R' U' L\`, uma ou duas vezes.

Se nenhum giro de \`U\` deixa exatamente uma (duas no lugar na diagonal, ou nenhuma), faça o algoritmo uma vez e olhe de novo.`,
  'cube2.placed.none': 'Duas na diagonal',
  'cube2.placed.none.text': "Nenhum giro de cima deixa só uma: o algoritmo uma vez, `U'` para uma quina ficar no lugar na frente à direita e depois o algoritmo de novo.",
  'cube2.turned.title': '3. Orientar as quinas amarelas',
  'cube2.turned.text': `Objetivo: o cubo resolvido.

Segure o cubo com uma quina não resolvida na frente, à direita, em cima, e daqui em diante gire só a camada de cima, nunca o cubo inteiro. Repita \`R' D' R D\` até o amarelo dessa quina ficar em cima: duas vezes se o amarelo aponta para a direita, quatro se aponta para você. A parte de baixo parece bagunçada agora; é normal. Gire \`U\` para trazer a próxima quina não resolvida para a frente à direita e repita de novo. Quando todo o amarelo estiver em cima, gire \`U\` até os lados baterem.`,

  'mirror.intro.title': 'O Mirror Cube',
  'mirror.intro.text': `Todas as peças do Mirror Cube têm uma cor só: elas diferem no tamanho. Por dentro é um 3x3, então o método do 3x3 o resolve. Como lê-lo:

- Centros: as seis peças no meio das faces. Cada um tem a sua espessura e nunca sai do lugar.
- Uma aresta ou uma quina vai onde os lados dela ficam rentes aos das vizinhas, de modo que as faces fiquem planas.
- Nos passos, "branco" é a face por onde você começa (por exemplo a do centro mais fino) e "amarelo" a oposta; "coincide com o centro" quer dizer que o lado dela fica na mesma altura do centro ao lado.

Resolvido, volta a ser um cubo de faces planas. O 3D mostra cada passo no Mirror Cube.`,
  'void.intro.title': 'O Void Cube',
  'void.intro.text': `O Void Cube não tem centros: o meio de cada face é um buraco. Ele gira como um 3x3, então os passos do 3x3 o resolvem, mas são as próprias peças que dão as cores das faces: cada quina mostra quais três cores se encontram, então as quinas fixam o lugar de cada cor. Faça a camada branca pelas quinas: uma aresta branca vai entre as duas quinas brancas que têm a outra cor dela.

Ele tem uma surpresa, a paridade: os centros escondidos giram com as camadas do meio e no fim duas peças podem precisar trocar de lugar, o que nunca acontece num cubo com centros. O último passo mostra a solução.`,
  'void.parity.title': '8. A paridade do Void Cube',
  'void.parity.text': `Objetivo: uma última camada que um cubo normal pode ter.

A paridade aparece de uma de duas formas: no passo 6 exatamente duas quinas precisam trocar e o algoritmo nunca as coloca no lugar, ou tudo está resolvido menos duas arestas amarelas que precisam trocar.

Com o amarelo em cima faça \`U M' U M' U2 M' U M' U M' U' M' U' M'\` (\`M'\` gira a camada do meio como \`R\`). Ele troca as arestas amarelas da frente e da esquerda e não mexe em mais nada. Se duas quinas precisavam trocar, refaça o passo 5 (arestas amarelas): agora o passo 6 coloca as quinas.`,
  'void.parity.swap': 'Duas arestas para trocar',
  'void.parity.swap.text': 'Tudo resolvido menos as arestas amarelas da frente e da esquerda: o algoritmo de paridade as troca.',
  'super.intro.title': 'O Super Cube',
  'super.intro.text': `Um Super Cube é um 3x3 cujos centros têm uma marca (uma seta ou uma figura), então um centro pode ficar girado mesmo com a cor certa. Resolva-o com os passos do 3x3 sem mudar nada; no fim alguns centros podem ficar girados, e o último passo os acerta, de dois em dois ou com meia volta.`,
  'fisher.intro.title': 'O Fisher Cube',
  'fisher.intro.text': `O Fisher Cube é um 3x3 cortado a 45 graus: em cima e embaixo gira como sempre, mas as peças parecem diferentes.

- Os centros laterais (só giram no lugar) são as peças compridas nas quatro arestas verticais.
- Em cima e embaixo, o que parece uma quina é uma aresta do 3x3, e o que parece o meio de um lado é uma quina.

Guie-se por como as peças se movem, não pela aparência, e siga os passos do 3x3: o 3D mostra cada um no Fisher Cube. Dá para ver como os centros estão girados: o passo 8 os acerta.`,
  'ghost.intro.title': `O Ghost Cube`,
  'ghost.intro.text': `O Ghost Cube é um 3x3 de uma cor só: o cubo está girado e deslocado em relação ao 3x3 que tem dentro, então não há duas peças iguais. Resolvido, é um cubo liso.

- Com o cubo inteiro, os cortes das camadas de cima e de baixo não ficam alinhados com os da camada do meio: primeiro essas duas são giradas um pouco para que as outras possam girar. O 3D faz isso sozinho no primeiro movimento e volta a mostrar o cubo inteiro quando está resolvido.
- Não há cores: a forma de uma peça diz onde ela fica.

Guie-se por como as peças se movem, não pela aparência, e siga os passos do 3x3: o 3D mostra cada um no Ghost Cube. Dá para ver como os centros laterais estão girados: o passo 8 acerta os centros.`,
  'windmill.intro.title': `O Windmill Cube`,
  'windmill.intro.text': `O Windmill Cube é um 3x3 com os cortes girados até saírem pelas quatro arestas verticais: as camadas giram como sempre, mas as peças parecem diferentes.

- Em cima e embaixo, o triângulo é uma quina do 3x3; mostra duas cores, não três.
- As peças da camada do meio mostram uma cor só: o triângulo é uma aresta do 3x3, a de quatro lados um centro lateral (só gira no lugar).

Guie-se por como as peças se movem, não pela aparência, e siga os passos do 3x3: o 3D mostra cada um no Windmill Cube. Dá para ver como os centros estão girados: o passo 8 os acerta.`,
  'fisher4.intro.title': `O Fisher 4x4`,
  'fisher4.intro.text': `O Fisher 4x4 é um 4x4 cortado a 45 graus: cada camada gira como num 4x4, mas as peças têm outras formas.

Resolve-se como um 4x4 (centros, depois arestas, depois como um 3x3), com um passo a mais: aqui cada peça de centro tem o seu próprio lugar, que a sua forma mostra. Escolha abaixo um tipo de peça e veja os giros.`,
  'fisher4.centres.title': `Último passo: os centros no seu lugar`,
  'fisher4.centres.text': `Objetivo: cada peça de centro no seu próprio lugar, o quebra-cabeça resolvido.

Os passos anteriores colocam os centros só pela cor. Uma troca de três move três peças de centro e mais nada: \`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\`.

- Gire antes todo o quebra-cabeça (x, y ou z) ou a camada de cima, para que as peças a mover estejam entre as três que ela troca; faça a troca e depois desfaça os primeiros giros.
- Repita até cada peça de centro ficar onde a sua forma encaixa.`,
  'fisher4.centres.three': `Três centros`,
  'fisher4.centres.three.text': `\`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\` troca três peças de centro.`,
  'axis.intro.title': 'O Axis Cube',
  'axis.intro.text': `O Axis Cube é um 3x3 cortado na diagonal: muda de forma quando você gira e cada peça tem um formato próprio. Ache primeiro os centros: as peças que só giram no lugar quando você gira uma face. Uma aresta ou uma quina vai onde as cores e o formato dela continuam os das vizinhas, de modo que as faces fiquem planas.

Siga os passos do 3x3; o 3D os mostra no Axis Cube. Dá para ver como os centros estão girados: o passo 8 os acerta.`,
  'morphix.intro.title': 'O Mastermorphix',
  'morphix.intro.text': `O Mastermorphix é um 3x3 dentro de uma pirâmide de quatro cores.

- As pontas e os triângulos no meio das faces são as quinas do 3x3.
- As peças no meio de cada aresta da pirâmide são os centros: só giram no lugar.
- O resto são as arestas.

Os nomes das cores nos passos são os de um cubo: aqui guie-se pelas peças, que se movem igual a um 3x3; o 3D mostra cada passo no Mastermorphix. Um triângulo não mostra como está girado; um centro mostra, e o passo 8 acerta os centros. No 3D, cada triângulo e cada centro tem uma pequena seta escura que gira junto com ele, para você ver como está orientado. No quebra-cabeça de verdade a orientação de um triângulo não aparece, então não precisa se preocupar com ela.`,
  'octa.intro.title': 'O octaedro',
  'octa.intro.text': `Este octaedro é um 3x3 dentro de um sólido de oito faces, uma cor por face.

- Os triângulos no meio das faces são as quinas do 3x3 (uma cor cada).
- As seis pontas são os centros (quatro cores cada); só giram no lugar.
- As peças nas arestas do sólido são as arestas (duas cores).

Guie-se pelas peças, que se movem igual a um 3x3; o 3D mostra cada passo no octaedro. Dá para ver como as pontas estão giradas: o passo 8 as acerta. No 3D, cada triângulo e cada ponta tem uma pequena seta escura que gira junto com a peça. No quebra-cabeça de verdade só aparece a orientação das pontas; não precisa se preocupar com a dos triângulos.`,
  'barrel.intro.title': 'O barril',
  'barrel.intro.text': `O barril é um 3x3 com as quatro arestas verticais cortadas; cada corte tem uma cor própria. Leia-o como um 3x3 pelas seis cores principais: as cores a mais só mostram a qual aresta vertical uma peça pertence. Os centros são quadrados, então não dá para ver como estão girados, e os passos do 3x3 o resolvem por completo. O 3D mostra cada passo no barril.`,
  'pyramorphix.intro.title': 'O Pyramorphix',
  'pyramorphix.intro.text': `O Pyramorphix é um 2x2 dentro de uma pirâmide de quatro cores. As quatro pontas e as quatro peças no meio das faces são as oito quinas do 2x2. Guie-se pelas peças, que se movem igual a um 2x2, e siga os passos do 2x2; o 3D mostra cada um no Pyramorphix. No 3D, as peças no meio das faces têm uma pequena seta escura que gira junto com elas, para você ver a orientação; no quebra-cabeça de verdade ela não aparece: olhe as pontas.`,
  'mirror2.intro.title': 'O Mirror Cube 2x2',
  'mirror2.intro.text': `O Mirror Cube 2x2 é um 2x2 cujas peças diferem no tamanho, não na cor. Uma quina vai onde os lados dela ficam rentes aos das vizinhas. Nos passos, "branco" é a camada que você faz primeiro e "amarelo" a oposta. Siga os passos do 2x2: o 3D os mostra no Mirror Cube.`,
  'mirrorbig.intro.title': 'O Mirror Cube {size}',
  'mirrorbig.intro.text': `O Mirror Cube {size} é um {size} cujas peças diferem no tamanho, não na cor. Uma peça vai onde os lados dela ficam rentes aos das vizinhas. Nos passos, uma "cor" é a face à qual a peça pertence: as peças de uma mesma face têm a mesma espessura. Siga os passos do {size}: o 3D os mostra no Mirror Cube.`,
  'dodeca2.intro.title': 'O Dodecaedro 2x2',
  'dodeca2.intro.text': `O Dodecaedro 2x2 é um 2x2 dentro de um sólido de doze faces e doze cores. As oito peças são as quinas do 2x2; cada uma mostra metade de três faces. Guie-se pelas peças, que se movem igual a um 2x2, e siga os passos do 2x2; o 3D mostra cada um no Dodecaedro. Nos passos, "branco" é a camada que você faz primeiro e "amarelo" a oposta.`,

  // Cubos grandes (4x4 … 15x15, big.js). {size} 5x5, {block} 3×3, {pieces} 3, {wide} o giro largo até o meio.
  'big.method': 'Redução: centros, arestas e depois como um 3x3',

  'big.intro.title': 'As peças de um {size}',
  'big.intro.text': `Um {size} tem os mesmos três tipos de peças de um 3x3, só que em maior número. Escolha um abaixo e veja os giros: esse tipo fica colorido, o resto fica cinza.

- Centros: cada face tem um bloco de {block} peças de centro. Diferente do 3x3, elas passam de uma face para outra.
- Arestas: cada uma das 12 arestas é uma fileira de {pieces} peças de aresta. Com o cubo resolvido, todas mostram as mesmas duas cores.
- Quinas (8): três cores, igual a um 3x3.

O método se chama redução. Primeiro deixe cada centro de uma só cor, depois junte as peças de aresta em arestas inteiras. A partir daí o cubo se comporta como um 3x3 grande: você o resolve com os passos do 3x3, girando só as faces externas.

Um cubo ímpar (5x5, 7x7 …) tem em cada face uma peça do meio que diz a cor da face, como num 3x3. Um cubo par (4x4, 6x6 …) não tem, então você escolhe: as cores seguem a mesma ordem de um 3x3. Branco é oposto ao amarelo, verde ao azul, vermelho ao laranja, e com o branco em cima e o verde na frente, o vermelho fica à direita.`,

  'big.notation.title': 'Como os movimentos são escritos num cubo grande',
  'big.notation.text': `As letras do 3x3 continuam valendo: \`R\` gira a face direita um quarto de volta no sentido horário (vista da direita), \`R'\` no sentido anti-horário, \`R2\` meia volta, e o mesmo para \`L\`, \`U\`, \`D\`, \`F\` e \`B\`. Um cubo grande também tem camadas internas, contadas a partir da face:

- Um número antes da letra indica só aquela camada: \`2R\` é a segunda camada a partir da direita, \`3R\` a terceira.
- Um w (de wide, largo) indica a face junto com as camadas logo abaixo dela: \`Rw\` são as duas camadas da direita, \`3Rw\` as três camadas da direita.
- Um ' gira no sentido contrário, como em \`R'\`.

Uma camada interna gira no mesmo sentido que a sua face: com \`2R\` a frente da segunda camada sobe. Toque em cada movimento abaixo para vê-lo no {size}.`,
  'move.Rw': '`Rw`: as duas camadas da direita juntas, no sentido horário vistas da direita.',
  'move.Rwi': "`Rw'`: as duas camadas da direita juntas, no sentido anti-horário.",
  'move.2R': '`2R`: só a segunda camada a partir da direita; a face direita fica parada. A frente dela sobe, como em `R`.',
  'move.Uw': '`Uw`: as duas camadas de cima juntas, no sentido horário vistas de cima.',
  'move.2U': '`2U`: só a segunda camada a partir de cima. A frente dela vai para a esquerda, como em `U`.',
  'move.3Rw': '`3Rw`: as três camadas da direita juntas.',
  'move.3R': '`3R`: só a terceira camada a partir da direita.',

  'big.c1.title': '1. O centro branco',
  'big.c1.text': `Objetivo: o bloco de centro inteiro de uma face branco ({block} peças). Segure o cubo com essa face em cima.

Monte-o em barras. Uma barra é uma fileira de peças de centro brancas do tamanho do lado do bloco. Junte peças brancas numa coluna da face da frente: gire a frente e as camadas internas horizontais (\`2U\`, \`2D\` …), que nunca mexem na face de cima. Agora só as peças de centro importam; as outras ficam cinza.

Para encaixar uma barra: a barra fica em pé numa coluna do centro da frente, e o espaço vazio em cima é a coluna espelhada do outro lado. A camada interna sobe a barra (\`2R\`), \`U2\` a leva para cima do espaço vazio e a camada interna volta (\`2R'\`). Ao voltar, tudo o mais que a camada interna moveu volta para o lugar, então os centros de baixo e de trás não mudam.

A coluna inteira de cima é trocada, então preencha a face de cima uma coluna por vez. Num 4x4 uma barra tem duas peças; em cubos maiores ela é mais longa e a camada interna é a daquela coluna.`,
  'big.bar': 'Uma barra em pé',
  'big.bar.text': "A barra está em pé na coluna da direita do centro da frente, e o espaço vazio é a coluna da esquerda do centro de cima: `2R` sobe a barra, `U2` a leva para cima do espaço vazio, `2R'` devolve a camada interna.",
  'big.bar.turn': 'Uma barra deitada',
  'big.bar.turn.text': "A barra está deitada na fileira de cima do centro da frente: `F` a põe em pé na coluna da direita, depois `2R U2 2R'`.",
  'big.bar.inner': 'Uma barra mais para dentro',
  'big.bar.inner.text': 'A barra está em pé numa coluna mais para dentro: a camada interna dessa coluna a sobe, e o espaço vazio é a coluna espelhada na esquerda. Os movimentos são os mesmos, com essa camada interna.',

  'big.c2.title': '2. O centro amarelo',
  'big.c2.text': `Objetivo: o centro amarelo inteiro, na face oposta ao branco.

Vire o cubo: amarelo em cima, o centro branco embaixo. Monte barras amarelas na frente e encaixe-as exatamente como antes: a camada interna sobe, \`U2\`, a camada interna volta. Esses movimentos nunca mudam o centro de baixo, então o branco continua inteiro.

Junte peças amarelas na frente com \`F\` e as camadas internas horizontais (\`2U\`, \`2D\` …): elas só movem os centros laterais. Nunca busque uma peça só com uma camada interna vertical (\`2R\`, \`2L\` …) sem desfazer o giro depois: isso quebraria o centro branco.`,

  'big.sides.title': '3. O terceiro e o quarto centros',
  'big.sides.text': `Objetivo: dois centros laterais inteiros, lado a lado na ordem certa: com o branco em cima e o verde na frente, o vermelho fica à direita.

Branco em cima, amarelo embaixo. Agora as barras ficam deitadas. Faça primeiro o verde: uma barra verde na fileira de cima do centro da frente entra num lado cujo espaço vazio é a fileira de baixo, como mostram os casos. Depois segure o cubo com o verde atrás e faça o vermelho à esquerda: uma barra vermelha na fileira de cima da frente, o espaço vazio na fileira de baixo do centro da esquerda, e \`2U L2 2U'\`. A camada interna leva a barra para a esquerda, \`L2\` a desce para a fileira do espaço vazio, a camada interna volta. Os centros de cima, de baixo, de trás e da direita não mudam.

Num cubo par, confira a ordem antes de começar o vermelho: com o branco em cima e o verde atrás, o vermelho vai à esquerda.`,
  'big.row': 'Uma barra deitada na fileira de cima',
  'big.row.text': 'A barra está deitada na fileira de cima do centro da frente, e o espaço vazio é a fileira de baixo do lado para onde ela vai: a camada interna leva a barra até lá, esse lado gira meia volta, a camada interna volta.',
  'big.row.turn': 'Uma barra em pé',
  'big.row.turn.text': 'A barra está em pé na coluna da esquerda do centro da frente: `F` a deita na fileira de cima, depois como antes.',
  'big.row.inner': 'Uma barra mais para dentro',
  'big.row.inner.text': 'A barra está deitada numa fileira mais abaixo: a camada interna dessa fileira a leva, e o espaço vazio é a fileira espelhada perto de baixo.',

  'big.last.title': '4. Os dois últimos centros',
  'big.last.text': `Objetivo: os seis centros inteiros.

Segure o cubo com o branco em cima e os dois centros não terminados na frente e à direita. As barras passam da frente para o lado direito: uma barra na fileira de cima da frente, o espaço vazio na fileira de baixo do centro da direita, depois \`2U' R2 2U\`. Os centros da esquerda e de trás ficam como estão. Preencha o centro da direita barra por barra; quando ele estiver inteiro, o da frente também estará.`,

  'big.edges.title': '5. Emparelhamento das arestas',
  'big.edges.text': `Objetivo: as {pieces} peças de cada aresta juntas numa aresta inteira. Neste passo: todas as arestas das camadas de cima e de baixo; as não terminadas esperam na camada do meio.

Branco em cima. Ache duas peças de aresta com as mesmas duas cores. Coloque uma na aresta da frente à esquerda e a outra na aresta da frente à direita, em alturas diferentes, com as cores cruzadas: a cor que a da esquerda mostra na frente, a da direita mostra no lado direito. Então:

- a camada interna na altura da peça da esquerda (\`2U'\` para a metade de cima) a desliza para a aresta da direita, ao lado do seu par;
- \`R U R'\` guarda a aresta emparelhada em cima e traz uma aresta não terminada de cima para a frente à direita;
- a camada interna volta (\`2U\`), e os centros ficam inteiros de novo.

Para uma peça na metade de baixo a camada interna é \`2D\`, e a volta é \`2D'\`. Num cubo maior junte as peças à mesma aresta uma por uma; num cubo ímpar a peça do meio de uma aresta fica na sua fileira e as outras se juntam a ela. Sempre faça a volta da camada interna. Quando a camada de cima estiver cheia, vire o cubo e preencha a de baixo do mesmo jeito.`,
  'big.edges.top': 'Peça de cima',
  'big.edges.top.text': "A peça da esquerda está na metade de cima: `2U'` a junta à aresta da direita, `R U R'` guarda a aresta em cima, `2U` devolve os centros.",
  'big.edges.bottom': 'Peça de baixo',
  'big.edges.bottom.text': "A peça da esquerda está na metade de baixo: `2D` a junta, `R U R'` guarda a aresta, `2D'` devolve os centros.",
  'big.edges.inner': 'Uma peça mais para dentro',
  'big.edges.inner.text': 'A peça está mais perto do meio: a camada interna na altura dela a leva para o outro lado; o resto é igual.',

  'big.edges2.title': '6. As últimas arestas',
  'big.edges2.text': `Objetivo: todas as arestas emparelhadas.

Quando só sobram as arestas da camada do meio, \`R U R'\` não tem mais nenhuma aresta não terminada para trazer de cima. Use então os movimentos das últimas arestas: coloque duas arestas não terminadas na frente à esquerda e na frente à direita, de modo que as metades de cima delas combinem entre si e as metades de baixo também, e faça \`2D R F' U R' F 2D'\`. A camada interna move as metades de baixo, \`R F' U R' F\` troca as arestas sem desfazer as já emparelhadas, e a volta da camada interna completa as duas arestas.

Se sobrarem quatro, faça-as de duas em duas. Num cubo maior use a camada interna na altura das peças a trocar.`,
  'big.edges2odd.title': '6. As últimas arestas',
  'big.edges2odd.text': `Objetivo: todas as arestas emparelhadas.

Quando só sobram as arestas da camada do meio, \`R U R'\` não tem mais nenhuma aresta não terminada para trazer de cima. Use então os movimentos das últimas arestas: coloque duas arestas não terminadas na frente à esquerda e na frente à direita, de modo que as metades de cima delas combinem entre si e as metades de baixo também, e faça \`2D R F' U R' F 2D'\`. A camada interna move as metades de baixo, \`R F' U R' F\` troca as arestas sem desfazer as já emparelhadas, e a volta da camada interna completa as duas arestas.

Só um cubo ímpar tem mais um caso: a última aresta está com a peça do meio certa, mas as peças dos dois lados dela trocadas, como se estivesse invertida nas duas pontas. Segure-a na frente da camada de cima e faça os movimentos do caso da aresta invertida. Num 7x7 ou maior, \`Rw\` no lugar do giro largo troca só as duas peças junto às quinas, \`3Rw\` também as seguintes, e assim por diante.`,
  'big.edges2.two': 'Duas arestas misturadas',
  'big.edges2.two.text': "As arestas da frente à esquerda e da frente à direita estão com as peças uma da outra; as metades de cima combinam entre si, as de baixo também: `2D R F' U R' F 2D'`.",
  'big.edges2.inner': 'Peças mais para dentro',
  'big.edges2.inner.text': 'O mesmo, com a camada interna na altura das peças a trocar.',
  'big.edges2.flip': 'Última aresta invertida (cubo ímpar)',
  'big.edges2.flip.text': 'A aresta da frente em cima está com a peça do meio certa e as outras peças trocadas: estes movimentos as trocam de volta. Eles também bagunçam o resto da camada de cima, que você resolve depois de qualquer jeito.',

  'big.as3.title': '7. Resolva como um 3x3',
  'big.as3.text': `Objetivo: o cubo resolvido.

Cada centro é de uma só cor e cada aresta está inteira. Daqui em diante gire só as faces externas (\`R\`, \`U\`, \`F\` …, nunca uma camada interna nem um w) e o {size} se comporta como um 3x3. Resolva-o com os passos da lição do 3x3: a cruz branca, as quinas brancas, a camada do meio e depois a face amarela. Os casos aqui são dois passos do 3x3 feitos no {size}.

Um cubo par pode mostrar dois casos que um 3x3 nunca tem. Se, ao fazer a cruz amarela, uma ou três arestas amarelas estiverem viradas para cima, vá para o próximo passo (paridade OLL). Se no fim duas arestas estiverem trocadas e nada mais estiver errado, vá para o último passo (paridade PLL).`,
  'big.as3odd.title': '7. Resolva como um 3x3',
  'big.as3odd.text': `Objetivo: o cubo resolvido.

Cada centro é de uma só cor e cada aresta está inteira. Daqui em diante gire só as faces externas (\`R\`, \`U\`, \`F\` …, nunca uma camada interna nem um w) e o {size} se comporta como um 3x3. Resolva-o com os passos da lição do 3x3: a cruz branca, as quinas brancas, a camada do meio e depois a face amarela. Os casos aqui são dois passos do 3x3 feitos no {size}.

Um cubo ímpar não tem paridade aqui: as peças do meio das faces e das arestas mantêm tudo no lugar como num 3x3, então todo caso é um que você já conhece do 3x3.`,

  'big.oll.title': '8. Paridade OLL: uma aresta invertida',
  'big.oll.text': `Objetivo: um número par de arestas amarelas viradas para cima (0, 2 ou 4), como num 3x3.

Um 3x3 sempre mostra 0, 2 ou 4 arestas com o amarelo para cima. Um {size} pode mostrar uma ou três: parece que uma única aresta está invertida, o que não acontece num 3x3. Não é erro seu: o emparelhamento juntou as peças dessa aresta ao contrário, e giros externos não conseguem consertar isso.

Segure o cubo com o amarelo em cima e, na frente, uma aresta cujo amarelo não esteja virado para cima, e faça o algoritmo. Ele inverte essa aresta e também bagunça o resto da camada de cima, o que não importa: continue com a cruz amarela. Os giros largos dele pegam todas as camadas até o meio: no {size} isso é \`{wide}\`.`,
  'big.oll.three': 'Três arestas para cima',
  'big.oll.three.text': 'Três arestas amarelas estão viradas para cima, a da frente não: o algoritmo a inverte, e as quatro ficam para cima.',
  'big.oll.one': 'Uma aresta para cima',
  'big.oll.one.text': 'Só uma aresta amarela está virada para cima; segure na frente uma que não esteja. Depois do algoritmo duas ficam para cima e os passos do 3x3 continuam.',

  'big.pll.title': '9. Paridade PLL: duas arestas trocadas',
  'big.pll.text': `Objetivo: o cubo resolvido.

No fim um {size} pode ficar com só duas arestas trocadas, ou nos últimos passos as arestas ou as quinas amarelas nunca se encaixam todas, por mais que você repita os algoritmos do 3x3. Isso também é uma paridade: um 3x3 nunca consegue trocar só duas peças.

Segure o cubo com o amarelo em cima e as duas arestas trocadas na frente e atrás da camada de cima, e faça o algoritmo: ele troca essas duas arestas e não muda mais nada. Se as trocadas forem duas arestas vizinhas, faça o algoritmo uma vez mesmo assim e depois termine com os passos da última camada do 3x3. A camada interna do algoritmo são todas as camadas internas até o meio: num 4x4, só \`2R\`; no {size}, \`{wide}2 R2\` as gira (o giro largo e depois a face externa girada de volta).`,
  'big.pll.swap': 'Arestas da frente e de trás trocadas',
  'big.pll.swap.text': 'As arestas da frente em cima e de trás em cima trocaram de lugar: o algoritmo as troca de volta.',

  // The guided solve's own parts (core/lessons/guide.js, guidebig.js).
  'guide.hold': "Gire o cubo inteiro",
  'guide.hold.text': "Só muda a forma de segurar: gire o cubo inteiro como mostrado, para que o próximo passo comece do lado certo.",
  'guide.flip': "Vire o cubo de cabeça para baixo",
  'guide.flip.text': "Vire o cubo inteiro (z2): a camada pronta vai para baixo.",
  'guide.out': "Prepare a peça",
  'guide.out.text': "Estes giros levam a peça (ou a barra) até onde o próximo caso começa; não desfazem nada pronto.",
  'guide.align': "Alinhe a camada de cima",
  'guide.align.text': "Gire a face de cima até os lados combinarem com as camadas de baixo.",
  'guide.twist': "Gire o canto",
  'guide.twist.text': "`R' D' R D` de duas em duas vezes até o canto de cima da frente à direita mostrar amarelo em cima; as camadas de baixo parecem misturadas até os quatro ficarem prontos.",
  'guide.next': "Próximo canto",
  'guide.next.text': "Gire só a face de cima: o próximo canto vem para a frente à direita.",
  'guide.piece': "Troque três peças centrais",
  'guide.piece.text': "Quando não sobra nenhuma barra para mover, estes movimentos trocam três peças centrais e nada mais: uma peça chega à sua face.",
  'guide.wing': "Troque três peças de aresta",
  'guide.wing.text': "Uma troca curta (fatia, face, fatia de volta, face de volta) move três peças de aresta e nada pronto: uma peça chega à sua aresta.",
  'guide.ring': "Troque duas peças de uma aresta",
  'guide.ring.text': "A virada numa única fatia: as duas peças dessa fatia na aresta da frente em cima trocam de lugar; os centros ficam como estão.",

  'morphix4.intro.title': "Mastermorphix 4x4",
  'morphix5.intro.title': "Mastermorphix 5x5",
  'morphix4.intro.text': "O Mastermorphix 4x4 é um 4x4 dentro de uma pirâmide de quatro cores: cada camada gira como num 4x4 e as peças têm outras formas.\n\nResolve-se como um 4x4 (centros, arestas e depois como um 3x3), com um passo a mais: cada peça de centro tem o seu próprio lugar, que a forma mostra.\n\nOs nomes de cores dos passos são os de um cubo; aqui guie-se pelas peças. O 3D mostra cada passo neste quebra-cabeça.",
  'morphix5.intro.text': "O Mastermorphix 5x5 é um 5x5 dentro de uma pirâmide de quatro cores: cada camada gira como num 5x5 e as peças têm outras formas.\n\nResolve-se como um 5x5 (centros, arestas e depois como um 3x3), com um passo a mais: cada peça de centro tem o seu próprio lugar, que a forma mostra.\n\nOs nomes de cores dos passos são os de um cubo; aqui guie-se pelas peças. O 3D mostra cada passo neste quebra-cabeça.",
  'morphix5.centres.title': "Último passo: os centros no seu lugar",
  'morphix5.centres.text': "Objetivo: cada peça de centro no seu lugar e no sentido certo, o quebra-cabeça resolvido.\n\n- Veja primeiro o meio exato de cada centro: corrija o que estiver girado com os dois primeiros casos.\n- Depois coloque as peças em volta com ciclos de três. Se preciso, gire antes o quebra-cabeça inteiro (x, y, z) ou uma face, faça o ciclo e desfaça esse giro.",
  'morphix5.centres.half': "Um centro girado meia-volta",
  'morphix5.centres.half.text': "O centro de cima está girado meia-volta: `R U R' U` cinco vezes.",
  'morphix5.centres.quarter': "Dois centros girados um quarto de volta",
  'morphix5.centres.quarter.text': "Os centros de cima e da frente estão girados um quarto de volta em sentidos opostos: `4Rw R' U 4Rw' R U'` cinco vezes. `4Rw R'` gira juntas as três camadas do meio.",
  'morphix5.centres.corners': "Três centros de canto",
  'morphix5.centres.corners.text': "Três peças nos cantos do centro da frente dão a volta e nada mais se move: `2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2`.",
  'morphix5.centres.beside': "Três centros de aresta",
  'morphix5.centres.beside.text': "Três peças encostadas ao meio do centro da frente dão a volta e nada mais se move: `2U2 3R2 F 2U2 F' 3R2 F 2U2 F' 2U2`.",
};
