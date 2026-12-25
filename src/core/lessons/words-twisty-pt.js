// As lições dos outros quebra-cabeças em português (chaves: core/lessons/twisty.js; formato: core/lessons/words.js).
export default {
  // ---------- Pyraminx ----------
  'pyraminx.method': 'Método para iniciantes: pontas, centros, as arestas amarelas, as três últimas arestas',
  'pyraminx.intro.title': 'As peças do Pyraminx',
  'pyraminx.intro.text': `O Pyraminx é uma pirâmide de quatro faces: aqui verde na frente, azul à direita, vermelho à esquerda e amarelo embaixo. Escolha um tipo de peça abaixo e veja os giros: esse tipo fica com as suas cores, o resto fica cinza.

- Pontas (4): as pontinhas. Cada uma gira sozinha e nunca sai do seu canto.
- Centros (4): as peças de três cores logo abaixo de cada ponta. Também ficam no seu canto; só giram ali.
- Arestas (6): duas cores cada, entre dois cantos. São as peças que realmente andam pelo quebra-cabeça.

O plano: girar as pontas para combinarem, alinhar os centros em volta da face amarela, colocar as três arestas amarelas e depois resolver as três últimas arestas em cima.`,
  'pyraminx.intro.tips': 'Pontas',
  'pyraminx.intro.axials': 'Centros',
  'pyraminx.intro.edges': 'Arestas',
  'pyraminx.notation.title': 'Como os movimentos são escritos',
  'pyraminx.notation.text': `Segure o Pyraminx com a face amarela para baixo e uma face voltada para você. Cada canto tem uma letra: \`U\` o de cima, \`L\` o da esquerda, \`R\` o da direita, \`B\` o de trás.

- Uma letra maiúscula gira esse canto com duas camadas (a ponta e o centro com as arestas em volta deles) um terço de volta, no sentido horário olhando o canto de fora.
- Uma letra minúscula gira só a ponta: \`u\`, \`l\`, \`r\`, \`b\`.
- Um ' gira no outro sentido: \`U'\`.

Toque em cada movimento abaixo para vê-lo.`,
  'move.pyraminx.U': '`U`: o canto de cima com as suas duas camadas, no sentido horário visto de cima. As três arestas de cima andam para a direita.',
  'move.pyraminx.Ui': "`U'`: a mesma parte de cima no outro sentido. `U` e depois `U'` deixam tudo como estava.",
  'move.pyraminx.u': '`u`: só a ponta de cima, no sentido horário. Nada mais se move, então as pontas podem ser acertadas quando você quiser.',
  'move.pyraminx.L': '`L`: o canto da esquerda com as suas duas camadas, no sentido horário olhando esse canto.',
  'move.pyraminx.R': '`R`: o canto da direita com as suas duas camadas, no sentido horário olhando esse canto.',
  'move.pyraminx.B': '`B`: o canto de trás com as suas duas camadas, no sentido horário olhando-o por trás.',

  'pyraminx.tips.title': '1. As pontas',
  'pyraminx.tips.text': `Objetivo: cada ponta mostra as mesmas cores do centro logo abaixo dela.

Olhe um canto: o centro sob a ponta tem três cores. Gire a ponta (\`u\`, \`l\`, \`r\` ou \`b\`, ou os mesmos com ') até as cores dela continuarem as do centro. Uma ponta nunca precisa de mais de um giro, para um lado ou para o outro.

É o passo mais fácil e nunca se desfaz depois: os giros maiores levam a ponta e o centro juntos.`,
  'pyraminx.tips.one': 'Ponta de cima',
  'pyraminx.tips.one.text': 'A ponta de cima está desalinhada do seu centro: `u` a coloca de volta no lugar.',
  'pyraminx.tips.back': 'Ponta de trás',
  'pyraminx.tips.back.text': "A ponta de trás está errada: `b'` a gira no sentido anti-horário para combinar com o seu centro.",
  'pyraminx.tips.all': 'As quatro',
  'pyraminx.tips.all.text': "As quatro pontas estão erradas. Faça uma depois da outra: `u`, `l'`, `r` e `b`.",

  'pyraminx.centres.title': '2. Os centros em volta da face amarela',
  'pyraminx.centres.text': `Objetivo: os três centros que tocam a face amarela (esquerda, direita e trás) mostram todos o amarelo para baixo, e as outras cores deles combinam entre si.

Cada centro só pode ficar de três jeitos. Gire \`L\`, \`R\` ou \`B\` até o amarelo desse centro apontar para baixo. As pontas giram junto e continuam combinando. O canto de cima ainda não importa.

Olhe por baixo: a face amarela agora mostra um triângulo amarelo no meio de cada canto, e cada face lateral mostra a mesma cor nos seus dois centros de baixo.`,
  'pyraminx.centres.one': 'Um centro errado',
  'pyraminx.centres.one.text': 'Só o centro da esquerda está girado errado: `L` o gira, junto com a sua ponta, para o lugar.',
  'pyraminx.centres.two': 'Dois centros errados',
  'pyraminx.centres.two.text': "Os centros da direita e de trás estão errados: `R'` e depois `B`, um de cada vez.",

  'pyraminx.layer.title': '3. As arestas amarelas',
  'pyraminx.layer.text': `Objetivo: a face amarela inteira e, em cada lado, a fileira de baixo de uma só cor. Essa é a primeira camada.

Ache uma aresta com amarelo. A outra cor diz para onde ela vai: para o lado cujos centros mostram essa cor. Gire \`U\` até a aresta ficar em cima desse lado, depois veja para onde aponta o amarelo dela e use o caso. Os casos mostrados levam a aresta da frente (verde e amarelo) para o lugar; para as outras arestas, segure o quebra-cabeça com aquele lado na frente.

Uma aresta já embaixo mas errada: tire-a com um dos casos e coloque-a de novo.`,
  'pyraminx.layer.left': 'Em cima, amarelo para a esquerda',
  'pyraminx.layer.left.text': "A aresta está em cima à esquerda da frente, verde na frente, amarelo na face esquerda: `R U' R'`.",
  'pyraminx.layer.right': 'Em cima, amarelo para a direita',
  'pyraminx.layer.right.text': "A aresta está em cima à direita da frente, verde na frente, amarelo na face direita: `L' U L`.",
  'pyraminx.layer.front': 'Em cima, amarelo na frente',
  'pyraminx.layer.front.text': "A aresta está em cima à direita com o amarelo na frente: `U R U' R'`.",

  'pyraminx.last.title': '4. As três últimas arestas',
  'pyraminx.last.text': `Objetivo: o quebra-cabeça resolvido.

Só falta a parte de cima: o seu centro e as três arestas de cima. Primeiro gire \`U\` até o centro de cima combinar com as faces (o caso "Cima girado"). Depois olhe as arestas de cima das faces laterais:

- cada face mostra em cima a cor da face à sua direita: as arestas giram num sentido;
- cada face mostra a cor da face à sua esquerda: elas giram no outro sentido;
- as arestas estão no lugar mas duas estão invertidas: a inversão.

Se duas arestas estiverem invertidas e também fora do lugar, faça primeiro um dos ciclos e olhe de novo.`,
  'pyraminx.last.right': 'Ciclo, cor da direita',
  'pyraminx.last.right.text': "Cada lado mostra nas suas arestas de cima a cor da face à sua direita: `R U R' U R U R'`.",
  'pyraminx.last.left': 'Ciclo, cor da esquerda',
  'pyraminx.last.left.text': "Cada lado mostra nas suas arestas de cima a cor da face à sua esquerda: `R' U' R U' R' U' R`.",
  'pyraminx.last.flip': 'Duas arestas invertidas',
  'pyraminx.last.flip.text': "As duas arestas de cima da frente estão no lugar mas de cabeça para baixo: `R' L R L' U L' U' L`.",
  'pyraminx.last.turn': 'Cima girado',
  'pyraminx.last.turn.text': 'O centro de cima e as suas arestas estão desalinhados um terço de volta: `U` volta a parte de cima para combinar.',

  // ---------- Skewb ----------
  'skewb.method': 'Método para iniciantes: a face amarela, os centros, as quinas',
  'skewb.intro.title': 'As peças do Skewb',
  'skewb.intro.text': `O Skewb parece um cubo, mas gira em torno das quinas: cada giro move metade do quebra-cabeça, cortada na diagonal. Escolha um tipo de peça abaixo para vê-lo se mover.

- Quinas (8): três cores cada.
- Centros (6): o quadrado no meio de cada face, uma cor. Eles também se movem, diferente do 3x3.

Cores: branco em cima, amarelo embaixo, verde na frente, vermelho à direita. O plano: primeiro a face amarela (o seu centro e as quatro quinas), depois os outros cinco centros e por fim as quinas de cima.`,
  'skewb.intro.corners': 'Quinas',
  'skewb.intro.centres': 'Centros',
  'skewb.notation.title': 'Como os movimentos são escritos',
  'skewb.notation.text': `Um giro tem o nome da quina em torno da qual ele gira: \`UFR\` é a quina cima-frente-direita, \`DBL\` baixo-trás-esquerda, e assim por diante. O giro move a metade do quebra-cabeça em volta dessa quina um terço de volta, no sentido horário olhando a quina de frente. Um ' gira no outro sentido.

Outros guias dão a quatro das quinas uma só letra (R, U, L, B); aqui cada quina mantém o nome completo, então um movimento sempre diz exatamente qual quina segurar.

Toque em cada movimento abaixo para vê-lo.`,
  'move.skewb.UFR': '`UFR`: a metade em volta da quina cima-frente-direita, no sentido horário vista dessa quina. As três faces da quina passam uma para a outra.',
  'move.skewb.UFRi': "`UFR'`: a mesma metade no outro sentido. `UFR` e depois `UFR'` deixam o quebra-cabeça como estava.",
  'move.skewb.UBL': '`UBL`: a metade em volta da quina cima-trás-esquerda.',
  'move.skewb.DFR': '`DFR`: a metade em volta da quina baixo-frente-direita; ela move parte da face amarela.',

  'skewb.layer.title': '1. A face amarela',
  'skewb.layer.text': `Objetivo: a face amarela inteira (o seu centro e as quatro quinas), e as cores laterais de cada quina combinando com os centros ao lado.

Comece com o centro amarelo embaixo. Uma quina amarela vai entre os dois centros das suas outras cores. A maioria das quinas entra com um ou dois giros: leve a quina para cima do seu lugar e depois gire-a para baixo. Cuidado com as outras quinas amarelas: um giro que levanta uma delas precisa ser desfeito.

Os casos mostram a última quina (vermelho-amarelo-verde, na frente à direita embaixo).`,
  'skewb.layer.left': 'Em cima, na frente à esquerda',
  'skewb.layer.left.text': "A quina está em cima-frente-esquerda com o amarelo para a esquerda: `UFR'` a gira para baixo, no lugar.",
  'skewb.layer.back': 'Em cima, atrás à direita',
  'skewb.layer.back.text': 'A quina está em cima-trás-direita com o amarelo para trás: `UFR` a gira para baixo.',
  'skewb.layer.twisted': 'No lugar, girada',
  'skewb.layer.twisted.text': "A quina está no seu lugar, com o amarelo na frente: `UFL UFR UFL' UFR'` a deixa certa.",
  'skewb.layer.up': 'Em cima, amarelo para cima',
  'skewb.layer.up.text': "A quina está em cima-trás-direita com o amarelo em cima: `UFR' UFL UFR' UFL'`.",

  'skewb.centres.title': '2. Os centros',
  'skewb.centres.text': `Objetivo: os seis centros no lugar, com a face amarela ainda inteira.

Mantenha o amarelo embaixo. Os quatro centros laterais e o de cima podem estar misturados; as quinas não importam neste passo. A ferramenta é o sledgehammer \`UFR' UFL UFR UFL'\` e o seu espelho: dois deles, de dois lados, fazem um ciclo de três centros e deixam a face amarela como estava.

Ache três centros que giram entre si (cada um no lugar do próximo) e use um caso. Se dois pares estiverem trocados, use o último caso.`,
  'skewb.centres.right': 'Cima, frente e trás',
  'skewb.centres.right.text': "Azul em cima, branco na frente, verde atrás: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'skewb.centres.left': 'No outro sentido',
  'skewb.centres.left.text': "Azul na frente, branco atrás, verde em cima: `UFR' UFL UFR UFL' UBL' UBR UBL UBR'`.",
  'skewb.centres.pairs': 'Dois pares trocados',
  'skewb.centres.pairs.text': "Frente e trás trocados, esquerda e direita trocados: `(UBL UBR UFL' UFR')x2 UFL UFR UBR UFL UBR' UFL' UBR' UFR'`.",

  'skewb.corners.title': '3. As quinas de cima',
  'skewb.corners.text': `Objetivo: o quebra-cabeça resolvido.

Agora só faltam as quatro quinas de cima. Com a face amarela e os centros no lugar, elas sempre estão nos lugares certos; só podem estar giradas (o branco não está em cima). O sledgehammer feito duas vezes, \`(UFR' UFL UFR UFL')x2\`, gira as quatro quinas de cima e nada mais.

Veja para onde apontam os adesivos brancos das quinas de cima e escolha o caso. Se o seu não aparece, faça o primeiro caso uma vez e olhe de novo.`,
  'skewb.corners.four': 'Quatro giradas',
  'skewb.corners.four.text': "Nenhuma quina de cima mostra o branco em cima, como na imagem: `(UFR' UFL UFR UFL')x2`.",
  'skewb.corners.other': 'Quatro giradas, no outro sentido',
  'skewb.corners.other.text': "As quatro estão giradas no outro sentido: `(UFL UFR' UFL' UFR)x2`.",
  'skewb.corners.two': 'Duas giradas',
  'skewb.corners.two.text': "Só duas quinas opostas (frente à direita e trás à esquerda) estão giradas: dois sledgehammers duplos, `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",

  // ---------- Skewb Diamond ----------
  'diamond.method': 'Método para iniciantes: três quinas, as outras três e depois os triângulos livres',
  'diamond.intro.title': 'As peças do Skewb Diamond',
  'diamond.intro.text': `O Skewb Diamond é um octaedro: oito faces triangulares, cada uma da sua cor. Ele gira como um Skewb: metade do quebra-cabeça gira um terço de volta em torno do centro de uma face.

Este método gira só quatro faces: laranja (cima, frente, esquerda), vermelha (cima, trás, direita), verde (baixo, frente, direita) e amarela (baixo, trás, esquerda). Nenhum par delas partilha uma aresta.

- Quinas (6): as pontas, com quatro cores cada. Precisam ir para o seu lugar e ficar do lado certo.
- Triângulos fixos (4): os centros das quatro faces que você gira. Só giram no lugar, por isso nunca saem: mostram onde fica cada cor.
- Triângulos livres (4): os centros das outras quatro faces (branca, roxa, azul e rosa). Passeiam de face em face.

O plano: as quinas de cima, da esquerda e de trás; depois as da frente, da direita e de baixo; depois os quatro triângulos livres.`,
  'diamond.intro.corners': 'Quinas',
  'diamond.intro.fixed': 'Triângulos fixos',
  'diamond.intro.free': 'Triângulos livres',
  'diamond.notation.title': 'Como os movimentos são escritos',
  'diamond.notation.text': `Um giro tem o nome da face em torno da qual ele gira: \`UBR\` é a face vermelha cima-trás-direita, \`DFR\` a face verde baixo-frente-direita. A metade do quebra-cabeça em volta dessa face gira um terço de volta, no sentido horário olhando a face de frente. Um ' gira no outro sentido.

Esta lição gira só quatro faces: \`UFL\` (laranja), \`UBR\` (vermelha), \`DFR\` (verde) e \`DBL\` (amarela). Toque em cada movimento abaixo para vê-lo.`,
  'move.diamond.UBR': '`UBR`: a metade em volta da face vermelha (cima, trás, direita), no sentido horário vista dessa face.',
  'move.diamond.UBRi': "`UBR'`: a mesma metade no outro sentido.",
  'move.diamond.UFL': '`UFL`: a metade em volta da face laranja (cima, frente, esquerda).',
  'move.diamond.DFR': '`DFR`: a metade em volta da face verde (baixo, frente, direita).',
  'move.diamond.DBL': '`DBL`: a metade em volta da face amarela (baixo, trás, esquerda).',

  'diamond.top.title': '1. As quinas de cima, da esquerda e de trás',
  'diamond.top.text': `Objetivo: as três quinas em volta da face roxa (as pontas de cima, da esquerda e de trás) no lugar e do lado certo. Uma quina está certa quando cada uma das suas quatro cores fica na face dessa cor; os triângulos fixos mostram onde fica cada cor.

Preencha um lugar de cada vez. Segure o quebra-cabeça de modo que o lugar a preencher seja a ponta de cima: girar o quebra-cabeça inteiro em torno da face verde leva para lá a ponta da esquerda ou a de trás. Procure a quina entre as da frente, da direita e de baixo e leve-a para a ponta de baixo com \`DFR\`. Três movimentos a sobem; quais, depende de como ela está: \`UBR' DFR' UBR\` ou \`UFL DFR UFL'\`. Se chegar de cabeça para baixo, \`UBR' DBL DFR' UBR UFL'\` a vira no lugar. Se a quina de que precisa estiver num lugar de cima errado, suba antes qualquer quina de baixo para lá para tirá-la.

As quinas da frente, da direita e de baixo e os triângulos livres podem se misturar: vêm depois.`,
  'diamond.top.right': 'Vermelho no amarelo',
  'diamond.top.right.text': "A quina está na ponta de baixo, com o adesivo vermelho (a cor da face direita) na face amarela: `UBR' DFR' UBR`.",
  'diamond.top.left': 'Vermelho no verde',
  'diamond.top.left.text': "Mesmo lugar, com o adesivo vermelho na face verde: `UFL DFR UFL'`.",
  'diamond.top.turn': 'Na ponta direita',
  'diamond.top.turn.text': "A quina está na ponta direita: `DFR` a leva para a ponta de baixo, depois `UBR' DFR' UBR`.",
  'diamond.top.flip': 'De cabeça para baixo',
  'diamond.top.flip.text': "A quina está na ponta de cima, mas de cabeça para baixo: `UBR' DBL DFR' UBR UFL'`.",

  'diamond.bottom.title': '2. As quinas da frente, da direita e de baixo',
  'diamond.bottom.text': `Objetivo: as seis quinas no lugar e do lado certo.

As três quinas que faltam estão todas em volta da face verde, então \`DFR\` as move sem tocar nas outras. Gire até que estejam no lugar. Então nenhuma ou duas estão de cabeça para baixo, nunca uma. \`DFR UFL' DBL UBR DBL' UFL\` vira a quina da frente e a da direita e mantém as outras quinas: segure o quebra-cabeça de modo que as duas a virar fiquem na frente e à direita (gire-o em torno da face verde).`,
  'diamond.bottom.turn': 'Um giro',
  'diamond.bottom.turn.text': 'As três quinas giram entre si: `DFR`.',
  'diamond.bottom.back': 'No outro sentido',
  'diamond.bottom.back.text': "Giram no outro sentido: `DFR'`.",
  'diamond.bottom.twist': 'Duas de cabeça para baixo',
  'diamond.bottom.twist.text': "Todas no lugar, a quina da frente e a da direita de cabeça para baixo: `DFR UFL' DBL UBR DBL' UFL`.",

  'diamond.centres.title': '3. Os triângulos livres',
  'diamond.centres.text': `Objetivo: o quebra-cabeça resolvido.

Só faltam os quatro triângulos livres (branco, roxo, azul e rosa); as sequências abaixo não mexem em mais nada. Se um deles já estiver na sua face, segure o quebra-cabeça de modo que ele fique em cima-trás-esquerda (do lado oposto à face verde, girando sempre as mesmas quatro faces). \`(UFL UBR' UFL' UBR')x2\` gira os outros três num sentido, \`(UBR UFL UBR UFL')x2\` no outro.

Se nenhum estiver na sua face, eles estão trocados em dois pares: segure o quebra-cabeça de modo que os triângulos de cima-trás-esquerda e cima-frente-direita formem um par e use \`UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'\`.`,
  'diamond.centres.anti': 'Três giram',
  'diamond.centres.anti.text': "O roxo está certo; o branco, o azul e o rosa giram: `(UFL UBR' UFL' UBR')x2`.",
  'diamond.centres.clock': 'No outro sentido',
  'diamond.centres.clock.text': "O roxo está certo; os outros três giram no outro sentido: `(UBR UFL UBR UFL')x2`.",
  'diamond.centres.swap': 'Dois pares',
  'diamond.centres.swap.text': "Nenhum está certo: o roxo e o branco estão trocados, e o azul e o rosa também: `UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'`.",

  // ---------- Dino ----------
  'dino.method': 'Método para iniciantes: três arestas em volta de uma quina, as seis ao lado, as três últimas',
  'dino.intro.title': 'As peças do Dino Cube',
  'dino.intro.text': `O Dino Cube só tem arestas: doze peças, de duas cores cada. Um giro faz girar uma quina e as três arestas em volta dela um terço de volta. As cores são como num 3x3: branco em cima, amarelo embaixo, verde na frente, vermelho à direita.

Como não há centros, são as arestas que decidem onde fica cada cor. Uma aresta nunca pode ficar invertida no seu próprio lugar: se parece invertida, está num lugar errado.

O plano: as três arestas em volta da quina baixo-trás-esquerda, as seis arestas ao lado delas e depois as três últimas em volta da quina cima-frente-direita.`,
  'dino.intro.first': 'As três primeiras',
  'dino.intro.middle': 'As seis do meio',
  'dino.intro.last': 'As três últimas',
  'dino.notation.title': 'Como os movimentos são escritos',
  'dino.notation.text': `Um giro tem o nome da sua quina: \`UFR\` cima-frente-direita, \`DFR\` baixo-frente-direita. Ele gira as três arestas em volta dessa quina um terço de volta, no sentido horário olhando para a quina. Um ' gira no outro sentido.

Toque em cada movimento abaixo para vê-lo.`,
  'move.dino.UFR': '`UFR`: as três arestas em volta da quina cima-frente-direita giram entre si, no sentido horário vistas da quina.',
  'move.dino.UFRi': "`UFR'`: as mesmas três arestas no outro sentido.",
  'move.dino.UFL': '`UFL`: as três arestas em volta da quina cima-frente-esquerda.',
  'move.dino.UBL': '`UBL`: as três arestas em volta da quina cima-trás-esquerda.',
  'move.dino.DFR': '`DFR`: as três arestas em volta da quina baixo-frente-direita.',

  'dino.first.title': '1. Três arestas em volta de uma quina',
  'dino.first.text': `Objetivo: as três arestas em volta da quina baixo-trás-esquerda: amarelo-azul (baixo trás), amarelo-laranja (baixo esquerda) e azul-laranja (trás esquerda).

Elas entram a olho, uma a uma, com giros de quinas que não tocam nas já colocadas. Confira se o amarelo, o azul e o laranja vão em volta dessa quina na mesma ordem que num cubo resolvido; na ordem espelhada, as últimas arestas não vão encaixar.

Os casos mostram a última das três, a azul-laranja.`,
  'dino.first.back': 'Em cima atrás',
  'dino.first.back.text': "A azul-laranja está em cima atrás, com o azul para cima: `UBL'`.",
  'dino.first.left': 'Em cima à esquerda',
  'dino.first.left.text': 'Está em cima à esquerda, com o laranja para cima: `UBL`.',
  'dino.first.far': 'Na frente à esquerda',
  'dino.first.far.text': 'Está na frente à esquerda, com o laranja à esquerda: `UFL` a sobe, depois `UBL`.',

  'dino.middle.title': '2. As seis ao lado',
  'dino.middle.text': `Objetivo: as seis arestas que tocam as três primeiras: baixo frente, baixo direita, frente esquerda, cima esquerda, cima trás e trás direita.

Cada uma entra com três giros, e as três primeiras arestas nunca se mexem. Gire uma quina do lugar a preencher para que a aresta errada que está lá passe para junto de uma quina livre; gire a quina livre até a aresta certa ficar nesse lugar comum; desfaça o giro da primeira quina. Perto do fim, a quina livre é a cima-frente-direita (as suas três arestas ainda não estão resolvidas):
- cima esquerda: \`UFL\`, depois \`UFR\` ou \`UFR'\`, depois \`UFL'\`;
- baixo frente: \`DFR\`, depois \`UFR\` ou \`UFR'\`, depois \`DFR'\`.
Enquanto houver mais lugares livres, uma aresta muitas vezes entra com um só giro.

Os casos mostram a última das seis.`,
  'dino.middle.side': 'Da frente à direita',
  'dino.middle.side.text': "A laranja-branco (cima esquerda) está na frente à direita, com o laranja para você: `UFL UFR UFL'`.",
  'dino.middle.top': 'De cima à direita',
  'dino.middle.top.text': "A laranja-branco está em cima à direita, com o branco para cima: `UFL UFR' UFL'`.",
  'dino.middle.down': 'Baixo frente',
  'dino.middle.down.text': "A amarelo-verde (baixo frente) está em cima na frente, com o amarelo para cima: `DFR UFR' DFR'`.",

  'dino.last.title': '3. As três últimas',
  'dino.last.text': `Objetivo: o quebra-cabeça resolvido.

Só faltam as três arestas em volta da quina cima-frente-direita. Com todas as outras no lugar, elas estão certas ou a um giro dessa quina: \`UFR\` ou \`UFR'\`. Se não encaixarem, as três primeiras arestas foram postas na ordem espelhada (veja o passo 1).`,
  'dino.last.clock': 'Num sentido',
  'dino.last.clock.text': 'As três giram entre si: `UFR`.',
  'dino.last.anti': 'No outro sentido',
  'dino.last.anti.text': "Giram no outro sentido: `UFR'`.",

  // ---------- 2x2x3 ----------
  'tower.method': 'Método para iniciantes: a camada amarela, o meio, a camada branca',
  'tower.intro.title': 'As peças do 2x2x3',
  'tower.intro.text': `O 2x2x3 é um 2x2 com uma camada do meio a mais. Em cima e embaixo ele gira um quarto de volta; os quatro lados só meia volta, senão o quebra-cabeça mudaria de forma.

- Quinas de baixo (4) com amarelo, quinas de cima (4) com branco.
- Peças do meio (4): duas cores cada, entre as quinas de cima e as de baixo.

Como os lados só giram meia volta, o branco ou o amarelo de uma quina sempre aponta para cima ou para baixo. O plano: a camada amarela, depois o meio e depois as quinas brancas.`,
  'tower.intro.bottom': 'Camada amarela',
  'tower.intro.middle': 'Meio',
  'tower.intro.top': 'Camada branca',
  'tower.notation.title': 'Como os movimentos são escritos',
  'tower.notation.text': `Como num 3x3: \`U\` gira a face de cima um quarto de volta no sentido horário visto de cima, \`D\` a de baixo (no sentido horário visto de baixo), ' no outro sentido. Os lados só giram meia volta: \`R2\`, \`L2\`, \`F2\`, \`B2\` (meia volta da metade direita, e assim por diante).

Toque em cada movimento abaixo para vê-lo.`,
  'move.tower.U': '`U`: a camada de cima um quarto de volta, no sentido horário vista de cima.',
  'move.tower.Ui': "`U'`: a camada de cima no outro sentido.",
  'move.tower.D': '`D`: a camada de baixo um quarto de volta, no sentido horário vista de baixo.',
  'move.tower.R2': '`R2`: a metade direita inteira (cima, meio e baixo) meia volta: as quinas de cima à direita descem e as de baixo sobem.',
  'move.tower.F2': '`F2`: a metade da frente meia volta.',

  'tower.bottom.title': '1. A camada amarela',
  'tower.bottom.text': `Objetivo: as quatro quinas amarelas embaixo, cada uma entre as cores certas.

Coloque as primeiras quinas no olho com meias voltas. Para a última, leve-a para a camada de cima logo acima do seu lugar com \`U\` e use o caso: ela desce sem mexer nas outras quinas amarelas.

Os casos mostram a última quina, vermelho-amarelo-verde (frente à direita, embaixo).`,
  'tower.bottom.above': 'Logo acima',
  'tower.bottom.above.text': "A quina está logo acima do seu lugar, amarelo para cima: `R2 U R2 U' R2`.",
  'tower.bottom.back': 'Atrás',
  'tower.bottom.back.text': "Ela está em cima atrás à direita: `U` a leva para cima do seu lugar, depois `R2 U R2 U' R2`.",

  'tower.middle.title': '2. O meio',
  'tower.middle.text': `Objetivo: as quatro peças do meio no lugar, com a camada amarela ainda inteira.

Uma peça do meio vai entre os dois lados das suas cores. Dois algoritmos curtos preservam a camada amarela: um troca as duas peças do meio da direita, o outro faz um ciclo de três. Eles podem bagunçar a camada de cima; isso é o próximo passo.`,
  'tower.middle.swap': 'Duas trocadas',
  'tower.middle.swap.text': 'As duas peças do lado direito estão trocadas: `R2 U2 R2 U2 R2 U2`.',
  'tower.middle.cycle': 'Três giram',
  'tower.middle.cycle.text': "As peças da frente à direita, de trás à direita e da frente à esquerda giram entre si: `R2 D' U F2 D U'`.",

  'tower.top.title': '3. A camada branca',
  'tower.top.text': `Objetivo: o quebra-cabeça resolvido.

Gire \`U\` até pelo menos uma quina branca estar no seu lugar. Se as quatro encaixarem, pronto; senão três giram entre si. Segure o quebra-cabeça de modo que a certa fique onde a imagem a mostra e use o caso.`,
  'tower.top.turn': 'Cima girado',
  'tower.top.turn.text': 'As quinas brancas estão em ordem, mas a parte de cima está desalinhada um quarto de volta: `U`.',
  'tower.top.right': 'Trás à direita está certa',
  'tower.top.right.text': "Só a quina de trás à direita está certa; as outras giram entre si: `F2 U F2 R2 D R2 D' R2 U R2`.",
  'tower.top.left': 'Frente à esquerda está certa',
  'tower.top.left.text': "Só a quina da frente à esquerda está certa: `R2 U' F2 D R2 D' R2 U F2 R2`.",

  // ---------- Floppy ----------
  'floppy.method': 'Método para iniciantes: a fileira de trás peça a peça, a aresta da direita e depois a frente',
  'floppy.intro.title': 'As peças do Floppy Cube',
  'floppy.intro.text': `O Floppy Cube é uma camada de um 3x3: branco em cima, amarelo embaixo. Cada fileira lateral só gira meia volta, o que a vira de cabeça para baixo.

- Quinas (4): andam de um lugar para outro.
- Arestas (4): cada uma fica no seu lado; um giro só a inverte (branco para cima ou para baixo).
- A peça do meio nunca se move.

O plano: a quina de trás à esquerda, as arestas de trás e da esquerda, a quina de trás à direita, a aresta da direita e, por fim, a fileira da frente.`,
  'floppy.intro.corners': 'Quinas',
  'floppy.intro.edges': 'Arestas',
  'floppy.notation.title': 'Como os movimentos são escritos',
  'floppy.notation.text': `\`R2\` vira a fileira da direita, \`L2\` a da esquerda, \`F2\` a da frente e \`B2\` a de trás. Cada um é meia volta; não há outro giro.

Toque em cada movimento abaixo para vê-lo.`,
  'move.floppy.R2': '`R2`: a fileira da direita meia volta. As suas duas quinas trocam de lugar e viram, a sua aresta se inverte.',
  'move.floppy.L2': '`L2`: a fileira da esquerda meia volta.',
  'move.floppy.F2': '`F2`: a fileira da frente meia volta.',
  'move.floppy.B2': '`B2`: a fileira de trás meia volta.',

  'floppy.corner.title': '1. A quina de trás à esquerda',
  'floppy.corner.text': `Objetivo: a quina laranja-azul atrás à esquerda.

Ainda não há nada resolvido, então qualquer giro serve: meia volta de uma fileira troca as suas duas quinas. Quando a quina está atrás à esquerda, ela sempre mostra o branco em cima, e os seus lados laranja e azul combinam com as arestas da esquerda e de trás.`,
  'floppy.corner.left': 'Na frente à esquerda',
  'floppy.corner.left.text': 'A quina está na frente à esquerda, com o amarelo para cima: `L2`.',
  'floppy.corner.back': 'Atrás à direita',
  'floppy.corner.back.text': 'Está atrás à direita: `B2`.',
  'floppy.corner.across': 'Na frente à direita',
  'floppy.corner.across.text': 'Está na frente à direita: `F2` a leva para a frente à esquerda, depois `L2`.',

  'floppy.edges.title': '2. As arestas de trás e da esquerda',
  'floppy.edges.text': `Objetivo: as arestas de trás e da esquerda com o branco para cima, e a quina de trás à esquerda ainda no lugar.

Uma aresta nunca sai do seu lado; só pode estar invertida (amarelo para cima). Uma só meia volta a inverteria, mas também moveria a quina, por isso use três: \`L2 B2 L2\` inverte a aresta de trás, \`B2 L2 B2\` a da esquerda. A quina de trás à esquerda volta sempre; a direita e a frente podem se misturar, vêm depois.`,
  'floppy.edges.back': 'Aresta de trás',
  'floppy.edges.back.text': 'A aresta de trás mostra o amarelo: `L2 B2 L2`.',
  'floppy.edges.left': 'Aresta da esquerda',
  'floppy.edges.left.text': 'A aresta da esquerda mostra o amarelo: `B2 L2 B2`.',
  'floppy.edges.both': 'As duas',
  'floppy.edges.both.text': 'As duas mostram o amarelo: uma depois da outra, `L2 B2 L2 B2 L2 B2`.',

  'floppy.corner2.title': '3. A quina de trás à direita',
  'floppy.corner2.text': `Objetivo: também a quina vermelho-azul atrás à direita.

Agora ela está na frente à direita ou na frente à esquerda. Da frente à direita, \`R2\` a coloca; da frente à esquerda, \`F2\` a leva antes para a frente à direita, então \`F2 R2\`. Nenhum dos dois toca a quina de trás à esquerda nem as arestas de trás e da esquerda.`,
  'floppy.corner2.front': 'Na frente à direita',
  'floppy.corner2.front.text': 'A quina está na frente à direita, com o amarelo para cima: `R2`.',
  'floppy.corner2.left': 'Na frente à esquerda',
  'floppy.corner2.left.text': 'Está na frente à esquerda, com o branco para cima: `F2 R2`.',

  'floppy.right.title': '4. A aresta da direita',
  'floppy.right.text': `Objetivo: também a aresta da direita com o branco para cima.

Se ela mostra o amarelo, \`R2 F2 R2 F2 R2\` a inverte e mantém toda a fileira de trás. Só a fileira da frente muda.`,
  'floppy.right.flip': 'Aresta da direita invertida',
  'floppy.right.flip.text': 'A aresta da direita mostra o amarelo: `R2 F2 R2 F2 R2`.',

  'floppy.front.title': '5. A fileira da frente',
  'floppy.front.text': `Objetivo: o quebra-cabeça resolvido.

Só falta a fileira da frente: a sua aresta e as suas duas quinas. Elas ficam certas juntas: ou já estão, ou \`F2\` resolve as três de uma vez (a aresta se inverte e as duas quinas trocam para o seu lugar).`,
  'floppy.front.flip': 'Fileira da frente',
  'floppy.front.flip.text': 'A aresta da frente mostra o amarelo e as quinas da frente estão trocadas: `F2`.',

  // ---------- FTO ----------
  'fto.method': 'Método para iniciantes: quinas, arestas e depois centros com comutadores',
  'fto.intro.title': 'As peças do FTO',
  'fto.intro.text': `O FTO (Face-Turning Octahedron, octaedro que gira pelas faces) tem oito faces triangulares; cada face gira um terço de volta.

- Quinas (6): as pontas, quatro cores cada.
- Arestas (12): duas cores, entre duas faces.
- Centros (24): pequenos triângulos de uma cor, três em cada face.

O plano: acertar as quinas com giros simples das faces, depois fazer ciclos de arestas de três em três e depois de centros de três em três. Cada ciclo deixa todo o resto como está, então o que já está pronto continua pronto.`,
  'fto.intro.corners': 'Quinas',
  'fto.intro.edges': 'Arestas',
  'fto.intro.centres': 'Centros',
  'fto.notation.title': 'Como os movimentos são escritos',
  'fto.notation.text': `Segure o FTO com a face branca em cima e a face vermelha na frente. \`U\` é a face de cima, \`F\` a da frente, \`BR\` e \`BL\` as faces de cima atrás à direita e atrás à esquerda; \`R\`, \`L\` e \`B\` são as faces de baixo à direita, à esquerda e atrás, \`D\` a de baixo. Uma letra gira essa face um terço de volta no sentido horário olhando-a de frente; ' no outro sentido.

Toque em cada movimento abaixo para vê-lo.`,
  'move.fto.U': '`U`: a face de cima um terço de volta, no sentido horário vista de cima.',
  'move.fto.Ui': "`U'`: a face de cima no outro sentido.",
  'move.fto.F': '`F`: a face da frente, no sentido horário como você a vê.',
  'move.fto.R': '`R`: a face de baixo à direita.',
  'move.fto.BR': '`BR`: a face de cima atrás à direita.',

  'fto.corners.title': '1. As quinas',
  'fto.corners.text': `Objetivo: as seis quinas no lugar e orientadas. Arestas e centros ainda não importam.

Um giro de face faz as três quinas dessa face girarem entre si, então a maioria das quinas vai para o lugar com um ou dois giros: leve uma quina para perto do seu lugar e gire-a para dentro. Uma quina no lugar mas girada se acerta junto com outra.`,
  'fto.corners.turn': 'Cima girado',
  'fto.corners.turn.text': 'As três quinas de cima giram entre si: `U`.',
  'fto.corners.cycle': 'Três quinas',
  'fto.corners.cycle.text': "Duas quinas de cima e uma de baixo giram entre si: `U F' U'`.",
  'fto.corners.twist': 'Duas giradas',
  'fto.corners.twist.text': "Duas quinas de cima estão no lugar mas giradas: `R U R' F' U'`.",

  'fto.edges.title': '2. As arestas',
  'fto.edges.text': `Objetivo: as quinas e as doze arestas no lugar.

\`F U F U' F' U'\` faz três arestas girarem entre si e deixa todas as quinas onde estavam. Use-o várias vezes: a cada vez acerte uma aresta. Para alcançar arestas em outro lugar, gire uma face para que elas fiquem onde o algoritmo age, faça o algoritmo e volte a face.`,
  'fto.edges.right': 'Três arestas',
  'fto.edges.right.text': "Três arestas perto da parte de cima da frente giram entre si: `F U F U' F' U'`.",
  'fto.edges.left': 'No outro sentido',
  'fto.edges.left.text': "As mesmas três arestas no outro sentido: `U F U F' U' F'`.",

  'fto.centres.title': '3. Os centros',
  'fto.centres.text': `Objetivo: o quebra-cabeça resolvido.

Os centros se movem com um comutador: primeiro uma sequência curta leva um centro para onde outro giro de face pode pegá-lo, depois esse giro, depois a sequência desfeita e por fim o giro desfeito. Todas as quinas e arestas voltam; só três centros trocam de lugar.

\`U F R F' U' L U F R' F' U' L'\` é montado assim: (\`U F R F' U'\`) \`L\` (\`U F R' F' U'\`) \`L'\`.`,
  'fto.centres.right': 'Três centros',
  'fto.centres.right.text': "Três centros giram entre si: `U F R F' U' L U F R' F' U' L'`.",
  'fto.centres.left': 'No outro sentido',
  'fto.centres.left.text': "Os mesmos três centros no outro sentido: `L U F R F' U' L' U F R' F' U'`.",

  // ---------- Megaminx ----------
  'megaminx.method': 'Método para iniciantes: camada por camada, como um 3x3',
  'megaminx.intro.title': 'As peças do Megaminx',
  'megaminx.intro.text': `O Megaminx é um dodecaedro: doze faces de cinco lados, cada uma de uma cor. Ele se resolve como um 3x3, camada por camada, só que com mais peças.

- Centros (12): nunca saem do lugar; dizem a cor de cada face.
- Arestas (30): duas cores.
- Quinas (20): três cores.

Começamos com a face cinza embaixo e subimos até a face branca em cima: a estrela cinza, as quinas cinza, as camadas intermediárias e depois a face branca em quatro passos que você talvez conheça do 3x3.`,
  'megaminx.intro.centres': 'Centros',
  'megaminx.intro.edges': 'Arestas',
  'megaminx.intro.corners': 'Quinas',
  'megaminx.notation.title': 'Como os movimentos são escritos',
  'megaminx.notation.text': `Segure-o com o branco em cima e o verde na frente. \`U\` é a face de cima, \`F\` a da frente; \`R\` (vermelha) e \`L\` (roxa) são as faces de cima ao lado da frente, \`BR\` e \`BL\` as faces de cima atrás. Abaixo delas, \`DR\` (laranja) e \`DL\` (azul-claro) ficam sob as quinas de baixo da frente; \`D\` é a de baixo.

- Uma letra gira a face um quinto de volta, no sentido horário olhando-a de frente.
- ' gira no outro sentido; 2 gira dois quintos: \`U2\`, e \`U2'\` dois quintos no outro sentido.

Toque em cada movimento abaixo para vê-lo.`,
  'move.megaminx.U': '`U`: a face de cima um quinto de volta, no sentido horário vista de cima.',
  'move.megaminx.Ui': "`U'`: a face de cima um quinto no outro sentido.",
  'move.megaminx.U2': '`U2`: a face de cima dois quintos de volta.',
  'move.megaminx.R': '`R`: a face vermelha, em cima à direita da frente, no sentido horário olhando-a de frente.',
  'move.megaminx.F': '`F`: a face da frente.',
  'move.megaminx.DR': '`DR`: a face laranja, abaixo e à direita da frente.',

  'megaminx.star.title': '1. A estrela cinza',
  'megaminx.star.text': `Objetivo: as cinco arestas cinza em volta do centro cinza embaixo, cada uma com a outra cor combinando com o centro ao lado. Vista de baixo, é uma estrela.

Ache uma aresta cinza; a outra cor diz a qual face ela pertence. Leve-a para essa face e gire a face para descer a aresta, com o cinza para baixo. Os casos mostram a aresta cinza-laranja.`,
  'megaminx.star.side': 'Na face laranja',
  'megaminx.star.side.text': "A aresta está na face laranja, em cima à esquerda junto da frente, com o laranja ainda na face laranja: `DR2'` a desce.",
  'megaminx.star.between': 'Entre a frente e a direita',
  'megaminx.star.between.text': "Ela está entre a frente e a face vermelha, cinza para a frente: `F` a leva para a face laranja, depois `DR2'`.",
  'megaminx.star.top': 'Em cima',
  'megaminx.star.top.text': "Ela está em cima na frente, laranja para cima: `F2` a desce até a face laranja, depois `DR2'`.",

  'megaminx.corners.title': '2. As quinas cinza',
  'megaminx.corners.text': `Objetivo: a face cinza inteira e, em volta dela, uma fileira da cor certa em cada face de baixo.

Uma quina cinza vai entre as faces das suas duas outras cores. Leve-a para a quina logo acima do seu lugar (aqui a quina mais baixa da face da frente) e use o caso conforme para onde aponta o cinza. São os algoritmos das quinas do 3x3, com as faces de baixo como lados.`,
  'megaminx.corners.right': 'Cinza para a direita',
  'megaminx.corners.right.text': "A quina está logo acima do seu lugar com o cinza para a face laranja, à direita: `DR F DR'`.",
  'megaminx.corners.left': 'Cinza para a esquerda',
  'megaminx.corners.left.text': "O cinza aponta para a face azul-clara, à esquerda: `DL' F' DL`.",
  'megaminx.corners.front': 'Cinza para a frente',
  'megaminx.corners.front.text': "O cinza aponta para você: `DR F2 DR' F' DR F DR'`.",
  'megaminx.corners.twisted': 'No lugar, girada',
  'megaminx.corners.twisted.text': "No seu lugar, mas girada: `DR F2 DR' F2' DR F DR'`.",

  'megaminx.layers.title': '3. As camadas até em cima',
  'megaminx.layers.text': `Objetivo: tudo menos a face branca.

Suba face por face como nas primeiras camadas de um 3x3: para cada espaço, primeiro a quina, depois a aresta. Uma quina entra por cima com três movimentos; uma aresta entre duas faces com os algoritmos da camada do meio do 3x3. Os casos mostram o último espaço sob a face branca (frente à direita): a quina verde-vermelho-laranja e a aresta verde-vermelho. Para qualquer outro espaço, segure o quebra-cabeça com esse espaço na frente.`,
  'megaminx.layers.cornerRight': 'Quina, pela direita',
  'megaminx.layers.cornerRight.text': "A quina está em cima acima do seu espaço, com a cor da face de baixo dela (laranja) para a direita: `R U R'`.",
  'megaminx.layers.cornerFront': 'Quina, pela frente',
  'megaminx.layers.cornerFront.text': "Em cima, acima do seu espaço, laranja para a frente: `F' U' F`.",
  'megaminx.layers.edgeRight': 'Aresta para a direita',
  'megaminx.layers.edgeRight.text': "A aresta verde-vermelho está em cima, o verde combinando com a frente, o vermelho indo para a direita: `U R U' R' U' F' U F`.",
  'megaminx.layers.edgeLeft': 'Aresta para a esquerda',
  'megaminx.layers.edgeLeft.text': "Para o espaço da esquerda (verde-roxo): `U' L' U L U F U' F'`.",

  'megaminx.eo.title': '4. Arestas brancas para cima',
  'megaminx.eo.text': `Objetivo: em cima, as cinco arestas brancas mostram o branco para cima (uma estrela branca), em qualquer ordem.

Elas ficam erradas em pares. Ache as duas erradas e segure-as como no caso: lado a lado ou separadas. Se quatro estiverem erradas, faça um caso e olhe de novo.`,
  'megaminx.eo.next': 'Duas lado a lado',
  'megaminx.eo.next.text': "As arestas da frente e da direita não mostram branco em cima: `F U R U' R' F'`.",
  'megaminx.eo.apart': 'Duas separadas',
  'megaminx.eo.apart.text': "A aresta da frente e a de trás à direita estão erradas: `F R U R' U' F'`.",

  'megaminx.ep.title': '5. Arestas brancas no lugar',
  'megaminx.ep.text': `Objetivo: a estrela branca com cada aresta combinando com a face abaixo dela.

Gire \`U\` até duas arestas vizinhas encaixarem. Segure-as à direita e atrás à direita; as outras três giram num sentido ou no outro.`,
  'megaminx.ep.right': 'Três giram',
  'megaminx.ep.right.text': "A aresta da frente mostra a cor da face da esquerda (roxo): `R U R' U R U2' R' U`.",
  'megaminx.ep.left': 'No outro sentido',
  'megaminx.ep.left.text': "A aresta da frente mostra a cor de trás à esquerda (amarelo): `U' R U2 R' U' R U' R'`.",

  'megaminx.cp.title': '6. Quinas brancas no lugar',
  'megaminx.cp.text': `Objetivo: cada quina de cima no seu lugar, entre as três faces certas (ainda pode estar girada).

Ache as quinas que já estão nos seus lugares. Segure duas certas na frente à direita; então três giram entre si: escolha o caso pelo sentido em que giram.`,
  'megaminx.cp.right': 'Certas na frente',
  'megaminx.cp.right.text': "As duas quinas da frente à direita estão no lugar; as da esquerda e de trás giram entre si: `L' U2 R U2' L U2 R' U2'`.",
  'megaminx.cp.left': 'Certas à esquerda',
  'megaminx.cp.left.text': "As duas quinas da esquerda estão no lugar; a da direita e a de trás à direita giram entre si: `R U2' L' U2 R' U2' L U2`.",

  'megaminx.co.title': '7. Orientar as quinas brancas',
  'megaminx.co.text': `Objetivo: o quebra-cabeça resolvido.

Como num 3x3: segure uma quina girada na frente à direita e repita \`R' DR' R DR\` até o branco dela ficar em cima. O quebra-cabeça parece bagunçado enquanto isso; não se preocupe. Depois gire só \`U\` para trazer a próxima quina girada para a frente à direita e repita. No fim, gire \`U\` de volta.`,
  'megaminx.co.two': 'Duas giradas',
  'megaminx.co.two.text': "A quina da frente à direita e a que está atrás dela: `(R' DR' R DR)x2 U (R' DR' R DR)x4 U'`.",
  'megaminx.co.three': 'Três giradas',
  'megaminx.co.three.text': "Três quinas seguidas, cada uma duas vezes: `(R' DR' R DR)x2 U (R' DR' R DR)x2 U (R' DR' R DR)x2 U2'`.",

  // ---------- Kilominx ----------
  'gigaminx.method': "Três de cada vez: primeiro as peças de uma só cor, depois as arestas, depois os cantos",
  'gigaminx.intro.title': "As peças do Gigaminx",
  'gigaminx.intro.text': "O Gigaminx é um Megaminx com mais uma camada por baixo de cada face: 242 peças. Em cada face, dez peças da mesma cor rodeiam o centro; cada aresta tem três peças, uma do meio e duas asas; os cantos são como os de um Megaminx. Nesta lição as peças são colocadas três de cada vez: primeiro as de uma só cor, depois as arestas, depois os cantos.",
  'gigaminx.intro.centres': "Peças de uma só cor",
  'gigaminx.intro.edges': "Peças de aresta",
  'gigaminx.intro.corners': 'Quinas',
  'gigaminx.notation.title': 'Como os movimentos são escritos',
  'gigaminx.notation.text': "As letras do Megaminx: `U` a face de cima, `F` a da frente, `R` e `L` as faces de cima ao lado da frente, `DR` e `DL` as que ficam por baixo. Uma letra sozinha roda só a face; com um w, como `Uw`, a camada por baixo da face roda com ela. Um movimento é um quinto de volta, no sentido dos ponteiros do relógio olhando para essa face; ' no outro sentido; 2 são dois quintos.",
  'move.gigaminx.U': "`U`: só a face de cima, um quinto de volta no sentido dos ponteiros do relógio, vista de cima.",
  'move.gigaminx.Uw': "`Uw`: a face de cima com a camada por baixo.",
  'move.gigaminx.Uwi': "`Uw'`: as mesmas duas camadas no outro sentido.",
  'move.gigaminx.DRw': "`DRw`: a face laranja, abaixo e à direita da frente, com a camada por baixo.",
  'gigaminx.centres.title': "1. As peças de uma só cor",
  'gigaminx.centres.text': "Objetivo: em cada face, o centro e as dez peças à sua volta têm uma só cor. As peças da mesma cor são iguais, por isso cada uma pode ficar em qualquer lugar da sua face. Ainda não é preciso conservar mais nada.",
  'gigaminx.centres.cross': "Peças junto ao centro",
  'gigaminx.centres.cross.text': "`F Uw F' Uw'` troca entre si três das peças que tocam num centro. Também mexe noutras peças; serão colocadas mais tarde.",
  'gigaminx.centres.points': "Peças entre elas",
  'gigaminx.centres.points.text': "`F DRw F' Uw F DRw' F' Uw'` troca entre si três das peças que ficam entre elas e não mexe nas peças junto ao centro.",
  'gigaminx.edges.title': "2. As arestas",
  'gigaminx.edges.text': "Objetivo: cada aresta inteira: a peça do meio e as duas asas, no lugar certo e viradas para o lado certo. As peças de uma só cor ficam como estão.",
  'gigaminx.edges.middle': "Peças do meio",
  'gigaminx.edges.middle.text': "`F U F' U'` troca entre si as peças do meio de três arestas. Só rodam faces, por isso nenhuma peça de uma só cor sai da sua face. Asas e cantos também se mexem; serão colocados mais tarde.",
  'gigaminx.edges.wing': "Asas",
  'gigaminx.edges.wing.text': "`F DR F' Uw F DR' F' Uw'` troca três asas entre si e não mexe nas peças do meio.",
  'gigaminx.corners.title': "3. Os cantos",
  'gigaminx.corners.text': "Objetivo: o puzzle inteiro. Só faltam os cantos; trocam de lugar três de cada vez, sem que mais nada se mexa.",
  'gigaminx.corners.three': "Três cantos",
  'gigaminx.corners.three.text': "`F DR F' U F DR' F' U'` troca três cantos entre si; mais nada se mexe.",

  'kilominx.method': 'Método para iniciantes: quinas camada por camada, como um 2x2',
  'kilominx.intro.title': 'As peças do Kilominx',
  'kilominx.intro.text': `O Kilominx é um Megaminx só com quinas: vinte peças de três cores. Não há centros, então são as próprias quinas que dizem para onde vai cada cor.

Começamos com a face cinza embaixo, preenchemos as camadas acima dela e depois colocamos as quinas brancas no lugar e as orientamos, como num 2x2 ou num Megaminx.`,
  'kilominx.intro.first': 'Face cinza',
  'kilominx.intro.lower': 'Camadas de baixo',
  'kilominx.intro.top': 'Face branca',
  'kilominx.notation.title': 'Como os movimentos são escritos',
  'kilominx.notation.text': `As mesmas letras de um Megaminx: \`U\` a de cima, \`F\` a da frente, \`R\` e \`L\` as faces de cima ao lado da frente, \`DR\` e \`DL\` abaixo delas, \`D\` a de baixo. Uma letra gira a face um quinto de volta no sentido horário; ' no outro sentido; 2 dois quintos.

Toque em cada movimento abaixo para vê-lo.`,
  'move.kilominx.U': '`U`: a face de cima um quinto de volta, no sentido horário vista de cima.',
  'move.kilominx.Ui': "`U'`: a face de cima no outro sentido.",
  'move.kilominx.U2': '`U2`: dois quintos de volta.',
  'move.kilominx.R': '`R`: a face vermelha.',
  'move.kilominx.DR': '`DR`: a face laranja, abaixo do lado direito da frente.',
  'kilominx.first.title': '1. A face cinza',
  'kilominx.first.text': `Objetivo: as cinco quinas cinza embaixo, com as cores laterais combinando entre si.

Coloque a primeira quina cinza em qualquer lugar; ela define para onde vai cada cor. Depois leve cada quina seguinte para a quina logo acima do seu lugar e use um caso conforme para onde aponta o cinza.`,
  'kilominx.layers.title': '2. As camadas até em cima',
  'kilominx.layers.text': `Objetivo: todas as quinas menos as brancas.

Preencha as camadas uma por uma, cada quina por cima, como num 2x2. Os casos mostram a última quina sob a face branca, verde-vermelho-laranja (frente à direita).`,
  'kilominx.cp.title': '3. Quinas brancas no lugar',
  'kilominx.cp.text': `Objetivo: cada quina branca no seu lugar (ainda pode estar girada).

Ache duas quinas vizinhas já nos seus lugares, segure-as na frente à direita e faça o ciclo das outras três.`,
  'kilominx.co.title': '4. Orientar as quinas brancas',
  'kilominx.co.text': `Objetivo: o quebra-cabeça resolvido.

Segure uma quina girada na frente à direita e repita \`R' DR' R DR\` até o branco ficar em cima; gire só \`U\` para trazer a próxima para lá. No fim, gire \`U\` de volta.`,

  // ---------- Square-1 ----------
  'square1.method': 'Método para iniciantes: primeiro a forma de cubo, depois cores, quinas, arestas e paridade',
  'square1.intro.title': 'As peças do Square-1',
  'square1.intro.text': `O Square-1 tem uma camada de cima, uma de baixo e um meio fino. As camadas são cortadas em fatias, então girar muda a forma dele.

- Quinas (8): fatias largas (60°).
- Arestas (8): fatias estreitas (30°).
- O meio: duas metades.

O plano: primeiro recuperar a forma de cubo (a forma importa antes de qualquer cor), depois as peças brancas em cima e as amarelas embaixo, depois as quinas, as arestas e um último ajuste (paridade) se sobrarem duas arestas.`,
  'square1.intro.corners': 'Quinas',
  'square1.intro.edges': 'Arestas',
  'square1.intro.middle': 'Meio',
  'square1.notation.title': 'Como os movimentos são escritos',
  'square1.notation.text': `\`(1,0)\` gira a camada de cima um passo de 30° (a largura de uma aresta estreita), no sentido horário visto de cima. \`(0,1)\` gira a de baixo um passo, no sentido horário visto de baixo. O sinal de menos gira no outro sentido, e as duas podem girar ao mesmo tempo: \`(3,0)\` é um quarto de volta da de cima.

\`/\` vira a metade direita do quebra-cabeça (180°). Só funciona quando nenhuma peça atravessa o corte, então muitas vezes é preciso girar as camadas antes.

Toque em cada movimento abaixo para vê-lo.`,
  'move.square1.u1': '`(1,0)`: a camada de cima um passo (30°), no sentido horário vista de cima.',
  'move.square1.d1': '`(0,1)`: a camada de baixo um passo, no sentido horário vista de baixo.',
  'move.square1.u3': '`(3,0)`: a de cima um quarto de volta (três passos).',
  'move.square1.slash': '`/`: a metade direita vira; as peças de cima e de baixo à direita trocam de camada.',
  'move.square1.ud': '`(-1,0)`: a de cima um passo no outro sentido.',

  'square1.known.title': '1. Para uma forma conhecida',
  'square1.known.text': `Objetivo: uma forma a partir da qual você conhece o caminho até o cubo. As cores ainda não importam, só a forma.

Dê nome a cada camada pelas suas quinas (peças largas) e arestas (peças estreitas):
- Seis quinas: a estrela. A outra camada tem então duas quinas e oito arestas.
- Quatro quinas: quadrado (quina, aresta, quina, aresta … em toda a volta), pipa, barril (dois pares de quinas), concha (quatro quinas lado a lado), escudo, cogumelo, punho e pata.
- Cinco quinas: as suas duas arestas lado a lado (emparelhadas) ou separadas (perpendiculares, paralelas).

Duas formas são conhecidas: a estrela na camada de baixo (próximo passo), ou as duas camadas iguais como quadrado, pipa, barril ou concha (o passo seguinte a ele). Se você tem uma delas, siga em frente.

Senão, junte quinas embaixo. A \`/\` troca as metades direitas das duas camadas. Uma metade tem seis passos de largura: três quinas, ou duas quinas e duas arestas, ou uma quina e quatro arestas, ou seis arestas. Gire a de cima de modo que a sua metade direita tenha mais quinas que a metade direita de baixo, depois \`/\`: a de baixo ganha quinas. Repita até ter seis quinas embaixo. Os casos mostram três começos típicos.`,
  'square1.known.three': 'Três quinas juntas em cima',
  'square1.known.three.text': 'Cinco quinas embaixo (as suas duas arestas lado a lado) e três quinas lado a lado em cima. Gire a de cima para que as três quinas preencham a sua metade direita, e a de baixo para que as suas duas arestas fiquem na sua metade direita, depois a barra: `(-4,0) /`. A estrela está embaixo.',
  'square1.known.four': 'Quatro e quatro',
  'square1.known.four.text': 'Um escudo em cima e um punho embaixo. A primeira `/` só os reorganiza, de modo que três quinas de cima ficam lado a lado (uma pata). Depois, com essas três na metade direita de cima e só uma quina na metade direita de baixo, a segunda `/` as manda para baixo: `(4,-2) / (-4,-2) /`.',
  'square1.known.starUp': 'A estrela em cima',
  'square1.known.starUp.text': 'As seis quinas estão em cima. A `/` leva três delas para baixo, as duas camadas dão meia volta e a `/` traz as outras três: `/ (6,6) /`. (No quebra-cabeça de verdade você também pode simplesmente virá-lo.)',

  'square1.star.title': '2. Da estrela ao cubo',
  'square1.star.text': `Objetivo: a forma de cubo: as duas camadas quadradas e o meio um retângulo.

Embaixo está a estrela; em cima há duas quinas e oito arestas. Conte as arestas pelo caminho mais curto entre as duas quinas de cima: 0, 1, 2, 3 ou 4. Cada número tem a sua sequência. Gire a de cima para que as quinas fiquem como no 3D, a de baixo para que a \`/\` seja possível, e faça-a. Se o meio terminar torto, o último caso do passo seguinte o endireita.`,
  'square1.star.e0': 'Quinas lado a lado',
  'square1.star.e0.text': 'Nenhuma aresta entre as duas quinas de cima. Elas ficam juntas na frente, uma de cada lado do corte: `/ (2,4) / (1,2) / (3,3) /`.',
  'square1.star.e1': 'Uma aresta no meio',
  'square1.star.e1.text': 'Uma aresta entre elas. As duas quinas na metade direita, a aresta entre elas à direita: `/ (-2,2) / (3,4) / (-4,3) / (5,4) / (-6,3) /`.',
  'square1.star.e2': 'Duas arestas no meio',
  'square1.star.e2.text': 'Duas arestas entre elas, atrás; o corte passa entre essas duas arestas: `/ (4,2) / (1,-4) / (3,0) /`.',
  'square1.star.e3': 'Três arestas no meio',
  'square1.star.e3.text': 'Três arestas entre elas, da direita para trás; a segunda quina fica logo depois do corte: `/ (4,0) / (-5,-4) / (-2,3) / (5,4) / (-6,3) /`.',
  'square1.star.e4': 'Quatro e quatro',
  'square1.star.e4.text': 'Quatro arestas de cada lado: as duas quinas ficam frente a frente, à direita e à esquerda: `/ (-2,-2) / (0,1) / (-3,-3) /`.',

  'square1.twins.title': '3. De camadas gêmeas ao cubo',
  'square1.twins.text': `Objetivo: a forma de cubo, como no passo anterior.

Quando as duas camadas têm a mesma forma, uma \`/\` no lugar certo aproxima as duas uma forma do quadrado: conchas viram barris, barris viram pipas, pipas viram quadrados. Gire as duas camadas para que o corte as atravesse do mesmo jeito (como no 3D), depois \`/\`. Se as duas camadas forem quadrados mas o meio estiver torto, o último caso o endireita.`,
  'square1.twins.kite': 'Duas pipas',
  'square1.twins.kite.text': 'As duas camadas são pipas. Alinhe-as e faça a barra: `(1,0) /`.',
  'square1.twins.barrel': 'Dois barris',
  'square1.twins.barrel.text': 'A `/` faz duas pipas, `(-3,-3)` as alinha, a `/` faz dois quadrados: `/ (-3,-3) /`.',
  'square1.twins.scallop': 'Duas conchas',
  'square1.twins.scallop.text': 'Conchas, barris, pipas, quadrados: uma `/` para cada: `/ (-2,-1) / (-3,-3) /`.',
  'square1.twins.middle': 'Meio torto',
  'square1.twins.middle.text': 'Cima e baixo são quadrados, mas o meio não: `/ (6,0) / (6,0) /`.',

  'square1.split.title': '4.Branco em cima, amarelo embaixo',
  'square1.split.text': `Objetivo: as oito peças brancas na camada de cima e todas as amarelas na de baixo, ainda em forma de cubo.

Gire as camadas para que a metade direita tenha as peças brancas que estão embaixo e as peças amarelas que estão em cima, na mesma forma; então \`/\` as troca. Os casos mostram duas dessas trocas.`,
  'square1.split.corner': 'Uma quina e uma aresta',
  'square1.split.corner.text': 'Uma quina branca e uma aresta branca estão embaixo: `/ (0,-3) / (0,-1)`.',
  'square1.split.edges': 'Duas arestas',
  'square1.split.edges.text': 'Duas arestas brancas estão embaixo e duas amarelas em cima: `/ (1,1) / (0,-1)`.',

  'square1.corners.title': '5.As quinas',
  'square1.corners.text': `Objetivo: todas as quinas no lugar nas duas camadas (as arestas ainda podem estar erradas).

Gire uma camada até pelo menos uma quina encaixar. Então três quinas dessa camada giram entre si com um algoritmo; há uma versão para a de baixo e outra para a de cima. Ele também move algumas arestas dessa camada; elas vêm a seguir.`,
  'square1.corners.down': 'Quinas de baixo',
  'square1.corners.down.text': 'Três quinas de baixo giram entre si (a da frente à esquerda está certa): `/ (3,-3) / (0,3) / (-3,0) / (3,0) / (-3,0) /`.',
  'square1.corners.up': 'Quinas de cima',
  'square1.corners.up.text': 'Três quinas de cima giram entre si (a de trás à esquerda está certa): `/ (-3,3) / (3,0) / (0,-3) / (0,3) / (0,-3) /`.',

  'square1.edges.title': '6.As arestas',
  'square1.edges.text': `Objetivo: o quebra-cabeça resolvido.

Com as quinas prontas, as arestas trocam em pares: este algoritmo troca as arestas da frente e da direita de cima e as mesmas duas de baixo. Use-o, girando as camadas antes e depois, até cada aresta encaixar. Se só sobrarem duas arestas trocadas numa camada, é a paridade: o próximo passo.`,
  'square1.edges.swap': 'Dois pares',
  'square1.edges.swap.text': 'A da frente em cima e a da direita em cima trocadas, e o mesmo embaixo: `(0,-2) / (0,3) / (-1,-1) / (1,-2) / (0,2)`.',

  'square1.parity.title': '7.Paridade',
  'square1.parity.text': `Objetivo: o quebra-cabeça resolvido.

Às vezes só duas arestas de uma camada estão trocadas. Nenhum algoritmo curto faz só isso: é a paridade do Square-1. Segure as duas arestas na frente e atrás da camada de cima e faça o algoritmo longo abaixo, com calma; no fim todo o resto volta ao lugar.`,
  'square1.parity.two': 'Duas arestas trocadas',
  'square1.parity.two.text': 'As arestas de cima da frente e de trás estão trocadas: `/ (-3,-3) / (-1,0) / (2,2) / (-2,0) / (-2,-2) / (1,0) / (3,3) / (2,0) / (-3,-3) / (-3,0) / (1,1) / (3,0) / (-1,-1) / (4,3)`.',
  'square2.method': "Uma só troca para tudo: o meio, a camada de baixo peça a peça, depois a de cima três de cada vez",
  'square2.intro.title': "As peças do Square-2",
  'square2.intro.text': "O Square-2 é um Square-1 com as quinas cortadas ao meio: cada camada tem doze fatias da mesma largura (30°), por isso `/` nunca fica bloqueado. A forma muda na mesma pelo caminho; volta sozinha quando cada peça está no seu lugar.\n\n- Meias quinas (16): duas formam uma quina.\n- Arestas (8): entre as quinas.\n- O meio: duas metades.\n\nO plano: primeiro o meio, depois a camada amarela peça a peça, depois a camada branca três peças de cada vez.",
  'square2.intro.corners': "Meias quinas",
  'square2.intro.edges': 'Arestas',
  'square2.intro.middle': 'Meio',
  'square2.notation.title': 'Como os movimentos são escritos',
  'square2.notation.text': "Como no Square-1: `(1,0)` gira a camada de cima um passo de 30° (uma fatia), no sentido horário visto de cima; `(0,1)` gira a de baixo um passo, no sentido horário visto de baixo. O sinal de menos gira no outro sentido, e as duas podem girar ao mesmo tempo.\n\n`/` vira a metade direita do puzzle (180°). O corte passa logo à direita da aresta da frente, e neste puzzle nenhuma peça fica sobre ele.\n\nToque em cada movimento abaixo para vê-lo.",
  'move.square2.u1': '`(1,0)`: a camada de cima um passo (30°), no sentido horário vista de cima.',
  'move.square2.d1': '`(0,1)`: a camada de baixo um passo, no sentido horário vista de baixo.',
  'move.square2.slash': '`/`: a metade direita vira; as peças de cima e de baixo à direita trocam de camada.',
  'move.square2.ud': '`(-1,0)`: a de cima um passo no outro sentido.',
  'square2.middle.title': "1. O meio",
  'square2.middle.text': "Objetivo: a camada do meio como uma só peça: uma única cor à frente. A sua metade esquerda nunca se mexe. Quando a metade direita está virada, a frente do meio mostra duas cores; um `/` resolve. As peças da metade direita trocam de camada com ele; isso ainda não importa.",
  'square2.middle.over': "Metade direita virada",
  'square2.middle.over.text': "`/` volta a pô-la direita.",
  'square2.bottom.title': "2. A camada amarela",
  'square2.bottom.text': "Objetivo: a camada amarela inteira, cada peça no seu lugar; o meio mantém-se. As peças entram uma a uma. Gira a camada de baixo para que o lugar a preencher fique à frente, ao centro (onde vai a aresta da frente), e a de cima para que a peça que lá vai fique atrás, ao centro. A sequência abaixo troca as duas; depois gira a camada de baixo de volta. Uma peça amarela num lugar errado da camada de baixo sobe da mesma maneira: põe no lugar dela uma peça qualquer de cima.",
  'square2.bottom.in': "De cima atrás para baixo à frente",
  'square2.bottom.in.text': "`/ (-1,0) / (-1,0) / (1,1) / (0,-1) / (1,0) /`: a peça de trás da camada de cima e a da frente da camada de baixo trocam de lugar. Duas peças da frente da camada de cima também trocam; mais nada se mexe.",
  'square2.parity.title': "3. A ordem da camada de cima",
  'square2.parity.text': "Objetivo: uma camada de cima que o último passo consiga terminar. O último passo faz rodar três peças entre si, e por mais vezes que se repita nunca troca apenas duas. Não se vê à primeira vista se vão sobrar duas: segue para o último passo e, se no fim exatamente duas peças ficarem trocadas, volta a este. Um passo da camada de cima, `(1,0)`, muda a ordem: cada peça branca fica então um lugar ao lado, e três de cada vez voltam todas ao seu lugar.",
  'square2.parity.step': "Um passo",
  'square2.parity.step.text': "`(1,0)`: aqui toda a camada de cima está um passo ao lado, por isso o passo sozinho termina-a. Se sobrarem duas peças trocadas, dá esse mesmo passo e continua três de cada vez.",
  'square2.top.title': "4. A camada branca",
  'square2.top.text': "Objetivo: o puzzle inteiro. `/ (-1,0) / (1,1) / (0,-1) /` troca, na camada de cima, o lugar da aresta da frente com o lugar à sua direita, e também os dois lugares por baixo deles. Feita duas vezes com um passo da camada de cima no meio, a camada de baixo volta a ficar como estava e três peças de cima rodam entre si: a da frente e as duas à sua direita. Gira a camada de cima para levar três peças até lá, faz a sequência e gira a camada de cima de volta.",
  'square2.top.round': "A peça da frente, dois lugares para a direita",
  'square2.top.round.text': "`/ (-1,0) / (1,1) / (0,-1) / (1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0)`: a peça da frente vai dois lugares para a direita; as duas à sua direita passam um lugar para a esquerda cada uma.",
  'square2.top.back': "A peça da frente, um lugar para a direita",
  'square2.top.back.text': "`(1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0) / (-1,0) / (1,1) / (0,-1) /`: a peça da frente e a da sua direita passam um lugar para a direita cada uma; a terceira vem para a frente.",

  // ---------- The twelve puzzles added with the Mini Pyraminx ----------
  'minipyraminx.method': "Quatro pontas, um movimento cada",
  'minipyraminx.intro.title': "As peças do Mini Pyraminx",
  'minipyraminx.intro.text': "O Mini Pyraminx é a menor pirâmide: quatro pontas em volta de uma peça do meio que aparece em todas as faces. As cores são as do Pyraminx: verde na frente, azul à direita, vermelho à esquerda, amarelo embaixo. Cada ponta gira sozinha, então um giro nunca move outra ponta. Escolha um tipo de peça abaixo e veja os giros: esse tipo mantém as suas cores, o resto fica cinza.",
  'minipyraminx.intro.tips': "Pontas",
  'minipyraminx.intro.core': "Peça do meio",
  'minipyraminx.notation.title': "Como os movimentos são escritos",
  'minipyraminx.notation.text': "Segure-o com a face amarela para baixo e uma face voltada para você. Cada ponta tem uma letra pequena: `u` a de cima, `l` a da esquerda, `r` a da direita, `b` a de trás. Uma letra gira essa ponta um terço de volta, no sentido horário olhando a ponta; um ' gira no outro sentido.\n\nToque em cada movimento abaixo para vê-lo.",
  'move.minipyraminx.u': "`u`: a ponta de cima, no sentido horário vista de cima. Nada mais se move.",
  'move.minipyraminx.ui': "`u'`: a ponta de cima no outro sentido.",
  'move.minipyraminx.l': "`l`: a ponta da esquerda, no sentido horário olhando-a.",
  'move.minipyraminx.r': "`r`: a ponta da direita, no sentido horário olhando-a.",
  'move.minipyraminx.b': "`b`: a ponta de trás, no sentido horário olhando-a por trás.",
  'minipyraminx.tips.title': "1. As pontas",
  'minipyraminx.tips.text': "Objetivo: o quebra-cabeça inteiro. Uma ponta está certa ou está um terço de volta fora do lugar, para um lado ou para o outro, então cada uma precisa de um movimento no máximo, e a ordem não importa.",
  'minipyraminx.tips.one': "A ponta de cima",
  'minipyraminx.tips.one.text': "Só a ponta de cima está errada: `u` a gira de volta. Se estivesse errada para o outro lado, `u'` resolveria.",
  'minipyraminx.tips.back': "A ponta de trás",
  'minipyraminx.tips.back.text': "Só a ponta de trás está errada, para o outro lado: `b'`.",
  'minipyraminx.tips.all': "As quatro",
  'minipyraminx.tips.all.text': "Todas as pontas estão erradas: um movimento para cada uma, `u l' r b`.",
  'masterpyraminx.method': "Peças de canto e pontas, as arestas do meio e depois as asas, três de cada vez",
  'masterpyraminx.intro.title': "As peças do Master Pyraminx",
  'masterpyraminx.intro.text': "O Master Pyraminx é um Pyraminx de quatro camadas. Em cada canto ficam uma ponta e, sob ela, uma peça de canto; cada face tem uma peça no meio; cada aresta tem três peças: uma peça do meio entre duas asas. Cores: verde na frente, azul à direita, vermelho à esquerda, amarelo embaixo. Escolha um tipo de peça abaixo e veja os giros: esse tipo mantém as suas cores, o resto fica cinza.",
  'masterpyraminx.intro.tips': "Pontas",
  'masterpyraminx.intro.corners': "Peças de canto",
  'masterpyraminx.intro.centres': "Meios das faces",
  'masterpyraminx.intro.middles': "Arestas do meio",
  'masterpyraminx.intro.wings': "Asas",
  'masterpyraminx.notation.title': "Como os movimentos são escritos",
  'masterpyraminx.notation.text': "Os cantos têm as letras do Pyraminx: `U` o de cima, `L` o da esquerda, `R` o da direita, `B` o de trás. Uma letra minúscula, como `u`, gira só a ponta. Uma maiúscula gira duas camadas: a ponta, a peça de canto e as três asas ao lado dela. Com um w, como `Uw`, giram três camadas. Todo movimento é um terço de volta, no sentido horário olhando esse canto; um ' gira no outro sentido.\n\nToque em cada movimento abaixo para vê-lo.",
  'move.masterpyraminx.u': "`u`: só a ponta de cima.",
  'move.masterpyraminx.U': "`U`: as duas camadas de cima: a ponta, a peça de canto e três asas.",
  'move.masterpyraminx.Uw': "`Uw`: as três camadas de cima; as peças do meio de três arestas também giram.",
  'move.masterpyraminx.Uwi': "`Uw'`: as mesmas três camadas no outro sentido.",
  'move.masterpyraminx.L': "`L`: as duas camadas do canto da esquerda, no sentido horário olhando esse canto.",
  'masterpyraminx.first.title': "1. Peças de canto e pontas",
  'masterpyraminx.first.text': "Objetivo: em cada canto, a peça de canto e a sua ponta mostram as cores das faces em que estão, como dizem as peças no meio das faces. Uma peça de canto nunca sai do seu canto; só gira.",
  'masterpyraminx.first.corner': "Uma peça de canto girada",
  'masterpyraminx.first.corner.text': "A peça de canto de cima está girada em relação aos meios das faces: `U` a gira de volta, e a sua ponta com ela.",
  'masterpyraminx.first.tip': "Só uma ponta",
  'masterpyraminx.first.tip.text': "Só a ponta de cima está errada: `u`.",
  'masterpyraminx.middles.title': "2. As arestas do meio",
  'masterpyraminx.middles.text': "Objetivo: as seis peças do meio das arestas no lugar. As peças de canto e os meios das faces ficam; as asas ainda estão misturadas.",
  'masterpyraminx.middles.right': "Três giram",
  'masterpyraminx.middles.right.text': "`(Lw Uw Lw' Uw')x2` faz três peças do meio girarem, com as suas asas: a da frente à esquerda vai para a aresta de baixo à esquerda, a de baixo à esquerda para a da frente à direita, a da frente à direita para a da frente à esquerda.",
  'masterpyraminx.middles.left': "No outro sentido",
  'masterpyraminx.middles.left.text': "`(Uw Lw Uw' Lw')x2` faz as mesmas três girarem no outro sentido: da frente à esquerda para a da frente à direita, da frente à direita para a de baixo à esquerda, da de baixo à esquerda para a da frente à esquerda.",
  'masterpyraminx.wings.title': "3. As asas",
  'masterpyraminx.wings.text': "Objetivo: o quebra-cabeça inteiro. Três asas trocam de lugar de cada vez e nada mais se move.",
  'masterpyraminx.wings.right': "Três asas",
  'masterpyraminx.wings.right.text': "`L Uw L' Uw'`: a asa da aresta da frente à esquerda, ao lado do canto esquerdo, vai para a aresta da frente à direita, ao lado do canto direito; essa vai para a aresta de baixo à esquerda, ao lado do canto esquerdo; essa vem para a aresta da frente à esquerda.",
  'masterpyraminx.wings.left': "No outro sentido",
  'masterpyraminx.wings.left.text': "`Uw L Uw' L'` faz as mesmas três asas girarem no outro sentido.",
  'professorpyraminx.method': "De dentro para fora: cantos, peças de uma só cor, peças internas das arestas, arestas do meio e asas",
  'professorpyraminx.intro.title': "As peças do Professor Pyraminx",
  'professorpyraminx.intro.text': "O Professor Pyraminx tem cinco camadas. Em cada canto ficam uma ponta e uma peça de canto; cada face tem quatro peças de uma só cor, uma no meio e três em volta; cada aresta tem cinco peças: uma peça do meio, uma peça interna de cada lado dela e uma asa em cada extremidade. Cores: verde na frente, azul à direita, vermelho à esquerda, amarelo embaixo. Escolha um tipo de peça abaixo e veja os giros: esse tipo mantém as suas cores, o resto fica cinza.",
  'professorpyraminx.intro.tips': "Pontas",
  'professorpyraminx.intro.corners': "Peças de canto",
  'professorpyraminx.intro.centres': "Peças de uma só cor",
  'professorpyraminx.intro.edges': "Peças de aresta",
  'professorpyraminx.notation.title': "Como os movimentos são escritos",
  'professorpyraminx.notation.text': "As letras do Pyraminx: `U` o de cima, `L` o da esquerda, `R` o da direita, `B` o de trás. `u` gira só a ponta, `U` duas camadas, `Uw` três camadas e `4Uw` quatro camadas: tudo menos a camada de baixo. Todo movimento é um terço de volta, no sentido horário olhando esse canto; um ' gira no outro sentido.\n\nToque em cada movimento abaixo para vê-lo.",
  'move.professorpyraminx.u': "`u`: só a ponta de cima.",
  'move.professorpyraminx.U': "`U`: as duas camadas de cima.",
  'move.professorpyraminx.Uw': "`Uw`: as três camadas de cima.",
  'move.professorpyraminx.4Uw': "`4Uw`: as quatro camadas de cima; só a camada de baixo fica.",
  'move.professorpyraminx.4Uwi': "`4Uw'`: as mesmas quatro camadas no outro sentido.",
  'professorpyraminx.centres.title': "2. As peças de uma só cor",
  'professorpyraminx.centres.text': "Objetivo: em cada face, as três peças em volta do meio mostram a cor da face. Peças da mesma cor são iguais, então cada uma pode ficar em qualquer um dos três lugares da sua face. Os cantos ficam.",
  'professorpyraminx.centres.three': "Três giram",
  'professorpyraminx.centres.three.text': "`4Lw Uw 4Lw' Uw 4Lw Uw' 4Lw' Uw'` faz três delas girarem: uma da face esquerda para a de baixo, uma da de baixo para a face direita, uma da face direita para a esquerda. Peças de aresta também se movem; elas são acertadas depois.",
  'professorpyraminx.inner.title': "3. As peças internas das arestas",
  'professorpyraminx.inner.text': "Objetivo: as doze peças internas das arestas, as que ficam ao lado do meio de cada aresta, no lugar. O que já foi feito fica.",
  'professorpyraminx.inner.three': "Três giram",
  'professorpyraminx.inner.three.text': "`(4Lw Uw 4Bw Uw 4Bw' Uw' 4Lw' Uw')x2` faz três peças internas girarem, cada uma com a peça do meio e a asa ao lado dela: da aresta da frente à esquerda para a de baixo à direita, daí para a da frente à direita, daí para a da frente à esquerda.",
  'professorpyraminx.edges.title': "4. As arestas do meio e as asas",
  'professorpyraminx.edges.text': "Objetivo: o quebra-cabeça inteiro. Peças do meio e asas trocam de lugar de três em três, e nada mais se move.",
  'professorpyraminx.edges.middle': "Três peças do meio",
  'professorpyraminx.edges.middle.text': "`Lw Uw Lw' Uw'`: a peça do meio da aresta da frente à esquerda vai para a da frente à direita, essa para a de baixo à esquerda, essa para a da frente à esquerda.",
  'professorpyraminx.edges.wing': "Três asas",
  'professorpyraminx.edges.wing.text': "`4Lw U 4Lw' U'`: a asa de cima da aresta da frente à esquerda vai para o alto da aresta da frente à direita, essa para a extremidade de trás da aresta de baixo à esquerda, essa para a da frente à esquerda.",
  'ultimate.method': "O método do Skewb, depois as peças grandes que ficam viradas",
  'ultimate.intro.title': "As peças do Skewb Ultimate",
  'ultimate.intro.text': "O Skewb Ultimate é um Skewb em forma de bola com doze faces. As suas oito peças pequenas (três cores cada) são as quinas do Skewb, as suas seis peças grandes (quatro cores cada) os centros, e ele gira do mesmo jeito: cada giro move metade do quebra-cabeça. Uma peça grande encaixa no seu lugar de duas maneiras, então pode ficar virada. Escolha um tipo de peça abaixo para vê-lo se mover.",
  'ultimate.intro.small': "Peças pequenas",
  'ultimate.intro.big': "Peças grandes",
  'ultimate.notation.title': "Como os movimentos são escritos",
  'ultimate.notation.text': "Um giro tem o nome da peça pequena em torno da qual ele gira: `UFR` é a de cima-frente-direita, `DBL` a de baixo-trás-esquerda, e assim por diante. O giro move a metade do quebra-cabeça em volta dessa peça um terço de volta, no sentido horário olhando-a de frente. Um ' gira no outro sentido.\n\nToque em cada movimento abaixo para vê-lo.",
  'move.ultimate.UFR': "`UFR`: a metade em volta da peça pequena cima-frente-direita, no sentido horário vista dessa peça. A própria peça gira no seu lugar.",
  'move.ultimate.UFRi': "`UFR'`: a mesma metade no outro sentido. `UFR` e depois `UFR'` deixam o quebra-cabeça como estava.",
  'move.ultimate.UBL': "`UBL`: a metade em volta da peça pequena cima-trás-esquerda.",
  'move.ultimate.DFR': "`DFR`: a metade em volta da peça pequena baixo-frente-direita.",
  'ultimate.layer.title': "1. A parte de baixo",
  'ultimate.layer.text': "Objetivo: a peça grande de baixo e as quatro peças pequenas em volta dela, com as cores combinando.",
  'ultimate.layer.left': "Em cima, na frente à esquerda",
  'ultimate.layer.left.text': "A peça pequena está em cima-frente-esquerda: `UFR'` a gira para baixo, para o seu lugar na frente à direita.",
  'ultimate.layer.back': "Em cima, atrás à direita",
  'ultimate.layer.back.text': "A peça pequena está em cima-trás-direita: `UFR` a gira para baixo, para a frente à direita.",
  'ultimate.layer.twisted': "No lugar, girada",
  'ultimate.layer.twisted.text': "A peça pequena está no seu lugar, embaixo na frente à direita, mas girada: `UFL UFR UFL' UFR'` a deixa certa.",
  'ultimate.big.title': "2. As peças grandes",
  'ultimate.big.text': "Objetivo: toda peça grande no seu lugar. Ela ainda pode estar virada; esse é o último passo. A parte de baixo fica.",
  'ultimate.big.three': "Três giram",
  'ultimate.big.three.text': "A peça de trás vai para a frente, a da frente para cima, a de cima para trás: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'ultimate.big.pairs': "Dois pares trocados",
  'ultimate.big.pairs.text': "Trás e esquerda trocam de lugar, cima e frente trocam de lugar: `UFR UBR UFR' UFL' UBR' UFL' UBR UFL`.",
  'ultimate.small.title': "3. As peças pequenas de cima",
  'ultimate.small.text': "Objetivo: toda peça pequena girada para o lado certo. As peças grandes ficam nos seus lugares; algumas viram no caminho.",
  'ultimate.small.four': "Quatro giradas",
  'ultimate.small.four.text': "As quatro peças pequenas de cima estão giradas: `(UFR' UFL UFR UFL')x2`. As peças grandes da direita, da esquerda, de cima e da frente viram junto com elas.",
  'ultimate.small.two': "Duas giradas",
  'ultimate.small.two.text': "Só duas opostas, a da frente à direita e a de trás à esquerda, estão giradas: `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",
  'ultimate.flips.title': "4. Peças grandes viradas",
  'ultimate.flips.text': "Objetivo: o quebra-cabeça inteiro. Cada peça grande mostra quatro cores e encaixa no seu lugar de duas maneiras; as que estão erradas são viradas de duas em duas.",
  'ultimate.flips.top': "Cima e frente",
  'ultimate.flips.top.text': "A peça de cima e a da frente estão viradas: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR UFL UFR' UFL' UFR UBR UBL' UBR' UBL`.",
  'ultimate.flips.side': "Frente e direita",
  'ultimate.flips.side.text': "A peça da frente e a da direita estão viradas: `DFL' UFL DFL UFL' UFR' DFR UFR DFR' UFR' DFR UFR DFR' DFL' UFL DFL UFL'`.",
  'ultimate.flips.four': "Quatro de uma vez",
  'ultimate.flips.four.text': "As peças da direita, da esquerda, de cima e da frente estão todas viradas: `(UFR' UFL UFR UFL')x6`.",
  'dino4.method': "Uma cor de cada vez: verde, azul, depois amarelo e vermelho",
  'dino4.intro.title': "As peças do Dino de quatro cores",
  'dino4.intro.text': "Este Dino tem quatro cores em vez de seis. Cada uma das suas doze arestas mostra uma cor nos dois lados, três arestas de cada cor, e ele está resolvido quando as três arestas em volta de uma quina têm a mesma cor: aqui vermelho em volta da quina cima-frente-direita, azul em volta da cima-trás-esquerda, amarelo em volta da baixo-frente-esquerda e verde em volta da baixo-trás-direita. Arestas de uma cor são iguais, então qualquer uma das três pode ficar em qualquer lugar da sua cor. Escolha uma cor abaixo e veja os giros.",
  'dino4.intro.green': "Verde",
  'dino4.intro.blue': "Azul",
  'dino4.intro.yellow': "Amarelo",
  'dino4.intro.red': "Vermelho",
  'dino4.first.title': "1. Verde",
  'dino4.first.text': "Objetivo: as três arestas verdes juntas em volta de uma quina, aqui a baixo-trás-direita.",
  'dino4.first.top': "Em cima atrás",
  'dino4.first.top.text': "Uma aresta verde está em cima atrás: `UBR` a gira para baixo, até atrás à direita.",
  'dino4.first.front': "Embaixo na frente",
  'dino4.first.front.text': "Uma aresta verde está embaixo na frente: `DFR'` a leva de volta para embaixo à direita.",
  'dino4.second.title': "2. Azul",
  'dino4.second.text': "Objetivo: as três arestas azuis em volta da quina cima-trás-esquerda, com o verde ainda inteiro. `UBL` gira os três lugares azuis entre si, então uma aresta livre sempre pode ser levada para cima à esquerda ou para cima atrás.",
  'dino4.second.left': "De cima à direita",
  'dino4.second.left.text': "Uma aresta azul em cima à direita vai para cima à esquerda: `UFL UFR' UFL'`. A aresta de cima à esquerda vai para a frente à direita, a da frente à direita para cima à direita; nenhuma aresta verde se move.",
  'dino4.second.back': "De cima na frente",
  'dino4.second.back.text': "Uma aresta azul em cima na frente vai para cima atrás: `UBR' UFR UBR`. A aresta de cima atrás vai para a frente à direita, a da frente à direita para cima na frente.",
  'dino4.last.title': "3. Amarelo e vermelho",
  'dino4.last.text': "Objetivo: o quebra-cabeça inteiro. Sobram seis arestas, três amarelas e três vermelhas. Quando o amarelo está inteiro em volta da quina baixo-frente-esquerda, o vermelho também está. `DFL` gira os três lugares amarelos entre si.",
  'dino4.last.left': "Da frente à direita",
  'dino4.last.left.text': "Uma aresta amarela na frente à direita vai para a frente à esquerda: `UFL' UFR UFL`. A aresta da frente à esquerda vai para cima à direita, a de cima à direita para a frente à direita.",
  'dino4.last.down': "De cima na frente",
  'dino4.last.down.text': "Uma aresta amarela em cima na frente vai para embaixo na frente: `DFR UFR' DFR'`. A aresta de embaixo na frente vai para cima à direita, a de cima à direita para cima na frente.",
  'redi.method': "Primeiro as quinas, depois as arestas de três em três",
  'redi.intro.title': "As peças do Redi Cube",
  'redi.intro.text': "O Redi Cube gira em torno das quinas como um Dino, mas as suas quinas também são peças: oito quinas (três cores) e doze arestas (duas cores). Um giro faz uma quina girar no seu lugar e leva as três arestas em volta dela um terço de volta. Uma quina nunca sai do seu lugar. As cores são como num 3x3: branco em cima, amarelo embaixo, verde na frente, vermelho à direita. Escolha um tipo de peça abaixo para vê-lo se mover.",
  'redi.intro.corners': "Quinas",
  'redi.intro.edges': "Arestas",
  'redi.corners.title': "1. As quinas",
  'redi.corners.text': "Objetivo: toda quina girada de modo que as suas cores fiquem nas faces certas. Uma quina nunca sai do seu lugar, então um giro dela mesma a acerta; as arestas em volta dela são arrumadas no passo seguinte.",
  'redi.corners.clock': "Girada no sentido horário",
  'redi.corners.clock.text': "A quina cima-frente-direita está girada no sentido horário: `UFR'` a gira de volta.",
  'redi.corners.anti': "Girada no outro sentido",
  'redi.corners.anti.text': "A quina cima-frente-direita está girada no sentido anti-horário: `UFR` a gira de volta.",
  'redi.edges.title': "2. As arestas",
  'redi.edges.text': "Objetivo: o quebra-cabeça inteiro. Três arestas giram de cada vez; as quinas giram no caminho e voltam.",
  'redi.edges.right': "Três giram",
  'redi.edges.right.text': "A aresta de cima na frente vai para trás à direita, a de trás à direita para cima à direita, a de cima à direita para cima na frente: `UBR UFR UBR' UFR'`.",
  'redi.edges.left': "No outro sentido",
  'redi.edges.left.text': "A aresta de cima na frente vai para cima à direita, a de cima à direita para trás à direita, a de trás à direita para cima na frente: `UFR UBR UFR' UBR'`.",
  'ivy.method': "Primeiro as quinas, depois as folhas de três em três",
  'ivy.intro.title': "As peças do Ivy Cube",
  'ivy.intro.text': "O Ivy Cube gira só em torno de quatro das suas quinas. Tem dez peças: as quatro quinas que giram (três cores) e uma folha em cada face (uma cor, seis ao todo); as pontas das folhas se encontram nas quatro quinas que não giram. Um giro faz uma quina girar no seu lugar e leva as três folhas em volta dela um terço de volta. Uma quina nunca sai do seu lugar. As cores são como num 3x3: branco em cima, amarelo embaixo, verde na frente, vermelho à direita. Escolha um tipo de peça abaixo para vê-lo se mover.",
  'ivy.intro.corners': "Quinas",
  'ivy.intro.leaves': "Folhas",
  'ivy.notation.title': "Como os movimentos são escritos",
  'ivy.notation.text': "Um giro tem o nome da sua quina: `UFR` cima-frente-direita, `DBR` baixo-trás-direita, `UBL` cima-trás-esquerda, `DFL` baixo-frente-esquerda. Ele gira essa quina e as três folhas em volta dela um terço de volta, no sentido horário olhando para a quina. Um ' gira no outro sentido.\n\nToque em cada movimento abaixo para vê-lo.",
  'move.ivy.UFR': "`UFR`: a quina cima-frente-direita e as três folhas em volta dela giram, no sentido horário vistas da quina.",
  'move.ivy.UFRi': "`UFR'`: a mesma quina e as mesmas folhas no outro sentido.",
  'move.ivy.UBL': "`UBL`: a quina cima-trás-esquerda e as suas três folhas.",
  'move.ivy.DFL': "`DFL`: a quina baixo-frente-esquerda e as suas três folhas.",
  'move.ivy.DBR': "`DBR`: a quina baixo-trás-direita e as suas três folhas.",
  'ivy.corners.title': "1. As quinas",
  'ivy.corners.text': "Objetivo: toda quina girada de modo que as suas cores fiquem nas faces certas. Uma quina nunca sai do seu lugar, então um giro dela mesma a acerta; as folhas são arrumadas no passo seguinte.",
  'ivy.corners.clock': "Girada no sentido horário",
  'ivy.corners.clock.text': "A quina cima-frente-direita está girada no sentido horário: `UFR'` a gira de volta.",
  'ivy.corners.anti': "Girada no outro sentido",
  'ivy.corners.anti.text': "A quina cima-frente-direita está girada no sentido anti-horário: `UFR` a gira de volta.",
  'ivy.leaves.title': "2. As folhas",
  'ivy.leaves.text': "Objetivo: o quebra-cabeça inteiro. Três folhas trocam de lugar de cada vez; as quinas giram no caminho e voltam.",
  'ivy.leaves.right': "Três giram",
  'ivy.leaves.right.text': "A folha de cima vai para trás, a de trás para a frente, a da frente para cima: `UFR UBL UFR' UBL'`.",
  'ivy.leaves.left': "No outro sentido",
  'ivy.leaves.left.text': "A folha de cima vai para a frente, a da frente para trás, a de trás para cima: `UBL UFR UBL' UFR'`.",
  'domino.method': "Primeiro as quinas, depois as arestas",
  'domino.intro.title': "As peças do 2x3x3",
  'domino.intro.text': "O 2x3x3 é um 3x3 sem a camada do meio: uma parte de cima branca e uma de baixo amarela, cada uma com um centro, quatro arestas e quatro quinas. A de cima e a de baixo giram em quartos de volta; os quatro lados só em meias voltas, senão o quebra-cabeça mudaria de forma. Assim nenhuma peça fica girada ou invertida: ela só precisa chegar ao seu lugar. Escolha um tipo de peça abaixo para vê-lo se mover.",
  'domino.intro.corners': "Quinas",
  'domino.intro.edges': "Arestas",
  'domino.notation.title': "Como os movimentos são escritos",
  'domino.notation.text': "`U` gira a camada de cima um quarto de volta, no sentido horário visto de cima; `D` a de baixo, no sentido horário visto de baixo; um ' gira no outro sentido, um 2 faz meia volta. Os quatro lados só giram em meias voltas: `R2`, `L2`, `F2`, `B2`.\n\nToque em cada movimento abaixo para vê-lo.",
  'move.domino.R2': "`R2`: o lado direito meia volta: as suas peças de cima descem e as de baixo sobem.",
  'domino.corners.title': "1. As quinas",
  'domino.corners.text': "Objetivo: as oito quinas no lugar: as brancas em cima, as amarelas embaixo, com as cores laterais combinando. As arestas vêm depois.",
  'domino.corners.down': "Um lado de cabeça para baixo",
  'domino.corners.down.text': "As quinas da direita estão na camada errada, amarelas em cima e brancas embaixo: `R2`.",
  'domino.corners.turn': "Uma camada girada",
  'domino.corners.turn.text': "A camada de cima está um quarto de volta fora do lugar: `U` a gira de volta.",
  'domino.corners.three': "Três giram",
  'domino.corners.three.text': "Três quinas giram e nada mais se move: a de cima atrás à esquerda vai para embaixo atrás à direita, a de embaixo atrás à direita para cima atrás à direita, a de cima atrás à direita para cima atrás à esquerda: `R2 U F2 U' R2 U R2 U F2 U' R2 U'`.",
  'domino.edges.title': "2. As arestas",
  'domino.edges.text': "Objetivo: o quebra-cabeça inteiro. As quinas ficam.",
  'domino.edges.three': "Três giram",
  'domino.edges.three.text': "Três arestas giram e nada mais se move: a de cima atrás vai para cima à direita, a de cima à direita para embaixo na frente, a de embaixo na frente para cima atrás: `(R2 U F2 U F2 U' R2 U')x2`.",
  'domino.edges.swap': "Duas trocam de lugar",
  'domino.edges.swap.text': "As arestas de cima na frente e de cima atrás trocam de lugar: `U2 R2 U2 R2 U2 R2`.",
  'cuboid334.method': "Do meio para fora: arestas verticais, centros laterais, quinas, arestas de cima e de baixo",
  'cuboid334.intro.title': "As peças do 3x3x4",
  'cuboid334.intro.text': "O 3x3x4 é um 3x3 com quatro camadas de altura. As camadas de cima e de baixo são as de um 3x3. As duas camadas do meio têm oito arestas verticais, nas quatro quinas verticais do quebra-cabeça, e oito centros laterais, dois em cada lado. As camadas giram em quartos de volta; os quatro lados só em meias voltas. Escolha um tipo de peça abaixo para vê-lo se mover.",
  'cuboid334.intro.inner': "Arestas verticais",
  'cuboid334.intro.centres': "Centros",
  'cuboid334.intro.corners': "Quinas",
  'cuboid334.intro.outer': "Arestas de cima e de baixo",
  'cuboid334.notation.title': "Como os movimentos são escritos",
  'cuboid334.notation.text': "`U` gira a camada de cima e `D` a de baixo um quarto de volta; com um w, como `Uw`, a camada ao lado dela gira também. Então `Uw U'` gira sozinha uma camada do meio. Um ' gira no outro sentido, um 2 faz meia volta. Os quatro lados só giram em meias voltas: `R2`, `L2`, `F2`, `B2`.\n\nToque em cada movimento abaixo para vê-lo.",
  'move.cuboid334.Uw': "`Uw`: as duas camadas de cima juntas, um quarto de volta no sentido horário visto de cima.",
  'move.cuboid334.Uwi': "`Uw'`: as mesmas duas camadas no outro sentido.",
  'cuboid334.inner.title': "1. As arestas verticais",
  'cuboid334.inner.text': "Objetivo: as oito arestas verticais das duas camadas do meio no lugar. Ainda não é preciso conservar mais nada.",
  'cuboid334.inner.layer': "Uma camada do meio girada",
  'cuboid334.inner.layer.text': "A camada do meio de cima está um quarto de volta fora do lugar: `Uw U'` a gira sozinha.",
  'cuboid334.inner.half': "Um lado ao contrário",
  'cuboid334.inner.half.text': "As quatro arestas verticais da direita estão ao contrário, as da frente atrás e as de trás na frente: `R2`.",
  'cuboid334.inner.three': "Três giram",
  'cuboid334.inner.three.text': "Três arestas verticais giram: a de cima atrás à esquerda vai para a de baixo atrás à direita, essa para a de cima atrás à direita, essa para a de cima atrás à esquerda: `R2 Uw F2 Uw' R2 Uw R2 Uw F2 Uw' R2 Uw'`. Três quinas também se movem; elas são acertadas depois.",
  'cuboid334.centres.title': "2. Os centros laterais",
  'cuboid334.centres.text': "Objetivo: cada lado mostra a sua cor nos seus dois centros. As arestas verticais ficam. Gire o quebra-cabeça inteiro de modo que os dois centros a trocar fiquem na camada do meio de cima, um na frente e um atrás.",
  'cuboid334.centres.swap': "Frente e trás trocados",
  'cuboid334.centres.swap.text': "Os centros de cima da frente e de trás trocam de lugar: `Uw2 R2 Uw2 R2 Uw2 R2`. Duas arestas de cima trocam de lugar com eles; elas são acertadas depois.",
  'cuboid334.corners.title': "3. As quinas",
  'cuboid334.corners.text': "Objetivo: as oito quinas no lugar. As duas camadas do meio ficam como estão.",
  'cuboid334.outer.title': "4. As arestas de cima e de baixo",
  'cuboid334.outer.text': "Objetivo: o quebra-cabeça inteiro. As quinas e as camadas do meio ficam.",
  'cuboid334.outer.swap': "Duas trocam de lugar",
  'cuboid334.outer.swap.text': "As arestas de cima à direita e de baixo à direita trocam de lugar: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid344.method': "Peças de uma só cor, a fatia do meio, as quinas, as outras arestas",
  'cuboid344.intro.title': "As peças do 3x4x4",
  'cuboid344.intro.text': "O 3x4x4 tem três camadas de largura e quatro de altura e de profundidade. As faces da direita e da esquerda são 4x4 e giram em quartos de volta; os outros quatro lados só giram em meias voltas. As suas peças: dezesseis peças de uma só cor dentro das faces, as quatro arestas da fatia do meio entre a direita e a esquerda, oito quinas e dezesseis outras arestas. Escolha um tipo de peça abaixo para vê-lo se mover.",
  'cuboid344.intro.centres': "Peças de uma só cor",
  'cuboid344.intro.slice': "Arestas da fatia",
  'cuboid344.intro.corners': "Quinas",
  'cuboid344.intro.edges': "Outras arestas",
  'cuboid344.notation.title': "Como os movimentos são escritos",
  'cuboid344.notation.text': "`R` e `L` giram a face da direita e a da esquerda um quarto de volta, no sentido horário olhando a face; um ' gira no outro sentido. Os outros lados só giram em meias voltas: `U2`, `D2`, `F2`, `B2`. Com um w, como `Uw2`, a camada sob a face gira junto.\n\nToque em cada movimento abaixo para vê-lo.",
  'move.cuboid344.R': "`R`: a face da direita um quarto de volta, no sentido horário vista da direita.",
  'move.cuboid344.Ri': "`R'`: a face da direita no outro sentido.",
  'move.cuboid344.U2': "`U2`: a camada de cima meia volta.",
  'move.cuboid344.Uw2': "`Uw2`: as duas camadas de cima juntas meia volta.",
  'cuboid344.centres.title': "1. As peças de uma só cor",
  'cuboid344.centres.text': "Objetivo: as peças dentro de cada face mostram a cor da face: quatro na direita e na esquerda, duas em cada um dos outros lados. Ainda não é preciso conservar mais nada.",
  'cuboid344.centres.outer': "Frente e trás",
  'cuboid344.centres.outer.text': "A peça de cima dentro da frente vai para trás, e uma peça de trás vem para a frente: `U2 F2 Uw2 F2 U2 Uw2`. Outras peças também se movem; elas são acertadas depois.",
  'cuboid344.centres.side': "Direita e esquerda",
  'cuboid344.centres.side.text': "Uma peça dentro da face da direita, a de cima atrás, vai para a face da esquerda, e uma da face da esquerda toma o seu lugar: `U2 R Uw2 L' Uw2 L Uw2 R' U2 Uw2`. Outras peças também se movem; elas são acertadas depois.",
  'cuboid344.slice.title': "2. A fatia do meio",
  'cuboid344.slice.text': "Objetivo: as quatro arestas da fatia do meio, entre as faces da direita e da esquerda, no lugar. Elas só trocam de lugar entre si.",
  'cuboid344.slice.three': "Três giram",
  'cuboid344.slice.three.text': "Três arestas da fatia giram e nada mais se move: a de cima atrás vai para embaixo na frente, a de embaixo na frente para cima na frente, a de cima na frente para cima atrás: `R2 F2 R2 U2 R2 F2 R2 U2`.",
  'cuboid344.corners.title': "3. As quinas",
  'cuboid344.corners.text': "Objetivo: as oito quinas no lugar. As peças de uma só cor e a fatia ficam.",
  'cuboid344.corners.turn': "Uma face girada",
  'cuboid344.corners.turn.text': "A face da direita está um quarto de volta fora do lugar: `R` a gira de volta.",
  'cuboid344.corners.three': "Três giram",
  'cuboid344.corners.three.text': "Três quinas giram e nada mais se move: a de cima atrás à direita vai para cima na frente à esquerda, a de cima na frente à esquerda para embaixo na frente à esquerda, a de embaixo na frente à esquerda para cima atrás à direita: `R D2 R' U2 R D2 R' U2`.",
  'cuboid344.edges.title': "4. As outras arestas",
  'cuboid344.edges.text': "Objetivo: o quebra-cabeça inteiro. Tudo o que foi feito até aqui fica.",
  'cuboid344.edges.three': "Três giram",
  'cuboid344.edges.three.text': "Três arestas giram e nada mais se move: a de cima atrás à esquerda vai para cima à esquerda, na metade da frente; essa vai para o lugar de cima na frente à direita; essa para atrás à esquerda: `R U2 R' U2 Uw2 R U2 R' U2 Uw2`.",
  'cuboid344.edges.four': "Cima e baixo trocados",
  'cuboid344.edges.four.text': "As duas arestas de cima à direita trocam de lugar com as duas de baixo à direita: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid355.method': "Peças de uma só cor, a fatia do meio, as quinas, as outras arestas",
  'cuboid355.intro.title': "As peças do 3x5x5",
  'cuboid355.intro.text': "O 3x5x5 tem três camadas de largura e cinco de altura e de profundidade. As faces da direita e da esquerda são 5x5 e giram em quartos de volta; os outros quatro lados giram em meias voltas (um quarto de volta deforma o cubo). As suas peças: trinta peças de uma só cor dentro das faces (a do centro exato de cada face nunca sai do lugar), as quatro arestas da fatia do meio entre a direita e a esquerda, oito quinas e vinte e quatro outras arestas. Escolha um tipo de peça abaixo para vê-lo se mover.",
  'cuboid355.intro.centres': "Peças de uma só cor",
  'cuboid355.intro.slice': "Arestas da fatia",
  'cuboid355.intro.corners': "Quinas",
  'cuboid355.intro.edges': "Outras arestas",
  'cuboid355.notation.title': "Como os movimentos são escritos",
  'cuboid355.notation.text': "`R` e `L` giram a face da direita e a da esquerda um quarto de volta, no sentido horário olhando a face; um ' gira no outro sentido. Os outros lados giram aqui em meias voltas: `U2`, `D2`, `F2`, `B2`; um quarto de volta como `U` deforma o cubo e não é usado nesta lição. Com um w, como `Uw2`, a camada sob a face gira junto.\n\nToque em cada movimento abaixo para vê-lo.",
  'move.cuboid355.R': "`R`: a face da direita um quarto de volta, no sentido horário vista da direita.",
  'move.cuboid355.Ri': "`R'`: a face da direita no outro sentido.",
  'move.cuboid355.U2': "`U2`: a camada de cima meia volta.",
  'move.cuboid355.Uw2': "`Uw2`: as duas camadas de cima juntas meia volta.",
  'cuboid355.centres.title': "1. As peças de uma só cor",
  'cuboid355.centres.text': "Objetivo: as peças dentro de cada face mostram a cor da face: nove na direita e na esquerda, três em cada um dos outros lados. Ainda não é preciso conservar mais nada.",
  'cuboid355.centres.beside': "Ao lado do centro",
  'cuboid355.centres.beside.text': "Na face da direita, a peça logo atrás do centro vai para o lugar logo à frente dele, a da frente vai para a face da esquerda, e uma peça da face da esquerda vem para a direita: `Uw2 R2 Uw2 Fw2 Uw2 R2 Uw2 Fw2`. Outras peças também se movem; elas são acertadas depois.",
  'cuboid355.slice.title': "2. A fatia do meio",
  'cuboid355.slice.text': "Objetivo: as quatro arestas da fatia do meio, entre as faces da direita e da esquerda, no lugar. Elas só trocam de lugar entre si.",
  'cuboid355.slice.two': "Duas trocadas",
  'cuboid355.slice.two.text': "As duas arestas de cima da fatia trocaram de lugar: `U2` as gira de volta. O interior das faces mantém as cores.",
  'cuboid355.corners.title': "3. As quinas",
  'cuboid355.corners.text': "Objetivo: as oito quinas no lugar. As peças de uma só cor e a fatia ficam.",
  'cuboid355.edges.title': "4. As outras arestas",
  'cuboid355.edges.text': "Objetivo: o quebra-cabeça inteiro. Tudo o que foi feito até aqui fica.",
  'cuboid355.edges.middle': "Três do meio",
  'cuboid355.edges.middle.text': "Três arestas a meia altura giram e nada mais se move: a de trás à direita vai para a frente à direita, essa para a frente à esquerda, essa para trás à direita: `Uw2 R2 Uw2 F2 Uw2 R2 Uw2 F2`.",
  'cuboid355.edges.swap': "Cima e baixo trocados",
  'cuboid355.edges.swap.text': "As três arestas de cima à direita trocam de lugar com as três de baixo à direita, e a meia altura a da frente à direita troca com a da frente à esquerda: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`. Se, de três em três, sempre sobram só duas arestas para trocar, faça isto uma vez e continue de três em três.",
  'crystal.method': "As quinas como num Kilominx, depois as arestas de três em três",
  'crystal.intro.title': "As peças do Pyraminx Crystal",
  'crystal.intro.text': "O Pyraminx Crystal tem doze faces como um Megaminx, mas sem centros: vinte quinas (três cores) e trinta arestas (duas cores), e os seus giros cortam mais fundo. As quinas sozinhas são um Kilominx e se resolvem do mesmo jeito; depois as arestas giram de três em três. Escolha um tipo de peça abaixo para vê-lo se mover.",
  'crystal.intro.corners': "Quinas",
  'crystal.intro.edges': "Arestas",
  'crystal.co.title': "4. Quinas brancas giradas",
  'crystal.co.text': "Objetivo: as vinte quinas certas. As arestas ainda estão misturadas.",
  'crystal.edges.title': "5. As arestas",
  'crystal.edges.text': "Objetivo: o quebra-cabeça inteiro. Três arestas giram de cada vez e nenhuma quina se move.",
  'crystal.edges.right': "Três giram",
  'crystal.edges.right.text': "`DR U DR' U'`: a aresta entre a frente e a face vermelha vai para entre a face vermelha e a que fica atrás dela (`BR`); essa vai para entre a frente e a face azul-clara (`DL`); essa vem para entre a frente e a face vermelha.",
  'crystal.edges.left': "No outro sentido",
  'crystal.edges.left.text': "`U DR U' DR'` faz as mesmas três arestas girarem no outro sentido.",
  'teraminx.method': "Três peças de cada vez: as peças de uma só cor, depois as arestas, depois as quinas",
  'teraminx.intro.title': "As peças do Teraminx",
  'teraminx.intro.text': "O Teraminx é um Megaminx com mais duas camadas sob cada face. Em cada face, trinta peças da mesma cor ficam em volta do centro em dois anéis; cada aresta tem cinco peças: uma peça do meio, uma peça interna de cada lado dela e uma peça externa em cada extremidade; as quinas são como as de um Megaminx. Como no Gigaminx, as peças são acertadas de três em três: primeiro as de uma só cor, depois as arestas, depois as quinas.",
  'teraminx.intro.centres': "Peças de uma só cor",
  'teraminx.intro.edges': "Peças de aresta",
  'teraminx.intro.corners': "Quinas",
  'teraminx.notation.title': "Como os movimentos são escritos",
  'teraminx.notation.text': "As letras do Megaminx: `U` a de cima, `F` a da frente, `R` e `L` as faces de cima ao lado da frente, `DR` e `DL` as que ficam abaixo delas. Uma letra sozinha gira só a face; com um w, como `Uw`, a camada sob a face gira junto; `3Uw` gira a face e as duas camadas sob ela. Um movimento é um quinto de volta, no sentido horário visto dessa face; ' no outro sentido; 2 dois quintos.",
  'move.teraminx.U': "`U`: só a face de cima, um quinto de volta no sentido horário visto de cima.",
  'move.teraminx.Uw': "`Uw`: a face de cima junto com a camada sob ela.",
  'move.teraminx.3Uw': "`3Uw`: a face de cima junto com as duas camadas sob ela.",
  'move.teraminx.3Uwi': "`3Uw'`: as mesmas três camadas no outro sentido.",
  'teraminx.centres.title': "1. As peças de uma só cor",
  'teraminx.centres.text': "Objetivo: em cada face, o centro e as trinta peças em volta dele mostram uma só cor. Peças da mesma cor e do mesmo tipo são iguais, então cada uma pode ficar em qualquer lugar desse tipo da sua face. Trabalhe do centro para fora, na ordem dos casos abaixo: cada sequência só desarruma tipos que vêm depois dela.",
  'teraminx.centres.cross': "Tocando o centro",
  'teraminx.centres.cross.text': "`F 3Uw F' 3Uw'` faz três das peças que tocam um centro girarem.",
  'teraminx.centres.points': "Entre elas",
  'teraminx.centres.points.text': "`F 3DRw F' 3Uw F 3DRw' F' 3Uw'` faz três das outras peças do anel interno girarem, as que ficam nos cantos do centro.",
  'teraminx.centres.outerCross': "Anel externo, meio de um lado",
  'teraminx.centres.outerCross.text': "`F Uw F' Uw'` faz três das peças do anel externo que ficam no meio de um lado girarem.",
  'teraminx.centres.between': "Anel externo, ao lado do meio",
  'teraminx.centres.between.text': "`F 3DRw F' Uw F 3DRw' F' Uw'` faz três das peças do anel externo que ficam ao lado do meio de um lado girarem.",
  'teraminx.centres.betweenOther': "Do outro lado do meio",
  'teraminx.centres.betweenOther.text': "`F DRw F' 3Uw F DRw' F' 3Uw'` faz o mesmo com as peças do outro lado do meio.",
  'teraminx.centres.outerPoints': "Anel externo, cantos",
  'teraminx.centres.outerPoints.text': "`F DRw F' Uw F DRw' F' Uw'` faz três das peças de canto do anel externo girarem.",
  'teraminx.edges.title': "2. As arestas",
  'teraminx.edges.text': "Objetivo: cada aresta inteira: as suas cinco peças no lugar certo e viradas para o lado certo. As peças de uma só cor ficam como estão.",
  'teraminx.edges.middle': "Peças do meio",
  'teraminx.edges.middle.text': "`F U F' U'` faz três peças do meio de arestas girarem.",
  'teraminx.edges.inner': "Peças internas",
  'teraminx.edges.inner.text': "`F DR F' 3Uw F DR' F' 3Uw'` faz três das peças ao lado do meio girarem.",
  'teraminx.edges.outer': "Peças externas",
  'teraminx.edges.outer.text': "`F DR F' Uw F DR' F' Uw'` faz três das peças ao lado das quinas girarem.",
  'square0.method': "De volta a um cubo, o meio, depois a camada amarela e a branca",
  'square0.intro.title': "As peças do Square-0",
  'square0.intro.text': "O Square-0 é o mais simples dos quebra-cabeças Square: cada camada tem quatro blocos de quina, e o meio são duas metades. A de cima e a de baixo giram em quartos de volta, e `/` vira a metade direita do quebra-cabeça. Os blocos não são simétricos, então um bloco que cai na outra camada fica espelhado ali, e a forma de cubo se perde até cada bloco voltar à sua camada. Escolha um tipo de peça abaixo para vê-lo se mover.",
  'square0.intro.blocks': "Blocos de quina",
  'square0.intro.middle': "Meio",
  'square0.notation.title': "Como os movimentos são escritos",
  'square0.notation.text': "`U` gira a camada de cima um quarto de volta, no sentido horário visto de cima; `D` a de baixo, no sentido horário visto de baixo; um ' gira no outro sentido, um 2 faz meia volta. `/` vira a metade direita do quebra-cabeça: dois blocos de cima e dois de baixo trocam de camada, e a metade direita do meio vira junto com eles.\n\nToque em cada movimento abaixo para vê-lo.",
  'move.square0.U': "`U`: a camada de cima um quarto de volta, no sentido horário vista de cima.",
  'move.square0.Ui': "`U'`: a camada de cima no outro sentido.",
  'move.square0.D': "`D`: a camada de baixo um quarto de volta, no sentido horário vista de baixo.",
  'move.square0.slash': "`/`: a metade direita vira; os blocos de cima e de baixo da direita trocam de camada.",
  'square0.split.title': "1. De volta a um cubo",
  'square0.split.text': "Objetivo: cada bloco na sua camada, os brancos em cima e os amarelos embaixo; o quebra-cabeça é um cubo de novo.",
  'square0.split.two': "Dois e dois",
  'square0.split.two.text': "Os dois blocos da direita de cada camada estão na camada errada: `/` os vira de volta.",
  'square0.split.one': "Um e um",
  'square0.split.one.text': "Um bloco branco está embaixo, na frente à direita, e um bloco amarelo em cima, na frente à esquerda: `/ U' /`. A primeira `/` deixa dois blocos de cada cor na camada errada, `U'` leva os dois amarelos de cima para a direita, e a segunda `/` manda os quatro para casa.",
  'square0.middle.title': "2. O meio",
  'square0.middle.text': "Objetivo: o meio inteiro, com a sua metade direita para o lado certo. As camadas mantêm a forma.",
  'square0.middle.flip': "Metade virada",
  'square0.middle.flip.text': "A metade direita do meio está de cabeça para baixo: `/ U2 / U2 / U2` a vira e nada mais se move.",
  'square0.bottom.title': "3. A camada amarela",
  'square0.bottom.text': "Objetivo: os quatro blocos amarelos no lugar, com as cores laterais combinando com o meio.",
  'square0.bottom.turn': "A camada girada",
  'square0.bottom.turn.text': "A camada amarela está um quarto de volta fora do lugar: `D` a gira de volta.",
  'square0.bottom.three': "Três giram",
  'square0.bottom.three.text': "Três blocos amarelos giram e nada mais se move: o da frente à direita vai para a frente à esquerda, o da frente à esquerda para trás à esquerda, o de trás à esquerda para a frente à direita: `/ D U' / D / D' / U / D' /`.",
  'square0.top.title': "4. A camada branca",
  'square0.top.text': "Objetivo: o quebra-cabeça inteiro.",
  'square0.top.turn': "A camada girada",
  'square0.top.turn.text': "A camada branca está um quarto de volta fora do lugar: `U` a gira de volta.",
  'square0.top.right': "Três giram",
  'square0.top.right.text': "Três blocos brancos giram e nada mais se move: o de trás à direita vai para trás à esquerda, o de trás à esquerda para a frente à esquerda, o da frente à esquerda para trás à direita: `/ U D' / U / U' / D / U' /`.",
  'square0.top.left': "Outros três",
  'square0.top.left.text': "O da frente à direita vai para trás à esquerda, o de trás à esquerda para trás à direita, o de trás à direita para a frente à direita: `/ U D' / U' / D / D' / D /`.",

  // ---------- Fadi (Mosaic) cube ----------
  'fadi.method': "Primeiro as quinas, depois os meios das arestas, depois as asas, de três em três",
  'fadi.intro.title': "As peças do Fadi Cube",
  'fadi.intro.text': "O Fadi Cube (também chamado Mosaic Cube) parece um 4x4, mas gira em torno das quinas, em duas profundidades. Tem oito quinas (três cores), doze meios (duas cores; os quadrados apoiados numa ponta no meio de cada aresta) e vinte e quatro asas (duas cores; os triângulos pequenos ao lado das quinas). Um giro raso faz uma quina girar no seu lugar e leva as suas três asas em ciclo; um giro fundo leva também os três meios em volta dela e as três asas além deles. Uma quina nunca sai do seu lugar. As cores são como num 3x3: branco em cima, amarelo embaixo, verde na frente, vermelho à direita. Escolha um tipo de peça abaixo para vê-lo se mover.",
  'fadi.intro.corners': "Quinas",
  'fadi.intro.middles': "Meios",
  'fadi.intro.wings': "Asas",
  'fadi.notation.title': "Como os movimentos são escritos",
  'fadi.notation.text': "Um giro leva o nome da sua quina: `UFR` cima-frente-direita. O nome sozinho é o giro raso: a quina e as suas três asas, um terço de volta, no sentido horário olhando para a quina. Um w depois do nome faz o giro fundo: `UFRw` leva também os três meios em volta da quina e as três asas além deles. Um ' gira no outro sentido.\n\nToque em cada movimento abaixo para vê-lo.",
  'move.fadi.UFR': "`UFR`: a quina cima-frente-direita gira no seu lugar com as suas três asas, no sentido horário vista da quina.",
  'move.fadi.UFRi': "`UFR'`: a mesma quina e as mesmas asas no outro sentido.",
  'move.fadi.UFRw': "`UFRw`: o giro fundo: a quina, as suas três asas, os três meios em volta dela e as três asas além deles.",
  'move.fadi.UFRwi': "`UFRw'`: o mesmo giro fundo no outro sentido.",
  'move.fadi.UBRw': "`UBRw`: o giro fundo da quina cima-trás-direita.",
  'fadi.corners.title': "1. As quinas",
  'fadi.corners.text': "Objetivo: toda quina girada de modo que as suas cores fiquem nas faces certas. Uma quina nunca sai do seu lugar, então um giro raso dela mesma a acerta; as asas e os meios são arrumados nos passos seguintes.",
  'fadi.corners.clock': "Girada no sentido horário",
  'fadi.corners.clock.text': "A quina cima-frente-direita está girada no sentido horário: `UFR'` a gira de volta.",
  'fadi.corners.anti': "Girada no outro sentido",
  'fadi.corners.anti.text': "A quina cima-frente-direita está girada no sentido anti-horário: `UFR` a gira de volta.",
  'fadi.middles.title': "2. Os meios",
  'fadi.middles.text': "Objetivo: todo meio no seu lugar, mantendo as quinas. Dois giros fundos e os seus inversos levam três meios em ciclo. As asas giram com eles; são arrumadas no último passo.",
  'fadi.middles.right': "Três giram",
  'fadi.middles.right.text': "O meio de cima na frente vai para cima à direita, o de cima à direita para trás à direita, o de trás à direita para cima na frente: `UFRw UBRw UFRw' UBRw'`.",
  'fadi.middles.left': "No outro sentido",
  'fadi.middles.left.text': "O meio de cima na frente vai para trás à direita, o de trás à direita para cima à direita, o de cima à direita para cima na frente: `UBRw UFRw UBRw' UFRw'`.",
  'fadi.wings.title': "3. As asas",
  'fadi.wings.text': "Objetivo: o quebra-cabeça inteiro. Um giro raso, o giro fundo da quina vizinha e os seus inversos levam em ciclo apenas três asas. As asas formam duas famílias de doze que nunca se misturam: as que ficam ao lado de quatro quinas (cima-frente-direita, cima-trás-esquerda, baixo-frente-esquerda, baixo-trás-direita) e as que ficam ao lado das outras quatro.",
  'fadi.wings.right': "Três giram",
  'fadi.wings.right.text': "A asa da aresta de cima na frente, ao lado da quina cima-frente-direita, vai para a aresta de cima à direita ao lado da mesma quina; a que está lá vai para a metade de baixo da aresta de trás à direita, e esta vem para cima na frente: `UFR UBRw UFR' UBRw'`.",
  'fadi.wings.left': "No outro sentido",
  'fadi.wings.left.text': "A asa da aresta de cima na frente, ao lado da quina cima-frente-direita, vai para a metade de baixo da aresta de trás à direita; a que está lá vai para a aresta de cima à direita ao lado da mesma quina, e esta vem para cima na frente: `UBRw UFR UBRw' UFR'`.",
  'fadi.wings.other': "A outra família",
  'fadi.wings.other.text': "A asa da aresta de cima na frente, ao lado da quina cima-frente-esquerda, vai para a metade de cima da aresta de trás à direita; a que está lá vai para a aresta de cima à direita ao lado da quina cima-trás-direita, e esta vem para cima na frente: `UBR UFRw UBR' UFRw'`.",
  'clock.method': "Primeiro a primeira face, depois a de trás",
  'clock.intro.title': "As partes do Rubik's Clock",
  'clock.intro.text': "Cada face do relógio tem nove mostradores; nos cantos ficam quatro pinos e quatro rodas. A roda de um pino levantado gira juntos os quatro mostradores desse canto na face da frente. Os mostradores dos cantos estão ligados por engrenagens aos de trás: quando um canto da frente gira, o canto atrás dele gira no sentido contrário.\n\nOs movimentos escrevem-se como a WCA os escreve: primeiro os pinos levantados (um como «UR», dois como «U», os quatro «ALL»), depois quantas horas e em que sentido: `UR3+` três horas no sentido horário, `ALL2-` duas horas no sentido anti-horário. `y2` vira o relógio; esquerda e direita trocam de lugar.",
  'clock.intro.dials': "Mostradores",
  'clock.intro.pins': "Pinos e rodas",
  'clock.cross.title': "1. Os centros da primeira face",
  'clock.cross.text': "Objetivo: o centro e os quatro centros de aresta da frente nas 12. Primeiro põe os centros na mesma hora, depois gira os nove juntos para as 12 com «ALL».",
  'clock.cross.top': "O centro de cima é diferente",
  'clock.cross.top.text': "O centro de cima marca 1, os outros quatro 11: `D2+` põe também os de baixo em 1, `ALL1-` gira todos para as 12.",
  'clock.corners.title': "2. Os cantos da primeira face",
  'clock.corners.text': "Objetivo: os nove mostradores da frente nas 12, os centros ficam. Um canto acerta-se levando os outros oito mostradores à sua hora e girando os nove juntos de volta. Os cantos de trás estão ligados a estes por engrenagens, por isso também ficam certos.",
  'clock.corners.right': "Canto superior direito",
  'clock.corners.right.text': "O canto superior direito marca 2: `DL2-` `D2+` `L2+` põem também os outros oito mostradores em 2, `ALL2-` gira os nove para as 12.",
  'clock.corners.left': "Canto superior esquerdo",
  'clock.corners.left.text': "O canto superior esquerdo marca 11: `DR1+` `R1-` `D1-` põem também os outros oito em 11, `ALL1+` gira os nove para as 12.",
  'clock.back.title': "3. A face de trás",
  'clock.back.text': "Objetivo: o relógio inteiro. Vira o relógio com `y2`; os centros de trás acertam-se como os da primeira face. Os cantos da primeira face giram com os de trás e chegam às 12 com eles; no fim, `y2` volta a pôr a primeira face à frente.",
  'clock.back.all': "Toda a parte de trás igual",
  'clock.back.all.text': "Os nove mostradores de trás marcam 3, os cantos da frente 9: `y2` vira o relógio, `ALL3-` põe os nove nas 12 (os cantos da frente giram com eles), `y2` põe a primeira face à frente.",
  'clock.back.plus': "Um mais atrás",
  'clock.back.plus.text': "Os quatro centros de aresta de trás marcam 1, o centro 2: depois de `y2`, `U1-` `R1-` `D1-` `L1-` põem os nove mostradores em 10, `ALL2+` gira-os para as 12, `y2` põe a primeira face à frente.",
  // ---------- Pyraminx Duo, Master Skewb, Rex ----------
  'pyraminxduo.method': "Primeiro os cantos, depois os centros aos pares",
  'pyraminxduo.intro.title': "As peças do Pyraminx Duo",
  'pyraminxduo.intro.text': "O Pyraminx Duo gira em volta dos seus quatro cantos. Tem oito peças: quatro cantos (três cores) e um centro no meio de cada face (uma cor). Um giro roda um canto no lugar e leva os três centros vizinhos um terço de volta; o quarto centro e os outros cantos ficam. Um canto nunca sai do seu lugar.",
  'pyraminxduo.intro.corners': "Cantos",
  'pyraminxduo.intro.centres': "Centros",
  'pyraminxduo.notation.title': "Como se escrevem os movimentos",
  'pyraminxduo.notation.text': "Um giro leva a letra do seu canto: `U` o de cima, `L` o esquerdo, `R` o direito, `B` o de trás. Gira esse canto e os três centros vizinhos um terço de volta, no sentido horário olhando para o canto. Um ' gira para o outro lado. Toque em cada movimento abaixo para vê-lo.",
  'move.pyraminxduo.U': "`U`: o canto de cima e os três centros vizinhos giram, no sentido horário visto do canto.",
  'move.pyraminxduo.Ui': "`U'`: o mesmo canto e centros para o outro lado.",
  'move.pyraminxduo.L': "`L`: o canto esquerdo e os seus três centros.",
  'move.pyraminxduo.R': "`R`: o canto direito e os seus três centros.",
  'move.pyraminxduo.B': "`B`: o canto de trás e os seus três centros.",
  'pyraminxduo.corners.title': "1. Os cantos",
  'pyraminxduo.corners.text': "Objetivo: cada canto girado para que as suas cores fiquem nas faces certas. Um canto nunca sai do lugar, por isso o seu próprio giro o corrige; os centros vêm no passo seguinte.",
  'pyraminxduo.corners.clock': "Girado no sentido horário",
  'pyraminxduo.corners.clock.text': "O canto de cima está girado no sentido horário: `U'` volta-o.",
  'pyraminxduo.corners.anti': "Girado para o outro lado",
  'pyraminxduo.corners.anti.text': "O canto de cima está girado no sentido anti-horário: `U` volta-o.",
  'pyraminxduo.centres.title': "2. Os centros",
  'pyraminxduo.centres.text': "Objetivo: o quebra-cabeça inteiro. Um canto, o seguinte, ambos de volta: os quatro centros trocam de lugar aos pares; os cantos giram pelo caminho e voltam.",
  'pyraminxduo.centres.right': "Dois pares",
  'pyraminxduo.centres.right.text': "Os quatro centros trocam de lugar em dois pares: `U L U' L'`.",
  'pyraminxduo.centres.left': "Os outros pares",
  'pyraminxduo.centres.left.text': "Aqui outros pares trocaram de lugar: `U R U' R'`. A terceira possibilidade se resolve com `U B U' B'`.",
  'masterskewb.notation.title': "Como se escrevem os movimentos",
  'masterskewb.notation.text': "Um giro leva o nome do seu canto: `UFR` cima-frente-direita, `UBR` cima-trás-direita, `DFL` baixo-frente-esquerda. Giram os oito cantos. Um giro leva as peças em volta do canto um terço de volta, no sentido horário olhando para o canto; um ' para o outro lado. «(…)x2» joga duas vezes o que está entre parênteses. Toque em cada movimento abaixo para vê-lo.",
  'move.masterskewb.UFR': "`UFR`: as peças em volta do canto cima-frente-direita giram, no sentido horário visto do canto.",
  'move.masterskewb.UFRi': "`UFR'`: as mesmas peças para o outro lado.",
  'move.masterskewb.UBR': "`UBR`: em volta do canto cima-trás-direita.",
  'move.masterskewb.DFL': "`DFL`: em volta do canto baixo-frente-esquerda.",
  'masterskewb.places.title': "1. Os grupos de cantos",
  'masterskewb.places.text': "Os oito cantos formam dois grupos de quatro; os cantos de um grupo nunca partilham uma aresta, estão sempre em diagonal. Em cada grupo conte os cantos que estão no seu lugar (torcidos ou não). Se estão os quatro, ou nenhum, o grupo está pronto. Se só está um, gire uma vez o canto exatamente oposto no quebra-cabeça, num sentido ou no outro: os quatro voltam ao lugar. Os passos seguintes mantêm esta ordem; sem ela, o último pode nunca terminar.",
  'masterskewb.places.clock': "Sentido horário",
  'masterskewb.places.clock.text': "No seu grupo só o canto baixo-trás-esquerda está no lugar; gire o canto oposto: `UFR`.",
  'masterskewb.places.anti': "Para o outro lado",
  'masterskewb.places.anti.text': "O mesmo, para o outro lado: `UFR'`.",
  'masterskewb.edges.title': "2. As arestas",
  'masterskewb.edges.text': "Objetivo: as doze arestas no lugar, cores nas faces certas. O lugar das arestas é fácil de ver; as outras peças vêm depois. Um par de cantos girado ida e volta uma vez move arestas.",
  'masterskewb.edges.one': "Uma vez",
  'masterskewb.edges.one.text': "As arestas foram misturadas por um par de cantos: `UFR UBR UFR' UBR'` devolve-as.",
  'masterskewb.edges.two': "Duas vezes",
  'masterskewb.edges.two.text': "O mesmo par duas vezes: `(UFR UBR UFR' UBR')x2`.",
  'masterskewb.intro.edges': "Arestas",
  'masterskewb.intro.centres': "Centros",
  'masterskewb.centres.title': "3. Os centros",
  'rex.notation.title': "Como se escrevem os movimentos",
  'rex.notation.text': "Um giro leva o nome do seu canto: `UFR` cima-frente-direita, `UBR` cima-trás-direita, `DFL` baixo-frente-esquerda. Giram os oito cantos. Um giro leva as peças em volta do canto um terço de volta, no sentido horário olhando para o canto; um ' para o outro lado. «(…)x2» joga duas vezes o que está entre parênteses. Toque em cada movimento abaixo para vê-lo.",
  'move.rex.UFR': "`UFR`: as peças em volta do canto cima-frente-direita giram, no sentido horário visto do canto.",
  'move.rex.UFRi': "`UFR'`: as mesmas peças para o outro lado.",
  'move.rex.UBR': "`UBR`: em volta do canto cima-trás-direita.",
  'move.rex.DFL': "`DFL`: em volta do canto baixo-frente-esquerda.",
  'rex.edges.title': "1. As arestas",
  'rex.edges.text': "Objetivo: as doze arestas no lugar, cores nas faces certas. As arestas têm duas cores, por isso são as mais fáceis de colocar; as outras peças vêm depois. Um par de cantos girado ida e volta uma vez move arestas.",
  'rex.edges.one': "Uma vez",
  'rex.edges.one.text': "As arestas foram misturadas por um par de cantos: `UFR UBR UFR' UBR'` devolve-as.",
  'rex.edges.two': "Duas vezes",
  'rex.edges.two.text': "O mesmo par duas vezes: `(UFR UBR UFR' UBR')x2`.",
  'rex.intro.edges': "Arestas",
  'rex.intro.centres': "Centros",
  'rex.centres.title': "2. Os centros",
  'masterskewb.method': "Grupos de cantos, arestas, centros, asas, cantos",
  'masterskewb.intro.title': "As peças do Master Skewb",
  'masterskewb.intro.text': "O Master Skewb gira em volta dos seus oito cantos como um Skewb, mas cada face está cortada em mais peças: oito cantos (três cores), doze arestas (duas cores), um centro no meio de cada face e quatro asas em volta (uma cor). Nenhum giro deixa o resto em paz, por isso as peças resolvem-se tipo a tipo, com giros que deixam os tipos já feitos como estavam.",
  'masterskewb.intro.corners': "Cantos",
  'masterskewb.intro.wings': "Asas",
  'masterskewb.centres.text': "Objetivo: também os seis centros no lugar, arestas mantidas. Um par de cantos girado ida e volta três vezes devolve as arestas e move centros e asas.",
  'masterskewb.centres.three': "Três vezes",
  'masterskewb.centres.three.text': "O par três vezes, as arestas ficam: `(UFR UBR UFR' UBR')x3`.",
  'masterskewb.centres.far': "Com cantos afastados",
  'masterskewb.centres.far.text': "Dois cantos que não se tocam, duas vezes: `(UFR DFL UFR' DFL')x2`; as arestas ficam.",
  'masterskewb.wings.title': "4. As asas",
  'masterskewb.wings.text': "Objetivo: também as vinte e quatro asas no lugar, arestas e centros mantidos. Um par jogado contra outro só move asas e cantos; os cantos ficam para o fim.",
  'masterskewb.wings.right': "Num sentido",
  'masterskewb.wings.right.text': "As asas dão a volta: `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'masterskewb.wings.left': "Para o outro lado",
  'masterskewb.wings.left.text': "Para o outro lado: `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  'masterskewb.corners.title': "5. Os cantos",
  'masterskewb.corners.text': "Objetivo: o quebra-cabeça inteiro. O mesmo jogo contra um par, com o último giro num canto afastado, só move cantos. Em geral são precisas três a cinco vezes: entre elas, segure o quebra-cabeça com outro canto à frente e tente uma das duas sequências.",
  'masterskewb.corners.right': "Num sentido",
  'masterskewb.corners.right.text': "Quatro cantos trocam de lugar dois a dois: `UFR DFL' UFR' DFL UBL DFL' UFR DFL UFR' UBL'`.",
  'masterskewb.corners.left': "Para o outro lado",
  'masterskewb.corners.left.text': "Para o outro lado: `UFR DFL' UFR' DFL UBL' DFL' UFR DFL UFR' UBL`.",
  'rex.method': "Arestas, centros, pétalas",
  'rex.intro.title': "As peças do Rex Cube",
  'rex.intro.text': "O Rex Cube gira em volta dos seus oito cantos; os seus cortes não são planos, desenham arcos sobre as faces. Tem quarenta e duas peças: um centro no meio de cada face, quatro pétalas em volta (uma cor) e doze arestas (duas cores). Um canto não tem peça própria; um giro leva os três centros, nove pétalas e três arestas em volta do canto. As peças resolvem-se tipo a tipo.",
  'rex.intro.petals': "Pétalas",
  'rex.centres.text': "Objetivo: também os seis centros no lugar, arestas mantidas. Dois cantos girados ida e volta duas vezes deixam as arestas e movem centros e pétalas.",
  'rex.centres.far': "Com cantos afastados",
  'rex.centres.far.text': "Dois cantos que não se tocam, duas vezes: `(UFR DFL UFR' DFL')x2`; as arestas ficam.",
  'rex.centres.other': "Outro par",
  'rex.centres.other.text': "Cima-frente-direita e cima-trás-esquerda duas vezes: `(UFR UBL UFR' UBL')x2`.",
  'rex.petals.title': "3. As pétalas",
  'rex.petals.text': "Objetivo: o quebra-cabeça inteiro. Um par jogado contra outro só move pétalas.",
  'rex.petals.right': "Num sentido",
  'rex.petals.right.text': "As pétalas dão a volta: `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'rex.petals.left': "Para o outro lado",
  'rex.petals.left.text': "Para o outro lado: `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  // ---------- Bicube ----------
  'bicube.method': "Só as faces que podem girar, passo a passo para trás",
  'bicube.intro.title': "As peças do Bicube",
  'bicube.intro.text': "O Bicube é um 3x3 cujas peças estão coladas em blocos: sete cantos cada um com uma aresta, quatro arestas cada uma com um centro e uma aresta com dois centros. A única peça solta é um canto. Uma face só gira quando nenhum bloco atravessa o seu corte, por isso em cada posição só algumas faces giram.",
  'bicube.intro.blocks': "Blocos",
  'bicube.intro.free': "O canto livre",
  'bicube.notation.title': "Como se escrevem os movimentos",
  'bicube.notation.text': "Os movimentos escrevem-se como num 3x3: `U` cima, `R` direita, `F` frente, «D» baixo, «L» esquerda, «B» trás; «'» ao contrário, «2» meia volta. No cubo resolvido só giram cima, direita e frente; as outras estão bloqueadas porque um bloco atravessa o seu corte.",
  'move.bicube.U': "`U`: a camada de cima, no sentido horário vista de cima.",
  'move.bicube.Ui': "`U'`: a camada de cima ao contrário.",
  'move.bicube.R': "`R`: a camada direita, no sentido horário vista da direita.",
  'move.bicube.F': "`F`: a camada da frente, no sentido horário vista de frente.",
  'bicube.solve.title': "1. O cubo inteiro",
  'bicube.solve.text': "Objetivo: o cubo inteiro. Por causa dos blocos, os algoritmos curtos não podem ser feitos na maioria das posições; a aplicação encontra o caminho mais curto entre as faces que giram em cada momento. Desfazer à mão misturas curtas ensina que face se abre e quando.",
  'bicube.solve.two': "Dois movimentos",
  'bicube.solve.two.text': "Misturado com dois movimentos: `R U` devolve-o.",
  'bicube.solve.three': "Três movimentos",
  'bicube.solve.three.text': "Misturado com três movimentos: «R F' U'» devolve-o; depois de cada movimento, veja que faces se abriram.",
};
