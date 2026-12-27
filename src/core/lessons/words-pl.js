// Lekcje po polsku (klucze: core/lessons/index.js; format: core/lessons/words.js).
export default {
  'cube3.method': 'Warstwa po warstwie (metoda dla początkujących)',
  'cube2.method': 'Warstwa po warstwie: biała warstwa, potem żółte narożniki',

  'cube3.intro.title': 'Elementy kostki',
  'cube3.intro.text': `Kostka 3x3 ma trzy rodzaje elementów. Wybierz jeden z nich poniżej i patrz na ruchy: elementy tego rodzaju zostają kolorowe, reszta jest szara.

- Środki (6): jeden kolor każdy. Obracają się w miejscu, ale nigdy go nie opuszczają, więc środek mówi, jakiego koloru będzie cała ściana: ściana z czerwonym środkiem będzie czerwona.
- Krawędzie (12): dwa kolory, między dwoma środkami.
- Narożniki (8): trzy kolory, w narożnikach.

Kolory naprzeciw siebie: biały i żółty, zielony i niebieski, czerwony i pomarańczowy. Układamy warstwa po warstwie: najpierw biała warstwa (krzyż, potem narożniki), potem środkowa warstwa, a na końcu żółta w czterech krótkich krokach. Każdy krok pokazuje swoje przypadki: wybierz jeden, obejrzyj go, potem zrób to samo na swojej kostce.`,
  'cube3.intro.centres': 'Środki',
  'cube3.intro.edges': 'Krawędzie',
  'cube3.intro.corners': 'Narożniki',

  'cube3.notation.title': 'Jak zapisuje się ruchy',
  'cube3.notation.text': `Trzymaj kostkę jedną ścianą do siebie: to jest przód. Litera obraca jedną zewnętrzną ścianę o ćwierć obrotu zgodnie z ruchem wskazówek zegara, tak jak widzisz to, patrząc prosto na tę ścianę.

- \`R\` prawa, \`L\` lewa, \`U\` góra, \`D\` dół, \`F\` przód, \`B\` tył.
- ' po literze (czytaj "prim") obraca przeciwnie do ruchu wskazówek zegara: \`R'\`. 2 obraca o pół obrotu: \`R2\`.
- x, y i z obracają całą kostkę tak jak \`R\`, \`U\` i \`F\`; \`M\` obraca środkową warstwę między \`L\` a \`R\` tak jak \`L\`.

Naciśnij każdy ruch poniżej, żeby go zobaczyć. Wskazówka: przy \`R\` przód prawej ściany idzie w górę, przy \`R'\` w dół.`,
  'cube2.notation.title': 'Jak zapisuje się ruchy',
  'cube2.notation.text': `Trzymaj kostkę jedną ścianą do siebie: to jest przód. Litera obraca jedną ścianę (połowę kostki) o ćwierć obrotu zgodnie z ruchem wskazówek zegara, tak jak widzisz to, patrząc prosto na tę ścianę.

- \`R\` prawa, \`L\` lewa, \`U\` góra, \`D\` dół, \`F\` przód, \`B\` tył.
- ' po literze (czytaj "prim") obraca przeciwnie do ruchu wskazówek zegara: \`R'\`. 2 obraca o pół obrotu: \`R2\`.
- x, y i z obracają całą kostkę tak jak \`R\`, \`U\` i \`F\`.

Naciśnij każdy ruch poniżej, żeby go zobaczyć.`,
  'move.R': '`R`: prawa ściana o ćwierć obrotu zgodnie z ruchem wskazówek zegara (patrząc z prawej). Przednia kolumna prawej ściany idzie w górę.',
  'move.Ri': "`R'` (R prim): prawa ściana przeciwnie do ruchu wskazówek; przednia kolumna idzie w dół. `R`, a potem `R'` przywracają kostkę.",
  'move.R2': '`R2`: prawa ściana o pół obrotu. Kierunek nie ma znaczenia.',
  'move.L': '`L`: lewa ściana zgodnie z ruchem wskazówek, patrząc z lewej; jej przednia kolumna idzie w dół.',
  'move.U': '`U`: górna ściana zgodnie z ruchem wskazówek, patrząc z góry: przedni rząd idzie w lewo.',
  'move.D': '`D`: dolna ściana zgodnie z ruchem wskazówek, patrząc od dołu: przedni rząd idzie w prawo.',
  'move.F': '`F`: przednia ściana zgodnie z ruchem wskazówek, tak jak na nią patrzysz.',
  'move.B': '`B`: tylna ściana zgodnie z ruchem wskazówek, patrząc od tyłu; od przodu wygląda to odwrotnie.',

  'cube3.cross.title': '1. Biały krzyż',
  'cube3.cross.text': `Cel: cztery białe krawędzie na górze wokół białego środka, każda z drugim kolorem zgodnym ze środkiem swojej ściany bocznej. Na górze widać biały krzyż, a na każdym boku małe T.

Trzymaj kostkę białym do góry. Znajdź białą krawędź (biały i jeden inny kolor). Jej drugi kolor mówi, gdzie ma trafić: nad środek tego koloru. Obracając dół albo bok, przesuń ją pod jej miejsce albo obok niego i użyj pasującego przypadku. Elementy, które jeszcze nie są ważne, są szare.

Wiele osób układa krzyż intuicyjnie; przypadki pomagają, gdy element się zatnie. Obracaj górę tylko wtedy, gdy potem ją cofniesz, inaczej ułożone krawędzie się przesuną.`,
  'cube3.cross.down': 'Na dole, biały w dół',
  'cube3.cross.down.text': 'Obracaj `D`, aż krawędź będzie pod swoim miejscem (jej kolor pod jej środkiem), potem `F2`.',
  'cube3.cross.side': 'W środku, biały z boku',
  'cube3.cross.side.text': "Krawędź jest między przodem a prawą ścianą, biały w prawo: `F'` podnosi ją na miejsce.",
  'cube3.cross.front': 'W środku, biały z przodu',
  'cube3.cross.front.text': "Krawędź jest między przodem a prawą ścianą, biały do ciebie: `U'` ustawia nad nią puste miejsce, `R` wkłada krawędź, `U` cofa górę.",
  'cube3.cross.out': 'Na dole, biały na zewnątrz',
  'cube3.cross.out.text': "Pod swoim miejscem, biały do ciebie: `F'` przenosi ją do środkowej warstwy, biały dalej z przodu; potem jak wcześniej, `U' R U`.",
  'cube3.cross.flip': 'Na górze, odwrócona',
  'cube3.cross.flip.text': "Na swoim miejscu, ale biały z przodu: `F` sprowadza ją do środkowej warstwy, potem `U' R U` wkłada ją właściwie.",

  'cube3.corners.title': '2. Białe narożniki',
  'cube3.corners.text': `Cel: cała biała ściana, a na każdym boku pełny górny rząd w kolorze środka tej ściany.

Biały dalej na górze. Znajdź biały narożnik w dolnej warstwie. Jego dwa pozostałe kolory mówią, gdzie ma trafić: między środki tych kolorów. Obracaj \`D\`, aż narożnik będzie dokładnie pod swoim miejscem, i trzymaj kostkę tak, żeby to miejsce było z przodu, z prawej, na górze. Potem powtarzaj \`R' D' R D\`, aż narożnik wejdzie na miejsce białym do góry: raz, trzy albo pięć razy, zależnie od tego, gdzie patrzy jego biały kolor.

Biały narożnik na górze w złym miejscu albo obrócony: ustaw go z przodu po prawej i zrób raz \`R' D' R D\`; zjedzie na dół, a dalej postępujesz jak wyżej.`,
  'cube3.corners.right': 'Biały w prawo',
  'cube3.corners.right.text': "Pod swoim miejscem, biały w prawo: `R' D' R D` raz.",
  'cube3.corners.down': 'Biały w dół',
  'cube3.corners.down.text': "Pod swoim miejscem, biały w dół: `R' D' R D` trzy razy.",
  'cube3.corners.front': 'Biały z przodu',
  'cube3.corners.front.text': "Pod swoim miejscem, biały do ciebie: `R' D' R D` pięć razy.",
  'cube3.corners.stuck': 'Na miejscu, obrócony',
  'cube3.corners.stuck.text': "Na swoim miejscu, ale biały nie na górze: `R' D' R D`, aż będzie dobrze; tutaj cztery razy.",

  'cube3.middle.title': '3. Środkowa warstwa',
  'cube3.middle.text': `Cel: dwie pierwsze warstwy całe, cztery krawędzie środkowej warstwy na miejscu.

Odwróć kostkę: żółty na górze, biały na dole. Tak zostaje już do końca. Znajdź na górze krawędź bez żółtego. Obracaj \`U\`, aż jej przedni kolor zgodzi się ze środkiem z przodu: na przodzie widać pionową linię jednego koloru. Górny kolor krawędzi mówi, gdzie ma trafić:

- w prawo (górny kolor = prawy środek): \`U R U' R' U' F' U F\`
- w lewo (górny kolor = lewy środek): \`U' L' U L U F U' F'\`

Krawędź już w środkowej warstwie, ale w złym miejscu albo odwrócona: wstaw na jej miejsce dowolną krawędź z góry jednym z dwóch algorytmów; w ten sposób ona wyjdzie na górę i wstawisz ją ponownie.`,
  'cube3.middle.right': 'Idzie w prawo',
  'cube3.middle.right.text': "Przedni kolor się zgadza, górny to kolor prawego środka: `U R U' R' U' F' U F`.",
  'cube3.middle.left': 'Idzie w lewo',
  'cube3.middle.left.text': "Przedni kolor się zgadza, górny to kolor lewego środka: `U' L' U L U F U' F'`.",
  'cube3.middle.stuck': 'Na miejscu, odwrócona',
  'cube3.middle.stuck.text': 'Na miejscu, ale odwrócona: prawy algorytm raz wyciąga ją na górę, `U2` ustawia ją ponownie, a prawy algorytm wkłada ją właściwie.',

  'cube3.ycross.title': '4. Żółty krzyż',
  'cube3.ycross.text': `Cel: żółty krzyż na górze. Teraz liczy się tylko górna ściana; boki mogą się jeszcze nie zgadzać.

Spójrz na żółty na górze, pomijając narożniki. Widzisz kropkę, L (dwie sąsiednie krawędzie), linię albo już krzyż. Wszystko robi jeden algorytm: \`F R U R' U' F'\`.

- Linia: trzymaj ją poziomo, od lewej do prawej, i zrób algorytm raz.
- L: trzymaj je z tyłu i po lewej, zrób algorytm; wyjdzie linia, zrób go jeszcze raz.
- Kropka: zrób go raz, wyjdzie L; obróć \`U\` tak, żeby L było z tyłu i po lewej, i dalej.`,
  'cube3.ycross.line': 'Linia',
  'cube3.ycross.line.text': "Linia biegnie od lewej do prawej: `F R U R' U' F'` raz.",
  'cube3.ycross.l': 'L',
  'cube3.ycross.l.text': 'L jest z tyłu i po lewej: algorytm dwa razy (pierwszy daje linię).',
  'cube3.ycross.dot': 'Kropka',
  'cube3.ycross.dot.text': 'Raz daje L, `U2` przenosi je do tyłu i na lewo, potem jeszcze dwa razy.',

  'cube3.yedges.title': '5. Żółte krawędzie',
  'cube3.yedges.text': `Cel: boczny kolor każdej żółtej krawędzi zgadza się ze środkiem swojej ściany.

Obracaj \`U\`, aż co najmniej dwie krawędzie zgodzą się ze swoimi środkami (jeśli wszystkie cztery, idź dalej).

- Dwie sąsiednie: trzymaj je z tyłu i po prawej, zrób \`R U R' U R U2 R'\`, potem \`U\`.
- Dwie naprzeciw siebie: trzymaj je po lewej i po prawej, zrób algorytm raz, potem \`U'\`, potem algorytm jeszcze raz.`,
  'cube3.yedges.adjacent': 'Dwie sąsiednie',
  'cube3.yedges.adjacent.text': "Zgadzają się tylna i prawa krawędź: `R U R' U R U2 R'`, a potem `U`.",
  'cube3.yedges.opposite': 'Dwie naprzeciw',
  'cube3.yedges.opposite.text': "Zgadzają się lewa i prawa krawędź: algorytm, `U'`, znowu algorytm.",

  'cube3.placed.title': '6. Żółte narożniki na miejsca',
  'cube3.placed.text': `Cel: każdy żółty narożnik na swoim miejscu, między trzema środkami swoich kolorów, nawet jeśli jest jeszcze obrócony.

Narożnik jest na miejscu, gdy jego trzy kolory to kolory trzech środków wokół niego; jak jest obrócony, na razie nie ma znaczenia. Znajdź taki narożnik, trzymaj kostkę tak, żeby był z przodu, z prawej, na górze, i zrób \`U R U' L' U R' U' L\`. Pozostałe trzy narożniki zamieniają się miejscami; jeśli nie są jeszcze na miejscach, zrób to jeszcze raz.

Żaden narożnik nie jest na miejscu: zrób algorytm raz z dowolnej strony i spójrz jeszcze raz.`,
  'cube3.placed.one': 'Jeden na miejscu',
  'cube3.placed.one.text': "Narożnik z przodu po prawej jest na miejscu: `U R U' L' U R' U' L` raz.",
  'cube3.placed.twice': 'Dwa razy',
  'cube3.placed.twice.text': 'Narożniki krążą w drugą stronę: algorytm dwa razy.',
  'cube3.placed.none': 'Żaden na miejscu',
  'cube3.placed.none.text': 'Algorytm raz ustawia jeden narożnik na miejscu; `y` obraca całą kostkę, żeby był z przodu po prawej; potem algorytm znowu.',

  'cube3.turned.title': '7. Obracanie żółtych narożników',
  'cube3.turned.text': `Cel: ułożona kostka.

Trzymaj kostkę z nieułożonym narożnikiem z przodu, z prawej, na górze i od teraz obracaj tylko górną warstwę, nigdy całej kostki. Powtarzaj \`R' D' R D\`, aż żółty tego narożnika będzie na górze: dwa razy, jeśli jego żółty patrzy w prawo, cztery razy, jeśli patrzy na ciebie. Dół wygląda teraz na zepsuty; to normalne. Obróć \`U\`, żeby następny nieułożony narożnik był z przodu po prawej, i znowu powtarzaj. Gdy cały żółty jest na górze, dół znów jest cały: obracaj \`U\`, aż boki się zgodzą.`,
  'cube3.turned.two': 'Dwa narożniki',
  'cube3.turned.two.text': "Żółty w prawo: `R' D' R D` dwa razy; `U`; żółty z przodu: cztery razy; na koniec `U'`.",
  'cube3.turned.three': 'Trzy narożniki',
  'cube3.turned.three.text': 'Każdy po dwa razy, między nimi `U`; `U2` na końcu wyrównuje górę.',

  'cube3.centres.title': '8. Obracanie środków',
  'cube3.centres.text': `Cel: każdy środek obrócony właściwie i układanka ułożona.

Na tej układance widać, jak obrócony jest środek, a kroki warstwowe tego nie sprawdzają. Żółty zostaje na górze.

- Górny środek obrócony o pół obrotu: \`(R U R' U)\` pięć razy.
- Górny środek o ćwierć w jedną stronę, a przedni o ćwierć w drugą: \`(M' U M U')\` pięć razy. \`M\` to środkowa warstwa między \`L\` a \`R\`.
- Środek gdzie indziej: obróć całą kostkę (x, y albo z), żeby był na górze albo z przodu, zrób algorytm i obróć z powrotem.
- Dwa środki o ćwierć w tę samą stronę: drugi algorytm naprawia jeden, a drugi obraca o pół; potem pierwszy.`,
  'cube3.centres.half': 'Góra, pół obrotu',
  'cube3.centres.half.text': "Górny środek do góry nogami: `(R U R' U)` pięć razy.",
  'cube3.centres.two': 'Góra i przód, po ćwierć',
  'cube3.centres.two.text': "Górny środek o ćwierć zgodnie z ruchem wskazówek, przedni o ćwierć przeciwnie: `(M' U M U')` pięć razy.",
  'cube3.centres.side': 'Przód, pół obrotu',
  'cube3.centres.side.text': "`x` przenosi przedni środek na górę, `(R U R' U)` pięć razy go obraca, `x'` obraca kostkę z powrotem.",

  'cube2.intro.title': 'Elementy kostki 2x2',
  'cube2.intro.text': `Kostka 2x2 ma tylko osiem narożników, każdy w trzech kolorach, i nie ma środków. Nic innego nie mówi, gdzie ma być kolor: gdy biała warstwa jest ułożona, ona prowadzi resztę. Kolory naprzeciw siebie jak na 3x3: biały i żółty, zielony i niebieski, czerwony i pomarańczowy.

Metoda ma trzy kroki: biała warstwa (jak białe narożniki na 3x3), potem żółte narożniki na miejsca, potem ich obracanie. Wszystko robią dwa krótkie algorytmy.`,
  'cube2.intro.corners': 'Narożniki',
  'cube2.layer.title': '1. Biała warstwa',
  'cube2.layer.text': `Cel: cała biała ściana, a na każdym boku dwie górne naklejki jednego koloru.

Trzymaj biały na górze. Pierwszy biały narożnik może być gdziekolwiek na górze: on jest punktem odniesienia. Każdy następny idzie tam, gdzie jego dwa pozostałe kolory zgadzają się z sąsiadami na górze. Obracaj \`D\`, aż narożnik będzie pod swoim miejscem, ustaw to miejsce z przodu, z prawej, na górze i powtarzaj \`R' D' R D\`: raz, trzy albo pięć razy, zależnie od tego, gdzie patrzy jego biały.`,
  'cube2.placed.title': '2. Żółte narożniki na miejsca',
  'cube2.placed.text': `Cel: każdy żółty narożnik na swoim miejscu.

Odwróć kostkę: żółty na górze. Kostka 2x2 nie ma środków, więc mówi to biała warstwa pod spodem: narożnik jest na miejscu, gdy jego dwa boczne kolory zgadzają się z kolorami pod nim. Obracaj \`U\`, aż dokładnie jeden narożnik będzie na miejscu, trzymaj go z przodu, z prawej, na górze i zrób \`U R U' L' U R' U' L\`, raz albo dwa razy.

Jeśli żadne ustawienie \`U\` nie daje dokładnie jednego (dwa na miejscu po przekątnej albo żaden), zrób algorytm raz i spójrz jeszcze raz.`,
  'cube2.placed.none': 'Dwa po przekątnej',
  'cube2.placed.none.text': "Żadne ustawienie góry nie daje jednego: algorytm raz, `U'`, żeby jeden narożnik był na miejscu z przodu po prawej, potem algorytm znowu.",
  'cube2.turned.title': '3. Obracanie żółtych narożników',
  'cube2.turned.text': `Cel: ułożona kostka.

Trzymaj kostkę z nieułożonym narożnikiem z przodu, z prawej, na górze i od teraz obracaj tylko górną warstwę, nigdy całej kostki. Powtarzaj \`R' D' R D\`, aż żółty tego narożnika będzie na górze: dwa razy, jeśli jego żółty patrzy w prawo, cztery razy, jeśli patrzy na ciebie. Dół wygląda teraz na zepsuty; to normalne. Obróć \`U\`, żeby następny nieułożony narożnik był z przodu po prawej, i znowu powtarzaj. Gdy cały żółty jest na górze, obracaj \`U\`, aż boki się zgodzą.`,

  'mirror.intro.title': 'Mirror cube',
  'mirror.intro.text': `Elementy kostki lustrzanej mają jeden kolor: różnią się wielkością. W środku to kostka 3x3, więc układa się ją metodą 3x3. Jak ją czytać:

- Środki: sześć elementów na środku ścian. Każdy ma swoją grubość i nigdy nie opuszcza miejsca.
- Krawędź albo narożnik pasuje tam, gdzie jego boki są równo z sąsiadami, tak że ściany stają się płaskie.
- W krokach "biały" to ściana, od której zaczynasz (na przykład z najcieńszym środkiem), a "żółty" przeciwna; "zgadza się ze środkiem" znaczy, że jego bok jest na tej samej wysokości co środek obok.

Ułożona jest znów sześcianem o płaskich ścianach. Widok 3D pokazuje każdy krok na kostce lustrzanej.`,
  'void.intro.title': 'Void cube',
  'void.intro.text': `Void cube nie ma środków: na środku każdej ściany jest dziura. Obraca się jak 3x3, więc kroki 3x3 go układają, ale kolory ścian wyznaczają same elementy: każdy narożnik pokazuje, które trzy kolory się spotykają, więc narożniki ustalają miejsce każdego koloru. Białą warstwę układaj według narożników: biała krawędź idzie między dwa białe narożniki, które mają jej drugi kolor.

Ma jedną niespodziankę, parzystość: ukryte środki obracają się razem ze środkowymi warstwami i na końcu dwa elementy mogą wymagać zamiany, co na kostce ze środkami nigdy się nie zdarza. Ostatni krok pokazuje, jak to naprawić.`,
  'void.parity.title': '8. Parzystość void cube',
  'void.parity.text': `Cel: ostatnia warstwa, jaką może mieć zwykła kostka.

Parzystość widać na jeden z dwóch sposobów: w kroku 6 dokładnie dwa narożniki trzeba zamienić i algorytm nigdy nie ustawia ich na miejsca, albo wszystko jest ułożone poza dwiema żółtymi krawędziami do zamiany.

Z żółtym na górze zrób \`U M' U M' U2 M' U M' U M' U' M' U' M'\` (\`M'\` obraca środkową warstwę tak jak \`R\`). Zamienia przednią i lewą żółtą krawędź, a reszty nie rusza. Jeśli trzeba było zamienić dwa narożniki, zrób jeszcze raz krok 5 (żółte krawędzie): teraz krok 6 ustawi narożniki.`,
  'void.parity.swap': 'Dwie krawędzie do zamiany',
  'void.parity.swap.text': 'Wszystko ułożone poza przednią i lewą żółtą krawędzią: algorytm parzystości je zamienia.',
  'super.intro.title': 'Super kostka',
  'super.intro.text': `Super kostka to 3x3 ze znakiem na środkach (strzałką albo obrazkiem), więc środek może być obrócony, choć jego kolor się zgadza. Ułóż ją krokami 3x3 bez zmian; na końcu niektóre środki mogą być obrócone, a ostatni krok obraca je właściwie, po dwa naraz albo o pół obrotu.`,
  'fisher.intro.title': 'Fisher cube',
  'fisher.intro.text': `Fisher cube to 3x3 przecięta pod kątem 45 stopni: góra i dół obracają się jak zwykle, ale elementy wyglądają inaczej.

- Boczne środki (obracają się tylko w miejscu) to długie elementy na czterech pionowych krawędziach.
- Na górze i na dole to, co wygląda jak narożnik, jest krawędzią 3x3, a to, co wygląda jak środek boku, jest narożnikiem.

Kieruj się tym, jak elementy się ruszają, a nie jak wyglądają, i idź krokami 3x3: widok 3D pokazuje każdy z nich na Fisher cube. Widać, jak obrócone są jej środki: krok 8 je poprawia.`,
  'ghost.intro.title': `Ghost cube`,
  'ghost.intro.text': `Ghost cube to 3x3 w jednym kolorze: sześcian jest obrócony i przesunięty względem 3x3 w jego środku, więc żadne dwa elementy nie są takie same. Ułożona jest zwykłym sześcianem.

- Gdy kostka jest cała, cięcia górnej i dolnej warstwy nie leżą w jednej linii z cięciami środkowej: te dwie warstwy trzeba najpierw trochę obrócić, żeby pozostałe mogły się obracać. Widok 3D robi to sam przy pierwszym ruchu, a po ułożeniu znów pokazuje całą kostkę.
- Nie ma kolorów: o miejscu elementu mówi jego kształt.

Kieruj się tym, jak elementy się ruszają, a nie jak wyglądają, i idź krokami 3x3: widok 3D pokazuje każdy z nich na Ghost cube. Widać, jak obrócone są boczne środki: krok 8 poprawia środki.`,
  'windmill.intro.title': `Windmill cube`,
  'windmill.intro.text': `Windmill cube to 3x3, której cięcia są obrócone tak, że wychodzą przez cztery pionowe krawędzie: warstwy obracają się jak zwykle, ale elementy wyglądają inaczej.

- Na górze i na dole trójkąt jest narożnikiem 3x3; pokazuje dwa kolory, nie trzy.
- Elementy środkowej warstwy mają jeden kolor: trójkąt jest krawędzią 3x3, czworokąt bocznym środkiem (obraca się tylko w miejscu).

Kieruj się tym, jak elementy się ruszają, a nie jak wyglądają, i idź krokami 3x3: widok 3D pokazuje każdy z nich na Windmill cube. Widać, jak obrócone są jej środki: krok 8 je poprawia.`,
  'fisher4.intro.title': `Fisher 4x4`,
  'fisher4.intro.text': `Fisher 4x4 to kostka 4x4 przecięta pod kątem 45 stopni: każda warstwa obraca się jak w 4x4, ale elementy mają inne kształty.

Układa się ją jak 4x4 (środki, potem krawędzie, potem jak 3x3), z jednym krokiem więcej: tutaj każdy element środkowy ma własne miejsce, które pokazuje jego kształt. Wybierz poniżej rodzaj elementów i patrz na ruchy.`,
  'fisher4.centres.title': `Ostatni krok: środki na własne miejsca`,
  'fisher4.centres.text': `Cel: każdy element środkowy na własnym miejscu, łamigłówka ułożona.

Wcześniejsze kroki ustawiają środki tylko według koloru. Zamiana trzech przesuwa trzy elementy środkowe i nic więcej: \`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\`.

- Najpierw obróć całą łamigłówkę (x, y lub z) albo górną warstwę, tak by elementy do przesunięcia były wśród trzech, które zamienia; wykonaj zamianę, a potem cofnij pierwsze ruchy.
- Powtarzaj, aż każdy element środkowy będzie tam, gdzie pasuje jego kształt.`,
  'fisher4.centres.three': `Trzy środki`,
  'fisher4.centres.three.text': `\`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\` zamienia trzy elementy środkowe.`,
  'axis.intro.title': 'Axis cube',
  'axis.intro.text': `Axis cube to 3x3 przecięta ukośnie: przy obracaniu zmienia kształt, a każdy element ma swój własny kształt. Najpierw znajdź środki: elementy, które przy obrocie ściany tylko obracają się w miejscu. Krawędź albo narożnik pasuje tam, gdzie jego kolory i kształt przedłużają te sąsiadów, tak że ściany stają się płaskie.

Idź krokami 3x3; widok 3D pokazuje je na Axis cube. Widać, jak obrócone są jej środki: krok 8 je poprawia.`,
  'morphix.intro.title': 'Mastermorphix',
  'morphix.intro.text': `Mastermorphix to 3x3 wewnątrz czterokolorowej piramidy.

- Wierzchołki i trójkąty na środku ścian to narożniki 3x3.
- Elementy na środku każdej krawędzi piramidy to jej środki: obracają się tylko w miejscu.
- Reszta to jej krawędzie.

Nazwy kolorów w krokach są nazwami kolorów kostki: tutaj kieruj się elementami, które ruszają się dokładnie jak na 3x3; widok 3D pokazuje każdy krok na Mastermorphiksie. Po trójkącie nie widać, jak jest obrócony; po środku widać, a krok 8 poprawia środki. W widoku 3D każdy trójkąt i każdy środek ma małą ciemną strzałkę, która obraca się razem z nim, więc widać jego obrót. Na prawdziwej łamigłówce obrotu trójkąta nie widać i nie trzeba się nim przejmować.`,
  'octa.intro.title': 'Oktaedr',
  'octa.intro.text': `Ten oktaedr to 3x3 wewnątrz bryły o ośmiu ścianach, każda w jednym kolorze.

- Trójkąty na środku ścian to narożniki 3x3 (po jednym kolorze).
- Sześć wierzchołków to jej środki (po cztery kolory); obracają się tylko w miejscu.
- Elementy na krawędziach bryły to jej krawędzie (po dwa kolory).

Kieruj się elementami, które ruszają się dokładnie jak na 3x3; widok 3D pokazuje każdy krok na oktaedrze. Widać, jak obrócone są wierzchołki: krok 8 je poprawia. W widoku 3D każdy trójkąt i każdy wierzchołek ma małą ciemną strzałkę, która obraca się razem z elementem. Na prawdziwej łamigłówce widać tylko obrót wierzchołków; obrotem trójkątów nie trzeba się przejmować.`,
  'barrel.intro.title': 'Beczka',
  'barrel.intro.text': `Beczka to 3x3 ze ściętymi czterema pionowymi krawędziami; każde ścięcie ma własny kolor. Czytaj ją jak 3x3 według sześciu głównych kolorów: dodatkowe kolory pokazują tylko, do której pionowej krawędzi należy element. Jej środki są kwadratowe, więc nie widać, jak są obrócone, i kroki 3x3 układają ją całą. Widok 3D pokazuje każdy krok na beczce.`,
  'pyramorphix.intro.title': 'Pyramorphix',
  'pyramorphix.intro.text': `Pyramorphix to 2x2 wewnątrz czterokolorowej piramidy. Jego cztery wierzchołki i cztery elementy na środku ścian to osiem narożników 2x2. Kieruj się elementami, które ruszają się dokładnie jak na 2x2, i idź krokami 2x2; widok 3D pokazuje każdy z nich na Pyramorphiksie. W widoku 3D elementy na środku ścian mają małą ciemną strzałkę, która obraca się razem z nimi, więc widać ich obrót; na prawdziwej łamigłówce go nie widać, więc patrz na wierzchołki.`,
  'mirror2.intro.title': 'Mirror 2x2',
  'mirror2.intro.text': `Mirror 2x2 to kostka 2x2, której elementy różnią się wielkością, a nie kolorem. Narożnik pasuje tam, gdzie jego boki są równo z sąsiadami. W krokach "biały" to warstwa, którą układasz najpierw, a "żółty" przeciwna. Idź krokami 2x2: widok 3D pokazuje je na kostce lustrzanej.`,
  'mirrorbig.intro.title': 'Mirror {size}',
  'mirrorbig.intro.text': `Mirror {size} to kostka {size}, której elementy różnią się wielkością, a nie kolorem. Element pasuje tam, gdzie jego boki są równo z sąsiadami. W krokach "kolor" oznacza ścianę, do której element należy: elementy jednej ściany są tak samo grube. Idź krokami {size}: widok 3D pokazuje je na kostce lustrzanej.`,
  'dodeca2.intro.title': 'Dwunastościan 2x2',
  'dodeca2.intro.text': `Dwunastościan 2x2 to 2x2 wewnątrz bryły o dwunastu ścianach i dwunastu kolorach. Jego osiem elementów to narożniki 2x2; każdy pokazuje połowę trzech ścian. Kieruj się elementami, które ruszają się dokładnie jak na 2x2, i idź krokami 2x2; widok 3D pokazuje każdy z nich na dwunastościanie. W krokach "biały" to warstwa, którą układasz najpierw, a "żółty" przeciwna.`,

  // Duże kostki (4x4 … 15x15, big.js). {size} 5x5, {block} 3×3, {pieces} 3, {wide} szeroki obrót aż do środka.
  'big.method': 'Redukcja: środki, krawędzie, potem jak 3x3',

  'big.intro.title': 'Elementy kostki {size}',
  'big.intro.text': `Kostka {size} ma te same trzy rodzaje elementów co 3x3, tylko więcej. Wybierz poniżej rodzaj i patrz na ruchy: ten rodzaj zostaje kolorowy, reszta jest szara.

- Środki: każda ściana ma blok {block} elementów środka. Inaczej niż na 3x3 przechodzą one ze ściany na ścianę.
- Krawędzie: każda z 12 krawędzi to rząd {pieces} elementów krawędziowych. Na ułożonej kostce wszystkie pokazują te same dwa kolory.
- Narożniki (8): trzy kolory, tak jak na 3x3.

Ta metoda to metoda redukcji. Najpierw każdy środek staje się jednokolorowe, potem łączysz elementy krawędziowe w całe krawędzie. Od tej chwili kostka zachowuje się jak duża 3x3: układasz ją krokami 3x3, obracając tylko zewnętrzne ściany.

Kostka nieparzysta (5x5, 7x7 …) ma na każdej ścianie środkowy element, który tak jak na 3x3 wyznacza kolor ściany. Kostka parzysta (4x4, 6x6 …) go nie ma, więc wybierasz sam: kolory idą w tej samej kolejności co na 3x3. Biały jest naprzeciw żółtego, zielony naprzeciw niebieskiego, czerwony naprzeciw pomarańczowego, a z białym na górze i zielonym z przodu czerwony jest po prawej.`,

  'big.notation.title': 'Jak zapisuje się ruchy na dużej kostce',
  'big.notation.text': `Litery z 3x3 zostają: \`R\` obraca prawą ścianę o ćwierć obrotu zgodnie z ruchem wskazówek zegara (patrząc z prawej), \`R'\` przeciwnie, \`R2\` o pół obrotu, i tak samo \`L\`, \`U\`, \`D\`, \`F\` i \`B\`. Duża kostka ma też warstwy wewnętrzne, liczone od ściany:

- Liczba z przodu oznacza tylko tę jedną warstwę: \`2R\` to druga warstwa od prawej, \`3R\` trzecia.
- w (od wide, szeroki) oznacza ścianę razem z warstwami pod nią: \`Rw\` to dwie prawe warstwy, \`3Rw\` trzy prawe warstwy.
- ' obraca je w drugą stronę, tak jak przy \`R'\`.

Warstwa wewnętrzna obraca się w tę samą stronę co jej ściana: przy \`2R\` przód drugiej warstwy idzie w górę. Naciśnij każdy ruch poniżej, żeby zobaczyć go na kostce {size}.`,
  'move.Rw': '`Rw`: dwie prawe warstwy razem, zgodnie z ruchem wskazówek zegara, patrząc z prawej.',
  'move.Rwi': "`Rw'`: dwie prawe warstwy razem, przeciwnie do ruchu wskazówek zegara.",
  'move.2R': '`2R`: tylko druga warstwa od prawej; prawa ściana stoi. Jej przód idzie w górę, tak jak przy `R`.',
  'move.Uw': '`Uw`: dwie górne warstwy razem, zgodnie z ruchem wskazówek zegara, patrząc z góry.',
  'move.2U': '`2U`: tylko druga warstwa od góry. Jej przód idzie w lewo, tak jak przy `U`.',
  'move.3Rw': '`3Rw`: trzy prawe warstwy razem.',
  'move.3R': '`3R`: tylko trzecia warstwa od prawej.',

  'big.c1.title': '1. Biały środek',
  'big.c1.text': `Cel: cały blok środka jednej ściany biały ({block} elementów). Trzymaj kostkę tą ścianą do góry.

Buduj je paskami. Pasek to rząd białych elementów środka tak długi jak bok bloku. Zbieraj białe elementy w jednej kolumnie przedniej ściany: obracaj przód i poziome warstwy wewnętrzne (\`2U\`, \`2D\` …), które nigdy nie ruszają góry. Teraz liczą się tylko elementy środka; reszta jest szara.

Jak wstawić pasek: pasek stoi pionowo w kolumnie przedniego środka, a luka na górze to lustrzana kolumna po drugiej stronie. Warstwa wewnętrzna podnosi pasek (\`2R\`), \`U2\` obraca go nad lukę, a warstwa wraca (\`2R'\`). Powrót odstawia na miejsce wszystko inne, co ta warstwa przesunęła, więc dolny i tylny środek się nie zmieniają.

Zamienia się cała kolumna góry, więc wypełniaj górę kolumna po kolumnie. Na 4x4 pasek ma dwa elementy; na większych kostkach jest dłuższy, a warstwa to ta z jego kolumny.`,
  'big.bar': 'Pasek stojący',
  'big.bar.text': "Pasek stoi w prawej kolumnie przedniego środka, luka to lewa kolumna górnego środka: `2R` podnosi pasek, `U2` przenosi go nad lukę, `2R'` cofa warstwę.",
  'big.bar.turn': 'Pasek leżący',
  'big.bar.turn.text': "Pasek leży w górnym rzędzie przedniego środka: `F` stawia go w prawej kolumnie, potem `2R U2 2R'`.",
  'big.bar.inner': 'Pasek głębiej',
  'big.bar.inner.text': 'Pasek stoi w kolumnie bliżej środka: podnosi go warstwa tej kolumny, a luka to lustrzana kolumna po lewej. Ruchy są te same, tylko z tą warstwą.',

  'big.c2.title': '2. Żółty środek',
  'big.c2.text': `Cel: cały żółty środek, na ścianie naprzeciw białej.

Odwróć kostkę: żółty na górze, biały środek na dole. Buduj żółte paski na przodzie i wstawiaj je dokładnie jak wcześniej: warstwa w górę, \`U2\`, warstwa z powrotem. Te ruchy nigdy nie zmieniają dolnego środka, więc biały zostaje cały.

Zbieraj żółte elementy na przodzie ruchem \`F\` i poziomymi warstwami wewnętrznymi (\`2U\`, \`2D\` …): poruszają one tylko boczne środki. Nigdy nie sprowadzaj elementu samą pionową warstwą (\`2R\`, \`2L\` …) bez jej cofnięcia: zepsułoby to biały środek.`,

  'big.sides.title': '3. Trzeci i czwarty środek',
  'big.sides.text': `Cel: dwa boczne środki całe, obok siebie we właściwej kolejności: z białym na górze i zielonym z przodu czerwony jest po prawej.

Biały na górze, żółty na dole. Teraz paski leżą poziomo. Najpierw zrób zielone: zielony pasek w górnym rzędzie przedniego środka idzie na bok, którego luką jest dolny rząd, jak pokazują przypadki. Potem trzymaj kostkę zielonym do tyłu i zrób czerwone po lewej: czerwony pasek w górnym rzędzie przodu, luka w dolnym rzędzie lewego środka, i \`2U L2 2U'\`. Warstwa przenosi pasek w lewo, \`L2\` opuszcza go do rzędu luki, warstwa wraca. Górny, dolny, tylny i prawy środek się nie zmieniają.

Na kostce parzystej sprawdź kolejność, zanim zaczniesz czerwone: z białym na górze i zielonym z tyłu czerwone idzie na lewo.`,
  'big.row': 'Pasek w górnym rzędzie',
  'big.row.text': 'Pasek leży w górnym rzędzie przedniego środka, luka to dolny rząd ściany, na którą idzie: warstwa przenosi pasek, ta ściana obraca się o pół obrotu, warstwa wraca.',
  'big.row.turn': 'Pasek stojący',
  'big.row.turn.text': 'Pasek stoi w lewej kolumnie przedniego środka: `F` kładzie go w górnym rzędzie, potem jak wcześniej.',
  'big.row.inner': 'Pasek głębiej',
  'big.row.inner.text': 'Pasek leży w rzędzie niżej: zabiera go warstwa tego rzędu, a luka to lustrzany rząd przy dole.',

  'big.last.title': '4. Ostatnie dwa środki',
  'big.last.text': `Cel: wszystkie sześć środków całe.

Trzymaj kostkę białym na górze, a dwa nieukończone środki z przodu i po prawej. Paski idą z przodu na prawą ścianę: pasek w górnym rzędzie przodu, luka w dolnym rzędzie prawego środka, potem \`2U' R2 2U\`. Lewy i tylny środek zostają bez zmian. Wypełniaj prawy środek pasek po pasku; gdy jest całe, przód też jest cały.`,

  'big.edges.title': '5. Parowanie krawędzi',
  'big.edges.text': `Cel: elementy każdej krawędzi (po {pieces}) połączone w jedną całą krawędź. W tym kroku: wszystkie krawędzie górnej i dolnej warstwy; nieukończone czekają w środkowej warstwie.

Biały na górze. Znajdź dwa elementy krawędziowe o tych samych dwóch kolorach. Jeden ustaw na krawędzi z przodu po lewej, drugi na krawędzi z przodu po prawej, na różnych wysokościach i ze skrzyżowanymi kolorami: kolor, który lewy pokazuje z przodu, prawy pokazuje na prawej ścianie. Potem:

- warstwa na wysokości lewego elementu (\`2U'\` dla górnej połowy) przesuwa go do prawej krawędzi, obok jego pary;
- \`R U R'\` odkłada połączoną krawędź na górę i sprowadza nieukończoną krawędź z góry na przód po prawej;
- warstwa wraca (\`2U\`) i środki znów są całe.

Dla elementu w dolnej połowie warstwa to \`2D\`, a powrót \`2D'\`. Na większej kostce dołączaj elementy do tej samej krawędzi po jednym; na kostce nieparzystej środkowy element krawędzi zostaje w swoim rzędzie, a pozostałe do niego dochodzą. Zawsze cofaj warstwę. Gdy góra jest pełna, odwróć kostkę i tak samo wypełnij dół.`,
  'big.edges.top': 'Element w górnej połowie',
  'big.edges.top.text': "Lewy element jest w górnej połowie: `2U'` dołącza go do prawej krawędzi, `R U R'` odkłada krawędź na górę, `2U` przywraca środki.",
  'big.edges.bottom': 'Element w dolnej połowie',
  'big.edges.bottom.text': "Lewy element jest w dolnej połowie: `2D` go dołącza, `R U R'` odkłada krawędź, `2D'` przywraca środki.",
  'big.edges.inner': 'Element głębiej',
  'big.edges.inner.text': 'Element jest bliżej środka: przenosi go warstwa na jego wysokości; reszta bez zmian.',

  'big.edges2.title': '6. Ostatnie krawędzie',
  'big.edges2.text': `Cel: wszystkie krawędzie sparowane.

Gdy zostały już tylko krawędzie środkowej warstwy, \`R U R'\` nie ma już skąd wziąć nieukończonej krawędzi z góry. Użyj wtedy ruchów na ostatnie krawędzie: ustaw dwie nieukończone krawędzie z przodu po lewej i z przodu po prawej tak, żeby ich górne połowy do siebie pasowały i dolne też, i zrób \`2D R F' U R' F 2D'\`. Warstwa przesuwa dolne połowy, \`R F' U R' F\` zamienia krawędzie, nie psując sparowanych, a powrót warstwy dokańcza obie krawędzie.

Gdy zostały cztery, rób je po dwie. Na większej kostce użyj warstwy na wysokości elementów do zamiany.`,
  'big.edges2odd.title': '6. Ostatnie krawędzie',
  'big.edges2odd.text': `Cel: wszystkie krawędzie sparowane.

Gdy zostały już tylko krawędzie środkowej warstwy, \`R U R'\` nie ma już skąd wziąć nieukończonej krawędzi z góry. Użyj wtedy ruchów na ostatnie krawędzie: ustaw dwie nieukończone krawędzie z przodu po lewej i z przodu po prawej tak, żeby ich górne połowy do siebie pasowały i dolne też, i zrób \`2D R F' U R' F 2D'\`. Warstwa przesuwa dolne połowy, \`R F' U R' F\` zamienia krawędzie, nie psując sparowanych, a powrót warstwy dokańcza obie krawędzie.

Tylko kostka nieparzysta ma jeszcze jeden przypadek: w ostatniej krawędzi środkowy element jest dobrze, ale elementy po obu jego stronach są zamienione, jakby krawędź była odwrócona na obu końcach. Ustaw ją z przodu na górze i zrób ruchy z przypadku odwróconej krawędzi. Na 7x7 i większych \`Rw\` zamiast szerokiego obrotu zamienia tylko dwa elementy przy narożnikach, \`3Rw\` także następne, i tak dalej.`,
  'big.edges2.two': 'Dwie pomieszane krawędzie',
  'big.edges2.two.text': "Krawędzie z przodu po lewej i z przodu po prawej mają nawzajem swoje elementy; górne połowy do siebie pasują, dolne też: `2D R F' U R' F 2D'`.",
  'big.edges2.inner': 'Elementy głębiej',
  'big.edges2.inner.text': 'To samo z warstwą na wysokości elementów do zamiany.',
  'big.edges2.flip': 'Ostatnia krawędź odwrócona (kostka nieparzysta)',
  'big.edges2.flip.text': 'W górnej przedniej krawędzi środkowy element jest dobrze, a pozostałe elementy są zamienione: te ruchy zamieniają je z powrotem. Mieszają też resztę górnej warstwy, którą i tak ułożysz później.',

  'big.as3.title': '7. Ułóż ją jak 3x3',
  'big.as3.text': `Cel: ułożona kostka.

Każdy środek jest jednokolorowy, a każda krawędź cała. Od teraz obracaj tylko zewnętrzne ściany (\`R\`, \`U\`, \`F\` …, nigdy warstwy wewnętrznej ani ruchu z w), a kostka {size} zachowuje się jak 3x3. Ułóż ją krokami z lekcji 3x3: biały krzyż, białe narożniki, środkowa warstwa, potem żółta ściana. Przypadki tutaj to dwa kroki 3x3 pokazane na kostce {size}.

Kostka parzysta może pokazać dwa przypadki, których na 3x3 nigdy nie ma. Jeśli przy układaniu żółtego krzyża jedna albo trzy żółte krawędzie patrzą w górę, przejdź do następnego kroku (parzystość OLL). Jeśli na końcu dwie krawędzie są zamienione, a poza tym wszystko jest dobrze, przejdź do ostatniego kroku (parzystość PLL).`,
  'big.as3odd.title': '7. Ułóż ją jak 3x3',
  'big.as3odd.text': `Cel: ułożona kostka.

Każdy środek jest jednokolorowy, a każda krawędź cała. Od teraz obracaj tylko zewnętrzne ściany (\`R\`, \`U\`, \`F\` …, nigdy warstwy wewnętrznej ani ruchu z w), a kostka {size} zachowuje się jak 3x3. Ułóż ją krokami z lekcji 3x3: biały krzyż, białe narożniki, środkowa warstwa, potem żółta ściana. Przypadki tutaj to dwa kroki 3x3 pokazane na kostce {size}.

Kostka nieparzysta nie ma tu parzystości: środkowe elementy ścian i krawędzi trzymają wszystko na miejscu jak na 3x3, więc każdy przypadek znasz już z 3x3.`,

  'big.oll.title': '8. Parzystość OLL: jedna krawędź odwrócona',
  'big.oll.text': `Cel: parzysta liczba żółtych krawędzi patrzących w górę (0, 2 albo 4), jak na 3x3.

Kostka 3x3 zawsze pokazuje 0, 2 albo 4 krawędzie z żółtym na górze. Kostka {size} może pokazać jedną albo trzy: wygląda to, jakby jedna krawędź była odwrócona, co na 3x3 nie może się zdarzyć. To nie twój błąd: parowanie połączyło elementy tej krawędzi odwrotnie, a obroty zewnętrznych ścian tego nie naprawią.

Trzymaj kostkę żółtym na górze, z krawędzią, której żółty nie patrzy w górę, z przodu, i zrób algorytm. Odwraca on tę krawędź i miesza też resztę górnej warstwy, co nie ma znaczenia: układaj dalej żółty krzyż. Jego szerokie obroty obejmują wszystkie warstwy aż do środka: na kostce {size} to \`{wide}\`.`,
  'big.oll.three': 'Trzy krawędzie w górę',
  'big.oll.three.text': 'Trzy żółte krawędzie patrzą w górę, przednia nie: algorytm ją odwraca i wszystkie cztery patrzą w górę.',
  'big.oll.one': 'Jedna krawędź w górę',
  'big.oll.one.text': 'Tylko jedna żółta krawędź patrzy w górę; ustaw z przodu taką, która nie patrzy. Po algorytmie w górę patrzą dwie i kroki 3x3 idą dalej.',

  'big.pll.title': '9. Parzystość PLL: dwie krawędzie zamienione',
  'big.pll.text': `Cel: ułożona kostka.

Na końcu kostka {size} może mieć zamienione tylko dwie krawędzie albo w ostatnich krokach żółte krawędzie lub narożniki nigdy nie pasują wszystkie, ile razy byś nie powtarzał algorytmów 3x3. To też jest parzystość: kostka 3x3 nigdy nie zamienia tylko dwóch elementów.

Trzymaj kostkę żółtym na górze, a dwie zamienione krawędzie z przodu i z tyłu góry, i zrób algorytm: zamienia te dwie krawędzie i niczego więcej nie zmienia. Jeśli zamienione są dwie sąsiednie krawędzie, i tak zrób algorytm raz, a potem dokończ krokami ostatniej warstwy z 3x3. Wewnętrzna warstwa algorytmu to wszystkie warstwy wewnętrzne aż do środka: na 4x4 tylko \`2R\`; na kostce {size} obraca je \`{wide}2 R2\` (szeroki obrót, a potem zewnętrzna ściana obrócona z powrotem).`,
  'big.pll.swap': 'Zamienione krawędzie z przodu i z tyłu',
  'big.pll.swap.text': 'Górna przednia i górna tylna krawędź zamieniły się miejscami: algorytm zamienia je z powrotem.',

  // The guided solve's own parts (core/lessons/guide.js, guidebig.js).
  'guide.hold': "Obróć całą kostkę",
  'guide.hold.text': "Zmienia się tylko to, jak ją trzymasz: obróć całą kostkę jak na pokazie, żeby następny krok zaczął się z właściwej strony.",
  'guide.flip': "Odwróć kostkę",
  'guide.flip.text': "Odwróć całą kostkę do góry nogami (z2): gotowa warstwa idzie na dół.",
  'guide.out': "Przygotuj element",
  'guide.out.text': "Te ruchy przenoszą element (albo pasek) tam, gdzie zaczyna się następny przypadek; nie psują niczego gotowego.",
  'guide.align': "Ustaw górną warstwę",
  'guide.align.text': "Obracaj górę, aż jej boki będą pasować do warstw poniżej.",
  'guide.twist': "Obróć róg",
  'guide.twist.text': "`R' D' R D` po dwa razy, aż prawy przedni górny róg pokaże żółty na górze; warstwy poniżej wyglądają na pomieszane, dopóki wszystkie cztery nie będą gotowe.",
  'guide.next': "Następny róg",
  'guide.next.text': "Obróć tylko górę: następny róg przychodzi z przodu po prawej.",
  'guide.piece': "Zamień trzy elementy środka",
  'guide.piece.text': "Gdy nie ma już paska do przeniesienia, te ruchy zamieniają trzy elementy środka i nic więcej: jeden element trafia na swoją ścianę.",
  'guide.wing': "Zamień trzy elementy krawędzi",
  'guide.wing.text': "Krótka zamiana (plaster, ściana, plaster z powrotem, ściana z powrotem) przenosi trzy elementy krawędzi i nic gotowego: jeden element trafia do swojej krawędzi.",
  'guide.ring': "Zamień dwa elementy jednej krawędzi",
  'guide.ring.text': "Odwrócenie na jednym plastrze: dwa elementy tego plastra w górnej przedniej krawędzi zamieniają się miejscami; środki zostają, jakie są.",

  'morphix4.intro.title': "Mastermorphix 4x4",
  'morphix5.intro.title': "Mastermorphix 5x5",
  'morphix4.intro.text': "Mastermorphix 4x4 to 4x4 wewnątrz czterokolorowej piramidy: każda warstwa obraca się jak w 4x4, a części mają inne kształty.\n\nUkłada się go jak 4x4 (środki, krawędzie, potem jak 3x3), z jednym krokiem więcej: każda część środka ma własne miejsce, które widać po kształcie.\n\nNazwy kolorów w krokach są jak w kostce; tutaj patrz na części. 3D odtwarza każdy krok na tej łamigłówce.",
  'morphix5.intro.text': "Mastermorphix 5x5 to 5x5 wewnątrz czterokolorowej piramidy: każda warstwa obraca się jak w 5x5, a części mają inne kształty.\n\nUkłada się go jak 5x5 (środki, krawędzie, potem jak 3x3), z jednym krokiem więcej: każda część środka ma własne miejsce, które widać po kształcie.\n\nNazwy kolorów w krokach są jak w kostce; tutaj patrz na części. 3D odtwarza każdy krok na tej łamigłówce.",
  'morphix5.centres.title': "Ostatni krok: środki na swoje miejsca",
  'morphix5.centres.text': "Cel: każda część środka na swoim miejscu i we właściwą stronę, łamigłówka ułożona.\n\n- Najpierw spójrz na sam środek każdej ściany: obrócony popraw dwoma pierwszymi przypadkami.\n- Potem ustaw części wokół niego cyklami trzech. W razie potrzeby najpierw obróć całą łamigłówkę (x, y, z) lub ścianę, zrób cykl i cofnij ten obrót.",
  'morphix5.centres.half': "Jeden środek obrócony o pół obrotu",
  'morphix5.centres.half.text': "Górny środek jest obrócony o pół obrotu: `R U R' U` pięć razy.",
  'morphix5.centres.quarter': "Dwa środki obrócone o ćwierć obrotu",
  'morphix5.centres.quarter.text': "Górny i przedni środek są obrócone o ćwierć obrotu w przeciwne strony: `4Rw R' U 4Rw' R U'` pięć razy. `4Rw R'` obraca razem trzy środkowe warstwy.",
  'morphix5.centres.corners': "Trzy środki narożne",
  'morphix5.centres.corners.text': "Krążą trzy części w rogach przedniego środka i nic innego się nie rusza: `2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2`.",
  'morphix5.centres.beside': "Trzy środki krawędziowe",
  'morphix5.centres.beside.text': "Krążą trzy części tuż przy środku przedniej ściany i nic innego się nie rusza: `2U2 3R2 F 2U2 F' 3R2 F 2U2 F' 2U2`.",
};
