// Lekcje łamigłówek po polsku (klucze: core/lessons/twisty.js; format: core/lessons/words.js).
export default {
  // ---------- Pyraminx ----------
  'pyraminx.method': 'Metoda dla początkujących: czubki, środki, żółte krawędzie, ostatnie trzy krawędzie',
  'pyraminx.intro.title': 'Elementy Pyraminxa',
  'pyraminx.intro.text': `Pyraminx to piramida o czterech ścianach: tutaj zielona z przodu, niebieska po prawej, czerwona po lewej i żółta na dole. Wybierz poniżej rodzaj elementów i patrz na ruchy: ten rodzaj zostaje kolorowy, reszta jest szara.

- Czubki (4): małe wierzchołki. Każdy obraca się osobno i nigdy nie opuszcza swojego narożnika.
- Środki (4): trzykolorowe elementy tuż pod każdym czubkiem. One też zostają w swoim narożniku; tylko się w nim obracają.
- Krawędzie (6): po dwa kolory, między dwoma narożnikami. To one naprawdę wędrują po układance.

Plan: obróć czubki tak, żeby pasowały, ustaw środki wokół żółtej ściany, wstaw trzy żółte krawędzie, a potem ułóż ostatnie trzy krawędzie na górze.`,
  'pyraminx.intro.tips': 'Czubki',
  'pyraminx.intro.axials': 'Środki',
  'pyraminx.intro.edges': 'Krawędzie',
  'pyraminx.notation.title': 'Jak zapisuje się ruchy',
  'pyraminx.notation.text': `Trzymaj Pyraminx żółtą ścianą w dół i jedną ścianą do siebie. Każdy narożnik ma literę: \`U\` górny, \`L\` lewy, \`R\` prawy, \`B\` tylny.

- Wielka litera obraca ten narożnik z dwiema warstwami (czubek i środek razem z krawędziami wokół nich) o jedną trzecią obrotu, zgodnie z ruchem wskazówek zegara, patrząc na narożnik z zewnątrz.
- Mała litera obraca tylko czubek: \`u\`, \`l\`, \`r\`, \`b\`.
- ' obraca w drugą stronę: \`U'\`.

Naciśnij każdy ruch poniżej, żeby go zobaczyć.`,
  'move.pyraminx.U': '`U`: górny narożnik z dwiema warstwami, zgodnie z ruchem wskazówek, patrząc z góry. Trzy górne krawędzie przesuwają się w prawo.',
  'move.pyraminx.Ui': "`U'`: ta sama górna część w drugą stronę. `U`, a potem `U'` przywracają wszystko.",
  'move.pyraminx.u': '`u`: tylko górny czubek, zgodnie z ruchem wskazówek. Nic innego się nie rusza, więc czubki można poprawić w dowolnej chwili.',
  'move.pyraminx.L': '`L`: lewy narożnik z dwiema warstwami, zgodnie z ruchem wskazówek, patrząc na ten narożnik.',
  'move.pyraminx.R': '`R`: prawy narożnik z dwiema warstwami, zgodnie z ruchem wskazówek, patrząc na ten narożnik.',
  'move.pyraminx.B': '`B`: tylny narożnik z dwiema warstwami, zgodnie z ruchem wskazówek, patrząc na niego od tyłu.',

  'pyraminx.tips.title': '1. Czubki',
  'pyraminx.tips.text': `Cel: każdy czubek pokazuje te same kolory co środek tuż pod nim.

Spójrz na jeden narożnik: środek pod czubkiem ma trzy kolory. Obracaj czubek (\`u\`, \`l\`, \`r\` albo \`b\`, lub to samo z '), aż jego kolory przedłużą kolory środka. Czubek zawsze potrzebuje najwyżej jednego obrotu w jedną albo w drugą stronę.

To najłatwiejszy krok i nic go później nie psuje: większe obroty przenoszą czubek razem ze środkiem.`,
  'pyraminx.tips.one': 'Górny czubek',
  'pyraminx.tips.one.text': 'Górny czubek jest obrócony względem swojego środka: `u` obraca go z powrotem.',
  'pyraminx.tips.back': 'Tylny czubek',
  'pyraminx.tips.back.text': "Tylny czubek nie pasuje: `b'` obraca go przeciwnie do ruchu wskazówek, żeby zgodził się ze środkiem.",
  'pyraminx.tips.all': 'Wszystkie cztery',
  'pyraminx.tips.all.text': "Żaden z czterech czubków nie pasuje. Popraw je po kolei: `u`, `l'`, `r` i `b`.",

  'pyraminx.centres.title': '2. Środki wokół żółtej ściany',
  'pyraminx.centres.text': `Cel: trzy środki, które dotykają żółtej ściany (lewy, prawy i tylny), pokazują żółty w dół, a ich pozostałe kolory zgadzają się ze sobą.

Każdy środek może stać tylko na trzy sposoby. Obracaj \`L\`, \`R\` albo \`B\`, aż żółty tego środka będzie skierowany w dół. Czubki obracają się razem z nimi i dalej pasują. Górny narożnik na razie nie ma znaczenia.

Spójrz od dołu: na żółtej ścianie widać teraz żółty trójkąt na środku każdego narożnika, a każda ściana boczna ma ten sam kolor na swoich dwóch dolnych środkach.`,
  'pyraminx.centres.one': 'Jeden środek źle',
  'pyraminx.centres.one.text': 'Tylko lewy środek jest źle obrócony: `L` obraca go, razem z czubkiem, na miejsce.',
  'pyraminx.centres.two': 'Dwa środki źle',
  'pyraminx.centres.two.text': "Prawy i tylny środek są źle: `R'`, a potem `B`, po jednym.",

  'pyraminx.layer.title': '3. Żółte krawędzie',
  'pyraminx.layer.text': `Cel: cała żółta ściana, a na każdym boku dolny rząd w jednym kolorze. To jest pierwsza warstwa.

Znajdź krawędź z żółtym. Jej drugi kolor mówi, gdzie ma trafić: na bok, którego środki mają ten kolor. Obracaj \`U\`, aż krawędź będzie na górze tego boku, potem zobacz, gdzie patrzy jej żółty, i użyj przypadku. Pokazane przypadki wstawiają przednią krawędź (zielono-żółtą); przy innych krawędziach trzymaj układankę tym bokiem do siebie.

Krawędź jest już na dole, ale źle: wyjmij ją jednym z przypadków i wstaw ponownie.`,
  'pyraminx.layer.left': 'Na górze, żółty w lewo',
  'pyraminx.layer.left.text': "Krawędź jest na górze po lewej stronie przodu, zielony z przodu, żółty na lewej ścianie: `R U' R'`.",
  'pyraminx.layer.right': 'Na górze, żółty w prawo',
  'pyraminx.layer.right.text': "Krawędź jest na górze po prawej stronie przodu, zielony z przodu, żółty na prawej ścianie: `L' U L`.",
  'pyraminx.layer.front': 'Na górze, żółty z przodu',
  'pyraminx.layer.front.text': "Krawędź jest na górze po prawej, żółty z przodu: `U R U' R'`.",

  'pyraminx.last.title': '4. Ostatnie trzy krawędzie',
  'pyraminx.last.text': `Cel: ułożona układanka.

Została tylko górna część: jej środek i trzy górne krawędzie. Najpierw obracaj \`U\`, aż górny środek zgodzi się ze ścianami (przypadek "Góra obrócona"). Potem spójrz na górne krawędzie ścian bocznych:

- każda ściana pokazuje na górze kolor ściany po swojej prawej: krawędzie krążą w jedną stronę;
- każda ściana pokazuje kolor ściany po swojej lewej: krążą w drugą stronę;
- krawędzie są na swoich miejscach, ale dwie są odwrócone: odwrócenie.

Jeśli dwie krawędzie są odwrócone i do tego przesunięte, najpierw zrób jeden z cykli i spójrz jeszcze raz.`,
  'pyraminx.last.right': 'Cykl, kolor z prawej',
  'pyraminx.last.right.text': "Każdy bok pokazuje na górnej krawędzi kolor ściany po swojej prawej: `R U R' U R U R'`.",
  'pyraminx.last.left': 'Cykl, kolor z lewej',
  'pyraminx.last.left.text': "Każdy bok pokazuje na górnej krawędzi kolor ściany po swojej lewej: `R' U' R U' R' U' R`.",
  'pyraminx.last.flip': 'Dwie krawędzie odwrócone',
  'pyraminx.last.flip.text': "Dwie przednie górne krawędzie są na miejscu, ale odwrócone: `R' L R L' U L' U' L`.",
  'pyraminx.last.turn': 'Góra obrócona',
  'pyraminx.last.turn.text': 'Górny środek z krawędziami jest przesunięty o jedną trzecią: `U` obraca górę z powrotem na miejsce.',

  // ---------- Skewb ----------
  'skewb.method': 'Metoda dla początkujących: żółta ściana, środki, narożniki',
  'skewb.intro.title': 'Elementy Skewba',
  'skewb.intro.text': `Skewb wygląda jak kostka, ale obraca się wokół narożników: każdy ruch przesuwa połowę układanki, przeciętą po przekątnej. Wybierz poniżej rodzaj elementów, żeby zobaczyć, jak się ruszają.

- Narożniki (8): po trzy kolory.
- Środki (6): kwadrat na środku każdej ściany, jeden kolor. One też się ruszają, inaczej niż na 3x3.

Kolory: biały na górze, żółty na dole, zielony z przodu, czerwony po prawej. Plan: najpierw żółta ściana (jej środek i cztery narożniki), potem pięć pozostałych środków, potem górne narożniki.`,
  'skewb.intro.corners': 'Narożniki',
  'skewb.intro.centres': 'Środki',
  'skewb.notation.title': 'Jak zapisuje się ruchy',
  'skewb.notation.text': `Ruch nazywa się od narożnika, wokół którego się obraca: \`UFR\` to narożnik góra-przód-prawo, \`DBL\` dół-tył-lewo i tak dalej. Ruch obraca połowę układanki wokół tego narożnika o jedną trzecią obrotu, zgodnie z ruchem wskazówek zegara, patrząc prosto na narożnik. ' obraca w drugą stronę.

Inne poradniki dają czterem narożnikom jedną literę (R, U, L, B); tutaj każdy narożnik ma pełną nazwę, więc ruch zawsze mówi dokładnie, który narożnik trzymać.

Naciśnij każdy ruch poniżej, żeby go zobaczyć.`,
  'move.skewb.UFR': '`UFR`: połowa wokół narożnika góra-przód-prawo, zgodnie z ruchem wskazówek, patrząc od strony narożnika. Trzy ściany narożnika przechodzą jedna w drugą.',
  'move.skewb.UFRi': "`UFR'`: ta sama połowa w drugą stronę. `UFR`, a potem `UFR'` przywracają układankę.",
  'move.skewb.UBL': '`UBL`: połowa wokół narożnika góra-tył-lewo.',
  'move.skewb.DFR': '`DFR`: połowa wokół narożnika dół-przód-prawo; rusza część żółtej ściany.',

  'skewb.layer.title': '1. Żółta ściana',
  'skewb.layer.text': `Cel: cała żółta ściana (jej środek i cztery narożniki), a boczne kolory każdego narożnika zgodne ze środkami obok.

Zacznij z żółtym środkiem na dole. Żółty narożnik należy między dwa środki w jego pozostałych kolorach. Większość narożników wchodzi jednym albo dwoma ruchami: ustaw narożnik nad jego miejscem, potem obróć go w dół. Pilnuj pozostałych żółtych narożników: ruch, który podniesie któryś z nich, trzeba cofnąć.

Przypadki pokazują ostatni narożnik (czerwono-żółto-zielony, z przodu po prawej na dole).`,
  'skewb.layer.left': 'Na górze z przodu po lewej',
  'skewb.layer.left.text': "Narożnik jest u góry z przodu po lewej, żółty w lewo: `UFR'` obraca go w dół na miejsce.",
  'skewb.layer.back': 'Na górze z tyłu po prawej',
  'skewb.layer.back.text': 'Narożnik jest u góry z tyłu po prawej, żółty do tyłu: `UFR` obraca go w dół.',
  'skewb.layer.twisted': 'Na miejscu, obrócony',
  'skewb.layer.twisted.text': "Narożnik jest na swoim miejscu, żółty z przodu: `UFL UFR UFL' UFR'` obraca go właściwie.",
  'skewb.layer.up': 'Na górze, żółty w górę',
  'skewb.layer.up.text': "Narożnik jest u góry z tyłu po prawej, żółty na górze: `UFR' UFL UFR' UFL'`.",

  'skewb.centres.title': '2. Środki',
  'skewb.centres.text': `Cel: wszystkie sześć środków na miejscu, żółta ściana dalej cała.

Trzymaj żółty na dole. Cztery boczne środki i górny mogą być pomieszane; narożniki w tym kroku nie mają znaczenia. Narzędziem jest sledgehammer \`UFR' UFL UFR UFL'\` i jego lustrzane odbicie: dwa takie z dwóch stron przesuwają w kółko trzy środki i zostawiają żółtą ścianę bez zmian.

Znajdź trzy środki, które krążą (każdy na miejscu następnego), i użyj przypadku. Jeśli zamienione są dwie pary, użyj ostatniego przypadku.`,
  'skewb.centres.right': 'Góra, przód i tył',
  'skewb.centres.right.text': "Niebieski jest na górze, biały z przodu, zielony z tyłu: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'skewb.centres.left': 'W drugą stronę',
  'skewb.centres.left.text': "Niebieski z przodu, biały z tyłu, zielony na górze: `UFR' UFL UFR UFL' UBL' UBR UBL UBR'`.",
  'skewb.centres.pairs': 'Dwie pary zamienione',
  'skewb.centres.pairs.text': "Przód zamieniony z tyłem, lewa z prawą: `(UBL UBR UFL' UFR')x2 UFL UFR UBR UFL UBR' UFL' UBR' UFR'`.",

  'skewb.corners.title': '3. Górne narożniki',
  'skewb.corners.text': `Cel: ułożona układanka.

Zostały tylko cztery górne narożniki. Gdy żółta ściana i środki są na miejscu, narożniki zawsze są na właściwych miejscach; mogą być tylko obrócone (biały nie na górze). Podwójny sledgehammer, \`(UFR' UFL UFR UFL')x2\`, obraca wszystkie cztery górne narożniki i nic więcej.

Zobacz, gdzie patrzą białe naklejki górnych narożników, i wybierz przypadek. Jeśli twojego nie ma, zrób raz pierwszy przypadek i spójrz jeszcze raz.`,
  'skewb.corners.four': 'Cztery obrócone',
  'skewb.corners.four.text': "Żaden górny narożnik nie ma białego na górze, tak jak na obrazku: `(UFR' UFL UFR UFL')x2`.",
  'skewb.corners.other': 'Cztery obrócone, w drugą stronę',
  'skewb.corners.other.text': "Wszystkie cztery są obrócone w drugą stronę: `(UFL UFR' UFL' UFR)x2`.",
  'skewb.corners.two': 'Dwa obrócone',
  'skewb.corners.two.text': "Obrócone są tylko dwa przeciwległe narożniki (z przodu po prawej i z tyłu po lewej): dwa podwójne sledgehammery, `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",

  // ---------- Skewb Diamond ----------
  'diamond.method': 'Metoda dla początkujących: trzy narożniki, pozostałe trzy, potem wolne trójkąty',
  'diamond.intro.title': 'Elementy Skewb Diamond',
  'diamond.intro.text': `Skewb Diamond to oktaedr: osiem trójkątnych ścian, każda w innym kolorze. Obraca się jak Skewb: połowa układanki obraca się o jedną trzecią obrotu wokół środka ściany.

Ta metoda obraca tylko cztery ściany: pomarańczową (góra, przód, lewo), czerwoną (góra, tył, prawo), zieloną (dół, przód, prawo) i żółtą (dół, tył, lewo). Żadne dwie z nich nie mają wspólnej krawędzi.

- Narożniki (6): wierzchołki, po cztery kolory. Muszą trafić na swoje miejsca i stać właściwą stroną do góry.
- Stałe trójkąty (4): środki czterech obracanych ścian. Obracają się tylko w miejscu, więc nigdy go nie opuszczają: pokazują, gdzie należy każdy kolor.
- Wolne trójkąty (4): środki pozostałych czterech ścian (białej, fioletowej, niebieskiej i różowej). Wędrują ze ściany na ścianę.

Plan: górny, lewy i tylny narożnik; potem przedni, prawy i dolny; potem cztery wolne trójkąty.`,
  'diamond.intro.corners': 'Narożniki',
  'diamond.intro.fixed': 'Stałe trójkąty',
  'diamond.intro.free': 'Wolne trójkąty',
  'diamond.notation.title': 'Jak zapisuje się ruchy',
  'diamond.notation.text': `Ruch nazywa się od ściany, wokół której się obraca: \`UBR\` to czerwona ściana góra-tył-prawo, \`DFR\` zielona ściana dół-przód-prawo. Połowa układanki wokół tej ściany obraca się o jedną trzecią obrotu, zgodnie z ruchem wskazówek zegara, patrząc prosto na ścianę. ' obraca w drugą stronę.

Ta lekcja obraca tylko cztery ściany: \`UFL\` (pomarańczową), \`UBR\` (czerwoną), \`DFR\` (zieloną) i \`DBL\` (żółtą). Naciśnij każdy ruch poniżej, żeby go zobaczyć.`,
  'move.diamond.UBR': '`UBR`: połowa wokół czerwonej ściany (góra, tył, prawo), zgodnie z ruchem wskazówek, patrząc od strony tej ściany.',
  'move.diamond.UBRi': "`UBR'`: ta sama połowa w drugą stronę.",
  'move.diamond.UFL': '`UFL`: połowa wokół pomarańczowej ściany (góra, przód, lewo).',
  'move.diamond.DFR': '`DFR`: połowa wokół zielonej ściany (dół, przód, prawo).',
  'move.diamond.DBL': '`DBL`: połowa wokół żółtej ściany (dół, tył, lewo).',

  'diamond.top.title': '1. Górny, lewy i tylny narożnik',
  'diamond.top.text': `Cel: trzy narożniki wokół fioletowej ściany (górny, lewy i tylny wierzchołek) na miejscu i właściwą stroną do góry. Narożnik jest dobrze, gdy każdy z jego czterech kolorów leży na ścianie tego koloru; stałe trójkąty pokazują, gdzie należy każdy kolor.

Wypełniaj miejsca po kolei. Trzymaj układankę tak, żeby wypełniane miejsce było górnym wierzchołkiem: obrót całej układanki wokół zielonej ściany przenosi tam lewy albo tylny wierzchołek. Znajdź narożnik wśród przedniego, prawego i dolnego i sprowadź go do dolnego wierzchołka ruchem \`DFR\`. Trzy ruchy wynoszą go w górę; które trzy, zależy od tego, jak stoi: \`UBR' DFR' UBR\` albo \`UFL DFR UFL'\`. Jeśli dotrze do góry nogami, \`UBR' DBL DFR' UBR UFL'\` odwraca go w miejscu. Jeśli potrzebny narożnik stoi na złym górnym miejscu, najpierw wstaw tam dowolny dolny narożnik, żeby go wybić.

Przedni, prawy i dolny narożnik oraz wolne trójkąty mogą się pomieszać: przyjdą później.`,
  'diamond.top.right': 'Czerwony na żółtej',
  'diamond.top.right.text': "Narożnik jest w dolnym wierzchołku, jego czerwona naklejka (kolor prawej ściany) na żółtej ścianie: `UBR' DFR' UBR`.",
  'diamond.top.left': 'Czerwony na zielonej',
  'diamond.top.left.text': "To samo miejsce, czerwona naklejka na zielonej ścianie: `UFL DFR UFL'`.",
  'diamond.top.turn': 'W prawym wierzchołku',
  'diamond.top.turn.text': "Narożnik jest w prawym wierzchołku: `DFR` sprowadza go do dolnego, potem `UBR' DFR' UBR`.",
  'diamond.top.flip': 'Do góry nogami',
  'diamond.top.flip.text': "Narożnik jest w górnym wierzchołku, ale do góry nogami: `UBR' DBL DFR' UBR UFL'`.",

  'diamond.bottom.title': '2. Przedni, prawy i dolny narożnik',
  'diamond.bottom.text': `Cel: wszystkie sześć narożników na miejscu i właściwą stroną do góry.

Trzy pozostałe narożniki leżą wokół zielonej ściany, więc \`DFR\` porusza nimi i żadnym innym. Obracaj, aż będą na swoich miejscach. Wtedy do góry nogami stoją dwa albo żaden, nigdy jeden. \`DFR UFL' DBL UBR DBL' UFL\` odwraca przedni i prawy narożnik i nie rusza pozostałych: trzymaj układankę tak, żeby dwa do odwrócenia były z przodu i po prawej (obróć ją wokół zielonej ściany).`,
  'diamond.bottom.turn': 'Jeden ruch',
  'diamond.bottom.turn.text': 'Trzy narożniki krążą: `DFR`.',
  'diamond.bottom.back': 'W drugą stronę',
  'diamond.bottom.back.text': "Krążą w drugą stronę: `DFR'`.",
  'diamond.bottom.twist': 'Dwa do góry nogami',
  'diamond.bottom.twist.text': "Wszystkie na miejscu, przedni i prawy narożnik do góry nogami: `DFR UFL' DBL UBR DBL' UFL`.",

  'diamond.centres.title': '3. Wolne trójkąty',
  'diamond.centres.text': `Cel: ułożona układanka.

Zostały tylko cztery wolne trójkąty (biały, fioletowy, niebieski i różowy); poniższe sekwencje nie ruszają niczego innego. Jeśli jeden z nich już jest na swojej ścianie, trzymaj układankę tak, żeby był na górze z tyłu po lewej (naprzeciw zielonej ściany, nadal obracając te same cztery ściany). \`(UFL UBR' UFL' UBR')x2\` przesuwa pozostałe trzy w jedną stronę, \`(UBR UFL UBR UFL')x2\` w drugą.

Jeśli żaden nie jest na swojej ścianie, są zamienione w dwóch parach: trzymaj układankę tak, żeby trójkąty góra-tył-lewo i góra-przód-prawo tworzyły jedną parę, i użyj \`UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'\`.`,
  'diamond.centres.anti': 'Trzy krążą',
  'diamond.centres.anti.text': "Fioletowy jest dobrze; biały, niebieski i różowy krążą: `(UFL UBR' UFL' UBR')x2`.",
  'diamond.centres.clock': 'W drugą stronę',
  'diamond.centres.clock.text': "Fioletowy jest dobrze; pozostałe trzy krążą w drugą stronę: `(UBR UFL UBR UFL')x2`.",
  'diamond.centres.swap': 'Dwie pary',
  'diamond.centres.swap.text': "Żaden nie jest dobrze: fioletowy i biały są zamienione, tak samo niebieski i różowy: `UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'`.",

  // ---------- Dino ----------
  'dino.method': 'Metoda dla początkujących: trzy krawędzie wokół jednego narożnika, sześć obok nich, ostatnie trzy',
  'dino.intro.title': 'Elementy kostki Dino',
  'dino.intro.text': `Kostka Dino ma tylko krawędzie: dwanaście elementów, po dwa kolory. Ruch obraca jeden narożnik i trzy krawędzie wokół niego o jedną trzecią obrotu. Kolory jak na 3x3: biały na górze, żółty na dole, zielony z przodu, czerwony po prawej.

Ponieważ nie ma środków, to krawędzie decydują, gdzie jest każdy kolor. Krawędź nigdy nie może stać odwrócona na swoim miejscu: taka, która wygląda na odwróconą, jest w złym miejscu.

Plan: trzy krawędzie wokół narożnika dół-tył-lewo, sześć krawędzi obok nich, potem ostatnie trzy wokół narożnika góra-przód-prawo.`,
  'dino.intro.first': 'Pierwsze trzy',
  'dino.intro.middle': 'Środkowe sześć',
  'dino.intro.last': 'Ostatnie trzy',
  'dino.notation.title': 'Jak zapisuje się ruchy',
  'dino.notation.text': `Ruch nazywa się od swojego narożnika: \`UFR\` góra-przód-prawo, \`DFR\` dół-przód-prawo. Obraca trzy krawędzie wokół tego narożnika o jedną trzecią obrotu, zgodnie z ruchem wskazówek zegara, patrząc na narożnik. ' obraca w drugą stronę.

Naciśnij każdy ruch poniżej, żeby go zobaczyć.`,
  'move.dino.UFR': '`UFR`: trzy krawędzie wokół narożnika góra-przód-prawo krążą zgodnie z ruchem wskazówek, patrząc od strony narożnika.',
  'move.dino.UFRi': "`UFR'`: te same trzy krawędzie w drugą stronę.",
  'move.dino.UFL': '`UFL`: trzy krawędzie wokół narożnika góra-przód-lewo.',
  'move.dino.UBL': '`UBL`: trzy krawędzie wokół narożnika góra-tył-lewo.',
  'move.dino.DFR': '`DFR`: trzy krawędzie wokół narożnika dół-przód-prawo.',

  'dino.first.title': '1. Trzy krawędzie wokół jednego narożnika',
  'dino.first.text': `Cel: trzy krawędzie wokół narożnika dół-tył-lewo: żółto-niebieska (dół tył), żółto-pomarańczowa (dół lewo) i niebiesko-pomarańczowa (tył lewo).

Wstawia się je na oko, jedna po drugiej, ruchami narożników, które nie dotykają już ułożonych. Sprawdź, czy żółty, niebieski i pomarańczowy idą wokół tego narożnika w tej samej kolejności co na ułożonej kostce; w lustrzanej kolejności ostatnie krawędzie nie będą pasować.

Przypadki pokazują ostatnią z trzech, niebiesko-pomarańczową.`,
  'dino.first.back': 'Na górze z tyłu',
  'dino.first.back.text': "Niebiesko-pomarańczowa jest na górze z tyłu, niebieski w górę: `UBL'`.",
  'dino.first.left': 'Na górze po lewej',
  'dino.first.left.text': 'Jest na górze po lewej, pomarańczowy w górę: `UBL`.',
  'dino.first.far': 'Z przodu po lewej',
  'dino.first.far.text': 'Jest z przodu po lewej, pomarańczowy w lewo: `UFL` wynosi ją w górę, potem `UBL`.',

  'dino.middle.title': '2. Sześć obok nich',
  'dino.middle.text': `Cel: sześć krawędzi, które stykają się z pierwszymi trzema: dół przód, dół prawo, przód lewo, góra lewo, góra tył i tył prawo.

Każda wchodzi trzema ruchami, a pierwsze trzy krawędzie nigdy się nie ruszają. Obróć narożnik wypełnianego miejsca tak, żeby stojąca tam zła krawędź przeszła obok wolnego narożnika; obracaj wolny narożnik, aż właściwa krawędź stanie na tym wspólnym miejscu; obróć pierwszy narożnik z powrotem. Pod koniec wolnym narożnikiem jest góra-przód-prawo (jego trzy krawędzie nie są jeszcze ułożone):
- góra lewo: \`UFL\`, potem \`UFR\` albo \`UFR'\`, potem \`UFL'\`;
- dół przód: \`DFR\`, potem \`UFR\` albo \`UFR'\`, potem \`DFR'\`.
Dopóki wolnych miejsc jest więcej, krawędź często wchodzi jednym ruchem.

Przypadki pokazują ostatnią z sześciu.`,
  'dino.middle.side': 'Z przodu po prawej',
  'dino.middle.side.text': "Pomarańczowo-biała (góra lewo) jest z przodu po prawej, pomarańczowy do ciebie: `UFL UFR UFL'`.",
  'dino.middle.top': 'Z góry po prawej',
  'dino.middle.top.text': "Pomarańczowo-biała jest na górze po prawej, biały w górę: `UFL UFR' UFL'`.",
  'dino.middle.down': 'Dół przód',
  'dino.middle.down.text': "Żółto-zielona (dół przód) jest na górze z przodu, żółty w górę: `DFR UFR' DFR'`.",

  'dino.last.title': '3. Ostatnie trzy',
  'dino.last.text': `Cel: ułożona układanka.

Zostały tylko trzy krawędzie wokół narożnika góra-przód-prawo. Gdy wszystkie pozostałe są na miejscu, te są albo dobrze, albo jeden ruch tego narożnika od celu: \`UFR\` albo \`UFR'\`. Jeśli nie da się ich dopasować, pierwsze trzy krawędzie stoją w lustrzanej kolejności (zob. krok 1).`,
  'dino.last.clock': 'W jedną stronę',
  'dino.last.clock.text': 'Trzy krążą: `UFR`.',
  'dino.last.anti': 'W drugą stronę',
  'dino.last.anti.text': "Krążą w drugą stronę: `UFR'`.",

  // ---------- 2x2x3 ----------
  'tower.method': 'Metoda dla początkujących: żółta warstwa, środek, biała warstwa',
  'tower.intro.title': 'Elementy 2x2x3',
  'tower.intro.text': `2x2x3 to 2x2 z dodatkową środkową warstwą. Góra i dół obracają się o ćwierć obrotu; cztery boki tylko o pół obrotu, inaczej układanka zmieniłaby kształt.

- Dolne narożniki (4) z żółtym, górne narożniki (4) z białym.
- Elementy środkowe (4): po dwa kolory, między górnymi a dolnymi narożnikami.

Ponieważ boki obracają się tylko o pół obrotu, biały albo żółty narożnika zawsze patrzy w górę albo w dół. Plan: żółta warstwa, potem środek, potem białe narożniki.`,
  'tower.intro.bottom': 'Żółta warstwa',
  'tower.intro.middle': 'Środek',
  'tower.intro.top': 'Biała warstwa',
  'tower.notation.title': 'Jak zapisuje się ruchy',
  'tower.notation.text': `Jak na 3x3: \`U\` obraca górę o ćwierć obrotu zgodnie z ruchem wskazówek zegara, patrząc z góry, \`D\` dół (zgodnie z ruchem wskazówek, patrząc od dołu), ' w drugą stronę. Boki obracają się tylko o pół obrotu: \`R2\`, \`L2\`, \`F2\`, \`B2\` (pół obrotu prawej połowy i tak dalej).

Naciśnij każdy ruch poniżej, żeby go zobaczyć.`,
  'move.tower.U': '`U`: górna warstwa o ćwierć obrotu, zgodnie z ruchem wskazówek, patrząc z góry.',
  'move.tower.Ui': "`U'`: górna warstwa w drugą stronę.",
  'move.tower.D': '`D`: dolna warstwa o ćwierć obrotu, zgodnie z ruchem wskazówek, patrząc od dołu.',
  'move.tower.R2': '`R2`: cała prawa połowa (góra, środek i dół) o pół obrotu: górne prawe narożniki idą w dół, a dolne w górę.',
  'move.tower.F2': '`F2`: przednia połowa o pół obrotu.',

  'tower.bottom.title': '1. Żółta warstwa',
  'tower.bottom.text': `Cel: cztery żółte narożniki na dole, każdy między właściwymi kolorami.

Pierwsze narożniki wstaw na oko ruchami o pół obrotu. Ostatni ustaw w górnej warstwie dokładnie nad jego miejscem ruchem \`U\`, potem użyj przypadku: zejdzie w dół, nie ruszając pozostałych żółtych narożników.

Przypadki pokazują ostatni narożnik, czerwono-żółto-zielony (z przodu po prawej, na dole).`,
  'tower.bottom.above': 'Dokładnie nad miejscem',
  'tower.bottom.above.text': "Narożnik jest dokładnie nad swoim miejscem, żółty w górę: `R2 U R2 U' R2`.",
  'tower.bottom.back': 'Z tyłu',
  'tower.bottom.back.text': "Jest na górze z tyłu po prawej: `U` ustawia go nad jego miejscem, potem `R2 U R2 U' R2`.",

  'tower.middle.title': '2. Środek',
  'tower.middle.text': `Cel: cztery elementy środkowe na miejscu, żółta warstwa dalej cała.

Element środkowy należy między dwa boki w jego kolorach. Dwa krótkie algorytmy nie ruszają żółtej warstwy: jeden zamienia dwa prawe elementy środkowe, drugi przesuwa w kółko trzy. Mogą przy tym pomieszać górną warstwę; nią zajmiemy się dalej.`,
  'tower.middle.swap': 'Dwa zamienione',
  'tower.middle.swap.text': 'Dwa elementy po prawej stronie są zamienione: `R2 U2 R2 U2 R2 U2`.',
  'tower.middle.cycle': 'Trzy krążą',
  'tower.middle.cycle.text': "Elementy z przodu po prawej, z tyłu po prawej i z przodu po lewej krążą: `R2 D' U F2 D U'`.",

  'tower.top.title': '3. Biała warstwa',
  'tower.top.text': `Cel: ułożona układanka.

Obracaj \`U\`, aż co najmniej jeden biały narożnik będzie na swoim miejscu. Jeśli wtedy pasują wszystkie cztery, gotowe; jeśli nie, trzy krążą. Trzymaj układankę tak, żeby dobry narożnik był tam, gdzie pokazuje obrazek, i użyj przypadku.`,
  'tower.top.turn': 'Góra obrócona',
  'tower.top.turn.text': 'Białe narożniki są w dobrej kolejności, ale góra jest przesunięta o ćwierć obrotu: `U`.',
  'tower.top.right': 'Dobry z tyłu po prawej',
  'tower.top.right.text': "Dobry jest tylko narożnik z tyłu po prawej; pozostałe krążą: `F2 U F2 R2 D R2 D' R2 U R2`.",
  'tower.top.left': 'Dobry z przodu po lewej',
  'tower.top.left.text': "Dobry jest tylko narożnik z przodu po lewej: `R2 U' F2 D R2 D' R2 U F2 R2`.",

  // ---------- Floppy ----------
  'floppy.method': 'Metoda dla początkujących: tylny rząd element po elemencie, prawa krawędź, potem przód',
  'floppy.intro.title': 'Elementy Floppy cube',
  'floppy.intro.text': `Floppy cube to jedna warstwa 3x3: biały na górze, żółty pod spodem. Każdy boczny rząd obraca się tylko o pół obrotu, co go przewraca.

- Narożniki (4): przechodzą z miejsca na miejsce.
- Krawędzie (4): każda zostaje na swoim boku; ruch tylko ją odwraca (biały w górę albo w dół).
- Element środkowy nigdy się nie rusza.

Plan: tylny lewy narożnik, tylna i lewa krawędź, tylny prawy narożnik, prawa krawędź, a na końcu przedni rząd.`,
  'floppy.intro.corners': 'Narożniki',
  'floppy.intro.edges': 'Krawędzie',
  'floppy.notation.title': 'Jak zapisuje się ruchy',
  'floppy.notation.text': `\`R2\` przewraca prawy rząd, \`L2\` lewy, \`F2\` przedni, a \`B2\` tylny. Każdy to pół obrotu; innych ruchów nie ma.

Naciśnij każdy ruch poniżej, żeby go zobaczyć.`,
  'move.floppy.R2': '`R2`: prawy rząd o pół obrotu. Jego dwa narożniki zamieniają się miejscami i przewracają, jego krawędź się odwraca.',
  'move.floppy.L2': '`L2`: lewy rząd o pół obrotu.',
  'move.floppy.F2': '`F2`: przedni rząd o pół obrotu.',
  'move.floppy.B2': '`B2`: tylny rząd o pół obrotu.',

  'floppy.corner.title': '1. Tylny lewy narożnik',
  'floppy.corner.text': `Cel: pomarańczowo-niebieski narożnik z tyłu po lewej.

Nic jeszcze nie jest ułożone, więc każdy ruch jest dobry: pół obrotu rzędu zamienia jego dwa narożniki. Gdy narożnik jest z tyłu po lewej, zawsze ma biały na górze, a jego pomarańczowy i niebieski bok zgadzają się z lewą i tylną krawędzią.`,
  'floppy.corner.left': 'Z przodu po lewej',
  'floppy.corner.left.text': 'Narożnik jest z przodu po lewej, żółty w górę: `L2`.',
  'floppy.corner.back': 'Z tyłu po prawej',
  'floppy.corner.back.text': 'Jest z tyłu po prawej: `B2`.',
  'floppy.corner.across': 'Z przodu po prawej',
  'floppy.corner.across.text': 'Jest z przodu po prawej: `F2` przenosi go z przodu na lewo, potem `L2`.',

  'floppy.edges.title': '2. Tylna i lewa krawędź',
  'floppy.edges.text': `Cel: tylna i lewa krawędź białym w górę, tylny lewy narożnik nadal na miejscu.

Krawędź nigdy nie opuszcza swojego boku; może być tylko odwrócona (żółty w górę). Jedno pół obrotu odwróciłoby ją, ale ruszyłoby też narożnik, więc użyj trzech: \`L2 B2 L2\` odwraca tylną krawędź, \`B2 L2 B2\` lewą. Tylny lewy narożnik za każdym razem wraca; prawa strona i przód mogą się pomieszać, przyjdą później.`,
  'floppy.edges.back': 'Tylna krawędź',
  'floppy.edges.back.text': 'Tylna krawędź pokazuje żółty: `L2 B2 L2`.',
  'floppy.edges.left': 'Lewa krawędź',
  'floppy.edges.left.text': 'Lewa krawędź pokazuje żółty: `B2 L2 B2`.',
  'floppy.edges.both': 'Obie',
  'floppy.edges.both.text': 'Obie pokazują żółty: jedna po drugiej, `L2 B2 L2 B2 L2 B2`.',

  'floppy.corner2.title': '3. Tylny prawy narożnik',
  'floppy.corner2.text': `Cel: także czerwono-niebieski narożnik z tyłu po prawej.

Jest teraz z przodu po prawej albo z przodu po lewej. Z przodu po prawej wstawia go \`R2\`; z przodu po lewej najpierw \`F2\` przenosi go na prawo, czyli \`F2 R2\`. Żaden z tych ruchów nie dotyka tylnego lewego narożnika ani tylnej i lewej krawędzi.`,
  'floppy.corner2.front': 'Z przodu po prawej',
  'floppy.corner2.front.text': 'Narożnik jest z przodu po prawej, żółty w górę: `R2`.',
  'floppy.corner2.left': 'Z przodu po lewej',
  'floppy.corner2.left.text': 'Jest z przodu po lewej, biały w górę: `F2 R2`.',

  'floppy.right.title': '4. Prawa krawędź',
  'floppy.right.text': `Cel: także prawa krawędź białym w górę.

Jeśli pokazuje żółty, \`R2 F2 R2 F2 R2\` odwraca ją i nie rusza całego tylnego rzędu. Zmienia się tylko przedni rząd.`,
  'floppy.right.flip': 'Prawa krawędź odwrócona',
  'floppy.right.flip.text': 'Prawa krawędź pokazuje żółty: `R2 F2 R2 F2 R2`.',

  'floppy.front.title': '5. Przedni rząd',
  'floppy.front.text': `Cel: ułożona układanka.

Został tylko przedni rząd: jego krawędź i dwa narożniki. Są dobrze razem: albo już są, albo \`F2\` naprawia wszystkie trzy naraz (krawędź się odwraca, a dwa narożniki zamieniają się na swoje miejsca).`,
  'floppy.front.flip': 'Przedni rząd',
  'floppy.front.flip.text': 'Przednia krawędź pokazuje żółty, a przednie narożniki są zamienione: `F2`.',

  // ---------- FTO ----------
  'fto.method': 'Metoda dla początkujących: narożniki, krawędzie, potem środki komutatorami',
  'fto.intro.title': 'Elementy FTO',
  'fto.intro.text': `FTO (Face-Turning Octahedron) ma osiem trójkątnych ścian; każda ściana obraca się o jedną trzecią obrotu.

- Narożniki (6): wierzchołki, po cztery kolory.
- Krawędzie (12): po dwa kolory, między dwiema ścianami.
- Środki (24): małe jednokolorowe trójkąty, po trzy na każdej ścianie.

Plan: ułóż narożniki zwykłymi obrotami ścian, potem przesuwaj w kółko krawędzie po trzy, potem środki po trzy. Każdy cykl nie rusza całej reszty, więc to, co ułożone, zostaje ułożone.`,
  'fto.intro.corners': 'Narożniki',
  'fto.intro.edges': 'Krawędzie',
  'fto.intro.centres': 'Środki',
  'fto.notation.title': 'Jak zapisuje się ruchy',
  'fto.notation.text': `Trzymaj FTO białą ścianą na górze i czerwoną z przodu. \`U\` to górna ściana, \`F\` przednia, \`BR\` i \`BL\` górne ściany z tyłu po prawej i z tyłu po lewej; \`R\`, \`L\` i \`B\` to dolne ściany po prawej, po lewej i z tyłu, \`D\` dolna. Litera obraca tę ścianę o jedną trzecią obrotu zgodnie z ruchem wskazówek zegara, patrząc na nią; ' w drugą stronę.

Naciśnij każdy ruch poniżej, żeby go zobaczyć.`,
  'move.fto.U': '`U`: górna ściana o jedną trzecią obrotu, zgodnie z ruchem wskazówek, patrząc z góry.',
  'move.fto.Ui': "`U'`: górna ściana w drugą stronę.",
  'move.fto.F': '`F`: przednia ściana, zgodnie z ruchem wskazówek, tak jak na nią patrzysz.',
  'move.fto.R': '`R`: dolna prawa ściana.',
  'move.fto.BR': '`BR`: górna ściana z tyłu po prawej.',

  'fto.corners.title': '1. Narożniki',
  'fto.corners.text': `Cel: wszystkie sześć narożników na miejscu i właściwie obróconych. Krawędzie i środki na razie nie mają znaczenia.

Jeden obrót ściany przesuwa w kółko trzy narożniki tej ściany, więc większość narożników trafia na miejsce jednym albo dwoma ruchami: ustaw narożnik obok jego miejsca i wkręć go. Narożnik na miejscu, ale obrócony, poprawia się razem z innym.`,
  'fto.corners.turn': 'Góra obrócona',
  'fto.corners.turn.text': 'Trzy górne narożniki krążą: `U`.',
  'fto.corners.cycle': 'Trzy narożniki',
  'fto.corners.cycle.text': "Dwa górne narożniki i jeden dolny krążą: `U F' U'`.",
  'fto.corners.twist': 'Dwa obrócone',
  'fto.corners.twist.text': "Dwa górne narożniki są na miejscu, ale obrócone: `R U R' F' U'`.",

  'fto.edges.title': '2. Krawędzie',
  'fto.edges.text': `Cel: narożniki i wszystkie dwanaście krawędzi na miejscu.

\`F U F U' F' U'\` przesuwa w kółko trzy krawędzie i zostawia każdy narożnik tam, gdzie był. Używaj go raz za razem: za każdym razem ustaw jedną krawędź. Żeby dosięgnąć krawędzi gdzie indziej, obróć ścianę tak, żeby krawędzie znalazły się tam, gdzie działa algorytm, zrób go i obróć ścianę z powrotem.`,
  'fto.edges.right': 'Trzy krawędzie',
  'fto.edges.right.text': "Trzy krawędzie przy przodzie i górze krążą: `F U F U' F' U'`.",
  'fto.edges.left': 'W drugą stronę',
  'fto.edges.left.text': "Te same trzy krawędzie w drugą stronę: `U F U F' U' F'`.",

  'fto.centres.title': '3. Środki',
  'fto.centres.text': `Cel: ułożona układanka.

Środki przesuwa się komutatorem: najpierw krótka sekwencja ruchów ustawia środek tam, skąd może go zabrać obrót innej ściany, potem ten obrót, potem cofnięcie sekwencji, potem cofnięcie obrotu. Wszystkie narożniki i krawędzie wracają na miejsce; tylko trzy środki zmieniają miejsca.

\`U F R F' U' L U F R' F' U' L'\` jest zbudowany właśnie tak: (\`U F R F' U'\`) \`L\` (\`U F R' F' U'\`) \`L'\`.`,
  'fto.centres.right': 'Trzy środki',
  'fto.centres.right.text': "Trzy środki krążą: `U F R F' U' L U F R' F' U' L'`.",
  'fto.centres.left': 'W drugą stronę',
  'fto.centres.left.text': "Te same trzy środki w drugą stronę: `L U F R F' U' L' U F R' F' U'`.",

  // ---------- Megaminx ----------
  'megaminx.method': 'Metoda dla początkujących: warstwa po warstwie, jak 3x3',
  'megaminx.intro.title': 'Elementy Megaminxa',
  'megaminx.intro.text': `Megaminx to dwunastościan: dwanaście pięciokątnych ścian, każda w innym kolorze. Układa się go jak 3x3, warstwa po warstwie, tylko elementów jest więcej.

- Środki (12): nigdy nie odchodzą ze swojego miejsca; wyznaczają kolor każdej ściany.
- Krawędzie (30): po dwa kolory.
- Narożniki (20): po trzy kolory.

Zaczynamy z szarą ścianą na dole i idziemy w górę aż do białej ściany na górze: szara gwiazda, szare narożniki, warstwy pośrednie, potem biała ściana w czterech krokach, które możesz znać z 3x3.`,
  'megaminx.intro.centres': 'Środki',
  'megaminx.intro.edges': 'Krawędzie',
  'megaminx.intro.corners': 'Narożniki',
  'megaminx.notation.title': 'Jak zapisuje się ruchy',
  'megaminx.notation.text': `Trzymaj go białym na górze i zielonym z przodu. \`U\` to górna ściana, \`F\` przednia; \`R\` (czerwona) i \`L\` (fioletowa) to górne ściany obok przodu, \`BR\` i \`BL\` górne ściany z tyłu. Pod nimi \`DR\` (pomarańczowa) i \`DL\` (jasnoniebieska) leżą pod dolnymi narożnikami przodu; \`D\` to dolna ściana.

- Litera obraca ścianę o jedną piątą obrotu, zgodnie z ruchem wskazówek zegara, patrząc na nią.
- ' obraca w drugą stronę; 2 obraca o dwie piąte: \`U2\`, a \`U2'\` o dwie piąte w drugą stronę.

Naciśnij każdy ruch poniżej, żeby go zobaczyć.`,
  'move.megaminx.U': '`U`: górna ściana o jedną piątą obrotu, zgodnie z ruchem wskazówek, patrząc z góry.',
  'move.megaminx.Ui': "`U'`: górna ściana o jedną piątą w drugą stronę.",
  'move.megaminx.U2': '`U2`: górna ściana o dwie piąte obrotu.',
  'move.megaminx.R': '`R`: czerwona ściana, u góry po prawej od przodu, zgodnie z ruchem wskazówek, patrząc na nią.',
  'move.megaminx.F': '`F`: przednia ściana.',
  'move.megaminx.DR': '`DR`: pomarańczowa ściana, poniżej i na prawo od przodu.',

  'megaminx.star.title': '1. Szara gwiazda',
  'megaminx.star.text': `Cel: pięć szarych krawędzi wokół szarego środka na dole, każda z drugim kolorem zgodnym ze środkiem obok. Od dołu wygląda to jak gwiazda.

Znajdź szarą krawędź; jej drugi kolor mówi, do której ściany należy. Przenieś ją na tę ścianę i obróć ścianę tak, żeby krawędź zeszła w dół, szarym ku dołowi. Przypadki pokazują szaro-pomarańczową krawędź.`,
  'megaminx.star.side': 'Na pomarańczowej ścianie',
  'megaminx.star.side.text': "Krawędź jest na pomarańczowej ścianie, u góry po lewej obok przodu, pomarańczowy dalej na pomarańczowej ścianie: `DR2'` obraca ją w dół.",
  'megaminx.star.between': 'Między przodem a prawą',
  'megaminx.star.between.text': "Jest między przodem a czerwoną ścianą, szary z przodu: `F` przenosi ją na pomarańczową ścianę, potem `DR2'`.",
  'megaminx.star.top': 'Na górze',
  'megaminx.star.top.text': "Jest na górze z przodu, pomarańczowy w górę: `F2` sprowadza ją na pomarańczową ścianę, potem `DR2'`.",

  'megaminx.corners.title': '2. Szare narożniki',
  'megaminx.corners.text': `Cel: cała szara ściana, a wokół niej na każdej dolnej ścianie rząd we właściwym kolorze.

Szary narożnik należy między ściany w jego dwóch pozostałych kolorach. Ustaw go w narożniku tuż nad jego miejscem (tutaj najniższy narożnik przedniej ściany) i użyj przypadku zależnie od tego, gdzie patrzy jego szary. To ruchy narożników z 3x3, z dolnymi ścianami jako bokami.`,
  'megaminx.corners.right': 'Szary w prawo',
  'megaminx.corners.right.text': "Narożnik jest tuż nad swoim miejscem, szary patrzy na pomarańczową ścianę po prawej: `DR F DR'`.",
  'megaminx.corners.left': 'Szary w lewo',
  'megaminx.corners.left.text': "Szary patrzy na jasnoniebieską ścianę po lewej: `DL' F' DL`.",
  'megaminx.corners.front': 'Szary z przodu',
  'megaminx.corners.front.text': "Szary patrzy na ciebie: `DR F2 DR' F' DR F DR'`.",
  'megaminx.corners.twisted': 'Na miejscu, obrócony',
  'megaminx.corners.twisted.text': "Na swoim miejscu, ale obrócony: `DR F2 DR' F2' DR F DR'`.",

  'megaminx.layers.title': '3. Warstwy aż do góry',
  'megaminx.layers.text': `Cel: wszystko poza białą ścianą.

Idź w górę ściana po ścianie, jak w pierwszych warstwach 3x3: dla każdego slotu najpierw narożnik, potem krawędź. Narożnik wchodzi od góry trzema ruchami; krawędź między dwie ściany ruchami ze środkowej warstwy 3x3. Przypadki pokazują ostatni slot pod białą ścianą (z przodu po prawej): zielono-czerwono-pomarańczowy narożnik i zielono-czerwoną krawędź. Przy każdym innym slocie trzymaj układankę tak, żeby slot był z przodu.`,
  'megaminx.layers.cornerRight': 'Narożnik, z prawej',
  'megaminx.layers.cornerRight.text': "Narożnik jest na górze nad swoim slotem, kolor jego dolnej ściany (pomarańczowy) w prawo: `R U R'`.",
  'megaminx.layers.cornerFront': 'Narożnik, z przodu',
  'megaminx.layers.cornerFront.text': "Na górze nad swoim slotem, pomarańczowy z przodu: `F' U' F`.",
  'megaminx.layers.edgeRight': 'Krawędź w prawo',
  'megaminx.layers.edgeRight.text': "Zielono-czerwona krawędź jest na górze, zielony zgadza się z przodem, czerwony idzie w prawo: `U R U' R' U' F' U F`.",
  'megaminx.layers.edgeLeft': 'Krawędź w lewo',
  'megaminx.layers.edgeLeft.text': "Dla slotu po lewej (zielono-fioletowego): `U' L' U L U F U' F'`.",

  'megaminx.eo.title': '4. Białe krawędzie w górę',
  'megaminx.eo.text': `Cel: na górze wszystkie pięć białych krawędzi pokazuje biały w górę (biała gwiazda), w dowolnej kolejności.

Złe krawędzie występują parami. Znajdź dwie złe i trzymaj je tak jak w przypadku: obok siebie albo osobno. Jeśli złe są cztery, zrób jeden przypadek i spójrz jeszcze raz.`,
  'megaminx.eo.next': 'Dwie obok siebie',
  'megaminx.eo.next.text': "Przednia i prawa krawędź nie mają białego na górze: `F U R U' R' F'`.",
  'megaminx.eo.apart': 'Dwie osobno',
  'megaminx.eo.apart.text': "Przednia krawędź i ta z tyłu po prawej są złe: `F R U R' U' F'`.",

  'megaminx.ep.title': '5. Białe krawędzie na miejsca',
  'megaminx.ep.text': `Cel: biała gwiazda, a każda krawędź zgodna ze ścianą pod nią.

Obracaj \`U\`, aż dwie sąsiednie krawędzie będą pasować. Trzymaj je po prawej i z tyłu po prawej; pozostałe trzy krążą w jedną albo w drugą stronę.`,
  'megaminx.ep.right': 'Trzy krążą',
  'megaminx.ep.right.text': "Przednia krawędź pokazuje kolor lewej ściany (fioletowy): `R U R' U R U2' R' U`.",
  'megaminx.ep.left': 'W drugą stronę',
  'megaminx.ep.left.text': "Przednia krawędź pokazuje kolor ściany z tyłu po lewej (żółty): `U' R U2 R' U' R U' R'`.",

  'megaminx.cp.title': '6. Białe narożniki na miejsca',
  'megaminx.cp.text': `Cel: każdy górny narożnik na swoim miejscu, między właściwymi trzema ścianami (może być jeszcze obrócony).

Znajdź narożniki, które już są na swoich miejscach. Trzymaj dwa dobre z przodu po prawej, wtedy trzy pozostałe krążą; wybierz przypadek według kierunku, w którym krążą.`,
  'megaminx.cp.right': 'Dobre z przodu',
  'megaminx.cp.right.text': "Dwa narożniki z przodu po prawej są na miejscu; lewe i tylne krążą: `L' U2 R U2' L U2 R' U2'`.",
  'megaminx.cp.left': 'Dobre po lewej',
  'megaminx.cp.left.text': "Dwa lewe narożniki są na miejscu; prawy i ten z tyłu po prawej krążą: `R U2' L' U2 R' U2' L U2`.",

  'megaminx.co.title': '7. Obracanie białych narożników',
  'megaminx.co.text': `Cel: ułożona układanka.

Jak na 3x3: trzymaj obrócony narożnik z przodu po prawej i powtarzaj \`R' DR' R DR\`, aż jego biały będzie na górze. W trakcie układanka wygląda na pomieszaną; nie przejmuj się. Potem obracaj tylko \`U\`, żeby następny obrócony narożnik był z przodu po prawej, i powtarzaj. Na koniec obróć \`U\` z powrotem.`,
  'megaminx.co.two': 'Dwa obrócone',
  'megaminx.co.two.text': "Narożnik z przodu po prawej i ten za nim: `(R' DR' R DR)x2 U (R' DR' R DR)x4 U'`.",
  'megaminx.co.three': 'Trzy obrócone',
  'megaminx.co.three.text': "Trzy narożniki po kolei, każdy dwa razy: `(R' DR' R DR)x2 U (R' DR' R DR)x2 U (R' DR' R DR)x2 U2'`.",

  // ---------- Kilominx ----------
  'gigaminx.method': "Po trzy elementy: najpierw jednokolorowe, potem krawędzie, potem narożniki",
  'gigaminx.intro.title': "Elementy Gigaminxa",
  'gigaminx.intro.text': "Gigaminx to Megaminx z jeszcze jedną warstwą pod każdą ścianą: 242 elementy. Na każdej ścianie wokół środka leży dziesięć elementów w tym samym kolorze; każda krawędź to trzy elementy, środkowy i dwa skrzydełka; narożniki są jak w Megaminxie. W tej lekcji elementy trafiają na miejsce po trzy: najpierw jednokolorowe, potem krawędzie, potem narożniki.",
  'gigaminx.intro.centres': "Elementy jednokolorowe",
  'gigaminx.intro.edges': "Elementy krawędzi",
  'gigaminx.intro.corners': 'Narożniki',
  'gigaminx.notation.title': 'Jak zapisuje się ruchy',
  'gigaminx.notation.text': "Litery jak w Megaminxie: `U` góra, `F` przód, `R` i `L` górne ściany obok przedniej, `DR` i `DL` te pod nimi. Sama litera obraca tylko ścianę; z literą w, jak `Uw`, obraca się razem z nią warstwa pod ścianą. Ruch to jedna piąta obrotu, zgodnie z ruchem wskazówek zegara, patrząc na tę ścianę; ' w drugą stronę; 2 to dwie piąte.",
  'move.gigaminx.U': "`U`: sama górna ściana, jedna piąta obrotu zgodnie z ruchem wskazówek zegara, patrząc z góry.",
  'move.gigaminx.Uw': "`Uw`: górna ściana razem z warstwą pod nią.",
  'move.gigaminx.Uwi': "`Uw'`: te same dwie warstwy w drugą stronę.",
  'move.gigaminx.DRw': "`DRw`: pomarańczowa ściana, poniżej i na prawo od przedniej, razem z warstwą pod nią.",
  'gigaminx.centres.title': "1. Elementy jednokolorowe",
  'gigaminx.centres.text': "Cel: na każdej ścianie środek i dziesięć elementów wokół niego mają jeden kolor. Elementy tego samego koloru wyglądają tak samo, więc każdy może stać w dowolnym miejscu swojej ściany. Niczego innego nie trzeba jeszcze zachowywać.",
  'gigaminx.centres.cross': "Elementy przy środku",
  'gigaminx.centres.cross.text': "`F Uw F' Uw'` zamienia miejscami trzy elementy przylegające do środka. Rusza też inne elementy; one trafią na miejsce później.",
  'gigaminx.centres.points': "Elementy między nimi",
  'gigaminx.centres.points.text': "`F DRw F' Uw F DRw' F' Uw'` zamienia miejscami trzy elementy leżące między nimi i nie rusza elementów przy środku.",
  'gigaminx.edges.title': "2. Krawędzie",
  'gigaminx.edges.text': "Cel: każda krawędź cała: element środkowy i dwa skrzydełka na właściwym miejscu i właściwą stroną. Elementy jednokolorowe zostają, jak są.",
  'gigaminx.edges.middle': "Elementy środkowe",
  'gigaminx.edges.middle.text': "`F U F' U'` zamienia miejscami środkowe elementy trzech krawędzi. Obracają się tylko ściany, więc elementy jednokolorowe nie opuszczają swoich ścian. Skrzydełka i narożniki też się ruszają; one trafią na miejsce później.",
  'gigaminx.edges.wing': "Skrzydełka",
  'gigaminx.edges.wing.text': "`F DR F' Uw F DR' F' Uw'` zamienia miejscami trzy skrzydełka i nie rusza elementów środkowych.",
  'gigaminx.corners.title': "3. Narożniki",
  'gigaminx.corners.text': "Cel: cała układanka. Zostały tylko narożniki; zamieniają się miejscami po trzy, a nic innego się nie rusza.",
  'gigaminx.corners.three': "Trzy narożniki",
  'gigaminx.corners.three.text': "`F DR F' U F DR' F' U'` zamienia miejscami trzy narożniki; nic innego się nie rusza.",

  'kilominx.method': 'Metoda dla początkujących: narożniki warstwa po warstwie, jak 2x2',
  'kilominx.intro.title': 'Elementy Kilominxa',
  'kilominx.intro.text': `Kilominx to Megaminx z samymi narożnikami: dwadzieścia elementów po trzy kolory. Nie ma środków, więc to narożniki same wyznaczają, gdzie jest każdy kolor.

Zaczynamy z szarą ścianą na dole, wypełniamy warstwy nad nią, potem ustawiamy białe narożniki na miejsca i je obracamy, jak na 2x2 albo Megaminxie.`,
  'kilominx.intro.first': 'Szara ściana',
  'kilominx.intro.lower': 'Dolne warstwy',
  'kilominx.intro.top': 'Biała ściana',
  'kilominx.notation.title': 'Jak zapisuje się ruchy',
  'kilominx.notation.text': `Te same litery co na Megaminxie: \`U\` góra, \`F\` przód, \`R\` i \`L\` górne ściany obok przodu, \`DR\` i \`DL\` pod nimi, \`D\` dół. Litera obraca ścianę o jedną piątą obrotu zgodnie z ruchem wskazówek zegara; ' w drugą stronę; 2 o dwie piąte.

Naciśnij każdy ruch poniżej, żeby go zobaczyć.`,
  'move.kilominx.U': '`U`: górna ściana o jedną piątą obrotu, zgodnie z ruchem wskazówek, patrząc z góry.',
  'move.kilominx.Ui': "`U'`: górna ściana w drugą stronę.",
  'move.kilominx.U2': '`U2`: o dwie piąte obrotu.',
  'move.kilominx.R': '`R`: czerwona ściana.',
  'move.kilominx.DR': '`DR`: pomarańczowa ściana pod prawą stroną przodu.',
  'kilominx.first.title': '1. Szara ściana',
  'kilominx.first.text': `Cel: pięć szarych narożników na dole, a ich boczne kolory zgodne ze sobą.

Pierwszy szary narożnik postaw gdziekolwiek; on ustala, gdzie idą kolory. Potem każdy następny narożnik ustaw w narożniku tuż nad jego miejscem i użyj przypadku zależnie od tego, gdzie patrzy jego szary.`,
  'kilominx.layers.title': '2. Warstwy aż do góry',
  'kilominx.layers.text': `Cel: wszystkie narożniki poza białymi.

Wypełniaj warstwy po kolei, każdy narożnik od góry, jak na 2x2. Przypadki pokazują ostatni narożnik pod białą ścianą, zielono-czerwono-pomarańczowy (z przodu po prawej).`,
  'kilominx.cp.title': '3. Białe narożniki na miejsca',
  'kilominx.cp.text': `Cel: każdy biały narożnik na swoim miejscu (może być jeszcze obrócony).

Znajdź dwa sąsiednie narożniki, które już są na swoich miejscach, trzymaj je z przodu po prawej i przesuń w kółko pozostałe trzy.`,
  'kilominx.co.title': '4. Obracanie białych narożników',
  'kilominx.co.text': `Cel: ułożona układanka.

Trzymaj obrócony narożnik z przodu po prawej i powtarzaj \`R' DR' R DR\`, aż biały będzie na górze; obracaj tylko \`U\`, żeby ustawić tam następny. Na koniec obróć \`U\` z powrotem.`,

  // ---------- Square-1 ----------
  'square1.method': 'Metoda dla początkujących: najpierw kształt kostki, potem kolory, rogi, krawędzie i parzystość',
  'square1.intro.title': 'Elementy Square-1',
  'square1.intro.text': `Square-1 ma górną i dolną warstwę oraz cienki środek. Jego warstwy są pocięte na kliny, więc obracanie zmienia jego kształt.

- Rogi (8): szerokie kliny (60°).
- Krawędzie (8): wąskie kliny (30°).
- Środek: dwie połówki.

Plan: najpierw przywróć kształt kostki (kształt liczy się przed jakimkolwiek kolorem), potem białe elementy na górę i żółte na dół, potem rogi, krawędzie i ostatnia poprawka (parzystość), jeśli zostaną dwie krawędzie.`,
  'square1.intro.corners': 'Rogi',
  'square1.intro.edges': 'Krawędzie',
  'square1.intro.middle': 'Środek',
  'square1.notation.title': 'Jak zapisuje się ruchy',
  'square1.notation.text': `\`(1,0)\` obraca górną warstwę o jeden krok, 30° (szerokość wąskiej krawędzi), zgodnie z ruchem wskazówek zegara, patrząc z góry. \`(0,1)\` obraca dolną o jeden krok, zgodnie z ruchem wskazówek, patrząc od dołu. Minus obraca w drugą stronę, a obie mogą się obracać naraz: \`(3,0)\` to ćwierć obrotu góry.

\`/\` przewraca prawą połowę układanki (180°). Działa tylko wtedy, gdy żaden element nie leży w poprzek cięcia, więc często najpierw trzeba obrócić warstwy.

Naciśnij każdy ruch poniżej, żeby go zobaczyć.`,
  'move.square1.u1': '`(1,0)`: górna warstwa o jeden krok (30°), zgodnie z ruchem wskazówek, patrząc z góry.',
  'move.square1.d1': '`(0,1)`: dolna warstwa o jeden krok, zgodnie z ruchem wskazówek, patrząc od dołu.',
  'move.square1.u3': '`(3,0)`: góra o ćwierć obrotu (trzy kroki).',
  'move.square1.slash': '`/`: prawa połowa się przewraca; górne i dolne elementy po prawej zmieniają warstwę.',
  'move.square1.ud': '`(-1,0)`: góra o jeden krok w drugą stronę.',

  'square1.known.title': '1. Do znanego kształtu',
  'square1.known.text': `Cel: kształt, z którego znasz drogę do kostki. Kolory na razie nie mają znaczenia, liczy się tylko kształt.

Nazwij każdą warstwę po jej rogach (szerokie elementy) i krawędziach (wąskie):
- Sześć rogów: gwiazda. Druga warstwa ma wtedy dwa rogi i osiem krawędzi.
- Cztery rogi: kwadrat (róg, krawędź, róg, krawędź … dookoła), latawiec, beczka (dwie pary rogów), muszla (cztery rogi obok siebie), tarcza, grzyb, pięść i łapa.
- Pięć rogów: jej dwie krawędzie obok siebie (para) albo osobno (prostopadłe, równoległe).

Znane są dwa kształty: gwiazda w dolnej warstwie (następny krok) albo obie warstwy takie same jako kwadrat, latawiec, beczka lub muszla (krok po nim). Jeśli masz któryś z nich, idź dalej.

W przeciwnym razie zbieraj rogi na dole. \`/\` zamienia prawe połówki obu warstw. Połówka ma szerokość sześciu kroków: trzy rogi, albo dwa rogi i dwie krawędzie, albo jeden róg i cztery krawędzie, albo sześć krawędzi. Obróć górę tak, żeby jej prawa połówka miała więcej rogów niż prawa połówka dołu, potem \`/\`: dół zyskuje rogi. Powtarzaj, aż na dole będzie sześć rogów. Przypadki pokazują trzy typowe początki.`,
  'square1.known.three': 'Trzy rogi obok siebie na górze',
  'square1.known.three.text': 'Na dole pięć rogów (jej dwie krawędzie obok siebie), na górze trzy rogi obok siebie. Obróć górę tak, żeby trzy rogi wypełniły jej prawą połówkę, a dół tak, żeby jego dwie krawędzie były w jego prawej połówce, potem slash: `(-4,0) /`. Gwiazda jest na dole.',
  'square1.known.four': 'Cztery i cztery',
  'square1.known.four.text': 'Na górze tarcza, na dole pięść. Pierwszy `/` tylko je przestawia, tak że trzy górne rogi stają obok siebie (łapa). Potem, gdy te trzy są w prawej połówce góry, a w prawej połówce dołu jest tylko jeden róg, drugi `/` wysyła je na dół: `(4,-2) / (-4,-2) /`.',
  'square1.known.starUp': 'Gwiazda na górze',
  'square1.known.starUp.text': 'Sześć rogów jest na górze. `/` zabiera trzy z nich na dół, obie warstwy robią pół obrotu, a `/` sprowadza pozostałe trzy: `/ (6,6) /`. (Prawdziwą układankę możesz też po prostu odwrócić.)',

  'square1.star.title': '2. Od gwiazdy do kostki',
  'square1.star.text': `Cel: kształt kostki: obie warstwy kwadratowe, a środek prostokątny.

Dół to gwiazda; góra ma dwa rogi i osiem krawędzi. Policz krawędzie na krótszej drodze między dwoma górnymi rogami: 0, 1, 2, 3 albo 4. Każda liczba ma swoją sekwencję. Obróć górę tak, żeby jej rogi stały jak w 3D, dół tak, żeby \`/\` był możliwy, i wykonaj ją. Jeśli na końcu środek jest wygięty, ostatni przypadek następnego kroku go prostuje.`,
  'square1.star.e0': 'Rogi obok siebie',
  'square1.star.e0.text': 'Między dwoma górnymi rogami nie ma krawędzi. Stoją razem z przodu, po jednym z każdej strony cięcia: `/ (2,4) / (1,2) / (3,3) /`.',
  'square1.star.e1': 'Jedna krawędź pomiędzy',
  'square1.star.e1.text': 'Między nimi jedna krawędź. Oba rogi w prawej połówce, krawędź między nimi po prawej: `/ (-2,2) / (3,4) / (-4,3) / (5,4) / (-6,3) /`.',
  'square1.star.e2': 'Dwie krawędzie pomiędzy',
  'square1.star.e2.text': 'Między nimi dwie krawędzie, z tyłu; cięcie biegnie między tymi dwiema krawędziami: `/ (4,2) / (1,-4) / (3,0) /`.',
  'square1.star.e3': 'Trzy krawędzie pomiędzy',
  'square1.star.e3.text': 'Między nimi trzy krawędzie, od prawej do tyłu; drugi róg stoi tuż za cięciem: `/ (4,0) / (-5,-4) / (-2,3) / (5,4) / (-6,3) /`.',
  'square1.star.e4': 'Cztery i cztery',
  'square1.star.e4.text': 'Po cztery krawędzie z każdej strony: dwa rogi naprzeciw siebie, po prawej i po lewej: `/ (-2,-2) / (0,1) / (-3,-3) /`.',

  'square1.twins.title': '3. Od bliźniaczych warstw do kostki',
  'square1.twins.text': `Cel: kształt kostki, jak w poprzednim kroku.

Gdy obie warstwy mają ten sam kształt, \`/\` we właściwym miejscu przybliża obie o jeden kształt do kwadratu: muszle stają się beczkami, beczki latawcami, latawce kwadratami. Obróć obie warstwy tak, żeby cięcie przecinało je jednakowo (jak w 3D), potem \`/\`. Jeśli obie warstwy są kwadratami, ale środek jest wygięty, ostatni przypadek go prostuje.`,
  'square1.twins.kite': 'Dwa latawce',
  'square1.twins.kite.text': 'Obie warstwy to latawce. Ustaw je równo i slash: `(1,0) /`.',
  'square1.twins.barrel': 'Dwie beczki',
  'square1.twins.barrel.text': '`/` robi dwa latawce, `(-3,-3)` ustawia je równo, `/` robi dwa kwadraty: `/ (-3,-3) /`.',
  'square1.twins.scallop': 'Dwie muszle',
  'square1.twins.scallop.text': 'Muszle, beczki, latawce, kwadraty: po jednym `/` na każdy: `/ (-2,-1) / (-3,-3) /`.',
  'square1.twins.middle': 'Wygięty środek',
  'square1.twins.middle.text': 'Góra i dół są kwadratowe, ale środek nie: `/ (6,0) / (6,0) /`.',

  'square1.split.title': '4.Biały w górę, żółty w dół',
  'square1.split.text': `Cel: wszystkie osiem białych elementów w górnej warstwie i wszystkie żółte w dolnej, dalej w kształcie kostki.

Obracaj warstwy tak, żeby prawa połowa zawierała białe elementy, które są na dole, i żółte, które są na górze, w tym samym kształcie; wtedy \`/\` je zamienia. Przypadki pokazują dwie takie zamiany.`,
  'square1.split.corner': 'Róg i krawędź',
  'square1.split.corner.text': 'Biały róg i biała krawędź są na dole: `/ (0,-3) / (0,-1)`.',
  'square1.split.edges': 'Dwie krawędzie',
  'square1.split.edges.text': 'Dwie białe krawędzie są na dole, a dwie żółte na górze: `/ (1,1) / (0,-1)`.',

  'square1.corners.title': '5.Rogi',
  'square1.corners.text': `Cel: wszystkie rogi na miejscu w obu warstwach (krawędzie mogą być jeszcze źle).

Obracaj warstwę, aż co najmniej jeden róg będzie pasował. Wtedy trzy rogi tej warstwy krążą po jednym algorytmie; jest osobna wersja dla dołu i dla góry. Przesuwa też niektóre krawędzie tej warstwy; nimi zajmiemy się dalej.`,
  'square1.corners.down': 'Dolne rogi',
  'square1.corners.down.text': 'Trzy dolne rogi krążą (dobry jest ten z przodu po lewej): `/ (3,-3) / (0,3) / (-3,0) / (3,0) / (-3,0) /`.',
  'square1.corners.up': 'Górne rogi',
  'square1.corners.up.text': 'Trzy górne rogi krążą (dobry jest ten z tyłu po lewej): `/ (-3,3) / (3,0) / (0,-3) / (0,3) / (0,-3) /`.',

  'square1.edges.title': '6.Krawędzie',
  'square1.edges.text': `Cel: ułożona układanka.

Gdy rogi są gotowe, krawędzie zamienia się parami: ten algorytm zamienia przednią i prawą krawędź góry oraz te same dwie na dole. Używaj go, obracając warstwy przed i po, aż każda krawędź będzie pasować. Jeśli zostaną zamienione tylko dwie krawędzie jednej warstwy, to jest parzystość: następny krok.`,
  'square1.edges.swap': 'Dwie pary',
  'square1.edges.swap.text': 'Górna przednia i górna prawa zamienione, i to samo na dole: `(0,-2) / (0,3) / (-1,-1) / (1,-2) / (0,2)`.',

  'square1.parity.title': '7.Parzystość',
  'square1.parity.text': `Cel: ułożona układanka.

Czasem zamienione są tylko dwie krawędzie jednej warstwy. Żaden krótki algorytm tego nie zrobi: to jest parzystość Square-1. Trzymaj te dwie krawędzie z przodu i z tyłu góry i zrób powoli długi algorytm poniżej; na końcu cała reszta wraca na miejsce.`,
  'square1.parity.two': 'Dwie krawędzie zamienione',
  'square1.parity.two.text': 'Przednia i tylna górna krawędź są zamienione: `/ (-3,-3) / (-1,0) / (2,2) / (-2,0) / (-2,-2) / (1,0) / (3,3) / (2,0) / (-3,-3) / (-3,0) / (1,1) / (3,0) / (-1,-1) / (4,3)`.',
  'square2.method': "Jedna zamiana do wszystkiego: środek, dolna warstwa element po elemencie, potem górna po trzy",
  'square2.intro.title': "Elementy Square-2",
  'square2.intro.text': "Square-2 to Square-1 z rogami przeciętymi na pół: każda warstwa składa się z dwunastu klinów tej samej szerokości (30°), więc `/` nigdy nie jest zablokowany. Kształt i tak zmienia się po drodze; wraca sam, gdy każdy element jest na swoim miejscu.\n\n- Połówki rogów (16): dwie tworzą róg.\n- Krawędzie (8): między rogami.\n- Środek: dwie połowy.\n\nPlan: najpierw środek, potem żółta warstwa element po elemencie, potem biała warstwa po trzy elementy naraz.",
  'square2.intro.corners': "Połówki rogów",
  'square2.intro.edges': 'Krawędzie',
  'square2.intro.middle': 'Środek',
  'square2.notation.title': 'Jak zapisuje się ruchy',
  'square2.notation.text': "Jak w Square-1: `(1,0)` obraca górną warstwę o jeden krok, 30° (jeden klin), zgodnie z ruchem wskazówek zegara, patrząc z góry; `(0,1)` obraca dolną o jeden krok, zgodnie z ruchem wskazówek, patrząc od dołu. Minus obraca w drugą stronę, a obie mogą się obracać naraz.\n\n`/` przewraca prawą połowę układanki (180°). Cięcie biegnie tuż na prawo od przedniej krawędzi i w tej układance żaden element nigdy na nim nie leży.\n\nNaciśnij każdy ruch poniżej, żeby go zobaczyć.",
  'move.square2.u1': '`(1,0)`: górna warstwa o jeden krok (30°), zgodnie z ruchem wskazówek, patrząc z góry.',
  'move.square2.d1': '`(0,1)`: dolna warstwa o jeden krok, zgodnie z ruchem wskazówek, patrząc od dołu.',
  'move.square2.slash': '`/`: prawa połowa się przewraca; górne i dolne elementy po prawej zmieniają warstwę.',
  'move.square2.ud': '`(-1,0)`: góra o jeden krok w drugą stronę.',
  'square2.middle.title': "1. Środek",
  'square2.middle.text': "Cel: środkowa warstwa jak z jednego kawałka: z przodu jeden kolor. Jej lewa połowa nigdy się nie rusza. Gdy prawa połowa jest przewrócona, przód środka pokazuje dwa kolory; jedno `/` to naprawia. Elementy prawej połowy zmieniają przy tym warstwę; to jeszcze nie ma znaczenia.",
  'square2.middle.over': "Prawa połowa przewrócona",
  'square2.middle.over.text': "`/` odwraca ją z powrotem.",
  'square2.bottom.title': "2. Żółta warstwa",
  'square2.bottom.text': "Cel: cała żółta warstwa, każdy element na swoim miejscu; środek zostaje. Elementy wchodzą po jednym. Obróć dolną warstwę tak, by miejsce do zapełnienia było z przodu pośrodku (tam, gdzie należy przednia krawędź), a górną tak, by element, który tam należy, był z tyłu pośrodku. Sekwencja poniżej zamienia je miejscami; potem obróć dolną warstwę z powrotem. Żółty element na złym miejscu dolnej warstwy wychodzi na górę tak samo: wstaw na jego miejsce dowolny element z góry.",
  'square2.bottom.in': "Z góry z tyłu na dół z przodu",
  'square2.bottom.in.text': "`/ (-1,0) / (-1,0) / (1,1) / (0,-1) / (1,0) /`: element z tyłu górnej warstwy i element z przodu dolnej zamieniają się miejscami. Zamieniają się też dwa elementy z przodu górnej warstwy; nic innego się nie rusza.",
  'square2.parity.title': "3. Kolejność górnej warstwy",
  'square2.parity.text': "Cel: górna warstwa, którą ostatni krok może dokończyć. Ostatni krok przestawia trzy elementy w kółko, a żadna liczba takich obiegów nie zamieni tylko dwóch elementów. Nie widać od razu, czy zostaną dwa: przejdź do ostatniego kroku, a jeśli na końcu dokładnie dwa elementy stoją zamienione, wróć do tego. Jeden krok górnej warstwy, `(1,0)`, zmienia kolejność: każdy biały element jest wtedy przesunięty o jedno miejsce, a po trzy wszystkie wracają na swoje miejsca.",
  'square2.parity.step': "Jeden krok",
  'square2.parity.step.text': "`(1,0)`: tutaj cała górna warstwa jest przesunięta o jeden krok, więc sam ten krok ją kończy. Gdy zostają dwa zamienione elementy, wykonaj ten sam krok i układaj dalej po trzy.",
  'square2.top.title': "4. Biała warstwa",
  'square2.top.text': "Cel: cała układanka. `/ (-1,0) / (1,1) / (0,-1) /` zamienia w górnej warstwie miejsce przedniej krawędzi z miejscem na prawo od niego, a także dwa miejsca pod nimi. Wykonana dwa razy, z jednym krokiem górnej warstwy pomiędzy, zostawia dolną warstwę taką, jaka była, a trzy elementy górnej przechodzą w kółko: przedni i dwa na prawo od niego. Obróć górną warstwę, by sprowadzić tam trzy elementy, wykonaj sekwencję i obróć górną warstwę z powrotem.",
  'square2.top.round': "Przedni element dwa miejsca w prawo",
  'square2.top.round.text': "`/ (-1,0) / (1,1) / (0,-1) / (1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0)`: przedni element przechodzi dwa miejsca w prawo; dwa elementy na prawo od niego przesuwają się o jedno miejsce w lewo.",
  'square2.top.back': "Przedni element jedno miejsce w prawo",
  'square2.top.back.text': "`(1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0) / (-1,0) / (1,1) / (0,-1) /`: przedni element i ten na prawo od niego przesuwają się o jedno miejsce w prawo; trzeci przechodzi na przód.",

  // ---------- The twelve puzzles added with the Mini Pyraminx ----------
  'minipyraminx.method': "Cztery czubki, po jednym ruchu na każdy",
  'minipyraminx.intro.title': "Elementy Mini Pyraminxa",
  'minipyraminx.intro.text': "Mini Pyraminx to najmniejsza piramida: cztery czubki wokół jednego elementu środkowego, który widać na każdej ścianie. Kolory są takie jak na Pyraminxie: zielony z przodu, niebieski po prawej, czerwony po lewej, żółty na dole. Każdy czubek obraca się osobno, więc obrót nigdy nie rusza innego czubka. Wybierz poniżej rodzaj elementów i patrz na ruchy: ten rodzaj zostaje kolorowy, reszta jest szara.",
  'minipyraminx.intro.tips': "Czubki",
  'minipyraminx.intro.core': "Element środkowy",
  'minipyraminx.notation.title': "Jak zapisuje się ruchy",
  'minipyraminx.notation.text': "Trzymaj układankę żółtą ścianą w dół i jedną ścianą do siebie. Każdy czubek ma małą literę: `u` górny, `l` lewy, `r` prawy, `b` tylny. Litera obraca ten czubek o jedną trzecią obrotu, zgodnie z ruchem wskazówek zegara, patrząc na czubek; ' obraca w drugą stronę.\n\nNaciśnij każdy ruch poniżej, żeby go zobaczyć.",
  'move.minipyraminx.u': "`u`: górny czubek, zgodnie z ruchem wskazówek, patrząc z góry. Nic innego się nie rusza.",
  'move.minipyraminx.ui': "`u'`: górny czubek w drugą stronę.",
  'move.minipyraminx.l': "`l`: lewy czubek, zgodnie z ruchem wskazówek, patrząc na niego.",
  'move.minipyraminx.r': "`r`: prawy czubek, zgodnie z ruchem wskazówek, patrząc na niego.",
  'move.minipyraminx.b': "`b`: tylny czubek, zgodnie z ruchem wskazówek, patrząc na niego od tyłu.",
  'minipyraminx.tips.title': "1. Czubki",
  'minipyraminx.tips.text': "Cel: cała układanka. Czubek jest albo na miejscu, albo przekręcony o jedną trzecią obrotu w jedną lub w drugą stronę, więc każdy potrzebuje najwyżej jednego ruchu, a kolejność nie ma znaczenia.",
  'minipyraminx.tips.one': "Górny czubek",
  'minipyraminx.tips.one.text': "Tylko górny czubek jest przekręcony: `u` obraca go z powrotem. Gdyby był przekręcony w drugą stronę, zrobiłby to `u'`.",
  'minipyraminx.tips.back': "Tylny czubek",
  'minipyraminx.tips.back.text': "Tylko tylny czubek jest przekręcony, w drugą stronę: `b'`.",
  'minipyraminx.tips.all': "Wszystkie cztery",
  'minipyraminx.tips.all.text': "Każdy czubek jest przekręcony: po jednym ruchu na każdy, `u l' r b`.",
  'masterpyraminx.method': "Elementy narożne i czubki, środki krawędzi, potem skrzydełka po trzy naraz",
  'masterpyraminx.intro.title': "Elementy Master Pyraminxa",
  'masterpyraminx.intro.text': "Master Pyraminx to Pyraminx z czterema warstwami. W każdym narożniku leżą czubek i pod nim element narożny; każda ściana ma jeden element pośrodku; każda krawędź to trzy elementy: element środkowy między dwoma skrzydełkami. Kolory: zielony z przodu, niebieski po prawej, czerwony po lewej, żółty na dole. Wybierz poniżej rodzaj elementów i patrz na ruchy: ten rodzaj zostaje kolorowy, reszta jest szara.",
  'masterpyraminx.intro.tips': "Czubki",
  'masterpyraminx.intro.corners': "Elementy narożne",
  'masterpyraminx.intro.centres': "Środki ścian",
  'masterpyraminx.intro.middles': "Środki krawędzi",
  'masterpyraminx.intro.wings': "Skrzydełka",
  'masterpyraminx.notation.title': "Jak zapisuje się ruchy",
  'masterpyraminx.notation.text': "Narożniki mają litery Pyraminxa: `U` górny, `L` lewy, `R` prawy, `B` tylny. Mała litera, jak `u`, obraca sam czubek. Wielka litera obraca dwie warstwy: czubek, element narożny i trzy skrzydełka przy nim. Z literą w, jak `Uw`, obracają się trzy warstwy. Każdy ruch to jedna trzecia obrotu, zgodnie z ruchem wskazówek zegara, patrząc na ten narożnik; ' obraca w drugą stronę.\n\nNaciśnij każdy ruch poniżej, żeby go zobaczyć.",
  'move.masterpyraminx.u': "`u`: sam górny czubek.",
  'move.masterpyraminx.U': "`U`: dwie górne warstwy: czubek, element narożny i trzy skrzydełka.",
  'move.masterpyraminx.Uw': "`Uw`: trzy górne warstwy; krążą też elementy środkowe trzech krawędzi.",
  'move.masterpyraminx.Uwi': "`Uw'`: te same trzy warstwy w drugą stronę.",
  'move.masterpyraminx.L': "`L`: dwie warstwy przy lewym narożniku, zgodnie z ruchem wskazówek, patrząc na ten narożnik.",
  'masterpyraminx.first.title': "1. Elementy narożne i czubki",
  'masterpyraminx.first.text': "Cel: w każdym narożniku element narożny i jego czubek pokazują kolory ścian, na których leżą, tak jak mówią elementy pośrodku ścian. Element narożny nigdy nie opuszcza swojego narożnika; tylko się obraca.",
  'masterpyraminx.first.corner': "Obrócony element narożny",
  'masterpyraminx.first.corner.text': "Górny element narożny jest obrócony względem środków ścian: `U` obraca go z powrotem, a razem z nim jego czubek.",
  'masterpyraminx.first.tip': "Tylko czubek",
  'masterpyraminx.first.tip.text': "Tylko górny czubek jest przekręcony: `u`.",
  'masterpyraminx.middles.title': "2. Środki krawędzi",
  'masterpyraminx.middles.text': "Cel: sześć środkowych elementów krawędzi na miejscu. Elementy narożne i środki ścian zostają; skrzydełka są jeszcze pomieszane.",
  'masterpyraminx.middles.right': "Trzy krążą",
  'masterpyraminx.middles.right.text': "`(Lw Uw Lw' Uw')x2` przesuwa w kółko trzy elementy środkowe, razem z ich skrzydełkami: ten z krawędzi przód-lewo idzie na krawędź dół-lewo, ten z dół-lewo na przód-prawo, a ten z przód-prawo na przód-lewo.",
  'masterpyraminx.middles.left': "W drugą stronę",
  'masterpyraminx.middles.left.text': "`(Uw Lw Uw' Lw')x2` przesuwa te same trzy w drugą stronę: z przód-lewo na przód-prawo, z przód-prawo na dół-lewo, z dół-lewo na przód-lewo.",
  'masterpyraminx.wings.title': "3. Skrzydełka",
  'masterpyraminx.wings.text': "Cel: cała układanka. Trzy skrzydełka zamieniają się miejscami naraz i nic innego się nie rusza.",
  'masterpyraminx.wings.right': "Trzy skrzydełka",
  'masterpyraminx.wings.right.text': "`L Uw L' Uw'`: skrzydełko krawędzi przód-lewo przy lewym narożniku idzie na krawędź przód-prawo, przy prawym narożniku; to idzie na krawędź dół-lewo, przy lewym narożniku; a to przychodzi na krawędź przód-lewo.",
  'masterpyraminx.wings.left': "W drugą stronę",
  'masterpyraminx.wings.left.text': "`Uw L Uw' L'` przesuwa te same trzy skrzydełka w drugą stronę.",
  'professorpyraminx.method': "Od środka na zewnątrz: narożniki, elementy jednokolorowe, wewnętrzne elementy krawędzi, środki krawędzi i skrzydełka",
  'professorpyraminx.intro.title': "Elementy Professor Pyraminxa",
  'professorpyraminx.intro.text': "Professor Pyraminx ma pięć warstw. W każdym narożniku leżą czubek i element narożny; każda ściana ma cztery elementy jednokolorowe, jeden pośrodku i trzy wokół niego; każda krawędź to pięć elementów: element środkowy, po jego obu stronach element wewnętrzny, a na obu końcach skrzydełko. Kolory: zielony z przodu, niebieski po prawej, czerwony po lewej, żółty na dole. Wybierz poniżej rodzaj elementów i patrz na ruchy: ten rodzaj zostaje kolorowy, reszta jest szara.",
  'professorpyraminx.intro.tips': "Czubki",
  'professorpyraminx.intro.corners': "Elementy narożne",
  'professorpyraminx.intro.centres': "Elementy jednokolorowe",
  'professorpyraminx.intro.edges': "Elementy krawędzi",
  'professorpyraminx.notation.title': "Jak zapisuje się ruchy",
  'professorpyraminx.notation.text': "Litery Pyraminxa: `U` górny, `L` lewy, `R` prawy, `B` tylny. `u` obraca sam czubek, `U` dwie warstwy, `Uw` trzy warstwy, a `4Uw` cztery warstwy: wszystko oprócz dolnej warstwy. Każdy ruch to jedna trzecia obrotu, zgodnie z ruchem wskazówek zegara, patrząc na ten narożnik; ' obraca w drugą stronę.\n\nNaciśnij każdy ruch poniżej, żeby go zobaczyć.",
  'move.professorpyraminx.u': "`u`: sam górny czubek.",
  'move.professorpyraminx.U': "`U`: dwie górne warstwy.",
  'move.professorpyraminx.Uw': "`Uw`: trzy górne warstwy.",
  'move.professorpyraminx.4Uw': "`4Uw`: cztery górne warstwy; zostaje tylko dolna warstwa.",
  'move.professorpyraminx.4Uwi': "`4Uw'`: te same cztery warstwy w drugą stronę.",
  'professorpyraminx.centres.title': "2. Elementy jednokolorowe",
  'professorpyraminx.centres.text': "Cel: na każdej ścianie trzy elementy wokół środka pokazują kolor ściany. Elementy jednego koloru wyglądają tak samo, więc każdy może stać na dowolnym z trzech miejsc swojej ściany. Narożniki zostają.",
  'professorpyraminx.centres.three': "Trzy krążą",
  'professorpyraminx.centres.three.text': "`4Lw Uw 4Lw' Uw 4Lw Uw' 4Lw' Uw'` przesuwa w kółko trzy z nich: jeden z lewej ściany na dolną, jeden z dolnej na prawą ścianę, jeden z prawej ściany na lewą. Ruszają się też elementy krawędzi; zostaną poprawione później.",
  'professorpyraminx.inner.title': "3. Wewnętrzne elementy krawędzi",
  'professorpyraminx.inner.text': "Cel: dwanaście wewnętrznych elementów krawędzi, tych obok środka każdej krawędzi, na miejscu. To, co ułożone, zostaje.",
  'professorpyraminx.inner.three': "Trzy krążą",
  'professorpyraminx.inner.three.text': "`(4Lw Uw 4Bw Uw 4Bw' Uw' 4Lw' Uw')x2` przesuwa w kółko trzy elementy wewnętrzne, każdy razem z elementem środkowym i skrzydełkiem obok: z krawędzi przód-lewo na krawędź dół-prawo, stamtąd na krawędź przód-prawo, stamtąd na krawędź przód-lewo.",
  'professorpyraminx.edges.title': "4. Środki krawędzi i skrzydełka",
  'professorpyraminx.edges.text': "Cel: cała układanka. Elementy środkowe i skrzydełka zamieniają się miejscami po trzy naraz i nic innego się nie rusza.",
  'professorpyraminx.edges.middle': "Trzy elementy środkowe",
  'professorpyraminx.edges.middle.text': "`Lw Uw Lw' Uw'`: element środkowy krawędzi przód-lewo idzie na krawędź przód-prawo, ten na krawędź dół-lewo, a ten na przód-lewo.",
  'professorpyraminx.edges.wing': "Trzy skrzydełka",
  'professorpyraminx.edges.wing.text': "`4Lw U 4Lw' U'`: górne skrzydełko krawędzi przód-lewo idzie na górę krawędzi przód-prawo, to na tylny koniec krawędzi dół-lewo, a to na przód-lewo.",
  'ultimate.method': "Metoda Skewba, potem duże elementy, które stoją odwrócone",
  'ultimate.intro.title': "Elementy Skewb Ultimate",
  'ultimate.intro.text': "Skewb Ultimate to Skewb w kształcie kuli o dwunastu ścianach. Jego osiem małych elementów (po trzy kolory) to narożniki Skewba, sześć dużych (po cztery kolory) to środki, a obraca się tak samo: każdy ruch przesuwa połowę układanki. Duży element pasuje na swoje miejsce na dwa sposoby, więc może stać odwrócony. Wybierz poniżej rodzaj elementów, żeby zobaczyć, jak się ruszają.",
  'ultimate.intro.small': "Małe elementy",
  'ultimate.intro.big': "Duże elementy",
  'ultimate.notation.title': "Jak zapisuje się ruchy",
  'ultimate.notation.text': "Ruch nazywa się od małego elementu, wokół którego się obraca: `UFR` to ten góra-przód-prawo, `DBL` ten dół-tył-lewo i tak dalej. Ruch obraca połowę układanki wokół tego elementu o jedną trzecią obrotu, zgodnie z ruchem wskazówek zegara, patrząc prosto na niego. ' obraca w drugą stronę.\n\nNaciśnij każdy ruch poniżej, żeby go zobaczyć.",
  'move.ultimate.UFR': "`UFR`: połowa wokół małego elementu góra-przód-prawo, zgodnie z ruchem wskazówek, patrząc od strony tego elementu. Sam element obraca się na swoim miejscu.",
  'move.ultimate.UFRi': "`UFR'`: ta sama połowa w drugą stronę. `UFR`, a potem `UFR'` przywracają układankę.",
  'move.ultimate.UBL': "`UBL`: połowa wokół małego elementu góra-tył-lewo.",
  'move.ultimate.DFR': "`DFR`: połowa wokół małego elementu dół-przód-prawo.",
  'ultimate.layer.title': "1. Dół",
  'ultimate.layer.text': "Cel: dolny duży element i cztery małe elementy wokół niego, ich kolory zgodne.",
  'ultimate.layer.left': "Na górze z przodu po lewej",
  'ultimate.layer.left.text': "Mały element jest na górze z przodu po lewej: `UFR'` obraca go w dół na jego miejsce z przodu po prawej.",
  'ultimate.layer.back': "Na górze z tyłu po prawej",
  'ultimate.layer.back.text': "Mały element jest na górze z tyłu po prawej: `UFR` obraca go w dół na przód po prawej.",
  'ultimate.layer.twisted': "Na miejscu, obrócony",
  'ultimate.layer.twisted.text': "Mały element jest na swoim miejscu na dole z przodu po prawej, ale obrócony: `UFL UFR UFL' UFR'` obraca go właściwie.",
  'ultimate.big.title': "2. Duże elementy",
  'ultimate.big.text': "Cel: każdy duży element na swoim miejscu. Może jeszcze stać odwrócony; to ostatni krok. Dół zostaje.",
  'ultimate.big.three': "Trzy krążą",
  'ultimate.big.three.text': "Tylny element idzie na przód, przedni na górę, górny na tył: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'ultimate.big.pairs': "Dwie pary zamienione",
  'ultimate.big.pairs.text': "Tylny i lewy zamieniają się miejscami, górny i przedni zamieniają się miejscami: `UFR UBR UFR' UFL' UBR' UFL' UBR UFL`.",
  'ultimate.small.title': "3. Małe elementy na górze",
  'ultimate.small.text': "Cel: każdy mały element obrócony właściwie. Duże elementy zostają na swoich miejscach; niektóre po drodze się odwracają.",
  'ultimate.small.four': "Cztery obrócone",
  'ultimate.small.four.text': "Wszystkie cztery małe elementy na górze są obrócone: `(UFR' UFL UFR UFL')x2`. Duże elementy po prawej, po lewej, na górze i z przodu odwracają się razem z nimi.",
  'ultimate.small.two': "Dwa obrócone",
  'ultimate.small.two.text': "Obrócone są tylko dwa przeciwległe, z przodu po prawej i z tyłu po lewej: `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",
  'ultimate.flips.title': "4. Odwrócone duże elementy",
  'ultimate.flips.text': "Cel: cała układanka. Każdy duży element pokazuje cztery kolory i pasuje na swoje miejsce na dwa sposoby; te, które stoją źle, odwraca się po dwa naraz.",
  'ultimate.flips.top': "Górny i przedni",
  'ultimate.flips.top.text': "Górny i przedni element są odwrócone: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR UFL UFR' UFL' UFR UBR UBL' UBR' UBL`.",
  'ultimate.flips.side': "Przedni i prawy",
  'ultimate.flips.side.text': "Przedni i prawy element są odwrócone: `DFL' UFL DFL UFL' UFR' DFR UFR DFR' UFR' DFR UFR DFR' DFL' UFL DFL UFL'`.",
  'ultimate.flips.four': "Cztery naraz",
  'ultimate.flips.four.text': "Prawy, lewy, górny i przedni element są wszystkie odwrócone: `(UFR' UFL UFR UFL')x6`.",
  'dino4.method': "Jeden kolor naraz: zielony, niebieski, potem żółty i czerwony",
  'dino4.intro.title': "Elementy czterokolorowej kostki Dino",
  'dino4.intro.text': "Ta kostka Dino ma cztery kolory zamiast sześciu. Każda z jej dwunastu krawędzi pokazuje jeden kolor po obu stronach, po trzy krawędzie każdego koloru, a jest ułożona, gdy trzy krawędzie wokół narożnika mają wspólny kolor: tutaj czerwony wokół narożnika góra-przód-prawo, niebieski wokół góra-tył-lewo, żółty wokół dół-przód-lewo i zielony wokół dół-tył-prawo. Krawędzie jednego koloru wyglądają tak samo, więc każda z trzech może stać na dowolnym miejscu swojego koloru. Wybierz poniżej kolor i patrz na ruchy.",
  'dino4.intro.green': "Zielony",
  'dino4.intro.blue': "Niebieski",
  'dino4.intro.yellow': "Żółty",
  'dino4.intro.red': "Czerwony",
  'dino4.first.title': "1. Zielony",
  'dino4.first.text': "Cel: trzy zielone krawędzie razem wokół jednego narożnika, tutaj dół-tył-prawo.",
  'dino4.first.top': "Na górze z tyłu",
  'dino4.first.top.text': "Zielona krawędź jest na górze z tyłu: `UBR` obraca ją w dół, na tył po prawej.",
  'dino4.first.front': "Na dole z przodu",
  'dino4.first.front.text': "Zielona krawędź jest na dole z przodu: `DFR'` obraca ją z powrotem na dół po prawej.",
  'dino4.second.title': "2. Niebieski",
  'dino4.second.text': "Cel: trzy niebieskie krawędzie wokół narożnika góra-tył-lewo, zielony nadal cały. `UBL` obraca trzy niebieskie miejsca między sobą, więc wolną można zawsze sprowadzić na górę po lewej albo na górę z tyłu.",
  'dino4.second.left': "Z góry po prawej",
  'dino4.second.left.text': "Niebieska krawędź na górze po prawej idzie na górę po lewej: `UFL UFR' UFL'`. Krawędź z góry po lewej idzie na przód po prawej, ta z przodu po prawej na górę po prawej; żadna zielona krawędź się nie rusza.",
  'dino4.second.back': "Z góry z przodu",
  'dino4.second.back.text': "Niebieska krawędź na górze z przodu idzie na górę z tyłu: `UBR' UFR UBR`. Krawędź z góry z tyłu idzie na przód po prawej, ta z przodu po prawej na górę z przodu.",
  'dino4.last.title': "3. Żółty i czerwony",
  'dino4.last.text': "Cel: cała układanka. Zostało sześć krawędzi, trzy żółte i trzy czerwone. Gdy żółty jest cały wokół narożnika dół-przód-lewo, czerwony też jest cały. `DFL` obraca trzy żółte miejsca między sobą.",
  'dino4.last.left': "Z przodu po prawej",
  'dino4.last.left.text': "Żółta krawędź z przodu po prawej idzie na przód po lewej: `UFL' UFR UFL`. Krawędź z przodu po lewej idzie na górę po prawej, ta z góry po prawej na przód po prawej.",
  'dino4.last.down': "Z góry z przodu",
  'dino4.last.down.text': "Żółta krawędź na górze z przodu idzie na dół z przodu: `DFR UFR' DFR'`. Krawędź z dołu z przodu idzie na górę po prawej, ta z góry po prawej na górę z przodu.",
  'redi.method': "Najpierw narożniki, potem krawędzie po trzy naraz",
  'redi.intro.title': "Elementy Redi Cube",
  'redi.intro.text': "Redi Cube obraca się wokół narożników jak Dino, ale jego narożniki też są elementami: osiem narożników (trzy kolory) i dwanaście krawędzi (dwa kolory). Ruch obraca jeden narożnik na jego miejscu i przesuwa trzy krawędzie wokół niego o jedną trzecią obrotu. Narożnik nigdy nie opuszcza swojego miejsca. Kolory jak na 3x3: biały na górze, żółty na dole, zielony z przodu, czerwony po prawej. Wybierz poniżej rodzaj elementów, żeby zobaczyć, jak się ruszają.",
  'redi.intro.corners': "Narożniki",
  'redi.intro.edges': "Krawędzie",
  'redi.corners.title': "1. Narożniki",
  'redi.corners.text': "Cel: każdy narożnik obrócony tak, żeby jego kolory leżały na właściwych ścianach. Narożnik nigdy nie opuszcza swojego miejsca, więc jeden jego własny ruch go poprawia; krawędzie wokół niego układa się w następnym kroku.",
  'redi.corners.clock': "Obrócony zgodnie z ruchem wskazówek",
  'redi.corners.clock.text': "Narożnik góra-przód-prawo jest obrócony zgodnie z ruchem wskazówek zegara: `UFR'` obraca go z powrotem.",
  'redi.corners.anti': "Obrócony w drugą stronę",
  'redi.corners.anti.text': "Narożnik góra-przód-prawo jest obrócony przeciwnie do ruchu wskazówek zegara: `UFR` obraca go z powrotem.",
  'redi.edges.title': "2. Krawędzie",
  'redi.edges.text': "Cel: cała układanka. Trzy krawędzie krążą naraz; narożniki po drodze się obracają i wracają.",
  'redi.edges.right': "Trzy krążą",
  'redi.edges.right.text': "Krawędź z góry z przodu idzie na tył po prawej, ta z tyłu po prawej na górę po prawej, ta z góry po prawej na górę z przodu: `UBR UFR UBR' UFR'`.",
  'redi.edges.left': "W drugą stronę",
  'redi.edges.left.text': "Krawędź z góry z przodu idzie na górę po prawej, ta z góry po prawej na tył po prawej, ta z tyłu po prawej na górę z przodu: `UFR UBR UFR' UBR'`.",
  'ivy.method': "Najpierw narożniki, potem liście po trzy naraz",
  'ivy.intro.title': "Elementy Ivy Cube",
  'ivy.intro.text': "Ivy Cube obraca się tylko wokół czterech swoich narożników. Ma dziesięć elementów: cztery obracające się narożniki (trzy kolory) i po jednym liściu na każdej ścianie (jeden kolor, razem sześć); końce liści spotykają się w czterech narożnikach, które się nie obracają. Ruch obraca jeden narożnik na jego miejscu i przesuwa trzy liście wokół niego o jedną trzecią obrotu. Narożnik nigdy nie opuszcza swojego miejsca. Kolory jak na 3x3: biały na górze, żółty na dole, zielony z przodu, czerwony po prawej. Wybierz poniżej rodzaj elementów, żeby zobaczyć, jak się ruszają.",
  'ivy.intro.corners': "Narożniki",
  'ivy.intro.leaves': "Liście",
  'ivy.notation.title': "Jak zapisuje się ruchy",
  'ivy.notation.text': "Ruch nazywa się od swojego narożnika: `UFR` góra-przód-prawo, `DBR` dół-tył-prawo, `UBL` góra-tył-lewo, `DFL` dół-przód-lewo. Obraca ten narożnik i trzy liście wokół niego o jedną trzecią obrotu, zgodnie z ruchem wskazówek zegara, patrząc na narożnik. ' obraca w drugą stronę.\n\nNaciśnij każdy ruch poniżej, żeby go zobaczyć.",
  'move.ivy.UFR': "`UFR`: narożnik góra-przód-prawo i trzy liście wokół niego obracają się zgodnie z ruchem wskazówek, patrząc od strony narożnika.",
  'move.ivy.UFRi': "`UFR'`: ten sam narożnik i te same liście w drugą stronę.",
  'move.ivy.UBL': "`UBL`: narożnik góra-tył-lewo i jego trzy liście.",
  'move.ivy.DFL': "`DFL`: narożnik dół-przód-lewo i jego trzy liście.",
  'move.ivy.DBR': "`DBR`: narożnik dół-tył-prawo i jego trzy liście.",
  'ivy.corners.title': "1. Narożniki",
  'ivy.corners.text': "Cel: każdy narożnik obrócony tak, żeby jego kolory leżały na właściwych ścianach. Narożnik nigdy nie opuszcza swojego miejsca, więc jeden jego własny ruch go poprawia; liście układa się w następnym kroku.",
  'ivy.corners.clock': "Obrócony zgodnie z ruchem wskazówek",
  'ivy.corners.clock.text': "Narożnik góra-przód-prawo jest obrócony zgodnie z ruchem wskazówek zegara: `UFR'` obraca go z powrotem.",
  'ivy.corners.anti': "Obrócony w drugą stronę",
  'ivy.corners.anti.text': "Narożnik góra-przód-prawo jest obrócony przeciwnie do ruchu wskazówek zegara: `UFR` obraca go z powrotem.",
  'ivy.leaves.title': "2. Liście",
  'ivy.leaves.text': "Cel: cała układanka. Trzy liście zamieniają się miejscami naraz; narożniki po drodze się obracają i wracają.",
  'ivy.leaves.right': "Trzy krążą",
  'ivy.leaves.right.text': "Liść z góry idzie na tył, ten z tyłu na przód, ten z przodu na górę: `UFR UBL UFR' UBL'`.",
  'ivy.leaves.left': "W drugą stronę",
  'ivy.leaves.left.text': "Liść z góry idzie na przód, ten z przodu na tył, ten z tyłu na górę: `UBL UFR UBL' UFR'`.",
  'domino.method': "Najpierw narożniki, potem krawędzie",
  'domino.intro.title': "Elementy 2x3x3",
  'domino.intro.text': "2x3x3 to 3x3 bez środkowej warstwy: biała góra i żółty dół, każde z nich to środek z czterema krawędziami i czterema narożnikami. Góra i dół obracają się o ćwierć obrotu; cztery boki tylko o pół obrotu, inaczej układanka zmieniłaby kształt. Dlatego żaden element nigdy nie jest skręcony ani odwrócony: musi tylko trafić na swoje miejsce. Wybierz poniżej rodzaj elementów, żeby zobaczyć, jak się ruszają.",
  'domino.intro.corners': "Narożniki",
  'domino.intro.edges': "Krawędzie",
  'domino.notation.title': "Jak zapisuje się ruchy",
  'domino.notation.text': "`U` obraca górną warstwę o ćwierć obrotu, zgodnie z ruchem wskazówek zegara, patrząc z góry; `D` dolną warstwę, zgodnie z ruchem wskazówek, patrząc od dołu; ' obraca w drugą stronę, 2 to pół obrotu. Cztery boki obracają się tylko o pół obrotu: `R2`, `L2`, `F2`, `B2`.\n\nNaciśnij każdy ruch poniżej, żeby go zobaczyć.",
  'move.domino.R2': "`R2`: prawy bok o pół obrotu: jego górne elementy idą w dół, a dolne idą w górę.",
  'domino.corners.title': "1. Narożniki",
  'domino.corners.text': "Cel: wszystkie osiem narożników na miejscu: białe na górze, żółte na dole, boczne kolory zgodne. Krawędzie dopiero potem.",
  'domino.corners.down': "Bok do góry nogami",
  'domino.corners.down.text': "Narożniki po prawej są w złej warstwie, żółte na górze, a białe na dole: `R2`.",
  'domino.corners.turn': "Obrócona warstwa",
  'domino.corners.turn.text': "Górna warstwa jest przesunięta o ćwierć obrotu: `U` obraca ją z powrotem.",
  'domino.corners.three': "Trzy krążą",
  'domino.corners.three.text': "Trzy narożniki krążą i nic innego się nie rusza: ten z góry z tyłu po lewej idzie na dół z tyłu po prawej, ten z dołu z tyłu po prawej na górę z tyłu po prawej, ten z góry z tyłu po prawej na górę z tyłu po lewej: `R2 U F2 U' R2 U R2 U F2 U' R2 U'`.",
  'domino.edges.title': "2. Krawędzie",
  'domino.edges.text': "Cel: cała układanka. Narożniki zostają.",
  'domino.edges.three': "Trzy krążą",
  'domino.edges.three.text': "Trzy krawędzie krążą i nic innego się nie rusza: ta z góry z tyłu idzie na górę po prawej, ta z góry po prawej na dół z przodu, ta z dołu z przodu na górę z tyłu: `(R2 U F2 U F2 U' R2 U')x2`.",
  'domino.edges.swap': "Dwie zamieniają się",
  'domino.edges.swap.text': "Krawędzie na górze z przodu i na górze z tyłu zamieniają się miejscami: `U2 R2 U2 R2 U2 R2`.",
  'cuboid334.method': "Od środka na zewnątrz: pionowe krawędzie, boczne środki, narożniki, górne i dolne krawędzie",
  'cuboid334.intro.title': "Elementy 3x3x4",
  'cuboid334.intro.text': "3x3x4 to 3x3 podniesione do czterech warstw. Górna i dolna warstwa są takie jak na 3x3. Dwie środkowe warstwy mają osiem pionowych krawędzi, przy czterech pionowych narożnikach układanki, i osiem bocznych środków, po dwa na każdym boku. Warstwy obracają się o ćwierć obrotu; cztery boki tylko o pół obrotu. Wybierz poniżej rodzaj elementów, żeby zobaczyć, jak się ruszają.",
  'cuboid334.intro.inner': "Pionowe krawędzie",
  'cuboid334.intro.centres': "Środki",
  'cuboid334.intro.corners': "Narożniki",
  'cuboid334.intro.outer': "Górne i dolne krawędzie",
  'cuboid334.notation.title': "Jak zapisuje się ruchy",
  'cuboid334.notation.text': "`U` obraca górną warstwę, a `D` dolną o ćwierć obrotu; z literą w, jak `Uw`, obraca się też sąsiednia warstwa. Dlatego `Uw U'` obraca samą jedną warstwę środkową. ' obraca w drugą stronę, 2 to pół obrotu. Cztery boki obracają się tylko o pół obrotu: `R2`, `L2`, `F2`, `B2`.\n\nNaciśnij każdy ruch poniżej, żeby go zobaczyć.",
  'move.cuboid334.Uw': "`Uw`: dwie górne warstwy razem, ćwierć obrotu zgodnie z ruchem wskazówek, patrząc z góry.",
  'move.cuboid334.Uwi': "`Uw'`: te same dwie warstwy w drugą stronę.",
  'cuboid334.inner.title': "1. Pionowe krawędzie",
  'cuboid334.inner.text': "Cel: osiem pionowych krawędzi dwóch środkowych warstw na miejscu. Niczego innego nie trzeba jeszcze zachowywać.",
  'cuboid334.inner.layer': "Obrócona warstwa środkowa",
  'cuboid334.inner.layer.text': "Górna warstwa środkowa jest przesunięta o ćwierć obrotu: `Uw U'` obraca samą ją.",
  'cuboid334.inner.half': "Bok na odwrót",
  'cuboid334.inner.half.text': "Cztery pionowe krawędzie po prawej są na odwrót, przednie z tyłu, a tylne z przodu: `R2`.",
  'cuboid334.inner.three': "Trzy krążą",
  'cuboid334.inner.three.text': "Trzy pionowe krawędzie krążą: ta z górnej warstwy z tyłu po lewej idzie na dolną z tyłu po prawej, ta na górną z tyłu po prawej, a ta na górną z tyłu po lewej: `R2 Uw F2 Uw' R2 Uw R2 Uw F2 Uw' R2 Uw'`. Ruszają się też trzy narożniki; zostaną poprawione później.",
  'cuboid334.centres.title': "2. Boczne środki",
  'cuboid334.centres.text': "Cel: każdy bok pokazuje swój kolor na obu swoich środkach. Pionowe krawędzie zostają. Obróć całą układankę tak, żeby dwa środki do zamiany były w górnej warstwie środkowej, jeden z przodu i jeden z tyłu.",
  'cuboid334.centres.swap': "Przód i tył zamienione",
  'cuboid334.centres.swap.text': "Górne środki przodu i tyłu zamieniają się miejscami: `Uw2 R2 Uw2 R2 Uw2 R2`. Razem z nimi zamieniają się dwie krawędzie góry; zostaną poprawione później.",
  'cuboid334.corners.title': "3. Narożniki",
  'cuboid334.corners.text': "Cel: osiem narożników na miejscu. Dwie środkowe warstwy zostają, jak są.",
  'cuboid334.outer.title': "4. Górne i dolne krawędzie",
  'cuboid334.outer.text': "Cel: cała układanka. Narożniki i środkowe warstwy zostają.",
  'cuboid334.outer.swap': "Dwie zamieniają się",
  'cuboid334.outer.swap.text': "Górna prawa i dolna prawa krawędź zamieniają się miejscami: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid344.method': "Elementy jednokolorowe, środkowy plaster, narożniki, pozostałe krawędzie",
  'cuboid344.intro.title': "Elementy 3x4x4",
  'cuboid344.intro.text': "3x4x4 ma trzy warstwy szerokości oraz cztery warstwy wysokości i głębokości. Prawa i lewa ściana to 4x4 i obracają się o ćwierć obrotu; pozostałe cztery boki tylko o pół obrotu. Jego elementy: szesnaście elementów jednokolorowych wewnątrz ścian, cztery krawędzie środkowego plastra między prawą a lewą ścianą, osiem narożników i szesnaście pozostałych krawędzi. Wybierz poniżej rodzaj elementów, żeby zobaczyć, jak się ruszają.",
  'cuboid344.intro.centres': "Elementy jednokolorowe",
  'cuboid344.intro.slice': "Krawędzie plastra",
  'cuboid344.intro.corners': "Narożniki",
  'cuboid344.intro.edges': "Pozostałe krawędzie",
  'cuboid344.notation.title': "Jak zapisuje się ruchy",
  'cuboid344.notation.text': "`R` i `L` obracają prawą i lewą ścianę o ćwierć obrotu, zgodnie z ruchem wskazówek zegara, patrząc na ścianę; ' obraca w drugą stronę. Pozostałe boki obracają się tylko o pół obrotu: `U2`, `D2`, `F2`, `B2`. Z literą w, jak `Uw2`, razem ze ścianą obraca się warstwa pod nią.\n\nNaciśnij każdy ruch poniżej, żeby go zobaczyć.",
  'move.cuboid344.R': "`R`: prawa ściana o ćwierć obrotu, zgodnie z ruchem wskazówek, patrząc z prawej.",
  'move.cuboid344.Ri': "`R'`: prawa ściana w drugą stronę.",
  'move.cuboid344.U2': "`U2`: górna warstwa o pół obrotu.",
  'move.cuboid344.Uw2': "`Uw2`: dwie górne warstwy razem o pół obrotu.",
  'cuboid344.centres.title': "1. Elementy jednokolorowe",
  'cuboid344.centres.text': "Cel: elementy wewnątrz każdej ściany pokazują kolor ściany: cztery po prawej i po lewej, po dwa na pozostałych bokach. Niczego innego nie trzeba jeszcze zachowywać.",
  'cuboid344.centres.outer': "Przód i tył",
  'cuboid344.centres.outer.text': "Górny element wewnątrz przodu idzie na tył, a element z tyłu przychodzi na przód: `U2 F2 Uw2 F2 U2 Uw2`. Ruszają się też inne elementy; zostaną poprawione później.",
  'cuboid344.centres.side': "Prawa i lewa",
  'cuboid344.centres.side.text': "Element wewnątrz prawej ściany, górny tylny, idzie na lewą ścianę, a element z lewej ściany zajmuje jego miejsce: `U2 R Uw2 L' Uw2 L Uw2 R' U2 Uw2`. Ruszają się też inne elementy; zostaną poprawione później.",
  'cuboid344.slice.title': "2. Środkowy plaster",
  'cuboid344.slice.text': "Cel: cztery krawędzie środkowego plastra, między prawą a lewą ścianą, na miejscu. Zamieniają się miejscami tylko ze sobą.",
  'cuboid344.slice.three': "Trzy krążą",
  'cuboid344.slice.three.text': "Trzy krawędzie plastra krążą i nic innego się nie rusza: ta z góry z tyłu idzie na dół z przodu, ta z dołu z przodu na górę z przodu, ta z góry z przodu na górę z tyłu: `R2 F2 R2 U2 R2 F2 R2 U2`.",
  'cuboid344.corners.title': "3. Narożniki",
  'cuboid344.corners.text': "Cel: osiem narożników na miejscu. Elementy jednokolorowe i plaster zostają.",
  'cuboid344.corners.turn': "Obrócona ściana",
  'cuboid344.corners.turn.text': "Prawa ściana jest przesunięta o ćwierć obrotu: `R` obraca ją z powrotem.",
  'cuboid344.corners.three': "Trzy krążą",
  'cuboid344.corners.three.text': "Trzy narożniki krążą i nic innego się nie rusza: ten z góry z tyłu po prawej idzie na górę z przodu po lewej, ten z góry z przodu po lewej na dół z przodu po lewej, ten z dołu z przodu po lewej na górę z tyłu po prawej: `R D2 R' U2 R D2 R' U2`.",
  'cuboid344.edges.title': "4. Pozostałe krawędzie",
  'cuboid344.edges.text': "Cel: cała układanka. Wszystko, co dotąd ułożone, zostaje.",
  'cuboid344.edges.three': "Trzy krążą",
  'cuboid344.edges.three.text': "Trzy krawędzie krążą i nic innego się nie rusza: górna z tyłu po lewej idzie na górę po lewej, przednią połowę; ta idzie na górne miejsce z przodu po prawej; a ta na tył po lewej: `R U2 R' U2 Uw2 R U2 R' U2 Uw2`.",
  'cuboid344.edges.four': "Góra i dół zamienione",
  'cuboid344.edges.four.text': "Dwie krawędzie na górze po prawej zamieniają się miejscami z dwiema na dole po prawej: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid355.method': "Elementy jednokolorowe, środkowy plaster, narożniki, pozostałe krawędzie",
  'cuboid355.intro.title': "Elementy 3x5x5",
  'cuboid355.intro.text': "3x5x5 ma trzy warstwy szerokości oraz pięć warstw wysokości i głębokości. Prawa i lewa ściana to 5x5 i obracają się o ćwierć obrotu; pozostałe cztery boki o pół obrotu (ćwierć obrotu zmienia kształt kostki). Jego elementy: trzydzieści elementów jednokolorowych wewnątrz ścian (ten w samym środku każdej ściany nigdy nie opuszcza swojego miejsca), cztery krawędzie środkowego plastra między prawą a lewą ścianą, osiem narożników i dwadzieścia cztery pozostałe krawędzie. Wybierz poniżej rodzaj elementów, żeby zobaczyć, jak się ruszają.",
  'cuboid355.intro.centres': "Elementy jednokolorowe",
  'cuboid355.intro.slice': "Krawędzie plastra",
  'cuboid355.intro.corners': "Narożniki",
  'cuboid355.intro.edges': "Pozostałe krawędzie",
  'cuboid355.notation.title': "Jak zapisuje się ruchy",
  'cuboid355.notation.text': "`R` i `L` obracają prawą i lewą ścianę o ćwierć obrotu, zgodnie z ruchem wskazówek zegara, patrząc na ścianę; ' obraca w drugą stronę. Pozostałe boki obracają się tu o pół obrotu: `U2`, `D2`, `F2`, `B2`; ćwierć obrotu, jak `U`, zmienia kształt kostki i nie występuje w tej lekcji. Z literą w, jak `Uw2`, razem ze ścianą obraca się warstwa pod nią.\n\nNaciśnij każdy ruch poniżej, żeby go zobaczyć.",
  'move.cuboid355.R': "`R`: prawa ściana o ćwierć obrotu, zgodnie z ruchem wskazówek, patrząc z prawej.",
  'move.cuboid355.Ri': "`R'`: prawa ściana w drugą stronę.",
  'move.cuboid355.U2': "`U2`: górna warstwa o pół obrotu.",
  'move.cuboid355.Uw2': "`Uw2`: dwie górne warstwy razem o pół obrotu.",
  'cuboid355.centres.title': "1. Elementy jednokolorowe",
  'cuboid355.centres.text': "Cel: elementy wewnątrz każdej ściany pokazują kolor ściany: dziewięć po prawej i po lewej, po trzy na pozostałych bokach. Niczego innego nie trzeba jeszcze zachowywać.",
  'cuboid355.centres.beside': "Obok środka",
  'cuboid355.centres.beside.text': "Na prawej ścianie element tuż za samym środkiem idzie na miejsce tuż przed nim, ten z przodu idzie na lewą ścianę, a element z lewej ściany przychodzi na prawą: `Uw2 R2 Uw2 Fw2 Uw2 R2 Uw2 Fw2`. Ruszają się też inne elementy; zostaną poprawione później.",
  'cuboid355.slice.title': "2. Środkowy plaster",
  'cuboid355.slice.text': "Cel: cztery krawędzie środkowego plastra, między prawą a lewą ścianą, na miejscu. Zamieniają się miejscami tylko ze sobą.",
  'cuboid355.slice.two': "Dwie zamienione",
  'cuboid355.slice.two.text': "Dwie górne krawędzie plastra zamieniły się miejscami: `U2` obraca je z powrotem. Wnętrza ścian zachowują kolory.",
  'cuboid355.corners.title': "3. Narożniki",
  'cuboid355.corners.text': "Cel: osiem narożników na miejscu. Elementy jednokolorowe i plaster zostają.",
  'cuboid355.edges.title': "4. Pozostałe krawędzie",
  'cuboid355.edges.text': "Cel: cała układanka. Wszystko, co dotąd ułożone, zostaje.",
  'cuboid355.edges.middle': "Trzy środkowe",
  'cuboid355.edges.middle.text': "Trzy krawędzie w połowie wysokości krążą i nic innego się nie rusza: ta z tyłu po prawej idzie na przód po prawej, ta na przód po lewej, a ta na tył po prawej: `Uw2 R2 Uw2 F2 Uw2 R2 Uw2 F2`.",
  'cuboid355.edges.swap': "Góra i dół zamienione",
  'cuboid355.edges.swap.text': "Trzy krawędzie u góry po prawej zamieniają się miejscami z trzema u dołu po prawej, a w połowie wysokości zamieniają się też przednia prawa z przednią lewą: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`. Jeśli przy krążeniu po trzy wciąż zostają tylko dwie krawędzie do zamiany, zrób to raz i kontynuuj trójkami.",
  'crystal.method': "Narożniki jak w Kilominxie, potem krawędzie po trzy naraz",
  'crystal.intro.title': "Elementy Pyraminx Crystal",
  'crystal.intro.text': "Pyraminx Crystal ma dwanaście ścian jak Megaminx, ale nie ma środków: dwadzieścia narożników (trzy kolory) i trzydzieści krawędzi (dwa kolory), a jego obroty tną głębiej. Same narożniki to Kilominx i układa się je tak samo; potem krawędzie krążą po trzy naraz. Wybierz poniżej rodzaj elementów, żeby zobaczyć, jak się ruszają.",
  'crystal.intro.corners': "Narożniki",
  'crystal.intro.edges': "Krawędzie",
  'crystal.co.title': "4. Obrócone białe narożniki",
  'crystal.co.text': "Cel: wszystkie dwadzieścia narożników dobrze. Krawędzie są jeszcze pomieszane.",
  'crystal.edges.title': "5. Krawędzie",
  'crystal.edges.text': "Cel: cała układanka. Trzy krawędzie krążą naraz i żaden narożnik się nie rusza.",
  'crystal.edges.right': "Trzy krążą",
  'crystal.edges.right.text': "`DR U DR' U'`: krawędź między przodem a czerwoną ścianą idzie między czerwoną ścianę a tę za nią (`BR`); ta idzie między przód a jasnoniebieską ścianę (`DL`); ta przychodzi między przód a czerwoną ścianę.",
  'crystal.edges.left': "W drugą stronę",
  'crystal.edges.left.text': "`U DR U' DR'` przesuwa te same trzy krawędzie w drugą stronę.",
  'teraminx.method': "Po trzy elementy: elementy jednokolorowe, potem krawędzie, potem narożniki",
  'teraminx.intro.title': "Elementy Teraminxa",
  'teraminx.intro.text': "Teraminx to Megaminx z jeszcze dwiema warstwami pod każdą ścianą. Na każdej ścianie trzydzieści elementów tego samego koloru leży wokół środka w dwóch pierścieniach; każda krawędź to pięć elementów: element środkowy, po jego obu stronach element wewnętrzny, a na obu końcach element zewnętrzny; narożniki są jak w Megaminxie. Jak w Gigaminxie elementy układa się po trzy naraz: najpierw jednokolorowe, potem krawędzie, potem narożniki.",
  'teraminx.intro.centres': "Elementy jednokolorowe",
  'teraminx.intro.edges': "Elementy krawędzi",
  'teraminx.intro.corners': "Narożniki",
  'teraminx.notation.title': "Jak zapisuje się ruchy",
  'teraminx.notation.text': "Litery Megaminxa: `U` góra, `F` przód, `R` i `L` górne ściany obok przodu, `DR` i `DL` te pod nimi. Sama litera obraca tylko ścianę; z literą w, jak `Uw`, razem ze ścianą obraca się warstwa pod nią; `3Uw` obraca ścianę i dwie warstwy pod nią. Ruch to jedna piąta obrotu, zgodnie z ruchem wskazówek zegara, patrząc na tę ścianę; ' w drugą stronę; 2 to dwie piąte.",
  'move.teraminx.U': "`U`: sama górna ściana, jedna piąta obrotu zgodnie z ruchem wskazówek, patrząc z góry.",
  'move.teraminx.Uw': "`Uw`: górna ściana razem z warstwą pod nią.",
  'move.teraminx.3Uw': "`3Uw`: górna ściana razem z dwiema warstwami pod nią.",
  'move.teraminx.3Uwi': "`3Uw'`: te same trzy warstwy w drugą stronę.",
  'teraminx.centres.title': "1. Elementy jednokolorowe",
  'teraminx.centres.text': "Cel: na każdej ścianie środek i trzydzieści elementów wokół niego mają jeden kolor. Elementy jednego koloru i jednego rodzaju wyglądają tak samo, więc każdy może stać na dowolnym takim miejscu swojej ściany. Pracuj od środka na zewnątrz, w kolejności poniższych przypadków: każda sekwencja psuje tylko rodzaje, które są po niej.",
  'teraminx.centres.cross': "Przy środku",
  'teraminx.centres.cross.text': "`F 3Uw F' 3Uw'` przesuwa w kółko trzy elementy przylegające do środka.",
  'teraminx.centres.points': "Między nimi",
  'teraminx.centres.points.text': "`F 3DRw F' 3Uw F 3DRw' F' 3Uw'` przesuwa w kółko trzy pozostałe elementy wewnętrznego pierścienia, te przy narożnikach środka.",
  'teraminx.centres.outerCross': "Zewnętrzny pierścień, środek boku",
  'teraminx.centres.outerCross.text': "`F Uw F' Uw'` przesuwa w kółko trzy elementy zewnętrznego pierścienia, które leżą pośrodku boku.",
  'teraminx.centres.between': "Zewnętrzny pierścień, obok środka",
  'teraminx.centres.between.text': "`F 3DRw F' Uw F 3DRw' F' Uw'` przesuwa w kółko trzy elementy zewnętrznego pierścienia, które leżą obok środka boku.",
  'teraminx.centres.betweenOther': "Po drugiej stronie środka",
  'teraminx.centres.betweenOther.text': "`F DRw F' 3Uw F DRw' F' 3Uw'` robi to samo dla elementów po drugiej stronie środka.",
  'teraminx.centres.outerPoints': "Zewnętrzny pierścień, narożniki",
  'teraminx.centres.outerPoints.text': "`F DRw F' Uw F DRw' F' Uw'` przesuwa w kółko trzy narożne elementy zewnętrznego pierścienia.",
  'teraminx.edges.title': "2. Krawędzie",
  'teraminx.edges.text': "Cel: każda krawędź cała: jej pięć elementów na właściwym miejscu i właściwą stroną. Elementy jednokolorowe zostają, jak są.",
  'teraminx.edges.middle': "Elementy środkowe",
  'teraminx.edges.middle.text': "`F U F' U'` przesuwa w kółko trzy elementy środkowe krawędzi.",
  'teraminx.edges.inner': "Elementy wewnętrzne",
  'teraminx.edges.inner.text': "`F DR F' 3Uw F DR' F' 3Uw'` przesuwa w kółko trzy elementy obok środkowego.",
  'teraminx.edges.outer': "Elementy zewnętrzne",
  'teraminx.edges.outer.text': "`F DR F' Uw F DR' F' Uw'` przesuwa w kółko trzy elementy przy narożnikach.",
  'square0.method': "Z powrotem do kostki, środek, potem żółta i biała warstwa",
  'square0.intro.title': "Elementy Square-0",
  'square0.intro.text': "Square-0 to najprostsza z układanek Square: każda warstwa to cztery narożne bloki, a środek to dwie połówki. Góra i dół obracają się o ćwierć obrotu, a `/` przewraca prawą połowę układanki. Bloki nie są symetryczne, więc blok, który trafi do drugiej warstwy, stoi tam odbity lustrzanie, a kształt kostki przepada, dopóki każdy blok nie wróci do swojej warstwy. Wybierz poniżej rodzaj elementów, żeby zobaczyć, jak się ruszają.",
  'square0.intro.blocks': "Narożne bloki",
  'square0.intro.middle': "Środek",
  'square0.notation.title': "Jak zapisuje się ruchy",
  'square0.notation.text': "`U` obraca górną warstwę o ćwierć obrotu, zgodnie z ruchem wskazówek zegara, patrząc z góry; `D` dolną warstwę, zgodnie z ruchem wskazówek, patrząc od dołu; ' obraca w drugą stronę, 2 to pół obrotu. `/` przewraca prawą połowę układanki: dwa górne bloki i dwa dolne bloki zamieniają się warstwami, a prawa połowa środka przewraca się razem z nimi.\n\nNaciśnij każdy ruch poniżej, żeby go zobaczyć.",
  'move.square0.U': "`U`: górna warstwa o ćwierć obrotu, zgodnie z ruchem wskazówek, patrząc z góry.",
  'move.square0.Ui': "`U'`: górna warstwa w drugą stronę.",
  'move.square0.D': "`D`: dolna warstwa o ćwierć obrotu, zgodnie z ruchem wskazówek, patrząc od dołu.",
  'move.square0.slash': "`/`: prawa połowa się przewraca; górne i dolne bloki po prawej zmieniają warstwę.",
  'square0.split.title': "1. Z powrotem do kostki",
  'square0.split.text': "Cel: każdy blok w swojej warstwie, białe na górze, a żółte na dole; układanka znów jest kostką.",
  'square0.split.two': "Dwa i dwa",
  'square0.split.two.text': "Dwa bloki po prawej w każdej warstwie są w złej warstwie: `/` odwraca je z powrotem.",
  'square0.split.one': "Jeden i jeden",
  'square0.split.one.text': "Jeden biały blok jest na dole z przodu po prawej, a jeden żółty na górze z przodu po lewej: `/ U' /`. Pierwsze `/` zostawia po dwa bloki każdego koloru w złej warstwie, `U'` przesuwa dwa żółte z góry na prawo, a drugie `/` odsyła wszystkie cztery do domu.",
  'square0.middle.title': "2. Środek",
  'square0.middle.text': "Cel: środek cały, jego prawa połowa właściwą stroną do góry. Warstwy zachowują kształt.",
  'square0.middle.flip': "Połowa przewrócona",
  'square0.middle.flip.text': "Prawa połowa środka jest do góry nogami: `/ U2 / U2 / U2` przewraca ją i nic innego się nie rusza.",
  'square0.bottom.title': "3. Żółta warstwa",
  'square0.bottom.text': "Cel: cztery żółte bloki na miejscu, ich boczne kolory zgodne ze środkiem.",
  'square0.bottom.turn': "Obrócona warstwa",
  'square0.bottom.turn.text': "Żółta warstwa jest przesunięta o ćwierć obrotu: `D` obraca ją z powrotem.",
  'square0.bottom.three': "Trzy krążą",
  'square0.bottom.three.text': "Trzy żółte bloki krążą i nic innego się nie rusza: ten z przodu po prawej idzie na przód po lewej, ten z przodu po lewej na tył po lewej, ten z tyłu po lewej na przód po prawej: `/ D U' / D / D' / U / D' /`.",
  'square0.top.title': "4. Biała warstwa",
  'square0.top.text': "Cel: cała układanka.",
  'square0.top.turn': "Obrócona warstwa",
  'square0.top.turn.text': "Biała warstwa jest przesunięta o ćwierć obrotu: `U` obraca ją z powrotem.",
  'square0.top.right': "Trzy krążą",
  'square0.top.right.text': "Trzy białe bloki krążą i nic innego się nie rusza: ten z tyłu po prawej idzie na tył po lewej, ten z tyłu po lewej na przód po lewej, ten z przodu po lewej na tył po prawej: `/ U D' / U / U' / D / U' /`.",
  'square0.top.left': "Kolejne trzy",
  'square0.top.left.text': "Ten z przodu po prawej idzie na tył po lewej, ten z tyłu po lewej na tył po prawej, ten z tyłu po prawej na przód po prawej: `/ U D' / U' / D / D' / D /`.",

  // ---------- Fadi (Mosaic) cube ----------
  'fadi.method': "Najpierw narożniki, potem środki krawędzi, potem skrzydełka, po trzy naraz",
  'fadi.intro.title': "Elementy Fadi Cube",
  'fadi.intro.text': "Fadi Cube (zwana też Mosaic Cube) wygląda jak 4x4, ale obraca się wokół narożników, na dwóch głębokościach. Ma osiem narożników (trzy kolory), dwanaście środków (dwa kolory; kwadraty stojące na wierzchołku pośrodku każdej krawędzi) i dwadzieścia cztery skrzydełka (dwa kolory; małe trójkąty obok narożników). Płytki ruch obraca jeden narożnik na jego miejscu i przesuwa jego trzy skrzydełka; głęboki ruch zabiera też trzy środki wokół niego i trzy skrzydełka za nimi. Narożnik nigdy nie opuszcza swojego miejsca. Kolory jak na 3x3: biały na górze, żółty na dole, zielony z przodu, czerwony po prawej. Wybierz poniżej rodzaj elementów, żeby zobaczyć, jak się ruszają.",
  'fadi.intro.corners': "Narożniki",
  'fadi.intro.middles': "Środki",
  'fadi.intro.wings': "Skrzydełka",
  'fadi.notation.title': "Jak zapisuje się ruchy",
  'fadi.notation.text': "Ruch nosi nazwę swojego narożnika: `UFR` góra-przód-prawo. Sama nazwa to płytki ruch: narożnik i jego trzy skrzydełka, o jedną trzecią obrotu, zgodnie z ruchem wskazówek zegara, patrząc na narożnik. Litera w po nazwie oznacza głęboki ruch: `UFRw` zabiera też trzy środki wokół narożnika i trzy skrzydełka za nimi. Znak ' obraca w drugą stronę.\n\nNaciśnij każdy ruch poniżej, żeby go zobaczyć.",
  'move.fadi.UFR': "`UFR`: narożnik góra-przód-prawo obraca się na swoim miejscu razem z trzema skrzydełkami, zgodnie z ruchem wskazówek, patrząc od strony narożnika.",
  'move.fadi.UFRi': "`UFR'`: ten sam narożnik i te same skrzydełka w drugą stronę.",
  'move.fadi.UFRw': "`UFRw`: głęboki ruch: narożnik, jego trzy skrzydełka, trzy środki wokół niego i trzy skrzydełka za nimi.",
  'move.fadi.UFRwi': "`UFRw'`: ten sam głęboki ruch w drugą stronę.",
  'move.fadi.UBRw': "`UBRw`: głęboki ruch narożnika góra-tył-prawo.",
  'fadi.corners.title': "1. Narożniki",
  'fadi.corners.text': "Cel: każdy narożnik obrócony tak, żeby jego kolory leżały na właściwych ścianach. Narożnik nigdy nie opuszcza swojego miejsca, więc poprawia go jeden jego własny płytki ruch; skrzydełka i środki układa się w następnych krokach.",
  'fadi.corners.clock': "Obrócony zgodnie z ruchem wskazówek",
  'fadi.corners.clock.text': "Narożnik góra-przód-prawo jest obrócony zgodnie z ruchem wskazówek zegara: `UFR'` obraca go z powrotem.",
  'fadi.corners.anti': "Obrócony w drugą stronę",
  'fadi.corners.anti.text': "Narożnik góra-przód-prawo jest obrócony przeciwnie do ruchu wskazówek zegara: `UFR` obraca go z powrotem.",
  'fadi.middles.title': "2. Środki",
  'fadi.middles.text': "Cel: każdy środek na swoim miejscu, narożniki zachowane. Dwa głębokie ruchy i ich cofnięcie przesuwają trzy środki w kółko. Skrzydełka krążą razem z nimi; układa się je w ostatnim kroku.",
  'fadi.middles.right': "Trzy krążą",
  'fadi.middles.right.text': "Środek z góry z przodu idzie na górę po prawej, ten z góry po prawej na tył po prawej, ten z tyłu po prawej na górę z przodu: `UFRw UBRw UFRw' UBRw'`.",
  'fadi.middles.left': "W drugą stronę",
  'fadi.middles.left.text': "Środek z góry z przodu idzie na tył po prawej, ten z tyłu po prawej na górę po prawej, ten z góry po prawej na górę z przodu: `UBRw UFRw UBRw' UFRw'`.",
  'fadi.wings.title': "3. Skrzydełka",
  'fadi.wings.text': "Cel: cała układanka. Płytki ruch, głęboki ruch sąsiedniego narożnika i ich cofnięcie przesuwają w kółko tylko trzy skrzydełka. Skrzydełka tworzą dwie rodziny po dwanaście, które nigdy się nie mieszają: te obok czterech narożników (góra-przód-prawo, góra-tył-lewo, dół-przód-lewo, dół-tył-prawo) i te obok pozostałych czterech.",
  'fadi.wings.right': "Trzy krążą",
  'fadi.wings.right.text': "Skrzydełko na krawędzi z góry z przodu obok narożnika góra-przód-prawo idzie na krawędź z góry po prawej obok tego samego narożnika, tamto idzie na dolną połowę krawędzi z tyłu po prawej, a to wraca na górę z przodu: `UFR UBRw UFR' UBRw'`.",
  'fadi.wings.left': "W drugą stronę",
  'fadi.wings.left.text': "Skrzydełko na krawędzi z góry z przodu obok narożnika góra-przód-prawo idzie na dolną połowę krawędzi z tyłu po prawej, tamto idzie na krawędź z góry po prawej obok tego samego narożnika, a to wraca na górę z przodu: `UBRw UFR UBRw' UFR'`.",
  'fadi.wings.other': "Druga rodzina",
  'fadi.wings.other.text': "Skrzydełko na krawędzi z góry z przodu obok narożnika góra-przód-lewo idzie na górną połowę krawędzi z tyłu po prawej, tamto idzie na krawędź z góry po prawej obok narożnika góra-tył-prawo, a to wraca na górę z przodu: `UBR UFRw UBR' UFRw'`.",
  'clock.method': "Najpierw pierwsza strona, potem tył",
  'clock.intro.title': "Części Rubik's Clock",
  'clock.intro.text': "Każda strona zegara ma dziewięć tarcz; w rogach są cztery bolce i cztery pokrętła. Pokrętło przy podniesionym bolcu obraca razem cztery tarcze tego rogu na stronie z przodu. Tarcze w rogach są połączone zębatkami z tymi z tyłu: gdy róg z przodu się obraca, róg za nim obraca się w drugą stronę.\n\nRuchy zapisuje się tak jak WCA: najpierw podniesione bolce (jeden jak «UR», dwa jak «U», wszystkie cztery «ALL»), potem ile godzin i w którą stronę: `UR3+` trzy godziny zgodnie z ruchem wskazówek, `ALL2-` dwie godziny przeciwnie. `y2` odwraca zegar; lewa i prawa strona zamieniają się miejscami.",
  'clock.intro.dials': "Tarcze",
  'clock.intro.pins': "Bolce i pokrętła",
  'clock.cross.title': "1. Środki pierwszej strony",
  'clock.cross.text': "Cel: środek i cztery środki krawędzi z przodu na 12. Najpierw ustaw środki na tę samą godzinę, potem obróć wszystkie dziewięć razem na 12 przez «ALL».",
  'clock.cross.top': "Górny środek jest inny",
  'clock.cross.top.text': "Górny środek pokazuje 1, pozostałe cztery 11: `D2+` ustawia dolne też na 1, `ALL1-` obraca wszystkie na 12.",
  'clock.corners.title': "2. Rogi pierwszej strony",
  'clock.corners.text': "Cel: wszystkie dziewięć tarcz z przodu na 12, środki zostają. Róg ustawia się, doprowadzając pozostałe osiem tarcz do jego godziny i obracając wszystkie dziewięć razem z powrotem. Rogi z tyłu są z nimi połączone zębatkami, więc też się ustawiają.",
  'clock.corners.right': "Prawy górny róg",
  'clock.corners.right.text': "Prawy górny róg pokazuje 2: `DL2-` `D2+` `L2+` ustawiają pozostałe osiem tarcz też na 2, `ALL2-` obraca wszystkie dziewięć na 12.",
  'clock.corners.left': "Lewy górny róg",
  'clock.corners.left.text': "Lewy górny róg pokazuje 11: `DR1+` `R1-` `D1-` ustawiają pozostałe osiem też na 11, `ALL1+` obraca wszystkie dziewięć na 12.",
  'clock.back.title': "3. Tył",
  'clock.back.text': "Cel: cały zegar. Odwróć zegar przez `y2`; środki z tyłu ustawia się tak jak na pierwszej stronie. Rogi pierwszej strony obracają się razem z tylnymi i razem z nimi dochodzą do 12; na końcu `y2` znowu ustawia pierwszą stronę z przodu.",
  'clock.back.all': "Cały tył jednakowy",
  'clock.back.all.text': "Dziewięć tarcz z tyłu pokazuje 3, rogi z przodu 9: `y2` odwraca zegar, `ALL3-` ustawia wszystkie dziewięć na 12 (rogi z przodu obracają się z nimi), `y2` ustawia pierwszą stronę z przodu.",
  'clock.back.plus': "Plus z tyłu",
  'clock.back.plus.text': "Cztery środki krawędzi z tyłu pokazują 1, środek 2: po `y2` ruchy `U1-` `R1-` `D1-` `L1-` ustawiają wszystkie dziewięć tarcz na 10, `ALL2+` obraca je na 12, `y2` ustawia pierwszą stronę z przodu.",
  // ---------- Pyraminx Duo, Master Skewb, Rex ----------
  'pyraminxduo.method': "Najpierw rogi, potem środki parami",
  'pyraminxduo.intro.title': "Elementy Pyraminx Duo",
  'pyraminxduo.intro.text': "Pyraminx Duo obraca się wokół swoich czterech rogów. Ma osiem elementów: cztery rogi (trzy kolory) i środek pośrodku każdej ściany (jeden kolor). Ruch obraca róg w miejscu i przenosi trzy sąsiednie środki o jedną trzecią obrotu; czwarty środek i pozostałe rogi stoją. Róg nigdy nie opuszcza swojego miejsca.",
  'pyraminxduo.intro.corners': "Rogi",
  'pyraminxduo.intro.centres': "Środki",
  'pyraminxduo.notation.title': "Jak zapisuje się ruchy",
  'pyraminxduo.notation.text': "Ruch nazywa się literą swojego rogu: `U` górny, `L` lewy, `R` prawy, `B` tylny róg. Obraca ten róg i trzy sąsiednie środki o jedną trzecią obrotu, zgodnie z ruchem wskazówek zegara, patrząc na róg. ' obraca w drugą stronę. Naciśnij każdy ruch poniżej, by go zobaczyć.",
  'move.pyraminxduo.U': "`U`: górny róg i trzy sąsiednie środki obracają się, zgodnie z zegarem patrząc od rogu.",
  'move.pyraminxduo.Ui': "`U'`: ten sam róg i środki w drugą stronę.",
  'move.pyraminxduo.L': "`L`: lewy róg i jego trzy środki.",
  'move.pyraminxduo.R': "`R`: prawy róg i jego trzy środki.",
  'move.pyraminxduo.B': "`B`: tylny róg i jego trzy środki.",
  'pyraminxduo.corners.title': "1. Rogi",
  'pyraminxduo.corners.text': "Cel: każdy róg obrócony tak, by jego kolory leżały na właściwych ścianach. Róg nigdy nie opuszcza miejsca, więc jego własny ruch go poprawia; środki w następnym kroku.",
  'pyraminxduo.corners.clock': "Obrócony zgodnie z zegarem",
  'pyraminxduo.corners.clock.text': "Górny róg jest obrócony zgodnie z zegarem: `U'` obraca go z powrotem.",
  'pyraminxduo.corners.anti': "Obrócony w drugą stronę",
  'pyraminxduo.corners.anti.text': "Górny róg jest obrócony przeciwnie do zegara: `U` obraca go z powrotem.",
  'pyraminxduo.centres.title': "2. Środki",
  'pyraminxduo.centres.text': "Cel: cała łamigłówka. Jeden róg, następny, oba z powrotem: cztery środki zamieniają się miejscami parami; rogi obracają się po drodze i wracają.",
  'pyraminxduo.centres.right': "Dwie pary",
  'pyraminxduo.centres.right.text': "Cztery środki zamieniają się miejscami w dwóch parach: `U L U' L'`.",
  'pyraminxduo.centres.left': "Inne pary",
  'pyraminxduo.centres.left.text': "Tutaj miejscami zamieniły się inne pary: `U R U' R'`. Trzecią możliwość rozwiązuje `U B U' B'`.",
  'masterskewb.notation.title': "Jak zapisuje się ruchy",
  'masterskewb.notation.text': "Ruch nazywa się od swojego rogu: `UFR` góra-przód-prawo, `UBR` góra-tył-prawo, `DFL` dół-przód-lewo. Obraca się wszystkie osiem rogów. Ruch obraca elementy wokół rogu o jedną trzecią obrotu, zgodnie z zegarem patrząc na róg; ' w drugą stronę. «(…)x2» gra zawartość nawiasu dwa razy. Naciśnij każdy ruch poniżej, by go zobaczyć.",
  'move.masterskewb.UFR': "`UFR`: elementy wokół rogu góra-przód-prawo obracają się, zgodnie z zegarem patrząc od rogu.",
  'move.masterskewb.UFRi': "`UFR'`: te same elementy w drugą stronę.",
  'move.masterskewb.UBR': "`UBR`: wokół rogu góra-tył-prawo.",
  'move.masterskewb.DFL': "`DFL`: wokół rogu dół-przód-lewo.",
  'masterskewb.places.title': "1. Grupy rogów",
  'masterskewb.places.text': "Osiem rogów tworzy dwie grupy po cztery; rogi jednej grupy nigdy nie leżą na wspólnej krawędzi, zawsze stoją po przekątnej. W każdej grupie policz rogi stojące na swoich miejscach (obrócone czy nie). Jeśli stoją tak wszystkie cztery albo żaden, grupa jest gotowa. Jeśli tylko jeden, obróć raz róg leżący dokładnie po drugiej stronie łamigłówki, w jedną lub w drugą stronę: wszystkie cztery wrócą na miejsca. Kolejne kroki zachowują ten układ; bez niego ostatni krok może się nie udać.",
  'masterskewb.places.clock': "Zgodnie z zegarem",
  'masterskewb.places.clock.text': "W swojej grupie tylko róg dół-tył-lewo jest na miejscu; obróć róg naprzeciw niego: `UFR`.",
  'masterskewb.places.anti': "W drugą stronę",
  'masterskewb.places.anti.text': "To samo w drugą stronę: `UFR'`.",
  'masterskewb.edges.title': "2. Krawędzie",
  'masterskewb.edges.text': "Cel: dwanaście krawędzi na miejscach, kolory na właściwych ścianach. Miejsca krawędzi łatwo zobaczyć; pozostałe elementy w kolejnych krokach. Para rogów obrócona tam i z powrotem raz przestawia krawędzie.",
  'masterskewb.edges.one': "Raz",
  'masterskewb.edges.one.text': "Krawędzie pomieszała jedna para rogów: `UFR UBR UFR' UBR'` odstawia je na miejsce.",
  'masterskewb.edges.two': "Dwa razy",
  'masterskewb.edges.two.text': "Ta sama para dwa razy: `(UFR UBR UFR' UBR')x2`.",
  'masterskewb.intro.edges': "Krawędzie",
  'masterskewb.intro.centres': "Środki",
  'masterskewb.centres.title': "3. Środki",
  'rex.notation.title': "Jak zapisuje się ruchy",
  'rex.notation.text': "Ruch nazywa się od swojego rogu: `UFR` góra-przód-prawo, `UBR` góra-tył-prawo, `DFL` dół-przód-lewo. Obraca się wszystkie osiem rogów. Ruch obraca elementy wokół rogu o jedną trzecią obrotu, zgodnie z zegarem patrząc na róg; ' w drugą stronę. «(…)x2» gra zawartość nawiasu dwa razy. Naciśnij każdy ruch poniżej, by go zobaczyć.",
  'move.rex.UFR': "`UFR`: elementy wokół rogu góra-przód-prawo obracają się, zgodnie z zegarem patrząc od rogu.",
  'move.rex.UFRi': "`UFR'`: te same elementy w drugą stronę.",
  'move.rex.UBR': "`UBR`: wokół rogu góra-tył-prawo.",
  'move.rex.DFL': "`DFL`: wokół rogu dół-przód-lewo.",
  'rex.edges.title': "1. Krawędzie",
  'rex.edges.text': "Cel: dwanaście krawędzi na miejscach, kolory na właściwych ścianach. Krawędzie mają dwa kolory, więc najłatwiej znaleźć ich miejsce; pozostałe elementy w kolejnych krokach. Para rogów obrócona tam i z powrotem raz przestawia krawędzie.",
  'rex.edges.one': "Raz",
  'rex.edges.one.text': "Krawędzie pomieszała jedna para rogów: `UFR UBR UFR' UBR'` odstawia je na miejsce.",
  'rex.edges.two': "Dwa razy",
  'rex.edges.two.text': "Ta sama para dwa razy: `(UFR UBR UFR' UBR')x2`.",
  'rex.intro.edges': "Krawędzie",
  'rex.intro.centres': "Środki",
  'rex.centres.title': "2. Środki",
  'masterskewb.method': "Grupy rogów, krawędzie, środki, skrzydełka, rogi",
  'masterskewb.intro.title': "Elementy Master Skewb",
  'masterskewb.intro.text': "Master Skewb obraca się wokół ośmiu rogów jak Skewb, ale każda ściana jest podzielona na więcej elementów: osiem rogów (trzy kolory), dwanaście krawędzi (dwa kolory), środek pośrodku każdej ściany i cztery skrzydełka wokół niego (jeden kolor). Żaden ruch nie zostawia reszty w spokoju, więc elementy układa się rodzaj po rodzaju, ruchami, które nie psują gotowych rodzajów.",
  'masterskewb.intro.corners': "Rogi",
  'masterskewb.intro.wings': "Skrzydełka",
  'masterskewb.centres.text': "Cel: także sześć środków na miejscach, krawędzie nietknięte. Para rogów obrócona tam i z powrotem trzy razy przywraca krawędzie i przestawia środki oraz skrzydełka.",
  'masterskewb.centres.three': "Trzy razy",
  'masterskewb.centres.three.text': "Para trzy razy, krawędzie zostają: `(UFR UBR UFR' UBR')x3`.",
  'masterskewb.centres.far': "Z dalekimi rogami",
  'masterskewb.centres.far.text': "Dwa rogi, które się nie stykają, dwa razy: `(UFR DFL UFR' DFL')x2`; krawędzie zostają.",
  'masterskewb.wings.title': "4. Skrzydełka",
  'masterskewb.wings.text': "Cel: także dwadzieścia cztery skrzydełka na miejscach, krawędzie i środki nietknięte. Jedna para zagrana przeciw drugiej przestawia tylko skrzydełka i rogi; rogi na końcu.",
  'masterskewb.wings.right': "W jedną stronę",
  'masterskewb.wings.right.text': "Skrzydełka krążą: `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'masterskewb.wings.left': "W drugą stronę",
  'masterskewb.wings.left.text': "W drugą stronę: `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  'masterskewb.corners.title': "5. Rogi",
  'masterskewb.corners.text': "Cel: cała łamigłówka. Ta sama gra przeciw parze, z ostatnim ruchem na dalekim rogu, przestawia tylko rogi. Zwykle potrzeba od trzech do pięciu powtórzeń: między nimi trzymaj łamigłówkę innym rogiem do przodu i spróbuj jednej z dwóch sekwencji.",
  'masterskewb.corners.right': "W jedną stronę",
  'masterskewb.corners.right.text': "Cztery rogi zamieniają się miejscami parami: `UFR DFL' UFR' DFL UBL DFL' UFR DFL UFR' UBL'`.",
  'masterskewb.corners.left': "W drugą stronę",
  'masterskewb.corners.left.text': "W drugą stronę: `UFR DFL' UFR' DFL UBL' DFL' UFR DFL UFR' UBL`.",
  'rex.method': "Krawędzie, środki, płatki",
  'rex.intro.title': "Elementy Rex Cube",
  'rex.intro.text': "Rex Cube obraca się wokół ośmiu rogów; jego cięcia nie są płaskie, lecz rysują łuki na ścianach. Ma czterdzieści dwa elementy: środek pośrodku każdej ściany, cztery płatki wokół niego (jeden kolor) i dwanaście krawędzi (dwa kolory). Róg nie ma własnego elementu; ruch przenosi trzy środki, dziewięć płatków i trzy krawędzie wokół rogu. Elementy układa się rodzaj po rodzaju.",
  'rex.intro.petals': "Płatki",
  'rex.centres.text': "Cel: także sześć środków na miejscach, krawędzie nietknięte. Dwa rogi obrócone tam i z powrotem dwa razy zostawiają krawędzie i przestawiają środki oraz płatki.",
  'rex.centres.far': "Z dalekimi rogami",
  'rex.centres.far.text': "Dwa rogi, które się nie stykają, dwa razy: `(UFR DFL UFR' DFL')x2`; krawędzie zostają.",
  'rex.centres.other': "Inna para",
  'rex.centres.other.text': "Góra-przód-prawo i góra-tył-lewo dwa razy: `(UFR UBL UFR' UBL')x2`.",
  'rex.petals.title': "3. Płatki",
  'rex.petals.text': "Cel: cała łamigłówka. Jedna para zagrana przeciw drugiej przestawia tylko płatki.",
  'rex.petals.right': "W jedną stronę",
  'rex.petals.right.text': "Płatki krążą: `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'rex.petals.left': "W drugą stronę",
  'rex.petals.left.text': "W drugą stronę: `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  // ---------- Bicube ----------
  'bicube.method': "Tylko ściany, które mogą się obrócić, krok po kroku wstecz",
  'bicube.intro.title': "Elementy Bicube",
  'bicube.intro.text': "Bicube to kostka 3x3, której elementy są sklejone w bloki: siedem narożników z krawędzią, cztery krawędzie ze środkiem i jedna krawędź z dwoma środkami. Jedynym wolnym elementem jest narożnik. Ściana obraca się tylko wtedy, gdy żaden blok nie leży w poprzek jej cięcia, więc w każdej pozycji obraca się tylko kilka ścian.",
  'bicube.intro.blocks': "Bloki",
  'bicube.intro.free': "Wolny narożnik",
  'bicube.notation.title': "Jak zapisuje się ruchy",
  'bicube.notation.text': "Ruchy zapisuje się jak na 3x3: `U` górna, `R` prawa, `F` przednia, «D» dolna, «L» lewa, «B» tylna warstwa; «'» w drugą stronę, «2» pół obrotu. Na ułożonej kostce obracają się tylko góra, prawa i przód; reszta jest zablokowana, bo blok leży w poprzek ich cięcia.",
  'move.bicube.U': "`U`: górna warstwa, zgodnie z zegarem patrząc z góry.",
  'move.bicube.Ui': "`U'`: górna warstwa w drugą stronę.",
  'move.bicube.R': "`R`: prawa warstwa, zgodnie z zegarem patrząc z prawej.",
  'move.bicube.F': "`F`: przednia warstwa, zgodnie z zegarem patrząc z przodu.",
  'bicube.solve.title': "1. Cała kostka",
  'bicube.solve.text': "Cel: cała kostka. Przez bloki krótkich algorytmów w większości pozycji nie da się wykonać; aplikacja znajduje najkrótszą drogę wśród ścian, które w danej chwili się obracają. Cofanie krótkich pomieszań ręcznie uczy, która ściana kiedy się otwiera.",
  'bicube.solve.two': "Dwa ruchy",
  'bicube.solve.two.text': "Pomieszana dwoma ruchami: `R U` przywraca ją.",
  'bicube.solve.three': "Trzy ruchy",
  'bicube.solve.three.text': "Pomieszana trzema ruchami: «R F' U'» przywraca ją; po każdym ruchu sprawdź, które ściany się otworzyły.",
};
