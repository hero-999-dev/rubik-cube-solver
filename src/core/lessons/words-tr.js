// Eğitimler Türkçe (anahtarlar: core/lessons/index.js; biçim: core/lessons/words.js).
export default {
  'cube3.method': 'Katman katman (başlangıç yöntemi)',
  'cube2.method': 'Katman katman: önce beyaz katman, sonra sarı köşeler',

  'cube3.intro.title': 'Küpün parçaları',
  'cube3.intro.text': `3x3'te üç çeşit parça vardır. Aşağıdan birini seç ve dönüşleri izle: o çeşidin parçaları renkli kalır, ötekiler gridir.

- Merkezler (6): her biri tek renk. Yerlerinde döner ama yerlerinden hiç ayrılmazlar; bu yüzden merkez, yüzün rengini söyler: kırmızı merkezli yüz kırmızı olacak.
- Kenarlar (12): iki renkli, iki merkezin arasında.
- Köşeler (8): üç renkli, köşelerde.

Karşılıklı renkler: beyaz ile sarı, yeşil ile mavi, kırmızı ile turuncu. Küpü katman katman çözeceğiz: önce beyaz katman (bir artı, sonra köşeler), sonra orta katman, en son sarı katman dört kısa adımda. Her adım kendi durumlarını gösterir: birini seç, oynatılışını izle, sonra aynısını kendi küpünde yap.`,
  'cube3.intro.centres': 'Merkezler',
  'cube3.intro.edges': 'Kenarlar',
  'cube3.intro.corners': 'Köşeler',

  'cube3.notation.title': 'Hamleler nasıl yazılır',
  'cube3.notation.text': `Küpü bir yüzü sana bakacak şekilde tut: orası ön yüzdür. Bir harf, bir dış yüzü çeyrek tur saat yönünde çevirir; saat yönü, o yüze tam karşıdan bakınca görülen yöndür.

- \`R\` sağ, \`L\` sol, \`U\` üst, \`D\` alt, \`F\` ön, \`B\` arka.
- Harften sonra gelen ' (okunuşu "ters") saat yönünün tersine çevirir: \`R'\`. 2 yarım tur çevirir: \`R2\`.
- x, y ve z bütün küpü \`R\`, \`U\` ve \`F\` yönünde döndürür; \`M\`, \`L\` ile \`R\` arasındaki orta dilimi \`L\` yönünde çevirir.

Her hamleyi görmek için aşağıdan ona bas. Bir ipucu: \`R\` ile sağ yüzün öndeki sırası yukarı çıkar, \`R'\` ile aşağı iner.`,
  'cube2.notation.title': 'Hamleler nasıl yazılır',
  'cube2.notation.text': `Küpü bir yüzü sana bakacak şekilde tut: orası ön yüzdür. Bir harf, bir yüzü (küpün yarısını) çeyrek tur saat yönünde çevirir; saat yönü, o yüze tam karşıdan bakınca görülen yöndür.

- \`R\` sağ, \`L\` sol, \`U\` üst, \`D\` alt, \`F\` ön, \`B\` arka.
- Harften sonra gelen ' (okunuşu "ters") saat yönünün tersine çevirir: \`R'\`. 2 yarım tur çevirir: \`R2\`.
- x, y ve z bütün küpü \`R\`, \`U\` ve \`F\` yönünde döndürür.

Her hamleyi görmek için aşağıdan ona bas.`,
  'move.R': '`R`: sağ yüz çeyrek tur saat yönünde (sağdan bakınca). Sağ yüzün öndeki sırası yukarı çıkar.',
  'move.Ri': "`R'` (R ters): sağ yüz saat yönünün tersine; öndeki sıra aşağı iner. Önce `R`, sonra `R'` yapınca küp eski haline döner.",
  'move.R2': '`R2`: sağ yüz yarım tur. Hangi yöne çevrildiği fark etmez.',
  'move.L': '`L`: sol yüz, soldan bakınca saat yönünde; öndeki sırası aşağı iner.',
  'move.U': '`U`: üst yüz, yukarıdan bakınca saat yönünde: öndeki sıra sola gider.',
  'move.D': '`D`: alt yüz, alttan bakınca saat yönünde: öndeki sıra sağa gider.',
  'move.F': '`F`: ön yüz, ona baktığın gibi saat yönünde.',
  'move.B': '`B`: arka yüz, arkadan bakınca saat yönünde; önden bakınca saat yönünün tersi gibi görünür.',

  'cube3.cross.title': '1. Beyaz artı',
  'cube3.cross.text': `Hedef: dört beyaz kenar üstte, beyaz merkezin çevresinde; her birinin öbür rengi kendi yanındaki merkezle aynı. Üstte beyaz bir artı, her yanda küçük bir T görünür.

Küpü beyaz üstte olacak şekilde tut. Bir beyaz kenar bul (beyaz ve bir renk daha). Öbür rengi nereye gideceğini söyler: o rengin merkezinin üstüne. Altı ya da bir yanı çevirerek onu yerinin altına ya da yanına getir, sonra uyan durumu kullan. Henüz önemi olmayan parçalar gridir.

Çoğu kişi artıyı gözle yapar; bir parça takılınca durumlar yardım eder. Üst yüzü yalnızca geri çevireceksen çevir, yoksa yerleşmiş kenarlar kayar.`,
  'cube3.cross.down': 'Altta, beyaz aşağıda',
  'cube3.cross.down.text': 'Kenar yerinin altına gelene kadar (rengi kendi merkezinin altında) `D` çevir, sonra `F2`.',
  'cube3.cross.side': 'Ortada, beyaz yanda',
  'cube3.cross.side.text': "Kenar önle sağın arasında, beyazı sağa bakıyor: `F'` onu yerine kaldırır.",
  'cube3.cross.front': 'Ortada, beyaz önde',
  'cube3.cross.front.text': "Kenar önle sağın arasında, beyazı sana bakıyor: `U'` boş yeri onun üstüne getirir, `R` kenarı yerine koyar, `U` üstü geri çevirir.",
  'cube3.cross.out': 'Altta, beyaz dışa bakıyor',
  'cube3.cross.out.text': "Yerinin altında, beyazı sana bakıyor: `F'` onu orta katmana getirir, beyaz yine önde; sonra önceki gibi `U' R U`.",
  'cube3.cross.flip': 'Üstte, ters',
  'cube3.cross.flip.text': "Yerinde ama beyazı önde: `F` onu orta katmana indirir, sonra `U' R U` doğru yönde geri koyar.",

  'cube3.corners.title': '2. Beyaz köşeler',
  'cube3.corners.text': `Hedef: bütün beyaz yüz ve her yanda, o yanın merkeziyle aynı renkte tam bir üst sıra.

Beyaz yine üstte. Alt katmanda bir beyaz köşe bul. Öbür iki rengi nereye gideceğini söyler: o iki rengin merkezlerinin arasına. Köşe tam yerinin altına gelene kadar \`D\` çevir ve küpü, yer ön-sağ-üstte olacak şekilde tut. Sonra köşe beyazı üstte olarak yerine oturana kadar \`R' D' R D\` tekrarla: beyazın nereye baktığına göre bir, üç ya da beş kez.

Üstte yanlış yerde ya da ters duran bir beyaz köşe: onu ön-sağa getir ve bir kez \`R' D' R D\` yap; köşe aşağı iner, sonra yukarıdaki gibi devam et.`,
  'cube3.corners.right': 'Beyaz sağda',
  'cube3.corners.right.text': "Yerinin altında, beyazı sağa bakıyor: bir kez `R' D' R D`.",
  'cube3.corners.down': 'Beyaz aşağıda',
  'cube3.corners.down.text': "Yerinin altında, beyazı aşağı bakıyor: üç kez `R' D' R D`.",
  'cube3.corners.front': 'Beyaz önde',
  'cube3.corners.front.text': "Yerinin altında, beyazı sana bakıyor: beş kez `R' D' R D`.",
  'cube3.corners.stuck': 'Yerinde, dönük',
  'cube3.corners.stuck.text': "Yerinde ama beyazı üstte değil: doğru olana kadar `R' D' R D`; burada dört kez.",

  'cube3.middle.title': '3. Orta katman',
  'cube3.middle.text': `Hedef: ilk iki katman tam, orta katmanın dört kenarı yerinde.

Küpü ters çevir: sarı üstte, beyaz altta. Sonuna kadar böyle kalacak. Üstte, sarısı olmayan bir kenar bul. Ön rengi ön merkezle aynı olana kadar \`U\` çevir: önde tek renkli dikey bir çizgi görünür. Kenarın üst rengi nereye gideceğini söyler:

- sağa (üst renk = sağ merkez): \`U R U' R' U' F' U F\`
- sola (üst renk = sol merkez): \`U' L' U L U F U' F'\`

Orta katmanda yanlış yerde ya da ters duran bir kenar: iki algoritmadan biriyle onun yerine üstten herhangi bir kenarı koy; böylece o yukarı çıkar ve yeniden yerleştirirsin.`,
  'cube3.middle.right': 'Sağa gidiyor',
  'cube3.middle.right.text': "Ön rengi tuttu, üst rengi sağ merkezin rengi: `U R U' R' U' F' U F`.",
  'cube3.middle.left': 'Sola gidiyor',
  'cube3.middle.left.text': "Ön rengi tuttu, üst rengi sol merkezin rengi: `U' L' U L U F U' F'`.",
  'cube3.middle.stuck': 'Yerinde, ters',
  'cube3.middle.stuck.text': 'Yerinde ama ters: sağ algoritma bir kez onu yukarı çıkarır, `U2` yeniden hizalar, sağ algoritma onu doğru yönde yerine koyar.',

  'cube3.ycross.title': '4. Sarı artı',
  'cube3.ycross.text': `Hedef: üstte sarı bir artı. Şimdi yalnızca üst yüz önemli; yanlar henüz tutmayabilir.

Üstteki sarıya bak, köşeleri sayma. Bir nokta, bir L (yan yana iki kenar), bir çizgi ya da artının kendisini görürsün. Hepsini tek algoritma yapar: \`F R U R' U' F'\`.

- Çizgi: onu soldan sağa tut ve algoritmayı bir kez yap.
- L: onu arkada ve solda tut, algoritmayı yap; bir çizgi olur, bir kez daha yap.
- Nokta: bir kez yap, bir L olur; L arkada ve solda olacak şekilde \`U\` çevir ve devam et.`,
  'cube3.ycross.line': 'Çizgi',
  'cube3.ycross.line.text': "Çizgi soldan sağa uzanıyor: bir kez `F R U R' U' F'`.",
  'cube3.ycross.l': 'L',
  'cube3.ycross.l.text': 'L arkada ve solda: algoritma iki kez (ilki bir çizgi yapar).',
  'cube3.ycross.dot': 'Nokta',
  'cube3.ycross.dot.text': 'Bir kez L yapar, `U2` onu arkaya ve sola getirir, sonra iki kez daha.',

  'cube3.yedges.title': '5. Sarı kenarlar',
  'cube3.yedges.text': `Hedef: her sarı kenarın yan rengi kendi yanındaki merkezle aynı.

En az iki kenar merkezleriyle tutana kadar \`U\` çevir (dördü de tutuyorsa geç).

- Yan yana iki tane: onları arkada ve sağda tut, \`R U R' U R U2 R'\` yap, sonra \`U\`.
- Karşılıklı iki tane: onları solda ve sağda tut, algoritmayı bir kez yap, sonra \`U'\`, sonra algoritmayı yine yap.`,
  'cube3.yedges.adjacent': 'Yan yana iki tane',
  'cube3.yedges.adjacent.text': "Arka ve sağ kenar tutuyor: `R U R' U R U2 R'` ve ardından `U`.",
  'cube3.yedges.opposite': 'Karşılıklı iki tane',
  'cube3.yedges.opposite.text': "Sol ve sağ kenar tutuyor: algoritma, `U'`, yine algoritma.",

  'cube3.placed.title': '6. Sarı köşeler yerine',
  'cube3.placed.text': `Hedef: her sarı köşe kendi yerinde, renklerinin üç merkezinin arasında; dönük olsa bile.

Bir köşe, üç rengi çevresindeki üç merkezin renkleri olduğunda yerindedir; nasıl döndüğü şimdilik önemli değil. Böyle bir köşe bul, küpü o ön-sağ-üstte olacak şekilde tut ve \`U R U' L' U R' U' L\` yap. Öbür üç köşe aralarında yer değiştirir; hâlâ yerlerinde değillerse bir kez daha yap.

Hiçbir köşe yerinde değilse: algoritmayı herhangi bir yandan bir kez yap, sonra yeniden bak.`,
  'cube3.placed.one': 'Biri yerinde',
  'cube3.placed.one.text': "Ön-sağdaki köşe yerinde: bir kez `U R U' L' U R' U' L`.",
  'cube3.placed.twice': 'İki kez',
  'cube3.placed.twice.text': 'Köşeler öbür yöne dönüyor: algoritma iki kez.',
  'cube3.placed.none': 'Hiçbiri yerinde değil',
  'cube3.placed.none.text': 'Algoritma bir kez bir köşeyi yerine koyar; `y` bütün küpü döndürüp onu ön-sağa getirir; sonra algoritma yine.',

  'cube3.turned.title': '7. Sarı köşeleri döndür',
  'cube3.turned.text': `Hedef: küp çözülmüş.

Küpü çözülmemiş bir köşe ön-sağ-üstte olacak şekilde tut ve bundan sonra yalnızca üst katmanı çevir, bütün küpü asla döndürme. O köşenin sarısı üste gelene kadar \`R' D' R D\` tekrarla: sarısı sağa bakıyorsa iki, sana bakıyorsa dört kez. Alt kısım şimdi bozulmuş görünür; bu normal. Sıradaki çözülmemiş köşeyi ön-sağa getirmek için \`U\` çevir ve yine tekrarla. Bütün sarılar üstte olunca alt kendiliğinden düzelir: yanlar tutana kadar \`U\` çevir.`,
  'cube3.turned.two': 'İki köşe',
  'cube3.turned.two.text': "Sarı sağda: iki kez `R' D' R D`; `U`; sarı önde: dört kez; bitirmek için `U'`.",
  'cube3.turned.three': 'Üç köşe',
  'cube3.turned.three.text': 'Her biri iki kez, aralarında birer `U`; sondaki `U2` üstü hizalar.',

  'cube3.centres.title': '8. Merkezleri döndür',
  'cube3.centres.text': `Hedef: her merkez doğru yönde, bulmaca çözülmüş.

Bu bulmacada bir merkezin nasıl döndüğü görünür, katman adımları ise buna bakmaz. Sarı üstte kalsın.

- Üst merkez yarım tur ters: beş kez \`(R U R' U)\`.
- Üst merkez bir yöne, ön merkez öbür yöne çeyrek tur dönük: beş kez \`(M' U M U')\`. \`M\`, \`L\` ile \`R\` arasındaki orta dilimdir.
- Başka bir yerdeki merkez: bütün küpü (x, y ya da z) döndürüp onu üste ya da öne getir, algoritmayı yap, geri döndür.
- Aynı yöne çeyrek dönük iki merkez: ikinci algoritma birini düzeltir, öbürünü yarım tur ters bırakır; sonra birincisi.`,
  'cube3.centres.half': 'Üst, yarım tur',
  'cube3.centres.half.text': "Üst merkez baş aşağı: beş kez `(R U R' U)`.",
  'cube3.centres.two': 'Üst ve ön, birer çeyrek tur',
  'cube3.centres.two.text': "Üst merkez çeyrek tur saat yönünde, ön merkez çeyrek tur tersine dönük: beş kez `(M' U M U')`.",
  'cube3.centres.side': 'Ön, yarım tur',
  'cube3.centres.side.text': "`x` ön merkezi üste getirir, beş kez `(R U R' U)` onu döndürür, `x'` küpü geri çevirir.",

  'cube2.intro.title': "2x2'nin parçaları",
  'cube2.intro.text': `2x2'de yalnızca sekiz köşe vardır, her biri üç renkli; merkez yoktur. Bir rengin nereye gideceğini başka hiçbir şey söylemez: beyaz katman bir kez kurulunca gerisine o yol gösterir. Karşılıklı renkler 3x3'teki gibi: beyaz ile sarı, yeşil ile mavi, kırmızı ile turuncu.

Yöntem üç adımdır: beyaz katman (3x3'ün beyaz köşeleri gibi), sonra sarı köşeleri yerine koymak, sonra döndürmek. Hepsini iki kısa algoritma yapar.`,
  'cube2.intro.corners': 'Köşeler',
  'cube2.layer.title': '1. Beyaz katman',
  'cube2.layer.text': `Hedef: bütün beyaz yüz ve her yanda üstteki iki çıkartma aynı renk.

Beyaz üstte olsun. İlk beyaz köşe üstte her yere gidebilir: yol gösteren odur. Sonraki her köşe, öbür iki rengi üstteki komşularıyla tuttuğu yere gider. Köşe yerinin altına gelene kadar \`D\` çevir, yeri ön-sağ-üstte tut ve \`R' D' R D\` tekrarla: beyazın nereye baktığına göre bir, üç ya da beş kez.`,
  'cube2.placed.title': '2. Sarı köşeler yerine',
  'cube2.placed.text': `Hedef: her sarı köşe kendi yerinde.

Küpü ters çevir: sarı üstte. 2x2'de merkez yoktur, alttaki beyaz katman söyler: bir köşenin iki yan rengi altındaki renklerle aynıysa köşe yerindedir. Tam bir köşe yerinde olana kadar \`U\` çevir, onu ön-sağ-üstte tut ve \`U R U' L' U R' U' L\` yap, bir ya da iki kez.

\`U\`'nun hiçbir çevrilişi tam bir köşe vermiyorsa (çaprazda iki köşe yerinde ya da hiçbiri), algoritmayı bir kez yap ve yeniden bak.`,
  'cube2.placed.none': 'Çaprazda iki köşe',
  'cube2.placed.none.text': "Üstün hiçbir çevrilişi tek bir köşe vermiyor: algoritma bir kez, ön-sağda bir köşe yerine otursun diye `U'`, sonra algoritma yine.",
  'cube2.turned.title': '3. Sarı köşeleri döndür',
  'cube2.turned.text': `Hedef: küp çözülmüş.

Küpü çözülmemiş bir köşe ön-sağ-üstte olacak şekilde tut ve bundan sonra yalnızca üst katmanı çevir, bütün küpü asla döndürme. O köşenin sarısı üste gelene kadar \`R' D' R D\` tekrarla: sarısı sağa bakıyorsa iki, sana bakıyorsa dört kez. Alt kısım şimdi bozulmuş görünür; bu normal. Sıradaki çözülmemiş köşeyi ön-sağa getirmek için \`U\` çevir ve yine tekrarla. Bütün sarılar üstte olunca yanlar tutana kadar \`U\` çevir.`,

  'mirror.intro.title': 'Ayna küp',
  'mirror.intro.text': `Ayna küpün parçalarının hepsi tek renktir: büyüklükleri farklıdır. İçi bir 3x3'tür, bu yüzden 3x3 yöntemi onu çözer. Nasıl okunur:

- Merkezler: yüzlerin ortasındaki altı parça. Her birinin kendi kalınlığı vardır ve yerinden hiç ayrılmaz.
- Bir kenar ya da köşe, yanları komşularıyla aynı hizada durduğu, yani yüzleri düzleştirdiği yere aittir.
- Adımlarda "beyaz" başladığın yüzdür (örneğin en ince merkezli yüz), "sarı" onun karşısıdır; "merkezle tutar", yanının yanındaki merkezle aynı yükseklikte olması demektir.

Çözülünce yine bütün yüzleri düz bir küp olur. 3D her adımı ayna küpte oynatır.`,
  'void.intro.title': 'Void küp',
  'void.intro.text': `Void küpte merkez parça yoktur: her yüzün ortası boştur. 3x3 gibi döner, bu yüzden 3x3 adımları onu çözer; ama yüzlerin renklerini parçalar söyler: her köşe hangi üç rengin buluştuğunu gösterir, böylece köşeler her rengin yerini belirler. Beyaz katmanı köşelere göre kur: bir beyaz kenar, öbür rengini taşıyan iki beyaz köşenin arasına gider.

Bir sürprizi vardır, parite: görünmeyen merkezler orta katmanlarla birlikte döner ve sonda iki parçanın yer değiştirmesi gerekebilir; merkezli bir küpte bu hiç olmaz. Son adım çaresini gösterir.`,
  'void.parity.title': '8. Void küp paritesi',
  'void.parity.text': `Hedef: normal bir küpte olabilecek bir son katman.

Parite iki şekilde görünür: 6. adımda tam iki köşenin yer değiştirmesi gerekir ve algoritma onları hiç yerine oturtmaz; ya da her şey çözülmüştür ama iki sarı kenarın yer değiştirmesi gerekir.

Sarı üstte \`U M' U M' U2 M' U M' U M' U' M' U' M'\` yap (\`M'\` orta dilimi \`R\` yönünde çevirir). Öndeki ve soldaki sarı kenarı yer değiştirir, başka hiçbir şeye dokunmaz. İki köşenin yer değiştirmesi gerekiyorduysa 5. adımı (sarı kenarlar) yeniden yap: şimdi 6. adım köşeleri yerine koyar.`,
  'void.parity.swap': 'Yer değiştirecek iki kenar',
  'void.parity.swap.text': 'Öndeki ve soldaki sarı kenar dışında her şey çözülmüş: parite algoritması onları yer değiştirir.',
  'super.intro.title': 'Süper küp',
  'super.intro.text': `Süper küp, merkezlerinde bir işaret (bir ok ya da bir resim) olan bir 3x3'tür; bu yüzden bir merkez, rengi doğru olduğu halde dönük durabilir. Onu 3x3 adımlarıyla olduğu gibi çöz; sonunda bazı merkezler dönük kalabilir, son adım onları ikişer ikişer ya da yarım turla düzeltir.`,
  'fisher.intro.title': 'Fisher küp',
  'fisher.intro.text': `Fisher küp 45 derece açıyla kesilmiş bir 3x3'tür: üst ve alt her zamanki gibi döner ama parçalar farklı görünür.

- Yan merkezler (yalnızca yerlerinde dönerler), dört dik kenardaki uzun parçalardır.
- Üstte ve altta köşe gibi görünen parça 3x3'ün bir kenarı, bir yanın ortası gibi görünen parça bir köşesidir.

Parçalara görünüşlerine göre değil, hareketlerine göre bak ve 3x3 adımlarını izle: 3D her birini Fisher küpte oynatır. Merkezlerinin nasıl döndüğü görünür: 8. adım onları düzeltir.`,
  'ghost.intro.title': `Ghost küp`,
  'ghost.intro.text': `Ghost küp tek renkli bir 3x3'tür: küp, içindeki 3x3'e göre hem çevrilmiş hem kaydırılmıştır, bu yüzden hiçbir parça ötekine benzemez. Çözülmüş hali düzgün bir küptür.

- Küp bütünken üst ve alt katmanın kesimleri orta katmanınkiyle aynı hizada değildir: öteki katmanlar dönebilsin diye önce bu ikisi biraz çevrilir. 3D bunu ilk hamlede kendiliğinden yapar, çözülünce küpü yeniden bütün gösterir.
- Renk yoktur: her parçanın yeri biçiminden anlaşılır.

Parçalara görünüşlerine göre değil, hareketlerine göre bak ve 3x3 adımlarını izle: 3D her birini Ghost küpte oynatır. Yan merkezlerin nasıl döndüğü görünür: 8. adım merkezleri düzeltir.`,
  'windmill.intro.title': `Windmill küp`,
  'windmill.intro.text': `Windmill küp, kesimleri dört dik kenardan geçecek kadar çevrilmiş bir 3x3'tür: katmanlar her zamanki gibi döner ama parçalar farklı görünür.

- Üstte ve altta üçgen görünen parça 3x3'ün bir köşesidir; üç değil iki renk gösterir.
- Orta katmandaki parçalar tek renklidir: üçgen olan 3x3'ün bir kenarı, dörtgen olan bir yan merkezdir (yalnızca yerinde döner).

Parçalara görünüşlerine göre değil, hareketlerine göre bak ve 3x3 adımlarını izle: 3D her birini Windmill küpte oynatır. Merkezlerinin nasıl döndüğü görünür: 8. adım onları düzeltir.`,
  'fisher4.intro.title': `Fisher 4x4`,
  'fisher4.intro.text': `Fisher 4x4, 45 derece açıyla kesilmiş bir 4x4'tür: her katman 4x4'teki gibi döner ama parçaların biçimi farklıdır.

4x4 gibi çözülür (önce merkezler, sonra kenarlar, sonra 3x3 gibi), bir adım fazlasıyla: burada her merkez parçasının biçiminden belli olan kendi yeri vardır. Aşağıdan bir parça türü seç ve dönüşleri izle.`,
  'fisher4.centres.title': `Son adım: merkezler kendi yerine`,
  'fisher4.centres.text': `Hedef: her merkez parçası kendi yerinde, bulmaca çözülmüş.

Önceki adımlar merkezleri yalnızca renge göre yerleştirir. Üçlü değiş tokuş üç merkez parçasını taşır, başka hiçbir şeyi değil: \`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\`.

- Taşınacak parçalar bu üçün arasına girsin diye önce bütün bulmacayı (x, y ya da z) ya da üstü çevir; değiş tokuşu yap, sonra ilk dönüşleri geri al.
- Her merkez parçası biçimine uyan yere oturana dek tekrarla.`,
  'fisher4.centres.three': `Üç merkez`,
  'fisher4.centres.three.text': `\`2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2\` üç merkez parçasının yerini değiştirir.`,
  'axis.intro.title': 'Axis küp',
  'axis.intro.text': `Axis küp eğik kesilmiş bir 3x3'tür: çevirdikçe şekli değişir ve her parçanın kendine ait bir şekli vardır. Önce merkezleri bul: bir yüzü çevirince yalnızca yerinde dönen parçalar. Bir kenar ya da köşe, renkleri ve şekli komşularınınkini sürdürdüğü, yüzleri düzleştirdiği yere aittir.

3x3 adımlarını izle; 3D onları Axis küpte oynatır. Merkezlerinin nasıl döndüğü görünür: 8. adım onları düzeltir.`,
  'morphix.intro.title': 'Mastermorphix',
  'morphix.intro.text': `Mastermorphix, dört renkli bir piramidin içindeki bir 3x3'tür.

- Uçlar ve yüzlerin ortasındaki üçgenler 3x3'ün köşeleridir.
- Piramidin her kenarının ortasındaki parçalar merkezleridir: yalnızca yerlerinde dönerler.
- Gerisi kenarlarıdır.

Adımlardaki renk adları bir küpün renkleridir: burada parçalara bak, onlar tam bir 3x3'teki gibi hareket eder; 3D her adımı Mastermorphix'te oynatır. Bir üçgenin nasıl döndüğü görünmez; bir merkezinki görünür ve 8. adım merkezleri düzeltir. 3D'de her üçgenin ve her merkezin üstünde onunla birlikte dönen küçük, koyu bir ok var; böylece nasıl döndüğünü izleyebilirsin. Elindeki bulmacada bir üçgenin dönüşü görünmez, ona dikkat etmen gerekmez.`,
  'octa.intro.title': 'Oktahedron',
  'octa.intro.text': `Bu oktahedron, sekiz yüzlü bir cismin içindeki bir 3x3'tür; her yüzü bir renk.

- Yüzlerin ortasındaki üçgenler 3x3'ün köşeleridir (her biri tek renk).
- Altı sivri uç merkezleridir (her biri dört renk); yalnızca yerlerinde dönerler.
- Cismin kenarlarındaki parçalar kenarlarıdır (iki renk).

Parçalara bak, onlar tam bir 3x3'teki gibi hareket eder; 3D her adımı oktahedronda oynatır. Uçların nasıl döndüğü görünür: 8. adım onları düzeltir. 3D'de her üçgenin ve her ucun üstünde parçayla birlikte dönen küçük, koyu bir ok var. Elindeki bulmacada yalnızca uçların dönüşü görünür; üçgenlerinkine dikkat etmen gerekmez.`,
  'barrel.intro.title': 'Fıçı',
  'barrel.intro.text': `Fıçı, dört dik kenarı kesilmiş bir 3x3'tür; her kesik yüzün kendi rengi vardır. Onu altı ana renge göre bir 3x3 gibi oku: fazladan renkler yalnızca bir parçanın hangi dik kenara ait olduğunu gösterir. Merkezleri kare olduğundan nasıl döndükleri görünmez, 3x3 adımları onu tamamen çözer. 3D her adımı fıçıda oynatır.`,
  'pyramorphix.intro.title': 'Pyramorphix',
  'pyramorphix.intro.text': `Pyramorphix, dört renkli bir piramidin içindeki bir 2x2'dir. Dört ucu ve yüzlerin ortasındaki dört parça 2x2'nin sekiz köşesidir. Parçalara bak, onlar tam bir 2x2'deki gibi hareket eder ve 2x2 adımlarını izle; 3D her birini Pyramorphix'te oynatır. 3D'de yüzlerin ortasındaki parçaların üstünde onlarla birlikte dönen küçük, koyu bir ok var, böylece dönüşlerini izleyebilirsin; elindeki bulmacada bu dönüş görünmez, bu yüzden uçlara bak.`,
  'mirror2.intro.title': '2x2 ayna küp',
  'mirror2.intro.text': `2x2 ayna küp, parçaları renkleriyle değil büyüklükleriyle ayrılan bir 2x2'dir. Bir köşe, yanları komşularıyla aynı hizada durduğu yere aittir. Adımlarda "beyaz" ilk kurduğun katman, "sarı" onun karşısıdır. 2x2 adımlarını izle: 3D onları ayna küpte oynatır.`,
  'mirrorbig.intro.title': '{size} ayna küp',
  'mirrorbig.intro.text': `{size} ayna küp, parçaları renkleriyle değil büyüklükleriyle ayrılan bir {size} küptür. Bir parça, yanları komşularıyla aynı hizada durduğu yere aittir. Adımlarda "renk", parçanın ait olduğu yüz demektir: bir yüzün parçaları aynı kalınlıktadır. {size} adımlarını izle: 3D onları ayna küpte oynatır.`,
  'dodeca2.intro.title': 'Dodekahedron 2x2',
  'dodeca2.intro.text': `Dodekahedron 2x2, on iki yüzlü ve on iki renkli bir cismin içindeki bir 2x2’dir. Sekiz parçası 2x2’nin köşeleridir; her biri üç yüzün yarısını gösterir. Parçalara bak, onlar tam bir 2x2’deki gibi hareket eder; 2x2 adımlarını izle, 3D her birini Dodekahedron’da oynatır. Adımlarda "beyaz" ilk kurduğun katman, "sarı" onun karşısıdır.`,

  // Büyük küpler (4x4 … 15x15, big.js). {size} 5x5, {block} 3×3, {pieces} 3, {wide} ortaya kadar geniş dönüş.
  'big.method': 'İndirgeme: merkezler, kenarlar, sonra 3x3 gibi',

  'big.intro.title': '{size} küpün parçaları',
  'big.intro.text': `{size} küpte 3x3'teki üç çeşit parça vardır, yalnızca daha çok. Aşağıdan bir çeşit seç ve dönüşleri izle: o çeşit renkli kalır, gerisi gridir.

- Merkezler: her yüzde {block} merkez parçasından bir blok vardır. 3x3'tekinin tersine yüzden yüze geçerler.
- Kenarlar: 12 kenarın her biri {pieces} kenar parçasından bir sıradır. Çözülmüş küpte hepsi aynı iki rengi gösterir.
- Köşeler (8): üç renkli, tıpkı 3x3'teki gibi.

Yöntemin adı indirgeme. Önce her merkezi tek renk yaparsın, sonra kenar parçalarını birleştirip bütün kenarlar yaparsın. Ondan sonra küp büyük bir 3x3 gibi davranır: onu yalnızca dış yüzleri çevirerek 3x3 adımlarıyla çözersin.

Tek sayılı bir küpte (5x5, 7x7 …) her yüzün ortasında, 3x3'teki gibi yüzün rengini söyleyen bir parça vardır. Çift sayılı küpte (4x4, 6x6 …) böyle bir parça yoktur, sen seçersin: renkler 3x3'tekiyle aynı sırada durur. Beyazın karşısı sarı, yeşilin karşısı mavi, kırmızının karşısı turuncu; beyaz üstte ve yeşil öndeyken kırmızı sağdadır.`,

  'big.notation.title': 'Büyük küpte hamleler nasıl yazılır',
  'big.notation.text': `3x3'ün harfleri aynı kalır: \`R\` sağ yüzü saat yönünde çeyrek tur çevirir (sağdan bakınca), \`R'\` saat yönünün tersine, \`R2\` yarım tur; \`L\`, \`U\`, \`D\`, \`F\` ve \`B\` için de aynı. Büyük küpte ayrıca iç katmanlar vardır, yüzden başlayarak sayılır:

- Önde bir sayı yalnızca o katman demektir: \`2R\` sağdan ikinci katman, \`3R\` üçüncüsü.
- w (wide, geniş) yüz ile altındaki katmanlar birlikte demektir: \`Rw\` sağdaki iki katman, \`3Rw\` sağdaki üç katman.
- ' onları öbür yöne çevirir, \`R'\` gibi.

İç katman kendi yüzüyle aynı yöne döner: \`2R\` ile ikinci katmanın önü yukarı çıkar. Her hamleyi {size} küpte görmek için aşağıdan seç.`,
  'move.Rw': '`Rw`: sağdaki iki katman birlikte, sağdan bakınca saat yönünde.',
  'move.Rwi': "`Rw'`: sağdaki iki katman birlikte, saat yönünün tersine.",
  'move.2R': '`2R`: yalnızca sağdan ikinci katman; sağ yüz yerinde kalır. Önü, `R` ile olduğu gibi yukarı çıkar.',
  'move.Uw': '`Uw`: üstteki iki katman birlikte, üstten bakınca saat yönünde.',
  'move.2U': '`2U`: yalnızca üstten ikinci katman. Önü, `U` ile olduğu gibi sola gider.',
  'move.3Rw': '`3Rw`: sağdaki üç katman birlikte.',
  'move.3R': '`3R`: yalnızca sağdan üçüncü katman.',

  'big.c1.title': '1. Beyaz merkez',
  'big.c1.text': `Hedef: bir yüzün bütün merkez bloğu beyaz ({block} parça). Küpü o yüz üstte olacak şekilde tut.

Onu çubuklarla kur. Çubuk, bloğun bir kenarı kadar uzun bir sıra beyaz merkez parçasıdır. Beyaz parçaları ön yüzün bir sütununda topla: önü ve üste hiç dokunmayan yatay iç katmanları (\`2U\`, \`2D\` …) çevir. Şimdi yalnızca merkez parçaları önemli; ötekiler gri.

Bir çubuğu yerleştirmek için: çubuk ön merkezin bir sütununda dik durur, üstteki boşluk öbür taraftaki ayna sütunudur. Dilim çubuğu yukarı kaldırır (\`2R\`), \`U2\` onu boşluğun üstüne çevirir, dilim geri döner (\`2R'\`). Geri dönüş, dilimin götürdüğü her şeyi yerine getirir; böylece alt ve arka merkezler değişmez.

Üstün bütün sütunu değiştiği için üstü sütun sütun doldur. 4x4'te çubuk iki parçadır; daha büyük küplerde daha uzundur ve dilim o sütunun dilimidir.`,
  'big.bar': 'Dik duran çubuk',
  'big.bar.text': "Çubuk ön merkezin sağ sütununda duruyor, boşluk üst merkezin sol sütunu: `2R` çubuğu kaldırır, `U2` onu boşluğun üstüne getirir, `2R'` dilimi geri koyar.",
  'big.bar.turn': 'Yatan çubuk',
  'big.bar.turn.text': "Çubuk ön merkezin üst sırasında yatıyor: `F` onu sağ sütunda dikleştirir, sonra `2R U2 2R'`.",
  'big.bar.inner': 'Daha içerideki çubuk',
  'big.bar.inner.text': 'Çubuk daha içerideki bir sütunda duruyor: o sütunun dilimi onu kaldırır, boşluk soldaki ayna sütunudur. Hamleler aynı, yalnızca o sütunun dilimiyle.',

  'big.c2.title': '2. Sarı merkez',
  'big.c2.text': `Hedef: beyazın karşısındaki yüzde sarı merkez tam.

Küpü ters çevir: sarı üstte, beyaz merkez altta. Önde sarı çubuklar kur ve onları aynen önceki gibi yerleştir: dilim yukarı, \`U2\`, dilim geri. Bu hamleler alt merkeze hiç dokunmaz, beyaz bozulmaz.

Sarı parçaları öne \`F\` ve yatay iç katmanlarla (\`2U\`, \`2D\` …) topla: bunlar yalnızca yan merkezleri oynatır. Bir parçayı dikey bir dilimle (\`2R\`, \`2L\` …) getirirsen dilimi mutlaka geri çevir: yoksa beyaz merkez bozulur.`,

  'big.sides.title': '3. Üçüncü ve dördüncü merkez',
  'big.sides.text': `Hedef: iki yan merkez tam, doğru sırada yan yana: beyaz üstte ve yeşil öndeyken kırmızı sağda.

Beyaz üstte, sarı altta. Artık çubuklar yatar. Önce yeşili yap: ön merkezin üst sırasındaki yeşil bir çubuk, alt sırası boş olan bir yana girer; durumlar bunu gösterir. Sonra küpü yeşil arkada olacak şekilde tut ve kırmızıyı solda yap: önün üst sırasında kırmızı bir çubuk, boşluk sol merkezin alt sırasında, ve \`2U L2 2U'\`. Dilim çubuğu sola götürür, \`L2\` onu boşluğun sırasına indirir, dilim geri gelir. Üst, alt, arka ve sağ merkez değişmez.

Çift sayılı küpte kırmızıya başlamadan sırayı kontrol et: beyaz üstte ve yeşil arkadayken kırmızı sola gelir.`,
  'big.row': 'Üst sırada yatan çubuk',
  'big.row.text': 'Çubuk ön merkezin üst sırasında yatıyor, boşluk gideceği yanın alt sırası: dilim çubuğu oraya götürür, yan yarım tur döner, dilim geri gelir.',
  'big.row.turn': 'Dik duran çubuk',
  'big.row.turn.text': 'Çubuk ön merkezin sol sütununda dik duruyor: `F` onu üst sıraya yatırır, sonra öncekiyle aynı.',
  'big.row.inner': 'Daha içerideki çubuk',
  'big.row.inner.text': 'Çubuk daha aşağıdaki bir sırada yatıyor: o sıranın dilimi onu götürür, boşluk alta yakın ayna sırasıdır.',

  'big.last.title': '4. Son iki merkez',
  'big.last.text': `Hedef: altı merkezin hepsi tam.

Küpü beyaz üstte, bitmemiş iki merkez önde ve sağda olacak şekilde tut. Çubuklar önden sağ yana gider: önün üst sırasında bir çubuk, boşluk sağ merkezin alt sırasında, sonra \`2U' R2 2U\`. Sol ve arka merkez olduğu gibi kalır. Sağ merkezi çubuk çubuk doldur; o tamamlanınca ön de tamamlanmış olur.`,

  'big.edges.title': '5. Kenarları eşle',
  'big.edges.text': `Hedef: her kenarın {pieces} parçası tek bir bütün kenarda birleşmiş. Bu adımda: üst ve alt katmanın bütün kenarları; bitmemiş olanlar orta katmanda bekler.

Beyaz üstte. Aynı iki renkte iki kenar parçası bul. Birini ön-sol kenara, öbürünü ön-sağ kenara, farklı yüksekliklerde ve renkleri çapraz olacak şekilde koy: soldakinin önde gösterdiği rengi sağdaki sağ yanda gösterir. Sonra:

- soldaki parçanın yüksekliğindeki dilim (üst yarı için \`2U'\`) onu sağ kenara, eşinin yanına kaydırır;
- \`R U R'\` birleşen kenarı üste kaldırır ve üstten bitmemiş bir kenarı ön-sağa indirir;
- dilim geri döner (\`2U\`) ve merkezler yeniden tamdır.

Alt yarıdaki bir parça için dilim \`2D\`, geri dönüşü \`2D'\`. Daha büyük küpte parçaları aynı kenara tek tek ekle; tek sayılı küpte kenarın orta parçası kendi sırasında kalır, ötekiler ona katılır. Dilimi her zaman geri çevir. Üst dolunca küpü ters çevir ve altı da aynı şekilde doldur.`,
  'big.edges.top': 'Üst yarıdaki parça',
  'big.edges.top.text': "Soldaki parça üst yarıda: `2U'` onu sağ kenara katar, `R U R'` kenarı üste kaldırır, `2U` merkezleri geri koyar.",
  'big.edges.bottom': 'Alt yarıdaki parça',
  'big.edges.bottom.text': "Soldaki parça alt yarıda: `2D` onu katar, `R U R'` kenarı kaldırır, `2D'` merkezleri geri koyar.",
  'big.edges.inner': 'Daha içerideki parça',
  'big.edges.inner.text': 'Parça ortaya daha yakın: onun yüksekliğindeki dilim onu getirir; gerisi aynı.',

  'big.edges2.title': '6. Son kenarlar',
  'big.edges2.text': `Hedef: bütün kenarlar eşlenmiş.

Yalnızca orta katmanın kenarları kalınca \`R U R'\` üstten getirecek bitmemiş kenar bulamaz. Bunun yerine son kenar hamlelerini kullan: bitmemiş iki kenarı ön-sola ve ön-sağa, üst yarıları birbirine, alt yarıları da birbirine ait olacak şekilde koy ve \`2D R F' U R' F 2D'\` yap. Dilim alt yarıları oynatır, \`R F' U R' F\` eşlenmiş kenarları bozmadan kenarları değiştirir, dilimin geri dönüşü iki kenarı da tamamlar.

Dört tane kaldıysa ikişer ikişer yap. Daha büyük küpte değiştirilecek parçaların yüksekliğindeki dilimi kullan.`,
  'big.edges2odd.title': '6. Son kenarlar',
  'big.edges2odd.text': `Hedef: bütün kenarlar eşlenmiş.

Yalnızca orta katmanın kenarları kalınca \`R U R'\` üstten getirecek bitmemiş kenar bulamaz. Bunun yerine son kenar hamlelerini kullan: bitmemiş iki kenarı ön-sola ve ön-sağa, üst yarıları birbirine, alt yarıları da birbirine ait olacak şekilde koy ve \`2D R F' U R' F 2D'\` yap. Dilim alt yarıları oynatır, \`R F' U R' F\` eşlenmiş kenarları bozmadan kenarları değiştirir, dilimin geri dönüşü iki kenarı da tamamlar.

Yalnızca tek sayılı küpte bir durum daha var: son kenarın orta parçası doğru, ama iki yanındaki parçalar yer değiştirmiş; kenar iki ucundan ters dönmüş gibi görünür. Onu üstün önünde tut ve "ters son kenar" durumunun hamlelerini yap. 7x7 ve daha büyükte geniş dönüş yerine \`Rw\` yalnızca köşelerin yanındaki iki parçayı değiştirir, \`3Rw\` bir sonrakileri de, ve böyle devam eder.`,
  'big.edges2.two': 'Karışmış iki kenar',
  'big.edges2.two.text': "Ön-sol ve ön-sağ kenar birbirinin parçalarını taşıyor; üst yarılar birbirine, alt yarılar da birbirine ait: `2D R F' U R' F 2D'`.",
  'big.edges2.inner': 'Daha içerideki parçalar',
  'big.edges2.inner.text': 'Aynısı, değiştirilecek parçaların yüksekliğindeki dilimle.',
  'big.edges2.flip': 'Ters son kenar (tek sayılı küp)',
  'big.edges2.flip.text': 'Üst-ön kenarın orta parçası doğru, öbür parçaları yer değiştirmiş: bu hamleler onları geri değiştirir. Üst katmanın geri kalanını da karıştırırlar; onu zaten sonra çözersin.',

  'big.as3.title': '7. 3x3 gibi çöz',
  'big.as3.text': `Hedef: küp çözülmüş.

Her merkez tek renk, her kenar bütün. Bundan sonra yalnızca dış yüzleri çevir (\`R\`, \`U\`, \`F\` …, asla dilim ya da w) ve {size} küp bir 3x3 gibi davranır. Onu 3x3 eğitiminin adımlarıyla çöz: beyaz artı, beyaz köşeler, orta katman, sonra sarı yüz. Buradaki durumlar {size} küpte oynatılan iki 3x3 adımıdır.

Çift sayılı küpte 3x3'te hiç olmayan iki durum çıkabilir. Sarı artıyı yaparken bir ya da üç sarı kenar yukarı bakıyorsa sonraki adıma geç (OLL paritesi). Sonunda yalnızca iki kenar yer değiştirmişse ve başka bir yanlış yoksa son adıma geç (PLL paritesi).`,
  'big.as3odd.title': '7. 3x3 gibi çöz',
  'big.as3odd.text': `Hedef: küp çözülmüş.

Her merkez tek renk, her kenar bütün. Bundan sonra yalnızca dış yüzleri çevir (\`R\`, \`U\`, \`F\` …, asla dilim ya da w) ve {size} küp bir 3x3 gibi davranır. Onu 3x3 eğitiminin adımlarıyla çöz: beyaz artı, beyaz köşeler, orta katman, sonra sarı yüz. Buradaki durumlar {size} küpte oynatılan iki 3x3 adımıdır.

Tek sayılı küpte burada parite yoktur: yüzlerin ve kenarların orta parçaları her şeyi 3x3'teki gibi yerinde tutar, karşına çıkan her durum 3x3'ten bildiğin bir durumdur.`,

  'big.oll.title': '8. OLL paritesi: tek kenar ters',
  'big.oll.text': `Hedef: yukarı bakan sarı kenarların sayısı çift (0, 2 ya da 4), 3x3'teki gibi.

3x3'te sarısı yukarı bakan kenar hep 0, 2 ya da 4 tanedir. {size} küpte bir ya da üç olabilir: tek bir kenar ters dönmüş gibi görünür, bu 3x3'te olamaz. Senin hatan değil: eşleme o kenarın parçalarını öbür yönde birleştirdi ve dış dönüşler bunu düzeltemez.

Küpü sarı üstte ve sarısı yukarı bakmayan bir kenar önde olacak şekilde tut ve algoritmayı yap. O kenarı ters çevirir, üst katmanın geri kalanını da karıştırır; önemli değil: sarı artıyla devam et. Geniş dönüşleri ortaya kadar bütün katmanları alır: {size} küpte bu \`{wide}\`.`,
  'big.oll.three': 'Üç kenar yukarıda',
  'big.oll.three.text': 'Üç sarı kenar yukarı bakıyor, öndeki bakmıyor: algoritma onu çevirir, dördü de yukarı bakar.',
  'big.oll.one': 'Bir kenar yukarıda',
  'big.oll.one.text': 'Yalnızca bir sarı kenar yukarı bakıyor; bakmayan birini öne al. Algoritmadan sonra ikisi yukarı bakar ve 3x3 adımları sürer.',

  'big.pll.title': '9. PLL paritesi: iki kenar yer değiştirmiş',
  'big.pll.text': `Hedef: küp çözülmüş.

Sonunda {size} küpte yalnızca iki kenar yer değiştirmiş olabilir; ya da son adımlarda 3x3 algoritmalarını ne kadar tekrarlasan da sarı kenarlar ya da köşeler bir türlü hepsi birden oturmaz. Bu da bir paritedir: 3x3 hiçbir zaman yalnızca iki parçanın yerini değiştiremez.

Küpü sarı üstte ve yer değiştirmiş iki kenar üstün önünde ve arkasında olacak şekilde tut ve algoritmayı yap: o iki kenarı değiştirir, başka hiçbir şeyi değiştirmez. Yan yana iki kenar yer değiştirmişse algoritmayı yine bir kez yap, sonra 3x3'ün son katman adımlarıyla bitir. Algoritmanın iç dilimi ortaya kadar bütün iç katmanlardır: 4x4'te yalnızca \`2R\`; {size} küpte onları \`{wide}2 R2\` çevirir (geniş dönüş, sonra dış yüz geri).`,
  'big.pll.swap': 'Ön ve arka kenar yer değiştirmiş',
  'big.pll.swap.text': 'Üst-ön ve üst-arka kenar yer değiştirmiş: algoritma onları geri değiştirir.',

  // The guided solve's own parts (core/lessons/guide.js, guidebig.js).
  'guide.hold': "Küpü bütün olarak çevir",
  'guide.hold.text': "Yalnızca tutuşun değişir: sonraki adım doğru yerden başlasın diye küpün tamamını gösterildiği gibi çevir.",
  'guide.flip': "Küpü ters çevir",
  'guide.flip.text': "Küpün tamamını ters çevir (z2): biten katman alta gelir.",
  'guide.out': "Parçayı hazırla",
  'guide.out.text': "Bu hamleler parçayı (ya da şeridi) sonraki durumun başladığı yere getirir; bitmiş hiçbir şeyi bozmaz.",
  'guide.align': "Üst katmanı hizala",
  'guide.align.text': "Kenarları alttaki katmanlarla eşleşene kadar üstü çevir.",
  'guide.twist': "Köşeyi döndür",
  'guide.twist.text': "Sağ ön üst köşe üstte sarı gösterene kadar `R' D' R D` ikişer ikişer; dördü bitene kadar alttaki katmanlar karışık görünür.",
  'guide.next': "Sonraki köşe",
  'guide.next.text': "Yalnızca üstü çevir: sonraki köşe sağ öne gelir.",
  'guide.piece': "Üç merkez parçasını değiştir",
  'guide.piece.text': "Taşınacak şerit kalmadığında bu hamleler üç merkez parçasının yerini değiştirir, başka hiçbir şeyi değil: bir parça kendi yüzüne ulaşır.",
  'guide.wing': "Üç kenar parçasını değiştir",
  'guide.wing.text': "Kısa bir değiştirme (dilim, yüz, dilim geri, yüz geri) üç kenar parçasını taşır, bitmiş hiçbir şeyi bozmaz: bir parça kendi kenarına ulaşır.",
  'guide.ring': "Bir kenarın iki parçasını değiştir",
  'guide.ring.text': "Tek dilimde ters çevirme: üst ön kenarda o dilimin iki parçası yer değiştirir; merkezler olduğu gibi kalır.",

  'morphix4.intro.title': "Mastermorphix 4x4",
  'morphix5.intro.title': "Mastermorphix 5x5",
  'morphix4.intro.text': "Mastermorphix 4x4, dört renkli bir piramidin içindeki bir 4x4'tür: her katman 4x4'teki gibi döner, parçaların biçimi farklıdır.\n\n4x4 gibi çözülür (merkezler, kenarlar, sonra 3x3), bir adım fazlasıyla: her merkez parçasının biçiminden belli olan kendi yeri vardır.\n\nAdımlardaki renk adları bir küpün renkleridir; burada parçalara bak. 3D her adımı bu bulmacada oynatır.",
  'morphix5.intro.text': "Mastermorphix 5x5, dört renkli bir piramidin içindeki bir 5x5'tür: her katman 5x5'teki gibi döner, parçaların biçimi farklıdır.\n\n5x5 gibi çözülür (merkezler, kenarlar, sonra 3x3), bir adım fazlasıyla: her merkez parçasının biçiminden belli olan kendi yeri vardır.\n\nAdımlardaki renk adları bir küpün renkleridir; burada parçalara bak. 3D her adımı bu bulmacada oynatır.",
  'morphix5.centres.title': "Son adım: merkezler kendi yerine",
  'morphix5.centres.text': "Hedef: her merkez parçası kendi yerinde ve doğru yönde, bulmaca çözülmüş.\n\n- Önce tam ortadaki merkezlere bak: dönük olanı ilk iki durumla düzelt.\n- Sonra çevresindeki parçaları üçlü döngülerle yerine koy. Gerekirse önce bütün bulmacayı (x, y, z) ya da bir yüzü çevir, döngüyü yap, sonra o dönüşü geri al.",
  'morphix5.centres.half': "Bir merkez yarım tur dönük",
  'morphix5.centres.half.text': "Üst merkez yarım tur dönük: `R U R' U` beş kez.",
  'morphix5.centres.quarter': "İki merkez çeyrek tur dönük",
  'morphix5.centres.quarter.text': "Üst ve ön merkez, zıt yönlerde çeyrek tur dönük: `4Rw R' U 4Rw' R U'` beş kez. `4Rw R'` ortadaki üç katmanı birlikte çevirir.",
  'morphix5.centres.corners': "Köşe merkezlerde üçlü",
  'morphix5.centres.corners.text': "Ön merkezin köşelerindeki üç parça döner, başka hiçbir şey oynamaz: `2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2`.",
  'morphix5.centres.beside': "Kenar merkezlerde üçlü",
  'morphix5.centres.beside.text': "Ön merkezin tam ortasına bitişik üç parça döner, başka hiçbir şey oynamaz: `2U2 3R2 F 2U2 F' 3R2 F 2U2 F' 2U2`.",
};
