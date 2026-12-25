// Öbür bulmacaların eğitimleri Türkçe (anahtarlar: core/lessons/twisty.js; biçim: core/lessons/words.js).
export default {
  // ---------- Pyraminx ----------
  'pyraminx.method': 'Başlangıç yöntemi: uçlar, merkezler, sarı kenarlar, son üç kenar',
  'pyraminx.intro.title': "Pyraminx'in parçaları",
  'pyraminx.intro.text': `Pyraminx dört yüzlü bir piramittir: burada yeşil önde, mavi sağda, kırmızı solda ve sarı altta. Aşağıdan bir parça çeşidi seç ve dönüşleri izle: o çeşit renkli kalır, gerisi gridir.

- Uçlar (4): küçük sivri uçlar. Her biri tek başına döner ve köşesinden hiç ayrılmaz.
- Merkezler (4): her ucun hemen altındaki üç renkli parçalar. Onlar da köşelerinde kalır; yalnızca orada dönerler.
- Kenarlar (6): her biri iki renkli, iki köşenin arasında. Gerçekten yer değiştiren parçalar bunlardır.

Plan: uçları çevirip uydur, merkezleri sarı yüzün çevresinde hizala, üç sarı kenarı yerleştir, sonra üstteki son üç kenarı çöz.`,
  'pyraminx.intro.tips': 'Uçlar',
  'pyraminx.intro.axials': 'Merkezler',
  'pyraminx.intro.edges': 'Kenarlar',
  'pyraminx.notation.title': 'Hamleler nasıl yazılır',
  'pyraminx.notation.text': `Pyraminx'i sarı yüz altta ve bir yüz sana bakacak şekilde tut. Her köşenin bir harfi vardır: \`U\` üst, \`L\` sol, \`R\` sağ, \`B\` arka.

- Büyük harf o köşeyi iki katmanıyla (uç ile merkez ve çevrelerindeki kenarlar) üçte bir tur çevirir; köşeye dışarıdan bakınca saat yönünde.
- Küçük harf yalnızca ucu çevirir: \`u\`, \`l\`, \`r\`, \`b\`.
- ' öbür yöne çevirir: \`U'\`.

Her hamlenin oynatılışını görmek için aşağıdan ona bas.`,
  'move.pyraminx.U': '`U`: üst köşe iki katmanıyla, yukarıdan bakınca saat yönünde. Üstteki üç kenar sağa doğru döner.',
  'move.pyraminx.Ui': "`U'`: aynı üst kısım öbür yöne. Önce `U`, sonra `U'` yapınca her şey eski haline döner.",
  'move.pyraminx.u': '`u`: yalnızca üst uç, saat yönünde. Başka hiçbir şey kıpırdamaz; bu yüzden uçları istediğin zaman düzeltebilirsin.',
  'move.pyraminx.L': '`L`: sol köşe iki katmanıyla, o köşeye bakınca saat yönünde.',
  'move.pyraminx.R': '`R`: sağ köşe iki katmanıyla, o köşeye bakınca saat yönünde.',
  'move.pyraminx.B': '`B`: arka köşe iki katmanıyla, arkadan ona bakınca saat yönünde.',

  'pyraminx.tips.title': '1. Uçlar',
  'pyraminx.tips.text': `Hedef: her uç, hemen altındaki merkezle aynı renkleri gösteriyor.

Bir köşeye bak: ucun altındaki merkezin üç rengi var. Ucu (\`u\`, \`l\`, \`r\` ya da \`b\`, ya da ' ile aynıları) renkleri merkezin renklerini sürdürene kadar çevir. Bir uca hiçbir zaman bir yöne ya da öbürüne tek bir çevirmeden fazlası gerekmez.

En kolay adım budur ve sonradan hiç bozulmaz: büyük dönüşler ucu ve merkezi birlikte taşır.`,
  'pyraminx.tips.one': 'Üst uç',
  'pyraminx.tips.one.text': 'Üst uç merkezinden kaymış: `u` onu geri çevirir.',
  'pyraminx.tips.back': 'Arka uç',
  'pyraminx.tips.back.text': "Arka uç kaymış: `b'` onu saat yönünün tersine çevirip merkeziyle uydurur.",
  'pyraminx.tips.all': 'Dördü birden',
  'pyraminx.tips.all.text': "Dört uç da kaymış. Onları sırayla yap: `u`, `l'`, `r` ve `b`.",

  'pyraminx.centres.title': '2. Sarı yüzün çevresindeki merkezler',
  'pyraminx.centres.text': `Hedef: sarı yüze değen üç merkez (sol, sağ ve arka) sarıyı aşağı gösteriyor ve öbür renkleri birbiriyle uyuşuyor.

Her merkez yalnızca üç şekilde durabilir. O merkezin sarısı aşağı bakana kadar \`L\`, \`R\` ya da \`B\` çevir. Uçlar onlarla birlikte döner ve uyumlu kalır. Üst köşe henüz önemli değil.

Alttan bak: sarı yüzde artık her köşenin ortasında sarı bir üçgen görünür ve her yan yüzde iki alt merkez aynı rengi gösterir.`,
  'pyraminx.centres.one': 'Bir merkez yanlış',
  'pyraminx.centres.one.text': 'Yalnızca sol merkez yanlış dönük: `L` onu ucuyla birlikte yerine çevirir.',
  'pyraminx.centres.two': 'İki merkez yanlış',
  'pyraminx.centres.two.text': "Sağ ve arka merkez yanlış: önce `R'`, sonra `B`, birer birer.",

  'pyraminx.layer.title': '3. Sarı kenarlar',
  'pyraminx.layer.text': `Hedef: bütün sarı yüz ve her yanda tek renk bir alt sıra. Bu ilk katmandır.

Sarılı bir kenar bul. Öbür rengi nereye gideceğini söyler: merkezleri o rengi gösteren yana. Kenar o yanın üstüne gelene kadar \`U\` çevir, sonra sarısının nereye baktığına bak ve uyan durumu kullan. Gösterilen durumlar öndeki kenarı (yeşil-sarı) yerine getirir; öbür kenarlar için bulmacayı o yan önde olacak şekilde tut.

Altta olan ama yanlış duran bir kenar: onu durumlardan biriyle çıkar ve yeniden yerleştir.`,
  'pyraminx.layer.left': 'Üstte, sarı solda',
  'pyraminx.layer.left.text': "Kenar önün sol üstünde, yeşili önde, sarısı sol yüzde: `R U' R'`.",
  'pyraminx.layer.right': 'Üstte, sarı sağda',
  'pyraminx.layer.right.text': "Kenar önün sağ üstünde, yeşili önde, sarısı sağ yüzde: `L' U L`.",
  'pyraminx.layer.front': 'Üstte, sarı önde',
  'pyraminx.layer.front.text': "Kenar sağ üstte, sarısı önde: `U R U' R'`.",

  'pyraminx.last.title': '4. Son üç kenar',
  'pyraminx.last.text': `Hedef: bulmaca çözülmüş.

Yalnızca üst kısım kaldı: merkezi ve üstteki üç kenar. Önce üst merkez yüzlerle uyana kadar \`U\` çevir ("Üst dönük" durumu). Sonra yan yüzlerin üst kenarlarına bak:

- her yüz üstte sağındaki yüzün rengini gösteriyor: kenarlar bir yöne dönüyor;
- her yüz solundaki yüzün rengini gösteriyor: öbür yöne dönüyorlar;
- kenarlar yerinde ama ikisi ters: çevirme durumu.

İki kenar hem ters hem de yer değiştirmişse önce döngülerden birini yap ve yeniden bak.`,
  'pyraminx.last.right': 'Döngü, sağdakinin rengi',
  'pyraminx.last.right.text': "Her yan, üst kenarlarında sağındaki yüzün rengini gösteriyor: `R U R' U R U R'`.",
  'pyraminx.last.left': 'Döngü, soldakinin rengi',
  'pyraminx.last.left.text': "Her yan, üst kenarlarında solundaki yüzün rengini gösteriyor: `R' U' R U' R' U' R`.",
  'pyraminx.last.flip': 'İki kenar ters',
  'pyraminx.last.flip.text': "Öndeki iki üst kenar yerinde ama ters: `R' L R L' U L' U' L`.",
  'pyraminx.last.turn': 'Üst dönük',
  'pyraminx.last.turn.text': 'Üst merkez ve kenarları üçte bir tur kaymış: `U` üstü geri çevirip uydurur.',

  // ---------- Skewb ----------
  'skewb.method': 'Başlangıç yöntemi: sarı yüz, merkezler, köşeler',
  'skewb.intro.title': "Skewb'ün parçaları",
  'skewb.intro.text': `Skewb bir küpe benzer ama köşelerinin çevresinde döner: her dönüş bulmacanın çapraz kesilmiş yarısını oynatır. Hareketini görmek için aşağıdan bir parça çeşidi seç.

- Köşeler (8): her biri üç renkli.
- Merkezler (6): her yüzün ortasındaki kare, tek renk. 3x3'tekinin tersine bunlar da yer değiştirir.

Renkler: beyaz üstte, sarı altta, yeşil önde, kırmızı sağda. Plan: önce sarı yüz (merkezi ve dört köşesi), sonra öbür beş merkez, sonra üst köşeler.`,
  'skewb.intro.corners': 'Köşeler',
  'skewb.intro.centres': 'Merkezler',
  'skewb.notation.title': 'Hamleler nasıl yazılır',
  'skewb.notation.text': `Bir dönüş, çevresinde döndüğü köşenin adını alır: \`UFR\` üst-ön-sağ köşe, \`DBL\` alt-arka-sol, ve böyle devam eder. Dönüş bulmacanın o köşe çevresindeki yarısını üçte bir tur çevirir; köşeye tam karşıdan bakınca saat yönünde. ' öbür yöne çevirir.

Başka kaynaklar köşelerden dördüne tek bir harf verir (R, U, L, B); burada her köşe tam adını korur, böylece bir hamle hangi köşeyi tutacağını her zaman açıkça söyler.

Her hamlenin oynatılışını görmek için aşağıdan ona bas.`,
  'move.skewb.UFR': '`UFR`: üst-ön-sağ köşe çevresindeki yarı, o köşeden bakınca saat yönünde. Köşenin üç yüzü birbirinin yerine geçer.',
  'move.skewb.UFRi': "`UFR'`: aynı yarı öbür yöne. Önce `UFR`, sonra `UFR'` yapınca bulmaca eski haline döner.",
  'move.skewb.UBL': '`UBL`: üst-arka-sol köşe çevresindeki yarı.',
  'move.skewb.DFR': '`DFR`: alt-ön-sağ köşe çevresindeki yarı; sarı yüzün bir kısmını oynatır.',

  'skewb.layer.title': '1. Sarı yüz',
  'skewb.layer.text': `Hedef: sarı yüz tam (merkezi ve dört köşesi) ve her köşenin yan renkleri yanındaki merkezlerle aynı.

Sarı merkez altta olacak şekilde başla. Bir sarı köşe, öbür renklerinin iki merkezinin arasına aittir. Çoğu köşe bir ya da iki dönüşle yerine girer: köşeyi yerinin üstüne getir, sonra aşağı çevir. Öbür sarı köşelere dikkat et: onlardan birini kaldıran bir dönüş geri alınmalıdır.

Durumlar son köşeyi gösterir (kırmızı-sarı-yeşil, altta ön-sağ).`,
  'skewb.layer.left': 'Üstte, ön-solda',
  'skewb.layer.left.text': "Köşe üst-ön-solda, sarısı sola bakıyor: `UFR'` onu aşağı, yerine çevirir.",
  'skewb.layer.back': 'Üstte, arka-sağda',
  'skewb.layer.back.text': 'Köşe üst-arka-sağda, sarısı arkaya bakıyor: `UFR` onu aşağı çevirir.',
  'skewb.layer.twisted': 'Yerinde, dönük',
  'skewb.layer.twisted.text': "Köşe yerinde, sarısı öne bakıyor: `UFL UFR UFL' UFR'` onu doğru çevirir.",
  'skewb.layer.up': 'Üstte, sarı yukarıda',
  'skewb.layer.up.text': "Köşe üst-arka-sağda, sarısı üstte: `UFR' UFL UFR' UFL'`.",

  'skewb.centres.title': '2. Merkezler',
  'skewb.centres.text': `Hedef: altı merkezin hepsi yerinde, sarı yüz hâlâ tam.

Sarı altta kalsın. Dört yan merkez ve üstteki karışık olabilir; bu adımda köşeler önemli değil. Araç, sledgehammer denen \`UFR' UFL UFR UFL'\` ve onun ayna eşidir: iki yandan yapılan iki tanesi üç merkezi döndürür ve sarı yüzü olduğu gibi bırakır.

Dönen üç merkez bul (her biri bir sonrakinin yerinde) ve bir durum kullan. İki çift yer değiştirmişse son durumu kullan.`,
  'skewb.centres.right': 'Üst, ön ve arka',
  'skewb.centres.right.text': "Mavi üstte, beyaz önde, yeşil arkada: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'skewb.centres.left': 'Öbür yöne',
  'skewb.centres.left.text': "Mavi önde, beyaz arkada, yeşil üstte: `UFR' UFL UFR UFL' UBL' UBR UBL UBR'`.",
  'skewb.centres.pairs': 'İki çift yer değiştirmiş',
  'skewb.centres.pairs.text': "Ön ile arka, sol ile sağ yer değiştirmiş: `(UBL UBR UFL' UFR')x2 UFL UFR UBR UFL UBR' UFL' UBR' UFR'`.",

  'skewb.corners.title': '3. Üst köşeler',
  'skewb.corners.text': `Hedef: bulmaca çözülmüş.

Artık yalnızca dört üst köşe kaldı. Sarı yüz ve merkezler yerindeyken bunlar her zaman doğru yerdedir; yalnızca dönük olabilirler (beyaz üstte değil). İki kez yapılan sledgehammer, \`(UFR' UFL UFR UFL')x2\`, dört üst köşeyi döndürür, başka hiçbir şeye dokunmaz.

Üst köşelerin beyaz çıkartmalarının nereye baktığına bak ve durumu seç. Seninki gösterilmiyorsa ilk durumu bir kez yap ve yeniden bak.`,
  'skewb.corners.four': 'Dördü dönük',
  'skewb.corners.four.text': "Üst köşelerin hiçbiri üstte beyaz göstermiyor, resimdeki gibi: `(UFR' UFL UFR UFL')x2`.",
  'skewb.corners.other': 'Dördü dönük, öbür yöne',
  'skewb.corners.other.text': "Dördü de öbür yöne dönük: `(UFL UFR' UFL' UFR)x2`.",
  'skewb.corners.two': 'İkisi dönük',
  'skewb.corners.two.text': "Yalnızca karşılıklı iki köşe (ön-sağ ve arka-sol) dönük: iki çift sledgehammer, `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",

  // ---------- Skewb Diamond ----------
  'diamond.method': 'Başlangıç yöntemi: üç köşe, öbür üç köşe, sonra serbest üçgenler',
  'diamond.intro.title': "Skewb Diamond'ın parçaları",
  'diamond.intro.text': `Skewb Diamond bir oktahedrondur: her biri kendi renginde sekiz üçgen yüz. Bir Skewb gibi döner: bulmacanın yarısı bir yüzün ortası çevresinde üçte bir tur döner.

Bu yöntem yalnızca dört yüzü çevirir: turuncu (üst, ön, sol), kırmızı (üst, arka, sağ), yeşil (alt, ön, sağ) ve sarı (alt, arka, sol). Bunların hiçbir ikisi bir kenarı paylaşmaz.

- Köşeler (6): sivri uçlar, her biri dört renkli. Yerlerine gitmeli ve doğru yönde durmalıdırlar.
- Sabit üçgenler (4): çevirdiğin dört yüzün ortaları. Yalnızca yerlerinde dönerler, hiç ayrılmazlar: her rengin nereye ait olduğunu gösterirler.
- Serbest üçgenler (4): öbür dört yüzün ortaları (beyaz, mor, mavi ve pembe). Yüzden yüze gezerler.

Plan: üst, sol ve arka köşeler; sonra ön, sağ ve alt köşeler; sonra dört serbest üçgen.`,
  'diamond.intro.corners': 'Köşeler',
  'diamond.intro.fixed': 'Sabit üçgenler',
  'diamond.intro.free': 'Serbest üçgenler',
  'diamond.notation.title': 'Hamleler nasıl yazılır',
  'diamond.notation.text': `Bir dönüş, çevresinde döndüğü yüzün adını alır: \`UBR\` üst-arka-sağdaki kırmızı yüz, \`DFR\` alt-ön-sağdaki yeşil yüz. Bulmacanın o yüz çevresindeki yarısı üçte bir tur döner; yüze tam karşıdan bakınca saat yönünde. ' öbür yöne çevirir.

Bu ders yalnızca dört yüzü çevirir: \`UFL\` (turuncu), \`UBR\` (kırmızı), \`DFR\` (yeşil) ve \`DBL\` (sarı). Her hamlenin oynatılışını görmek için aşağıdan ona bas.`,
  'move.diamond.UBR': '`UBR`: kırmızı yüzün (üst, arka, sağ) çevresindeki yarı, o yüzden bakınca saat yönünde.',
  'move.diamond.UBRi': "`UBR'`: aynı yarı öbür yöne.",
  'move.diamond.UFL': '`UFL`: turuncu yüzün (üst, ön, sol) çevresindeki yarı.',
  'move.diamond.DFR': '`DFR`: yeşil yüzün (alt, ön, sağ) çevresindeki yarı.',
  'move.diamond.DBL': '`DBL`: sarı yüzün (alt, arka, sol) çevresindeki yarı.',

  'diamond.top.title': '1. Üst, sol ve arka köşeler',
  'diamond.top.text': `Hedef: mor yüzün çevresindeki üç köşe (üst, sol ve arka uç) yerinde ve doğru yönde. Bir köşe, dört renginin her biri o renkteki yüzde durunca doğrudur; sabit üçgenler her rengin nereye ait olduğunu gösterir.

Yerleri birer birer doldur. Bulmacayı dolduracağın yer üst uçta olacak şekilde tut: bütün bulmacayı yeşil yüzün çevresinde döndürmek sol ya da arka ucu oraya getirir. Köşeyi ön, sağ ve alt köşeler arasında bul ve \`DFR\` ile alt uca getir. Üç hamle onu yukarı çıkarır; hangi üçü olduğu nasıl durduğuna bağlıdır: \`UBR' DFR' UBR\` ya da \`UFL DFR UFL'\`. Ters gelirse \`UBR' DBL DFR' UBR UFL'\` onu yerinde çevirir. Gereken köşe yanlış bir üst yerdeyse önce herhangi bir alt köşeyi oraya çıkararak onu yerinden at.

Ön, sağ ve alt köşeler ile serbest üçgenler karışabilir: onlar sonra gelir.`,
  'diamond.top.right': 'Kırmızı sarıda',
  'diamond.top.right.text': "Köşe alt uçta, kırmızı etiketi (sağ yüzün rengi) sarı yüzde: `UBR' DFR' UBR`.",
  'diamond.top.left': 'Kırmızı yeşilde',
  'diamond.top.left.text': "Aynı yerde, kırmızı etiketi yeşil yüzde: `UFL DFR UFL'`.",
  'diamond.top.turn': 'Sağ uçta',
  'diamond.top.turn.text': "Köşe sağ uçta: `DFR` onu alt uca getirir, sonra `UBR' DFR' UBR`.",
  'diamond.top.flip': 'Ters',
  'diamond.top.flip.text': "Köşe üst uçta ama ters: `UBR' DBL DFR' UBR UFL'`.",

  'diamond.bottom.title': '2. Ön, sağ ve alt köşeler',
  'diamond.bottom.text': `Hedef: altı köşenin hepsi yerinde ve doğru yönde.

Kalan üç köşenin hepsi yeşil yüzün çevresindedir, bu yüzden \`DFR\` yalnızca onları kıpırdatır. Yerlerine gelene kadar çevir. O zaman ya hiçbiri ya da ikisi ters durur, asla biri. \`DFR UFL' DBL UBR DBL' UFL\` ön ve sağ köşeyi çevirir, öbür köşeleri korur: bulmacayı çevrilecek iki köşe önde ve sağda olacak şekilde tut (yeşil yüzün çevresinde döndür).`,
  'diamond.bottom.turn': 'Bir dönüş',
  'diamond.bottom.turn.text': 'Üç köşe dönüyor: `DFR`.',
  'diamond.bottom.back': 'Öbür yöne',
  'diamond.bottom.back.text': "Öbür yöne dönüyorlar: `DFR'`.",
  'diamond.bottom.twist': 'İkisi ters',
  'diamond.bottom.twist.text': "Hepsi yerinde, ön ve sağ köşe ters: `DFR UFL' DBL UBR DBL' UFL`.",

  'diamond.centres.title': '3. Serbest üçgenler',
  'diamond.centres.text': `Hedef: bulmaca çözülmüş.

Yalnızca dört serbest üçgen kaldı (beyaz, mor, mavi ve pembe); aşağıdaki diziler başka hiçbir şeyi kıpırdatmaz. Biri zaten kendi yüzündeyse bulmacayı o üst-arka-solda olacak şekilde tut (yeşil yüzün karşısı; yine aynı dört yüzü çevir). \`(UFL UBR' UFL' UBR')x2\` öbür üçünü bir yöne döndürür, \`(UBR UFL UBR UFL')x2\` öbür yöne.

Hiçbiri kendi yüzünde değilse iki çift hâlinde yer değiştirmişlerdir: bulmacayı üst-arka-sol ve üst-ön-sağ üçgenler bir çift olacak şekilde tut ve \`UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'\` kullan.`,
  'diamond.centres.anti': 'Üçü dönüyor',
  'diamond.centres.anti.text': "Mor doğru; beyaz, mavi ve pembe dönüyor: `(UFL UBR' UFL' UBR')x2`.",
  'diamond.centres.clock': 'Öbür yöne',
  'diamond.centres.clock.text': "Mor doğru; öbür üçü öbür yöne dönüyor: `(UBR UFL UBR UFL')x2`.",
  'diamond.centres.swap': 'İki çift',
  'diamond.centres.swap.text': "Hiçbiri doğru değil: mor ile beyaz, mavi ile pembe yer değiştirmiş: `UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'`.",

  // ---------- Dino ----------
  'dino.method': 'Başlangıç yöntemi: bir köşenin çevresindeki üç kenar, yanlarındaki altı kenar, son üç kenar',
  'dino.intro.title': 'Dino küpün parçaları',
  'dino.intro.text': `Dino küpte yalnızca kenarlar vardır: her biri iki renkli on iki parça. Bir dönüş bir köşeyi ve çevresindeki üç kenarı üçte bir tur döndürür. Renkler 3x3'teki gibi: beyaz üstte, sarı altta, yeşil önde, kırmızı sağda.

Merkez olmadığı için her rengin nereye gideceğine kenarlar karar verir. Bir kenar kendi yerinde asla ters duramaz: ters görünen bir kenar yanlış yerdedir.

Plan: alt-arka-sol köşenin çevresindeki üç kenar, onların yanındaki altı kenar, sonra üst-ön-sağ köşenin çevresindeki son üç kenar.`,
  'dino.intro.first': 'İlk üç kenar',
  'dino.intro.middle': 'Ortadaki altı kenar',
  'dino.intro.last': 'Son üç kenar',
  'dino.notation.title': 'Hamleler nasıl yazılır',
  'dino.notation.text': `Bir dönüş köşesinin adını alır: \`UFR\` üst-ön-sağ, \`DFR\` alt-ön-sağ. O köşenin çevresindeki üç kenarı üçte bir tur çevirir; köşeye bakınca saat yönünde. ' öbür yöne çevirir.

Her hamlenin oynatılışını görmek için aşağıdan ona bas.`,
  'move.dino.UFR': '`UFR`: üst-ön-sağ köşenin çevresindeki üç kenar döner, köşeden bakınca saat yönünde.',
  'move.dino.UFRi': "`UFR'`: aynı üç kenar öbür yöne.",
  'move.dino.UFL': '`UFL`: üst-ön-sol köşenin çevresindeki üç kenar.',
  'move.dino.UBL': '`UBL`: üst-arka-sol köşenin çevresindeki üç kenar.',
  'move.dino.DFR': '`DFR`: alt-ön-sağ köşenin çevresindeki üç kenar.',

  'dino.first.title': '1. Bir köşenin çevresindeki üç kenar',
  'dino.first.text': `Hedef: alt-arka-sol köşenin çevresindeki üç kenar: sarı-mavi (alt arka), sarı-turuncu (alt sol) ve mavi-turuncu (arka sol).

Bunlar gözle, birer birer, yerleşmiş olanlara dokunmayan köşelerin dönüşleriyle girer. Sarı, mavi ve turuncunun o köşenin çevresinde çözülmüş bir küpteki sırayla dizildiğine bak; ayna sırasında son kenarlar oturmaz.

Durumlar üçün sonuncusunu, mavi-turuncuyu gösterir.`,
  'dino.first.back': 'Üst arkada',
  'dino.first.back.text': "Mavi-turuncu üst arkada, mavisi yukarıda: `UBL'`.",
  'dino.first.left': 'Üst solda',
  'dino.first.left.text': 'Üst solda, turuncusu yukarıda: `UBL`.',
  'dino.first.far': 'Ön solda',
  'dino.first.far.text': 'Ön solda, turuncusu solda: `UFL` onu yukarı çıkarır, sonra `UBL`.',

  'dino.middle.title': '2. Yanlarındaki altı kenar',
  'dino.middle.text': `Hedef: ilk üçe değen altı kenar: alt ön, alt sağ, ön sol, üst sol, üst arka ve arka sağ.

Her biri üç dönüşle girer ve ilk üç kenar hiç kıpırdamaz. Dolduracağın yerin bir köşesini, oradaki yanlış kenar serbest bir köşenin yanına gelecek şekilde çevir; doğru kenar o ortak yerde durana kadar serbest köşeyi çevir; ilk köşeyi geri çevir. Sona doğru serbest köşe üst-ön-sağ köşedir (onun üç kenarı henüz çözülmedi):
- üst sol: \`UFL\`, sonra \`UFR\` ya da \`UFR'\`, sonra \`UFL'\`;
- alt ön: \`DFR\`, sonra \`UFR\` ya da \`UFR'\`, sonra \`DFR'\`.
Daha çok yer boşken bir kenar çoğu zaman tek dönüşle girer.

Durumlar altının sonuncusunu gösterir.`,
  'dino.middle.side': 'Ön sağdan',
  'dino.middle.side.text': "Turuncu-beyaz (üst sol) ön sağda, turuncusu sana bakıyor: `UFL UFR UFL'`.",
  'dino.middle.top': 'Üst sağdan',
  'dino.middle.top.text': "Turuncu-beyaz üst sağda, beyazı yukarıda: `UFL UFR' UFL'`.",
  'dino.middle.down': 'Alt ön',
  'dino.middle.down.text': "Sarı-yeşil (alt ön) üst önde, sarısı yukarıda: `DFR UFR' DFR'`.",

  'dino.last.title': '3. Son üç kenar',
  'dino.last.text': `Hedef: bulmaca çözülmüş.

Yalnızca üst-ön-sağ köşenin çevresindeki üç kenar kaldı. Öbürlerinin hepsi yerindeyken bunlar ya doğrudur ya da o köşenin tek bir dönüşü uzaktadır: \`UFR\` ya da \`UFR'\`. Uymuyorlarsa ilk üç kenar ayna sırasında konmuştur (1. adıma bak).`,
  'dino.last.clock': 'Bir yöne',
  'dino.last.clock.text': 'Üçü dönüyor: `UFR`.',
  'dino.last.anti': 'Öbür yöne',
  'dino.last.anti.text': "Öbür yöne dönüyorlar: `UFR'`.",

  // ---------- 2x2x3 ----------
  'tower.method': 'Başlangıç yöntemi: sarı katman, orta, beyaz katman',
  'tower.intro.title': "2x2x3'ün parçaları",
  'tower.intro.text': `2x2x3, araya bir orta katman eklenmiş bir 2x2'dir. Üst ve alt çeyrek turlarla döner; dört yan ise yalnızca yarım turla, yoksa bulmacanın şekli bozulur.

- Alt köşeler (4) sarılı, üst köşeler (4) beyazlı.
- Orta parçalar (4): her biri iki renkli, üst ve alt köşelerin arasında.

Yanlar yalnızca yarım tur döndüğü için bir köşenin beyazı ya da sarısı hep yukarı ya da aşağı bakar. Plan: sarı katman, sonra orta, sonra beyaz köşeler.`,
  'tower.intro.bottom': 'Sarı katman',
  'tower.intro.middle': 'Orta',
  'tower.intro.top': 'Beyaz katman',
  'tower.notation.title': 'Hamleler nasıl yazılır',
  'tower.notation.text': `3x3'teki gibi: \`U\` üstü yukarıdan bakınca saat yönünde çeyrek tur çevirir, \`D\` altı (alttan bakınca saat yönünde), ' öbür yöne. Yanlar yalnızca yarım tur döner: \`R2\`, \`L2\`, \`F2\`, \`B2\` (sağ yarı yarım tur, ve böyle devam eder).

Her hamlenin oynatılışını görmek için aşağıdan ona bas.`,
  'move.tower.U': '`U`: üst katman çeyrek tur, yukarıdan bakınca saat yönünde.',
  'move.tower.Ui': "`U'`: üst katman öbür yöne.",
  'move.tower.D': '`D`: alt katman çeyrek tur, alttan bakınca saat yönünde.',
  'move.tower.R2': '`R2`: bütün sağ yarı (üst, orta ve alt) yarım tur: sağ üst köşeler aşağı, alttakiler yukarı gider.',
  'move.tower.F2': '`F2`: ön yarı yarım tur.',

  'tower.bottom.title': '1. Sarı katman',
  'tower.bottom.text': `Hedef: dört sarı köşe altta, her biri doğru renklerin arasında.

İlk köşeleri yarım turlarla gözle yerleştir. Sonuncuyu \`U\` ile üst katmanda tam yerinin üstüne getir, sonra durumu kullan: öbür sarı köşeleri kıpırdatmadan aşağı iner.

Durumlar son köşeyi, kırmızı-sarı-yeşili gösterir (ön-sağ, altta).`,
  'tower.bottom.above': 'Tam üstünde',
  'tower.bottom.above.text': "Köşe tam yerinin üstünde, sarısı yukarıda: `R2 U R2 U' R2`.",
  'tower.bottom.back': 'Arkada',
  'tower.bottom.back.text': "Üstte, arka-sağda: `U` onu yerinin üstüne getirir, sonra `R2 U R2 U' R2`.",

  'tower.middle.title': '2. Orta',
  'tower.middle.text': `Hedef: dört orta parça yerinde, sarı katman hâlâ tam.

Bir orta parça, renklerindeki iki yanın arasına aittir. İki kısa hamle sarı katmanı korur: biri sağdaki iki orta parçayı yer değiştirir, öbürü üç tanesini döndürür. Üst katman bunlarla karışabilir; sıradaki adım o.`,
  'tower.middle.swap': 'İkisi yer değiştirmiş',
  'tower.middle.swap.text': 'Sağ yandaki iki parça yer değiştirmiş: `R2 U2 R2 U2 R2 U2`.',
  'tower.middle.cycle': 'Üçü dönüyor',
  'tower.middle.cycle.text': "Ön-sağ, arka-sağ ve ön-sol parçalar dönüyor: `R2 D' U F2 D U'`.",

  'tower.top.title': '3. Beyaz katman',
  'tower.top.text': `Hedef: bulmaca çözülmüş.

En az bir beyaz köşe yerine gelene kadar \`U\` çevir. Dördü de uyuyorsa bitti; uymuyorsa üçü döner. Bulmacayı doğru olan köşe resimdeki yerde olacak şekilde tut ve durumu kullan.`,
  'tower.top.turn': 'Üst dönük',
  'tower.top.turn.text': 'Beyaz köşeler sırada ama üst çeyrek tur kaymış: `U`.',
  'tower.top.right': 'Arka-sağ doğru',
  'tower.top.right.text': "Yalnızca arka-sağ köşe doğru; öbürleri dönüyor: `F2 U F2 R2 D R2 D' R2 U R2`.",
  'tower.top.left': 'Ön-sol doğru',
  'tower.top.left.text': "Yalnızca ön-sol köşe doğru: `R2 U' F2 D R2 D' R2 U F2 R2`.",

  // ---------- Floppy ----------
  'floppy.method': 'Başlangıç yöntemi: arka sıra parça parça, sağ kenar, sonra ön',
  'floppy.intro.title': 'Floppy küpün parçaları',
  'floppy.intro.text': `Floppy küp, bir 3x3'ün tek katmanıdır: beyaz üstte, sarı altta. Her yan sıra yalnızca yarım tur döner, bu da onu ters yüz eder.

- Köşeler (4): yerden yere geçerler.
- Kenarlar (4): her biri kendi yanında kalır; bir dönüş onu yalnızca ters çevirir (beyaz yukarı ya da aşağı).
- Ortadaki parça hiç kıpırdamaz.

Plan: arka-sol köşe, arka ve sol kenar, arka-sağ köşe, sağ kenar ve en son ön sıra.`,
  'floppy.intro.corners': 'Köşeler',
  'floppy.intro.edges': 'Kenarlar',
  'floppy.notation.title': 'Hamleler nasıl yazılır',
  'floppy.notation.text': `\`R2\` sağ sırayı ters çevirir, \`L2\` solu, \`F2\` önü ve \`B2\` arkayı. Her biri yarım turdur; başka dönüş yoktur.

Her hamlenin oynatılışını görmek için aşağıdan ona bas.`,
  'move.floppy.R2': '`R2`: sağ sıra yarım tur. İki köşesi yer değiştirir ve ters döner, kenarı ters çevrilir.',
  'move.floppy.L2': '`L2`: sol sıra yarım tur.',
  'move.floppy.F2': '`F2`: ön sıra yarım tur.',
  'move.floppy.B2': '`B2`: arka sıra yarım tur.',

  'floppy.corner.title': '1. Arka-sol köşe',
  'floppy.corner.text': `Hedef: turuncu-mavi köşe arka-solda.

Henüz hiçbir şey çözülmedi, bu yüzden her dönüş olur: bir sıranın yarım turu onun iki köşesini yer değiştirir. Köşe arka-sola gelince üstte hep beyaz gösterir; turuncu ve mavi yanları sol ve arka kenarla uyar.`,
  'floppy.corner.left': 'Ön-solda',
  'floppy.corner.left.text': 'Köşe ön-solda, sarısı yukarıda: `L2`.',
  'floppy.corner.back': 'Arka-sağda',
  'floppy.corner.back.text': 'Arka-sağda: `B2`.',
  'floppy.corner.across': 'Ön-sağda',
  'floppy.corner.across.text': 'Ön-sağda: `F2` onu ön-sola götürür, sonra `L2`.',

  'floppy.edges.title': '2. Arka ve sol kenar',
  'floppy.edges.text': `Hedef: arka ve sol kenar beyazı yukarıda, arka-sol köşe hâlâ yerinde.

Bir kenar yanından hiç ayrılmaz; yalnızca ters olabilir (sarısı yukarıda). Tek bir yarım tur onu çevirir ama köşeyi de kıpırdatır, bu yüzden üç tane kullan: \`L2 B2 L2\` arka kenarı, \`B2 L2 B2\` sol kenarı çevirir. Arka-sol köşe her seferinde geri gelir; sağ ve ön karışabilir, onlar sonra gelir.`,
  'floppy.edges.back': 'Arka kenar',
  'floppy.edges.back.text': 'Arka kenar sarı gösteriyor: `L2 B2 L2`.',
  'floppy.edges.left': 'Sol kenar',
  'floppy.edges.left.text': 'Sol kenar sarı gösteriyor: `B2 L2 B2`.',
  'floppy.edges.both': 'İkisi de',
  'floppy.edges.both.text': 'İkisi de sarı gösteriyor: biri ötekinin ardından, `L2 B2 L2 B2 L2 B2`.',

  'floppy.corner2.title': '3. Arka-sağ köşe',
  'floppy.corner2.text': `Hedef: kırmızı-mavi köşe de arka-sağda.

Şimdi ön-sağda ya da ön-solda. Ön-sağdan \`R2\` onu içeri alır; ön-soldan önce \`F2\` onu ön-sağa götürür, yani \`F2 R2\`. İkisi de arka-sol köşeye ya da arka ve sol kenara dokunmaz.`,
  'floppy.corner2.front': 'Ön-sağda',
  'floppy.corner2.front.text': 'Köşe ön-sağda, sarısı yukarıda: `R2`.',
  'floppy.corner2.left': 'Ön-solda',
  'floppy.corner2.left.text': 'Ön-solda, beyazı yukarıda: `F2 R2`.',

  'floppy.right.title': '4. Sağ kenar',
  'floppy.right.text': `Hedef: sağ kenar da beyazı yukarıda.

Sarı gösteriyorsa \`R2 F2 R2 F2 R2\` onu çevirir ve bütün arka sırayı korur. Yalnızca ön sıra değişir.`,
  'floppy.right.flip': 'Sağ kenar ters',
  'floppy.right.flip.text': 'Sağ kenar sarı gösteriyor: `R2 F2 R2 F2 R2`.',

  'floppy.front.title': '5. Ön sıra',
  'floppy.front.text': `Hedef: bulmaca çözülmüş.

Yalnızca ön sıra kaldı: kenarı ve iki köşesi. Birlikte doğru olurlar: ya zaten doğrudurlar ya da \`F2\` üçünü birden düzeltir (kenar ters döner, iki köşe yer değiştirip yerine oturur).`,
  'floppy.front.flip': 'Ön sıra',
  'floppy.front.flip.text': 'Ön kenar sarı gösteriyor ve ön köşeler yer değiştirmiş: `F2`.',

  // ---------- FTO ----------
  'fto.method': 'Başlangıç yöntemi: köşeler, kenarlar, sonra komütatörlerle merkezler',
  'fto.intro.title': "FTO'nun parçaları",
  'fto.intro.text': `FTO'nun (Face-Turning Octahedron, yüzleri dönen oktahedron) sekiz üçgen yüzü vardır; her yüz üçte bir tur döner.

- Köşeler (6): sivri uçlar, her biri dört renkli.
- Kenarlar (12): iki renkli, iki yüzün arasında.
- Merkezler (24): tek renkli küçük üçgenler, her yüzde üç tane.

Plan: köşeleri düz yüz dönüşleriyle düzelt, sonra kenarları üçer üçer döndür, sonra merkezleri üçer üçer. Her döngü geri kalan her şeyi olduğu gibi bırakır, böylece biten bitmiş kalır.`,
  'fto.intro.corners': 'Köşeler',
  'fto.intro.edges': 'Kenarlar',
  'fto.intro.centres': 'Merkezler',
  'fto.notation.title': 'Hamleler nasıl yazılır',
  'fto.notation.text': `FTO'yu beyaz yüz üstte ve kırmızı yüz önde olacak şekilde tut. \`U\` üst yüz, \`F\` ön; \`BR\` ve \`BL\` arkada sağdaki ve soldaki üst yüzler; \`R\`, \`L\` ve \`B\` sağdaki, soldaki ve arkadaki alt yüzler, \`D\` en alttaki. Bir harf o yüzü, ona bakınca saat yönünde üçte bir tur çevirir; ' öbür yöne.

Her hamlenin oynatılışını görmek için aşağıdan ona bas.`,
  'move.fto.U': '`U`: üst yüz üçte bir tur, yukarıdan bakınca saat yönünde.',
  'move.fto.Ui': "`U'`: üst yüz öbür yöne.",
  'move.fto.F': '`F`: ön yüz, ona baktığın gibi saat yönünde.',
  'move.fto.R': '`R`: sağdaki alt yüz.',
  'move.fto.BR': '`BR`: arka-sağdaki üst yüz.',

  'fto.corners.title': '1. Köşeler',
  'fto.corners.text': `Hedef: altı köşenin hepsi yerinde ve doğru yönde. Kenarlar ve merkezler henüz önemli değil.

Bir yüz dönüşü o yüzün üç köşesini döndürür, bu yüzden çoğu köşe bir ya da iki dönüşle yerine gider: köşeyi yerinin yanına getir ve içeri çevir. Yerinde ama dönük bir köşe, başka bir köşeyle birlikte düzeltilir.`,
  'fto.corners.turn': 'Üst dönük',
  'fto.corners.turn.text': 'Üç üst köşe dönüyor: `U`.',
  'fto.corners.cycle': 'Üç köşe',
  'fto.corners.cycle.text': "İki üst köşe ve bir alt köşe dönüyor: `U F' U'`.",
  'fto.corners.twist': 'İkisi dönük',
  'fto.corners.twist.text': "İki üst köşe yerinde ama dönük: `R U R' F' U'`.",

  'fto.edges.title': '2. Kenarlar',
  'fto.edges.text': `Hedef: köşeler ve on iki kenarın hepsi yerinde.

\`F U F U' F' U'\` üç kenarı döndürür ve her köşeyi olduğu yerde bırakır. Onu tekrar tekrar kullan: her seferinde bir kenarı yerine koy. Başka yerdeki kenarlara ulaşmak için bir yüzü çevirip kenarları hamlenin işlediği yere getir, hamleyi yap ve yüzü geri çevir.`,
  'fto.edges.right': 'Üç kenar',
  'fto.edges.right.text': "Ön-üstün yakınındaki üç kenar dönüyor: `F U F U' F' U'`.",
  'fto.edges.left': 'Öbür yöne',
  'fto.edges.left.text': "Aynı üç kenar öbür yöne: `U F U F' U' F'`.",

  'fto.centres.title': '3. Merkezler',
  'fto.centres.text': `Hedef: bulmaca çözülmüş.

Merkezler bir komütatörle taşınır: önce kısa bir hamle dizisi bir merkezi başka bir yüz dönüşünün alabileceği yere getirir, sonra o dönüş yapılır, sonra dizi geri alınır, en son dönüş geri alınır. Bütün köşeler ve kenarlar yerine döner; yalnızca üç merkez yer değiştirir.

\`U F R F' U' L U F R' F' U' L'\` böyle kurulmuştur: (\`U F R F' U'\`) \`L\` (\`U F R' F' U'\`) \`L'\`.`,
  'fto.centres.right': 'Üç merkez',
  'fto.centres.right.text': "Üç merkez dönüyor: `U F R F' U' L U F R' F' U' L'`.",
  'fto.centres.left': 'Öbür yöne',
  'fto.centres.left.text': "Aynı üç merkez öbür yöne: `L U F R F' U' L' U F R' F' U'`.",

  // ---------- Megaminx ----------
  'megaminx.method': 'Başlangıç yöntemi: 3x3 gibi katman katman',
  'megaminx.intro.title': "Megaminx'in parçaları",
  'megaminx.intro.text': `Megaminx bir on iki yüzlüdür: her biri bir renk olan on iki beşgen yüz. 3x3 gibi katman katman çözülür, yalnızca parçası daha çoktur.

- Merkezler (12): yerlerinden hiç ayrılmazlar; her yüzün rengini söylerler.
- Kenarlar (30): iki renkli.
- Köşeler (20): üç renkli.

Gri yüz altta başlayıp üstteki beyaz yüze doğru çıkıyoruz: gri yıldız, gri köşeler, aradaki katmanlar, sonra beyaz yüz, 3x3'ten tanıyor olabileceğin dört adımda.`,
  'megaminx.intro.centres': 'Merkezler',
  'megaminx.intro.edges': 'Kenarlar',
  'megaminx.intro.corners': 'Köşeler',
  'megaminx.notation.title': 'Hamleler nasıl yazılır',
  'megaminx.notation.text': `Onu beyaz üstte ve yeşil önde olacak şekilde tut. \`U\` üst yüz, \`F\` ön; \`R\` (kırmızı) ve \`L\` (mor) önün yanındaki üst yüzler, \`BR\` ve \`BL\` arkadaki üst yüzler. Onların altında \`DR\` (turuncu) ve \`DL\` (açık mavi), önün alt köşelerinin altında durur; \`D\` en alttaki.

- Bir harf yüzü, ona bakınca saat yönünde beşte bir tur çevirir.
- ' öbür yöne çevirir; 2 beşte iki tur çevirir: \`U2\`, \`U2'\` ise öbür yöne beşte iki tur.

Her hamlenin oynatılışını görmek için aşağıdan ona bas.`,
  'move.megaminx.U': '`U`: üst yüz beşte bir tur, yukarıdan bakınca saat yönünde.',
  'move.megaminx.Ui': "`U'`: üst yüz öbür yöne beşte bir tur.",
  'move.megaminx.U2': '`U2`: üst yüz beşte iki tur.',
  'move.megaminx.R': '`R`: önün sağ üstündeki kırmızı yüz, ona bakınca saat yönünde.',
  'move.megaminx.F': '`F`: ön yüz.',
  'move.megaminx.DR': '`DR`: önün sağ altındaki turuncu yüz.',

  'megaminx.star.title': '1. Gri yıldız',
  'megaminx.star.text': `Hedef: alttaki gri merkezin çevresinde beş gri kenar, her birinin öbür rengi yanındaki merkezle aynı. Alttan bakınca bir yıldızdır.

Bir gri kenar bul; öbür rengi hangi yüze ait olduğunu söyler. Onu o yüze getir ve yüzü çevirerek kenarı aşağı indir, grisi alta bakacak şekilde. Durumlar gri-turuncu kenarı gösterir.`,
  'megaminx.star.side': 'Turuncu yüzde',
  'megaminx.star.side.text': "Kenar turuncu yüzde, sol üstünde, önün yanında; turuncusu hâlâ turuncu yüzde: `DR2'` onu aşağı çevirir.",
  'megaminx.star.between': 'Önle sağın arasında',
  'megaminx.star.between.text': "Önle kırmızı yüzün arasında, grisi öne bakıyor: `F` onu turuncu yüze getirir, sonra `DR2'`.",
  'megaminx.star.top': 'Üstte',
  'megaminx.star.top.text': "Üst önde, turuncusu yukarıda: `F2` onu turuncu yüze indirir, sonra `DR2'`.",

  'megaminx.corners.title': '2. Gri köşeler',
  'megaminx.corners.text': `Hedef: bütün gri yüz ve çevresinde, her alt yüzde doğru renkte bir sıra.

Bir gri köşe, öbür iki renginin yüzlerinin arasına aittir. Onu yerinin hemen üstündeki köşeye (burada ön yüzün en alt köşesi) getir ve grisinin nereye baktığına göre durumu kullan. Bunlar 3x3'ün köşe hamleleridir; yanların yerini alt yüzler alır.`,
  'megaminx.corners.right': 'Gri sağda',
  'megaminx.corners.right.text': "Köşe tam yerinin üstünde, grisi sağdaki turuncu yüze bakıyor: `DR F DR'`.",
  'megaminx.corners.left': 'Gri solda',
  'megaminx.corners.left.text': "Grisi soldaki açık mavi yüze bakıyor: `DL' F' DL`.",
  'megaminx.corners.front': 'Gri önde',
  'megaminx.corners.front.text': "Grisi sana bakıyor: `DR F2 DR' F' DR F DR'`.",
  'megaminx.corners.twisted': 'Yerinde, dönük',
  'megaminx.corners.twisted.text': "Yerinde ama dönük: `DR F2 DR' F2' DR F DR'`.",

  'megaminx.layers.title': '3. Üste kadar katmanlar',
  'megaminx.layers.text': `Hedef: beyaz yüz dışında her şey.

3x3'ün ilk katmanlarındaki gibi yüz yüz yukarı çık: her yuva için önce köşesi, sonra kenarı. Bir köşe üstten üç hamleyle girer; iki yüz arasındaki bir kenar ise 3x3'ün orta katman hamleleriyle. Durumlar beyaz yüzün altındaki son yuvayı (ön-sağ) gösterir: yeşil-kırmızı-turuncu köşe ve yeşil-kırmızı kenar. Başka bir yuva için bulmacayı o yuva önde olacak şekilde tut.`,
  'megaminx.layers.cornerRight': 'Köşe, sağdan',
  'megaminx.layers.cornerRight.text': "Köşe üstte, yuvasının üstünde; alt yüzünün rengi (turuncu) sağa bakıyor: `R U R'`.",
  'megaminx.layers.cornerFront': 'Köşe, önden',
  'megaminx.layers.cornerFront.text': "Üstte, yuvasının üstünde, turuncusu öne bakıyor: `F' U' F`.",
  'megaminx.layers.edgeRight': 'Kenar sağa',
  'megaminx.layers.edgeRight.text': "Yeşil-kırmızı kenar üstte, yeşili önle tutuyor, kırmızısı sağa gidiyor: `U R U' R' U' F' U F`.",
  'megaminx.layers.edgeLeft': 'Kenar sola',
  'megaminx.layers.edgeLeft.text': "Soldaki yuva için (yeşil-mor): `U' L' U L U F U' F'`.",

  'megaminx.eo.title': '4. Beyaz kenarlar yukarı',
  'megaminx.eo.text': `Hedef: üstte beş beyaz kenarın hepsi beyazı yukarı gösteriyor (beyaz bir yıldız), sıraları fark etmez.

Çift çift yanlış olurlar. Yanlış iki kenarı bul ve durumdaki gibi tut: yan yana ya da ayrı. Dördü yanlışsa bir durumu yap ve yeniden bak.`,
  'megaminx.eo.next': 'Yan yana iki tane',
  'megaminx.eo.next.text': "Ön ve sağ kenar üstte beyaz göstermiyor: `F U R U' R' F'`.",
  'megaminx.eo.apart': 'Ayrı iki tane',
  'megaminx.eo.apart.text': "Ön kenar ve arka-sağdaki yanlış: `F R U R' U' F'`.",

  'megaminx.ep.title': '5. Beyaz kenarlar yerine',
  'megaminx.ep.text': `Hedef: her kenarı altındaki yüzle tutan beyaz yıldız.

Komşu iki kenar tutana kadar \`U\` çevir. Onları sağda ve arka-sağda tut; öbür üçü bir yöne ya da öbürüne döner.`,
  'megaminx.ep.right': 'Üçü dönüyor',
  'megaminx.ep.right.text': "Ön kenar sol yüzün rengini (mor) gösteriyor: `R U R' U R U2' R' U`.",
  'megaminx.ep.left': 'Öbür yöne',
  'megaminx.ep.left.text': "Ön kenar arka-solun rengini (sarı) gösteriyor: `U' R U2 R' U' R U' R'`.",

  'megaminx.cp.title': '6. Beyaz köşeler yerine',
  'megaminx.cp.text': `Hedef: her üst köşe kendi yerinde, doğru üç yüzün arasında (hâlâ dönük olabilir).

Zaten yerinde olan köşeleri bul. Doğru iki tanesini ön-sağda tut, öbür üçü döner; durumu dönüş yönüne göre seç.`,
  'megaminx.cp.right': 'Doğrular önde',
  'megaminx.cp.right.text': "Ön-sağdaki iki köşe yerinde; sol ve arkadakiler dönüyor: `L' U2 R U2' L U2 R' U2'`.",
  'megaminx.cp.left': 'Doğrular solda',
  'megaminx.cp.left.text': "Soldaki iki köşe yerinde; sağ ve arka-sağdakiler dönüyor: `R U2' L' U2 R' U2' L U2`.",

  'megaminx.co.title': '7. Beyaz köşeleri döndür',
  'megaminx.co.text': `Hedef: bulmaca çözülmüş.

3x3'teki gibi: dönük bir köşeyi ön-sağda tut ve beyazı üste gelene kadar \`R' DR' R DR\` tekrarla. Bunu yaparken bulmaca karışık görünür; endişelenme. Sonra sıradaki dönük köşeyi ön-sağa getirmek için yalnızca \`U\` çevir ve yine tekrarla. Sonunda \`U\` ile üstü geri çevir.`,
  'megaminx.co.two': 'İkisi dönük',
  'megaminx.co.two.text': "Ön-sağdaki köşe ve arkasındaki: `(R' DR' R DR)x2 U (R' DR' R DR)x4 U'`.",
  'megaminx.co.three': 'Üçü dönük',
  'megaminx.co.three.text': "Art arda üç köşe, her biri iki kez: `(R' DR' R DR)x2 U (R' DR' R DR)x2 U (R' DR' R DR)x2 U2'`.",

  // ---------- Kilominx ----------
  'gigaminx.method': "Üçer üçer: önce tek renkli parçalar, sonra kenarlar, sonra köşeler",
  'gigaminx.intro.title': "Gigaminx'in parçaları",
  'gigaminx.intro.text': "Gigaminx, her yüzünün altında bir katman daha olan bir Megaminx'tir: 242 parça. Her yüzde merkezin çevresinde aynı renkten on parça daha vardır; her kenar üç parçadır, bir orta parça ve iki kanat; köşeler Megaminx'teki gibidir. Bu derste parçalar üçer üçer yerine konur: önce tek renkli parçalar, sonra kenarlar, sonra köşeler.",
  'gigaminx.intro.centres': "Tek renkli parçalar",
  'gigaminx.intro.edges': "Kenar parçaları",
  'gigaminx.intro.corners': 'Köşeler',
  'gigaminx.notation.title': 'Hamleler nasıl yazılır',
  'gigaminx.notation.text': "Megaminx'in harfleri: `U` üst, `F` ön, `R` ve `L` önün yanındaki üst yüzler, `DR` ve `DL` onların altındakiler. Harf tek başına yalnızca yüzü çevirir; `Uw` gibi w ile yazılınca yüzün altındaki katman da birlikte döner. Bir hamle beşte bir turdur, o yüze bakarken saat yönünde; ' ters yöne; 2 beşte iki tur.",
  'move.gigaminx.U': "`U`: yalnızca üst yüz, yukarıdan bakarken saat yönünde beşte bir tur.",
  'move.gigaminx.Uw': "`Uw`: üst yüz, altındaki katmanla birlikte.",
  'move.gigaminx.Uwi': "`Uw'`: aynı iki katman ters yöne.",
  'move.gigaminx.DRw': "`DRw`: önün sağ altındaki turuncu yüz, altındaki katmanla birlikte.",
  'gigaminx.centres.title': "1. Tek renkli parçalar",
  'gigaminx.centres.text': "Hedef: her yüzde merkez ve çevresindeki on parça aynı renkte. Aynı renkli parçalar birbirinden ayırt edilemez, bu yüzden her biri kendi yüzünün herhangi bir yerinde durabilir. Henüz başka hiçbir şeyin korunması gerekmez.",
  'gigaminx.centres.cross': "Merkezin yanındaki parçalar",
  'gigaminx.centres.cross.text': "`F Uw F' Uw'` merkeze yaslanan parçalardan üçünün yerini değiştirir. Başka parçaları da oynatır; onlar daha sonra düzelir.",
  'gigaminx.centres.points': "Aradaki parçalar",
  'gigaminx.centres.points.text': "`F DRw F' Uw F DRw' F' Uw'` aradaki parçalardan üçünün yerini değiştirir, merkezin yanındakilere dokunmaz.",
  'gigaminx.edges.title': "2. Kenarlar",
  'gigaminx.edges.text': "Hedef: her kenar tam: orta parçası ve iki kanadı doğru yerde ve doğru yöne bakıyor. Tek renkli parçalar olduğu gibi kalır.",
  'gigaminx.edges.middle': "Orta parçalar",
  'gigaminx.edges.middle.text': "`F U F' U'` üç kenarın orta parçasının yerini değiştirir. Yalnızca yüzler döndüğü için tek renkli parçalar yüzlerinden ayrılmaz. Kanatlar ve köşeler de oynar; onlar daha sonra düzelir.",
  'gigaminx.edges.wing': "Kanatlar",
  'gigaminx.edges.wing.text': "`F DR F' Uw F DR' F' Uw'` üç kanadın yerini değiştirir, orta parçalara dokunmaz.",
  'gigaminx.corners.title': "3. Köşeler",
  'gigaminx.corners.text': "Hedef: bulmacanın tamamı. Geriye yalnızca köşeler kalır; üçer üçer, başka hiçbir parça oynamadan yer değiştirirler.",
  'gigaminx.corners.three': "Üç köşe",
  'gigaminx.corners.three.text': "`F DR F' U F DR' F' U'` üç köşenin yerini değiştirir; başka hiçbir parça oynamaz.",

  'kilominx.method': 'Başlangıç yöntemi: 2x2 gibi katman katman köşeler',
  'kilominx.intro.title': "Kilominx'in parçaları",
  'kilominx.intro.text': `Kilominx, yalnızca köşeleri olan bir Megaminx'tir: üç renkli yirmi parça. Merkez yoktur, bu yüzden her rengin nereye gideceğini köşelerin kendisi söyler.

Gri yüz altta başlıyoruz, üstündeki katmanları dolduruyoruz, sonra beyaz köşeleri yerine koyup döndürüyoruz; 2x2'deki ya da Megaminx'teki gibi.`,
  'kilominx.intro.first': 'Gri yüz',
  'kilominx.intro.lower': 'Alt katmanlar',
  'kilominx.intro.top': 'Beyaz yüz',
  'kilominx.notation.title': 'Hamleler nasıl yazılır',
  'kilominx.notation.text': `Megaminx'teki harflerin aynısı: \`U\` üst, \`F\` ön, \`R\` ve \`L\` önün yanındaki üst yüzler, \`DR\` ve \`DL\` onların altında, \`D\` en alttaki. Bir harf yüzü saat yönünde beşte bir tur çevirir; ' öbür yöne; 2 beşte iki tur.

Her hamlenin oynatılışını görmek için aşağıdan ona bas.`,
  'move.kilominx.U': '`U`: üst yüz beşte bir tur, yukarıdan bakınca saat yönünde.',
  'move.kilominx.Ui': "`U'`: üst yüz öbür yöne.",
  'move.kilominx.U2': '`U2`: beşte iki tur.',
  'move.kilominx.R': '`R`: kırmızı yüz.',
  'move.kilominx.DR': '`DR`: önün sağ altındaki turuncu yüz.',
  'kilominx.first.title': '1. Gri yüz',
  'kilominx.first.text': `Hedef: beş gri köşe altta ve yan renkleri birbiriyle uyumlu.

İlk gri köşeyi herhangi bir yere koy; hangi rengin nereye gideceğini o belirler. Sonra sıradaki her köşeyi yerinin hemen üstündeki köşeye getir ve grisinin nereye baktığına göre bir durum kullan.`,
  'kilominx.layers.title': '2. Üste kadar katmanlar',
  'kilominx.layers.text': `Hedef: beyazlar dışında bütün köşeler.

Katmanları birer birer doldur, her köşeyi üstten, 2x2'deki gibi. Durumlar beyaz yüzün altındaki son köşeyi, yeşil-kırmızı-turuncuyu gösterir (ön-sağ).`,
  'kilominx.cp.title': '3. Beyaz köşeler yerine',
  'kilominx.cp.text': `Hedef: her beyaz köşe kendi yerinde (hâlâ dönük olabilir).

Zaten yerinde olan komşu iki köşe bul, onları ön-sağda tut ve öbür üçünü döndür.`,
  'kilominx.co.title': '4. Beyaz köşeleri döndür',
  'kilominx.co.text': `Hedef: bulmaca çözülmüş.

Dönük bir köşeyi ön-sağda tut ve beyazı üste gelene kadar \`R' DR' R DR\` tekrarla; sıradakini oraya getirmek için yalnızca \`U\` çevir. Sonunda \`U\` ile üstü geri çevir.`,

  // ---------- Square-1 ----------
  'square1.method': 'Başlangıç yöntemi: önce küp şekli, sonra renkler, köşeler, kenarlar ve parite',
  'square1.intro.title': "Square-1'in parçaları",
  'square1.intro.text': `Square-1'in bir üst ve bir alt katmanı, bir de ince bir ortası vardır. Katmanları dilimlere kesilmiştir, bu yüzden çevirdikçe şekli değişir.

- Köşeler (8): geniş dilimler (60°).
- Kenarlar (8): dar dilimler (30°).
- Orta: iki yarım.

Plan: önce küp şeklini geri getir (şekil her renkten önce gelir), sonra beyaz parçalar üste ve sarılar alta, sonra köşeler, kenarlar ve iki kenar kalırsa son bir düzeltme (parite).`,
  'square1.intro.corners': 'Köşeler',
  'square1.intro.edges': 'Kenarlar',
  'square1.intro.middle': 'Orta',
  'square1.notation.title': 'Hamleler nasıl yazılır',
  'square1.notation.text': `\`(1,0)\` üst katmanı 30°'lik bir adım (dar bir kenarın genişliği kadar) çevirir, yukarıdan bakınca saat yönünde. \`(0,1)\` altı bir adım çevirir, alttan bakınca saat yönünde. Eksi işareti öbür yöne çevirir ve ikisi aynı anda dönebilir: \`(3,0)\` üstün çeyrek turudur.

\`/\` bulmacanın sağ yarısını ters çevirir (180°). Yalnızca hiçbir parça kesiğin üstünden geçmiyorken işler, bu yüzden çoğu zaman önce katmanları çevirmek gerekir.

Her hamlenin oynatılışını görmek için aşağıdan ona bas.`,
  'move.square1.u1': '`(1,0)`: üst katman bir adım (30°), yukarıdan bakınca saat yönünde.',
  'move.square1.d1': '`(0,1)`: alt katman bir adım, alttan bakınca saat yönünde.',
  'move.square1.u3': '`(3,0)`: üst çeyrek tur (üç adım).',
  'move.square1.slash': '`/`: sağ yarı ters döner; sağdaki üst ve alt parçalar katman değiştirir.',
  'move.square1.ud': '`(-1,0)`: üst bir adım öbür yöne.',

  'square1.known.title': '1. Bilinen bir şekle',
  'square1.known.text': `Hedef: küpe giden yolunu bildiğin bir şekil. Renkler henüz önemli değil, yalnızca şekil.

Her katmanı köşelerine (geniş parçalar) ve kenarlarına (dar parçalar) göre adlandır:
- Altı köşe: yıldız. Öbür katmanda o zaman iki köşe ve sekiz kenar olur.
- Dört köşe: kare (çepeçevre köşe, kenar, köşe, kenar …), uçurtma, fıçı (iki köşe çifti), deniz tarağı (dört köşe yan yana), kalkan, mantar, yumruk ve pati.
- Beş köşe: iki kenarı yan yana (çift) ya da ayrı (dik, paralel).

İki şekil bilinir: alt katmanda yıldız (sonraki adım) ya da iki katmanın da aynı şekilde olması: kare, uçurtma, fıçı ya da deniz tarağı (ondan sonraki adım). Bunlardan biri varsa devam et.

Yoksa köşeleri alta topla. \`/\` iki katmanın sağ yarılarını yer değiştirir. Bir yarı altı adım genişliğindedir: üç köşe, ya da iki köşe ve iki kenar, ya da bir köşe ve dört kenar, ya da altı kenar. Üstü, sağ yarısında alttaki sağ yarıdan daha çok köşe olacak şekilde çevir, sonra \`/\`: alt katman köşe kazanır. Altta altı köşe olana dek tekrarla. Durumlar üç tipik başlangıç gösterir.`,
  'square1.known.three': 'Üstte üç köşe yan yana',
  'square1.known.three.text': 'Altta beş köşe (iki kenarı yan yana), üstte üç köşe yan yana. Üstü, üç köşe sağ yarısını dolduracak şekilde, altı da iki kenarı sağ yarısına gelecek şekilde çevir, sonra slash: `(-4,0) /`. Yıldız altta.',
  'square1.known.four': 'Dörde dört',
  'square1.known.four.text': 'Üstte kalkan, altta yumruk. İlk `/` onları yalnızca yeniden dizer, öyle ki üç üst köşe yan yana gelir (pati). Sonra bu üçü üstün sağ yarısında, altın sağ yarısında ise tek bir köşe varken ikinci `/` onları aşağı yollar: `(4,-2) / (-4,-2) /`.',
  'square1.known.starUp': 'Yıldız üstte',
  'square1.known.starUp.text': 'Altı köşe üstte. `/` üçünü aşağı indirir, iki katman yarım tur döner ve `/` öbür üçünü getirir: `/ (6,6) /`. (Gerçek bulmacada onu ters de çevirebilirsin.)',

  'square1.star.title': '2. Yıldızdan küpe',
  'square1.star.text': `Hedef: küp şekli: iki katman kare, orta yeniden dikdörtgen.

Alt katman yıldız; üstte iki köşe ve sekiz kenar var. İki üst köşe arasındaki kısa yoldaki kenarları say: 0, 1, 2, 3 ya da 4. Her sayının kendi dizisi var. Üstü köşeleri 3D'deki gibi duracak şekilde, altı da \`/\` yapılabilecek şekilde çevir ve diziyi oyna. Sonunda orta eğik kalırsa sonraki adımın son durumu onu düzeltir.`,
  'square1.star.e0': 'Köşeler yan yana',
  'square1.star.e0.text': 'İki üst köşe arasında kenar yok. Önde yan yana dururlar, kesiğin iki yanında birer tane: `/ (2,4) / (1,2) / (3,3) /`.',
  'square1.star.e1': 'Arada bir kenar',
  'square1.star.e1.text': 'Aralarında bir kenar var. İki köşe de sağ yarıda, aradaki kenar sağda: `/ (-2,2) / (3,4) / (-4,3) / (5,4) / (-6,3) /`.',
  'square1.star.e2': 'Arada iki kenar',
  'square1.star.e2.text': 'Aralarında iki kenar var, arkada; kesik bu iki kenarın arasından geçer: `/ (4,2) / (1,-4) / (3,0) /`.',
  'square1.star.e3': 'Arada üç kenar',
  'square1.star.e3.text': 'Aralarında üç kenar var, sağdan arkaya doğru; ikinci köşe kesiğin hemen ötesinde durur: `/ (4,0) / (-5,-4) / (-2,3) / (5,4) / (-6,3) /`.',
  'square1.star.e4': 'Dörde dört',
  'square1.star.e4.text': 'Her yanda dört kenar: iki köşe karşı karşıya, biri sağda biri solda: `/ (-2,-2) / (0,1) / (-3,-3) /`.',

  'square1.twins.title': '3. İkiz katmanlardan küpe',
  'square1.twins.text': `Hedef: küp şekli, önceki adımdaki gibi.

İki katman aynı şekildeyse doğru yerde bir \`/\` ikisini de kareye bir şekil yaklaştırır: deniz tarakları fıçı, fıçılar uçurtma, uçurtmalar kare olur. İki katmanı kesik ikisini de aynı biçimde kesecek şekilde çevir (3D'deki gibi), sonra \`/\`. İki katman kare ama orta eğikse son durum onu düzeltir.`,
  'square1.twins.kite': 'İki uçurtma',
  'square1.twins.kite.text': 'İki katman da uçurtma. Onları hizala ve slash: `(1,0) /`.',
  'square1.twins.barrel': 'İki fıçı',
  'square1.twins.barrel.text': '`/` iki uçurtma yapar, `(-3,-3)` onları hizalar, `/` iki kare yapar: `/ (-3,-3) /`.',
  'square1.twins.scallop': 'İki deniz tarağı',
  'square1.twins.scallop.text': 'Deniz tarağı, fıçı, uçurtma, kare: her biri için bir `/`: `/ (-2,-1) / (-3,-3) /`.',
  'square1.twins.middle': 'Orta eğik',
  'square1.twins.middle.text': 'Üst ve alt kare ama orta değil: `/ (6,0) / (6,0) /`.',

  'square1.split.title': '4.Beyaz üstte, sarı altta',
  'square1.split.text': `Hedef: sekiz beyaz parçanın hepsi üst katmanda, sarıların hepsi alt katmanda; bulmaca hâlâ küp şeklinde.

Katmanları, sağ yarı alttaki beyaz parçaları ve üstteki sarı parçaları aynı şekilde tutacak gibi çevir; sonra \`/\` onları yer değiştirir. Durumlar böyle iki değiş tokuşu gösterir.`,
  'square1.split.corner': 'Bir köşe ve bir kenar',
  'square1.split.corner.text': 'Bir beyaz köşe ve bir beyaz kenar altta: `/ (0,-3) / (0,-1)`.',
  'square1.split.edges': 'İki kenar',
  'square1.split.edges.text': 'İki beyaz kenar altta, iki sarı kenar üstte: `/ (1,1) / (0,-1)`.',

  'square1.corners.title': '5.Köşeler',
  'square1.corners.text': `Hedef: iki katmanda da bütün köşeler yerinde (kenarlar hâlâ yanlış olabilir).

En az bir köşe tutana kadar bir katmanı çevir. Sonra o katmanın üç köşesi tek bir hamleyle döner; alt ve üst için birer sürümü var. Bu hamle o katmanın bazı kenarlarını da oynatır; sıra onlarda.`,
  'square1.corners.down': 'Alt köşeler',
  'square1.corners.down.text': 'Üç alt köşe dönüyor (ön-sol doğru): `/ (3,-3) / (0,3) / (-3,0) / (3,0) / (-3,0) /`.',
  'square1.corners.up': 'Üst köşeler',
  'square1.corners.up.text': 'Üç üst köşe dönüyor (arka-sol doğru): `/ (-3,3) / (3,0) / (0,-3) / (0,3) / (0,-3) /`.',

  'square1.edges.title': '6.Kenarlar',
  'square1.edges.text': `Hedef: bulmaca çözülmüş.

Köşeler bitince kenarlar çift çift yer değiştirir: bu hamle üstün ön ve sağ kenarlarını, altta da aynı ikisini yer değiştirir. Önce ve sonra katmanları çevirerek her kenar tutana kadar kullan. Bir katmanın yalnızca iki kenarı yer değiştirmiş kaldıysa bu paritedir: sonraki adım.`,
  'square1.edges.swap': 'İki çift',
  'square1.edges.swap.text': 'Üst-ön ile üst-sağ yer değiştirmiş, altta da aynısı: `(0,-2) / (0,3) / (-1,-1) / (1,-2) / (0,2)`.',

  'square1.parity.title': '7.Parite',
  'square1.parity.text': `Hedef: bulmaca çözülmüş.

Bazen bir katmanın yalnızca iki kenarı yer değiştirmiştir. Hiçbir kısa hamle bunu tek başına yapamaz: bu, Square-1'in paritesidir. İki kenarı üstün önünde ve arkasında tut ve aşağıdaki uzun hamleyi yavaşça yap; sonunda geri kalan her şey yerine döner.`,
  'square1.parity.two': 'İki kenar yer değiştirmiş',
  'square1.parity.two.text': 'Üstteki ön ve arka kenar yer değiştirmiş: `/ (-3,-3) / (-1,0) / (2,2) / (-2,0) / (-2,-2) / (1,0) / (3,3) / (2,0) / (-3,-3) / (-3,0) / (1,1) / (3,0) / (-1,-1) / (4,3)`.',
  'square2.method': "Her şey için tek bir takas: orta, parça parça alt katman, sonra üçer üçer üst katman",
  'square2.intro.title': "Square-2'nin parçaları",
  'square2.intro.text': "Square-2, köşeleri ikiye kesilmiş bir Square-1'dir: her katman aynı genişlikte (30°) on iki dilimden oluşur; bu yüzden `/` hiçbir zaman engellenmez. Şekil yine de yol boyunca bozulur; her parça yerine gelince kendiliğinden düzelir.\n\n- Köşe yarıları (16): ikisi bir köşe eder.\n- Kenarlar (8): köşelerin arasında.\n- Orta: iki yarım.\n\nPlan: önce orta, sonra parça parça sarı katman, sonra üçer üçer beyaz katman.",
  'square2.intro.corners': "Köşe yarıları",
  'square2.intro.edges': 'Kenarlar',
  'square2.intro.middle': 'Orta',
  'square2.notation.title': 'Hamleler nasıl yazılır',
  'square2.notation.text': "Square-1'deki gibi: `(1,0)` üst katmanı 30°'lik bir adım (bir dilim) çevirir, yukarıdan bakınca saat yönünde; `(0,1)` altı bir adım çevirir, alttan bakınca saat yönünde. Eksi işareti öbür yöne çevirir ve ikisi aynı anda dönebilir.\n\n`/` bulmacanın sağ yarısını ters çevirir (180°). Kesik, öndeki kenarın hemen sağından geçer ve bu bulmacada hiçbir parça kesiğin üstünde kalmaz.\n\nHer hamlenin oynatılışını görmek için aşağıdan ona bas.",
  'move.square2.u1': '`(1,0)`: üst katman bir adım (30°), yukarıdan bakınca saat yönünde.',
  'move.square2.d1': '`(0,1)`: alt katman bir adım, alttan bakınca saat yönünde.',
  'move.square2.slash': '`/`: sağ yarı ters döner; sağdaki üst ve alt parçalar katman değiştirir.',
  'move.square2.ud': '`(-1,0)`: üst bir adım öbür yöne.',
  'square2.middle.title': "1. Orta",
  'square2.middle.text': "Hedef: orta katman tek parça gibi: önünde tek renk. Sol yarısı hiç oynamaz. Sağ yarı ters dönmüşse ortanın önünde iki renk görünür; tek bir `/` bunu düzeltir. Sağ yarıdaki parçalar da katman değiştirir; bunun henüz önemi yok.",
  'square2.middle.over': "Sağ yarı ters",
  'square2.middle.over.text': "`/` onu geri çevirir.",
  'square2.bottom.title': "2. Sarı katman",
  'square2.bottom.text': "Hedef: sarı katmanın tamamı, her parça kendi yerinde; orta olduğu gibi kalır. Parçalar birer birer yerleşir. Altı, doldurulacak yer önde ortaya (ön kenarın yerine) gelecek şekilde, üstü de oraya ait parça arkada ortaya gelecek şekilde çevir. Aşağıdaki dizi ikisinin yerini değiştirir; sonra altı geri çevir. Altta yanlış yerde duran sarı bir parça da aynı yolla yukarı çıkar: onun yerine üstten herhangi bir parça koy.",
  'square2.bottom.in': "Üst arkadan alt öne",
  'square2.bottom.in.text': "`/ (-1,0) / (-1,0) / (1,1) / (0,-1) / (1,0) /`: üstün arkasındaki parça ile altın önündeki parça yer değiştirir. Üstün önündeki iki parça da yer değiştirir; başka hiçbir parça oynamaz.",
  'square2.parity.title': "3. Üstün sırası",
  'square2.parity.text': "Hedef: son adımın bitirebileceği bir üst katman. Son adım üç parçayı döndürür; böyle dönüşler kaç kez yapılırsa yapılsın yalnızca iki parçanın yeri değişmez. İki parçanın kalıp kalmayacağı ilk bakışta anlaşılmaz: son adıma geç, sonunda tam iki parça birbirinin yerinde kalırsa bu adıma dön. Üstün bir adımı, `(1,0)`, sırayı değiştirir: o zaman her beyaz parça bir yer kaymış olur ve üçer üçer hepsi yerine gelir.",
  'square2.parity.step': "Bir adım",
  'square2.parity.step.text': "`(1,0)`: burada üstün tamamı bir adım kaymış, bu yüzden tek adım yeter. İki parça yer değiştirmiş kaldığında aynı adımı at ve üçer üçer devam et.",
  'square2.top.title': "4. Beyaz katman",
  'square2.top.text': "Hedef: bulmacanın tamamı. `/ (-1,0) / (1,1) / (0,-1) /` üstte ön kenarın yeri ile hemen sağındaki yeri, bir de bunların altındaki iki yeri takas eder. Arada üstün bir adımıyla iki kez yapılınca alt eski hâline döner ve üstte üç parça döner: öndeki ile sağındaki iki parça. Üstü çevirip üç parçayı oraya getir, diziyi yap, üstü geri çevir.",
  'square2.top.round': "Öndeki parça iki yer sağa",
  'square2.top.round.text': "`/ (-1,0) / (1,1) / (0,-1) / (1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0)`: öndeki parça iki yer sağa gider; sağındaki iki parça birer yer sola kayar.",
  'square2.top.back': "Öndeki parça bir yer sağa",
  'square2.top.back.text': "`(1,0) / (-1,0) / (1,1) / (0,-1) / (-1,0) / (-1,0) / (1,1) / (0,-1) /`: öndeki parça ile sağındaki birer yer sağa kayar; üçüncüsü öne gelir.",

  // ---------- The twelve puzzles added with the Mini Pyraminx ----------
  'minipyraminx.method': "Dört uç, her biri tek hamle",
  'minipyraminx.intro.title': "Mini Pyraminx'in parçaları",
  'minipyraminx.intro.text': "Mini Pyraminx en küçük piramittir: her yüzde görünen tek bir orta parçanın çevresinde dört uç. Renkler Pyraminx'tekilerle aynı: yeşil önde, mavi sağda, kırmızı solda, sarı altta. Her uç kendi başına döner, bu yüzden bir dönüş başka bir ucu hiç oynatmaz. Aşağıdan bir parça çeşidi seç ve dönüşleri izle: o çeşit renkli kalır, gerisi gridir.",
  'minipyraminx.intro.tips': "Uçlar",
  'minipyraminx.intro.core': "Orta parça",
  'minipyraminx.notation.title': "Hamleler nasıl yazılır",
  'minipyraminx.notation.text': "Onu sarı yüz altta ve bir yüz sana bakacak şekilde tut. Her ucun küçük bir harfi vardır: `u` üst, `l` sol, `r` sağ, `b` arka. Bir harf o ucu üçte bir tur çevirir, uca bakınca saat yönünde; ' öbür yöne çevirir.\n\nHer hamlenin oynatılışını görmek için aşağıdan ona bas.",
  'move.minipyraminx.u': "`u`: üst uç, yukarıdan bakınca saat yönünde. Başka hiçbir şey kıpırdamaz.",
  'move.minipyraminx.ui': "`u'`: üst uç öbür yöne.",
  'move.minipyraminx.l': "`l`: sol uç, ona bakınca saat yönünde.",
  'move.minipyraminx.r': "`r`: sağ uç, ona bakınca saat yönünde.",
  'move.minipyraminx.b': "`b`: arka uç, arkadan ona bakınca saat yönünde.",
  'minipyraminx.tips.title': "1. Uçlar",
  'minipyraminx.tips.text': "Hedef: bulmacanın tamamı. Bir uç ya yerindedir ya da bir yana ya da öbür yana üçte bir tur kaymıştır; bu yüzden her uç en çok bir hamle ister ve sıranın önemi yoktur.",
  'minipyraminx.tips.one': "Üst uç",
  'minipyraminx.tips.one.text': "Yalnızca üst uç kaymış: `u` onu geri çevirir. Öbür yana kaymış olsaydı `u'` onu düzeltirdi.",
  'minipyraminx.tips.back': "Arka uç",
  'minipyraminx.tips.back.text': "Yalnızca arka uç kaymış, öbür yana: `b'`.",
  'minipyraminx.tips.all': "Dördü birden",
  'minipyraminx.tips.all.text': "Her uç kaymış: her biri için bir hamle, `u l' r b`.",
  'masterpyraminx.method': "Köşe parçaları ve uçlar, orta kenarlar, sonra kanatlar üçer üçer",
  'masterpyraminx.intro.title': "Master Pyraminx'in parçaları",
  'masterpyraminx.intro.text': "Master Pyraminx dört katmanlı bir Pyraminx'tir. Her köşede bir uç ve onun altında bir köşe parçası durur; her yüzün ortasında bir parça vardır; her kenar üç parçadır: iki kanadın arasında bir orta parça. Renkler: yeşil önde, mavi sağda, kırmızı solda, sarı altta. Aşağıdan bir parça çeşidi seç ve dönüşleri izle: o çeşit renkli kalır, gerisi gridir.",
  'masterpyraminx.intro.tips': "Uçlar",
  'masterpyraminx.intro.corners': "Köşe parçaları",
  'masterpyraminx.intro.centres': "Yüz ortaları",
  'masterpyraminx.intro.middles': "Orta kenarlar",
  'masterpyraminx.intro.wings': "Kanatlar",
  'masterpyraminx.notation.title': "Hamleler nasıl yazılır",
  'masterpyraminx.notation.text': "Köşelerin harfleri Pyraminx'tekilerdir: `U` üst, `L` sol, `R` sağ, `B` arka. `u` gibi küçük bir harf yalnızca ucu çevirir. Büyük harf iki katmanı çevirir: ucu, köşe parçasını ve yanındaki üç kanadı. `Uw` gibi w ile yazılınca üç katman döner. Her hamle üçte bir turdur, o köşeye bakınca saat yönünde; ' öbür yöne çevirir.\n\nHer hamlenin oynatılışını görmek için aşağıdan ona bas.",
  'move.masterpyraminx.u': "`u`: yalnızca üst uç.",
  'move.masterpyraminx.U': "`U`: üstteki iki katman: uç, köşe parçası ve üç kanat.",
  'move.masterpyraminx.Uw': "`Uw`: üstteki üç katman; üç kenarın orta parçaları da birlikte döner.",
  'move.masterpyraminx.Uwi': "`Uw'`: aynı üç katman öbür yöne.",
  'move.masterpyraminx.L': "`L`: sol köşedeki iki katman, o köşeye bakınca saat yönünde.",
  'masterpyraminx.first.title': "1. Köşe parçaları ve uçlar",
  'masterpyraminx.first.text': "Hedef: her köşede köşe parçası ve ucu, yüzlerin ortasındaki parçaların söylediği gibi, üzerinde durdukları yüzlerin renklerini gösteriyor. Bir köşe parçası köşesinden hiç ayrılmaz; yalnızca döner.",
  'masterpyraminx.first.corner': "Dönmüş bir köşe parçası",
  'masterpyraminx.first.corner.text': "Üstteki köşe parçası yüzlerin ortalarına göre dönmüş: `U` onu, ucuyla birlikte geri çevirir.",
  'masterpyraminx.first.tip': "Yalnızca bir uç",
  'masterpyraminx.first.tip.text': "Yalnızca üst uç kaymış: `u`.",
  'masterpyraminx.middles.title': "2. Orta kenarlar",
  'masterpyraminx.middles.text': "Hedef: altı orta kenar parçası yerinde. Köşe parçaları ve yüz ortaları yerinde kalır; kanatlar hâlâ karışık.",
  'masterpyraminx.middles.right': "Üçü dönüyor",
  'masterpyraminx.middles.right.text': "`(Lw Uw Lw' Uw')x2` üç orta parçayı kanatlarıyla birlikte döndürür: ön sol olan alt sol kenara, alt sol olan ön sağa, ön sağ olan ön sola gider.",
  'masterpyraminx.middles.left': "Öbür yöne",
  'masterpyraminx.middles.left.text': "`(Uw Lw Uw' Lw')x2` aynı üçünü öbür yöne döndürür: ön sol ön sağa, ön sağ alt sola, alt sol ön sola gider.",
  'masterpyraminx.wings.title': "3. Kanatlar",
  'masterpyraminx.wings.text': "Hedef: bulmacanın tamamı. Üç kanat birden yer değiştirir, başka hiçbir şey oynamaz.",
  'masterpyraminx.wings.right': "Üç kanat",
  'masterpyraminx.wings.right.text': "`L Uw L' Uw'`: ön sol kenarın sol köşeye yakın kanadı, sağ köşeye yakın ön sağ kenara gider; o, sol köşeye yakın alt sol kenara gider; o da ön sol kenara gelir.",
  'masterpyraminx.wings.left': "Öbür yöne",
  'masterpyraminx.wings.left.text': "`Uw L Uw' L'` aynı üç kanadı öbür yöne döndürür.",
  'professorpyraminx.method': "İçten dışa: köşeler, tek renkli parçalar, iç kenar parçaları, orta kenarlar ve kanatlar",
  'professorpyraminx.intro.title': "Professor Pyraminx'in parçaları",
  'professorpyraminx.intro.text': "Professor Pyraminx beş katmanlıdır. Her köşede bir uç ve bir köşe parçası durur; her yüzde dört tek renkli parça vardır, biri ortada, üçü çevresinde; her kenar beş parçadır: bir orta parça, iki yanında birer iç parça ve her ucunda bir kanat. Renkler: yeşil önde, mavi sağda, kırmızı solda, sarı altta. Aşağıdan bir parça çeşidi seç ve dönüşleri izle: o çeşit renkli kalır, gerisi gridir.",
  'professorpyraminx.intro.tips': "Uçlar",
  'professorpyraminx.intro.corners': "Köşe parçaları",
  'professorpyraminx.intro.centres': "Tek renkli parçalar",
  'professorpyraminx.intro.edges': "Kenar parçaları",
  'professorpyraminx.notation.title': "Hamleler nasıl yazılır",
  'professorpyraminx.notation.text': "Pyraminx'in harfleri: `U` üst, `L` sol, `R` sağ, `B` arka. `u` yalnızca ucu, `U` iki katmanı, `Uw` üç katmanı ve `4Uw` dört katmanı çevirir: alt katman dışında her şeyi. Her hamle üçte bir turdur, o köşeye bakınca saat yönünde; ' öbür yöne çevirir.\n\nHer hamlenin oynatılışını görmek için aşağıdan ona bas.",
  'move.professorpyraminx.u': "`u`: yalnızca üst uç.",
  'move.professorpyraminx.U': "`U`: üstteki iki katman.",
  'move.professorpyraminx.Uw': "`Uw`: üstteki üç katman.",
  'move.professorpyraminx.4Uw': "`4Uw`: üstteki dört katman; yalnızca alt katman yerinde kalır.",
  'move.professorpyraminx.4Uwi': "`4Uw'`: aynı dört katman öbür yöne.",
  'professorpyraminx.centres.title': "2. Tek renkli parçalar",
  'professorpyraminx.centres.text': "Hedef: her yüzde ortanın çevresindeki üç parça yüzün rengini gösteriyor. Aynı renkli parçalar birbirine benzer, bu yüzden her biri yüzünün üç yerinden herhangi birinde durabilir. Köşeler yerinde kalır.",
  'professorpyraminx.centres.three': "Üçü dönüyor",
  'professorpyraminx.centres.three.text': "`4Lw Uw 4Lw' Uw 4Lw Uw' 4Lw' Uw'` bunlardan üçünü döndürür: biri sol yüzden alta, biri alttan sağ yüze, biri sağ yüzden sol yüze gider. Kenar parçaları da oynar; onlar daha sonra düzelir.",
  'professorpyraminx.inner.title': "3. İç kenar parçaları",
  'professorpyraminx.inner.text': "Hedef: on iki iç kenar parçası, yani her kenarın ortasının yanındakiler, yerinde. Yapılanlar olduğu gibi kalır.",
  'professorpyraminx.inner.three': "Üçü dönüyor",
  'professorpyraminx.inner.three.text': "`(4Lw Uw 4Bw Uw 4Bw' Uw' 4Lw' Uw')x2` üç iç parçayı, her birini yanındaki orta parça ve kanatla birlikte döndürür: ön sol kenardan alt sağ kenara, oradan ön sağ kenara, oradan ön sol kenara.",
  'professorpyraminx.edges.title': "4. Orta kenarlar ve kanatlar",
  'professorpyraminx.edges.text': "Hedef: bulmacanın tamamı. Orta parçalar ve kanatlar üçer üçer yer değiştirir, başka hiçbir şey oynamaz.",
  'professorpyraminx.edges.middle': "Üç orta parça",
  'professorpyraminx.edges.middle.text': "`Lw Uw Lw' Uw'`: ön sol kenarın orta parçası ön sağ kenara gider, o alt sol kenara, o da ön sola.",
  'professorpyraminx.edges.wing': "Üç kanat",
  'professorpyraminx.edges.wing.text': "`4Lw U 4Lw' U'`: ön sol kenarın üst kanadı ön sağ kenarın üst tarafına gider, o alt sol kenarın arka ucuna, o da ön sola.",
  'ultimate.method': "Skewb yöntemi, sonra ters duran büyük parçalar",
  'ultimate.intro.title': "Skewb Ultimate'in parçaları",
  'ultimate.intro.text': "Skewb Ultimate, on iki yüzlü bir top biçiminde bir Skewb'dir. Sekiz küçük parçası (her biri üç renkli) Skewb'ün köşeleri, altı büyük parçası (her biri dört renkli) merkezleridir ve aynı şekilde döner: her dönüş bulmacanın yarısını oynatır. Bir büyük parça yerine iki şekilde oturur, bu yüzden ters durabilir. Hareketini görmek için aşağıdan bir parça çeşidi seç.",
  'ultimate.intro.small': "Küçük parçalar",
  'ultimate.intro.big': "Büyük parçalar",
  'ultimate.notation.title': "Hamleler nasıl yazılır",
  'ultimate.notation.text': "Bir dönüş, çevresinde döndüğü küçük parçanın adını alır: `UFR` üst-ön-sağdaki, `DBL` alt-arka-soldaki, ve böyle devam eder. Dönüş bulmacanın o parça çevresindeki yarısını üçte bir tur çevirir; parçaya tam karşıdan bakınca saat yönünde. ' öbür yöne çevirir.\n\nHer hamlenin oynatılışını görmek için aşağıdan ona bas.",
  'move.ultimate.UFR': "`UFR`: üst-ön-sağ küçük parça çevresindeki yarı, o parçadan bakınca saat yönünde. Parçanın kendisi yerinde döner.",
  'move.ultimate.UFRi': "`UFR'`: aynı yarı öbür yöne. Önce `UFR`, sonra `UFR'` yapınca bulmaca eski haline döner.",
  'move.ultimate.UBL': "`UBL`: üst-arka-sol küçük parça çevresindeki yarı.",
  'move.ultimate.DFR': "`DFR`: alt-ön-sağ küçük parça çevresindeki yarı.",
  'ultimate.layer.title': "1. Alt kısım",
  'ultimate.layer.text': "Hedef: alttaki büyük parça ve çevresindeki dört küçük parça, renkleri birbiriyle uyumlu.",
  'ultimate.layer.left': "Üstte, ön solda",
  'ultimate.layer.left.text': "Küçük parça üst-ön-solda: `UFR'` onu aşağı, ön sağdaki yerine çevirir.",
  'ultimate.layer.back': "Üstte, arka sağda",
  'ultimate.layer.back.text': "Küçük parça üst-arka-sağda: `UFR` onu aşağı, ön sağa çevirir.",
  'ultimate.layer.twisted': "Yerinde, dönük",
  'ultimate.layer.twisted.text': "Küçük parça alt-ön-sağdaki yerinde ama dönük: `UFL UFR UFL' UFR'` onu doğru çevirir.",
  'ultimate.big.title': "2. Büyük parçalar",
  'ultimate.big.text': "Hedef: her büyük parça yerinde. Hâlâ ters duruyor olabilir; o son adımdır. Alt kısım yerinde kalır.",
  'ultimate.big.three': "Üçü dönüyor",
  'ultimate.big.three.text': "Arka parça öne, ön parça üste, üst parça arkaya gider: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR`.",
  'ultimate.big.pairs': "İki çift yer değiştirmiş",
  'ultimate.big.pairs.text': "Arka ile sol, üst ile ön yer değiştirir: `UFR UBR UFR' UFL' UBR' UFL' UBR UFL`.",
  'ultimate.small.title': "3. Üstteki küçük parçalar",
  'ultimate.small.text': "Hedef: her küçük parça doğru yöne dönük. Büyük parçalar yerinde kalır; bazıları yolda ters döner.",
  'ultimate.small.four': "Dördü dönük",
  'ultimate.small.four.text': "Üstteki dört küçük parçanın hepsi dönük: `(UFR' UFL UFR UFL')x2`. Sağdaki, soldaki, üstteki ve öndeki büyük parçalar da onlarla birlikte ters döner.",
  'ultimate.small.two': "İkisi dönük",
  'ultimate.small.two.text': "Yalnızca karşılıklı iki parça, ön sağ ve arka sol, dönük: `(UFR' UFL UFR UFL')x2 (UBR' UFR UBR UFR')x2`.",
  'ultimate.flips.title': "4. Ters duran büyük parçalar",
  'ultimate.flips.text': "Hedef: bulmacanın tamamı. Her büyük parça dört renk gösterir ve yerine iki şekilde oturur; yanlış duranlar ikişer ikişer ters çevrilir.",
  'ultimate.flips.top': "Üst ve ön",
  'ultimate.flips.top.text': "Üstteki ve öndeki parça ters duruyor: `UBR UBL' UBR' UBL UFL UFR' UFL' UFR UFL UFR' UFL' UFR UBR UBL' UBR' UBL`.",
  'ultimate.flips.side': "Ön ve sağ",
  'ultimate.flips.side.text': "Öndeki ve sağdaki parça ters duruyor: `DFL' UFL DFL UFL' UFR' DFR UFR DFR' UFR' DFR UFR DFR' DFL' UFL DFL UFL'`.",
  'ultimate.flips.four': "Dördü birden",
  'ultimate.flips.four.text': "Sağdaki, soldaki, üstteki ve öndeki parçaların hepsi ters duruyor: `(UFR' UFL UFR UFL')x6`.",
  'dino4.method': "Her seferinde bir renk: yeşil, mavi, sonra sarı ve kırmızı",
  'dino4.intro.title': "Dört renkli Dino'nun parçaları",
  'dino4.intro.text': "Bu Dino altı renk yerine dört renklidir. On iki kenarının her biri iki yüzünde de aynı rengi gösterir, her renkten üç kenar vardır; bir köşenin çevresindeki üç kenar aynı renkteyse çözülmüştür: burada kırmızı üst-ön-sağ köşenin, mavi üst-arka-sol köşenin, sarı alt-ön-sol köşenin, yeşil alt-arka-sağ köşenin çevresinde. Aynı renkli kenarlar birbirine benzer, bu yüzden üçünden herhangi biri kendi renginin herhangi bir yerinde durabilir. Aşağıdan bir renk seç ve dönüşleri izle.",
  'dino4.intro.green': "Yeşil",
  'dino4.intro.blue': "Mavi",
  'dino4.intro.yellow': "Sarı",
  'dino4.intro.red': "Kırmızı",
  'dino4.first.title': "1. Yeşil",
  'dino4.first.text': "Hedef: üç yeşil kenar bir köşenin, burada alt-arka-sağ köşenin çevresinde bir arada.",
  'dino4.first.top': "Üst arkada",
  'dino4.first.top.text': "Yeşil bir kenar üst arkada: `UBR` onu aşağı, arka sağa çevirir.",
  'dino4.first.front': "Alt önde",
  'dino4.first.front.text': "Yeşil bir kenar alt önde: `DFR'` onu alt sağa geri çevirir.",
  'dino4.second.title': "2. Mavi",
  'dino4.second.text': "Hedef: üç mavi kenar üst-arka-sol köşenin çevresinde, yeşil hâlâ tam. `UBL` üç mavi yeri kendi aralarında döndürür, bu yüzden serbest olan bir kenar her zaman üst sola ya da üst arkaya getirilebilir.",
  'dino4.second.left': "Üst sağdan",
  'dino4.second.left.text': "Üst sağdaki mavi kenar üst sola gider: `UFL UFR' UFL'`. Üst soldaki kenar ön sağa, ön sağdaki üst sağa gider; hiçbir yeşil kenar oynamaz.",
  'dino4.second.back': "Üst önden",
  'dino4.second.back.text': "Üst öndeki mavi kenar üst arkaya gider: `UBR' UFR UBR`. Üst arkadaki kenar ön sağa, ön sağdaki üst öne gider.",
  'dino4.last.title': "3. Sarı ve kırmızı",
  'dino4.last.text': "Hedef: bulmacanın tamamı. Altı kenar kaldı, üçü sarı, üçü kırmızı. Sarı alt-ön-sol köşenin çevresinde tamsa kırmızı da tamdır. `DFL` üç sarı yeri kendi aralarında döndürür.",
  'dino4.last.left': "Ön sağdan",
  'dino4.last.left.text': "Ön sağdaki sarı kenar ön sola gider: `UFL' UFR UFL`. Ön soldaki kenar üst sağa, üst sağdaki ön sağa gider.",
  'dino4.last.down': "Üst önden",
  'dino4.last.down.text': "Üst öndeki sarı kenar alt öne gider: `DFR UFR' DFR'`. Alt öndeki kenar üst sağa, üst sağdaki üst öne gider.",
  'redi.method': "Önce köşeler, sonra kenarlar üçer üçer",
  'redi.intro.title': "Redi küpün parçaları",
  'redi.intro.text': "Redi küp, Dino gibi köşelerinin çevresinde döner, ama köşeleri de parçadır: sekiz köşe (üç renkli) ve on iki kenar (iki renkli). Bir dönüş bir köşeyi yerinde çevirir ve çevresindeki üç kenarı üçte bir tur döndürür. Bir köşe yerinden hiç ayrılmaz. Renkler 3x3'teki gibi: beyaz üstte, sarı altta, yeşil önde, kırmızı sağda. Hareketini görmek için aşağıdan bir parça çeşidi seç.",
  'redi.intro.corners': "Köşeler",
  'redi.intro.edges': "Kenarlar",
  'redi.corners.title': "1. Köşeler",
  'redi.corners.text': "Hedef: her köşe, renkleri doğru yüzlerde olacak şekilde dönük. Bir köşe yerinden hiç ayrılmaz, bu yüzden kendi dönüşü onu düzeltir; çevresindeki kenarlar sonraki adımda düzelir.",
  'redi.corners.clock': "Saat yönünde dönük",
  'redi.corners.clock.text': "Üst-ön-sağ köşe saat yönünde dönmüş: `UFR'` onu geri çevirir.",
  'redi.corners.anti': "Öbür yöne dönük",
  'redi.corners.anti.text': "Üst-ön-sağ köşe saat yönünün tersine dönmüş: `UFR` onu geri çevirir.",
  'redi.edges.title': "2. Kenarlar",
  'redi.edges.text': "Hedef: bulmacanın tamamı. Üç kenar birden döner; köşeler yolda döner ve geri gelir.",
  'redi.edges.right': "Üçü dönüyor",
  'redi.edges.right.text': "Üst ön kenar arka sağa, arka sağdaki üst sağa, üst sağdaki üst öne gider: `UBR UFR UBR' UFR'`.",
  'redi.edges.left': "Öbür yöne",
  'redi.edges.left.text': "Üst ön kenar üst sağa, üst sağdaki arka sağa, arka sağdaki üst öne gider: `UFR UBR UFR' UBR'`.",
  'ivy.method': "Önce köşeler, sonra yapraklar üçer üçer",
  'ivy.intro.title': "Ivy küpün parçaları",
  'ivy.intro.text': "Ivy küp yalnızca dört köşesinin çevresinde döner. On parçası vardır: dönen dört köşe (üç renkli) ve her yüzde bir yaprak (tek renkli, altı tane); yaprakların uçları dönmeyen dört köşede buluşur. Bir dönüş bir köşeyi yerinde çevirir ve çevresindeki üç yaprağı üçte bir tur döndürür. Bir köşe yerinden hiç ayrılmaz. Renkler 3x3'teki gibi: beyaz üstte, sarı altta, yeşil önde, kırmızı sağda. Hareketini görmek için aşağıdan bir parça çeşidi seç.",
  'ivy.intro.corners': "Köşeler",
  'ivy.intro.leaves': "Yapraklar",
  'ivy.notation.title': "Hamleler nasıl yazılır",
  'ivy.notation.text': "Bir dönüş köşesinin adını alır: `UFR` üst-ön-sağ, `DBR` alt-arka-sağ, `UBL` üst-arka-sol, `DFL` alt-ön-sol. O köşeyi ve çevresindeki üç yaprağı üçte bir tur çevirir; köşeye bakınca saat yönünde. ' öbür yöne çevirir.\n\nHer hamlenin oynatılışını görmek için aşağıdan ona bas.",
  'move.ivy.UFR': "`UFR`: üst-ön-sağ köşe ve çevresindeki üç yaprak döner, köşeden bakınca saat yönünde.",
  'move.ivy.UFRi': "`UFR'`: aynı köşe ve yapraklar öbür yöne.",
  'move.ivy.UBL': "`UBL`: üst-arka-sol köşe ve üç yaprağı.",
  'move.ivy.DFL': "`DFL`: alt-ön-sol köşe ve üç yaprağı.",
  'move.ivy.DBR': "`DBR`: alt-arka-sağ köşe ve üç yaprağı.",
  'ivy.corners.title': "1. Köşeler",
  'ivy.corners.text': "Hedef: her köşe, renkleri doğru yüzlerde olacak şekilde dönük. Bir köşe yerinden hiç ayrılmaz, bu yüzden kendi dönüşü onu düzeltir; yapraklar sonraki adımda yerleşir.",
  'ivy.corners.clock': "Saat yönünde dönük",
  'ivy.corners.clock.text': "Üst-ön-sağ köşe saat yönünde dönmüş: `UFR'` onu geri çevirir.",
  'ivy.corners.anti': "Öbür yöne dönük",
  'ivy.corners.anti.text': "Üst-ön-sağ köşe saat yönünün tersine dönmüş: `UFR` onu geri çevirir.",
  'ivy.leaves.title': "2. Yapraklar",
  'ivy.leaves.text': "Hedef: bulmacanın tamamı. Üç yaprak birden yer değiştirir; köşeler yolda döner ve geri gelir.",
  'ivy.leaves.right': "Üçü dönüyor",
  'ivy.leaves.right.text': "Üst yaprak arkaya, arkadaki öne, öndeki üste gider: `UFR UBL UFR' UBL'`.",
  'ivy.leaves.left': "Öbür yöne",
  'ivy.leaves.left.text': "Üst yaprak öne, öndeki arkaya, arkadaki üste gider: `UBL UFR UBL' UFR'`.",
  'domino.method': "Önce köşeler, sonra kenarlar",
  'domino.intro.title': "2x3x3'ün parçaları",
  'domino.intro.text': "2x3x3, orta katmanı olmayan bir 3x3'tür: beyaz bir üst ve sarı bir alt, her biri bir merkez, dört kenar ve dört köşeden oluşur. Üst ve alt çeyrek turlarla döner; dört yan yalnızca yarım turla, yoksa bulmacanın şekli bozulur. Bu yüzden hiçbir parça dönmez ya da ters çevrilmez: yalnızca yerine ulaşması gerekir. Hareketini görmek için aşağıdan bir parça çeşidi seç.",
  'domino.intro.corners': "Köşeler",
  'domino.intro.edges': "Kenarlar",
  'domino.notation.title': "Hamleler nasıl yazılır",
  'domino.notation.text': "`U` üst katmanı çeyrek tur çevirir, yukarıdan bakınca saat yönünde; `D` alt katmanı, alttan bakınca saat yönünde; ' öbür yöne çevirir, 2 yarım tur yaptırır. Dört yan yalnızca yarım tur döner: `R2`, `L2`, `F2`, `B2`.\n\nHer hamlenin oynatılışını görmek için aşağıdan ona bas.",
  'move.domino.R2': "`R2`: sağ yan yarım tur: üstündeki parçalar aşağı, altındakiler yukarı gider.",
  'domino.corners.title': "1. Köşeler",
  'domino.corners.text': "Hedef: sekiz köşe de yerinde: beyazlar üstte, sarılar altta, yan renkler uyumlu. Kenarlar sonra gelir.",
  'domino.corners.down': "Ters duran bir yan",
  'domino.corners.down.text': "Sağdaki köşeler yanlış katmanda, sarılar üstte, beyazlar altta: `R2`.",
  'domino.corners.turn': "Dönmüş bir katman",
  'domino.corners.turn.text': "Üst katman çeyrek tur kaymış: `U` onu geri çevirir.",
  'domino.corners.three': "Üçü dönüyor",
  'domino.corners.three.text': "Üç köşe döner ve başka hiçbir şey oynamaz: üst-arka-sol köşe alt-arka-sağa, alt-arka-sağ köşe üst-arka-sağa, üst-arka-sağ köşe üst-arka-sola gider: `R2 U F2 U' R2 U R2 U F2 U' R2 U'`.",
  'domino.edges.title': "2. Kenarlar",
  'domino.edges.text': "Hedef: bulmacanın tamamı. Köşeler yerinde kalır.",
  'domino.edges.three': "Üçü dönüyor",
  'domino.edges.three.text': "Üç kenar döner ve başka hiçbir şey oynamaz: üst arka kenar üst sağa, üst sağ kenar alt öne, alt ön kenar üst arkaya gider: `(R2 U F2 U F2 U' R2 U')x2`.",
  'domino.edges.swap': "İkisi yer değiştirmiş",
  'domino.edges.swap.text': "Üst ön ve üst arka kenar yer değiştirir: `U2 R2 U2 R2 U2 R2`.",
  'cuboid334.method': "Ortadan dışa: dik kenarlar, yan merkezler, köşeler, üst ve alt kenarlar",
  'cuboid334.intro.title': "3x3x4'ün parçaları",
  'cuboid334.intro.text': "3x3x4, dört katman yüksekliğinde bir 3x3'tür. Üst ve alt katman bir 3x3'ünkiler gibidir. İki orta katmanda, bulmacanın dört dik köşesinde duran sekiz dik kenar ve her yanda ikişer olmak üzere sekiz yan merkez bulunur. Katmanlar çeyrek turlarla döner; dört yan yalnızca yarım turla. Hareketini görmek için aşağıdan bir parça çeşidi seç.",
  'cuboid334.intro.inner': "Dik kenarlar",
  'cuboid334.intro.centres': "Merkezler",
  'cuboid334.intro.corners': "Köşeler",
  'cuboid334.intro.outer': "Üst ve alt kenarlar",
  'cuboid334.notation.title': "Hamleler nasıl yazılır",
  'cuboid334.notation.text': "`U` üst katmanı, `D` alt katmanı çeyrek tur çevirir; `Uw` gibi w ile yazılınca yanındaki katman da birlikte döner. Böylece `Uw U'` bir orta katmanı tek başına çevirir. ' öbür yöne çevirir, 2 yarım tur yaptırır. Dört yan yalnızca yarım tur döner: `R2`, `L2`, `F2`, `B2`.\n\nHer hamlenin oynatılışını görmek için aşağıdan ona bas.",
  'move.cuboid334.Uw': "`Uw`: üstteki iki katman birlikte, yukarıdan bakınca saat yönünde çeyrek tur.",
  'move.cuboid334.Uwi': "`Uw'`: aynı iki katman öbür yöne.",
  'cuboid334.inner.title': "1. Dik kenarlar",
  'cuboid334.inner.text': "Hedef: iki orta katmandaki sekiz dik kenar yerinde. Henüz başka hiçbir şeyin korunması gerekmez.",
  'cuboid334.inner.layer': "Dönmüş bir orta katman",
  'cuboid334.inner.layer.text': "Üst orta katman çeyrek tur kaymış: `Uw U'` onu tek başına çevirir.",
  'cuboid334.inner.half': "Ters dönmüş bir yan",
  'cuboid334.inner.half.text': "Sağdaki dört dik kenar ters dönmüş, öndekiler arkada, arkadakiler önde: `R2`.",
  'cuboid334.inner.three': "Üçü dönüyor",
  'cuboid334.inner.three.text': "Üç dik kenar döner: üst orta katmandaki arka sol kenar alt orta katmandaki arka sağa, o üst orta katmandaki arka sağa, o üst orta katmandaki arka sola gider: `R2 Uw F2 Uw' R2 Uw R2 Uw F2 Uw' R2 Uw'`. Üç köşe de oynar; onlar daha sonra düzelir.",
  'cuboid334.centres.title': "2. Yan merkezler",
  'cuboid334.centres.text': "Hedef: her yan, iki merkezinde de kendi rengini gösteriyor. Dik kenarlar yerinde kalır. Bulmacayı, yer değiştirecek iki merkez üst orta katmanda, biri önde biri arkada olacak şekilde çevir.",
  'cuboid334.centres.swap': "Ön ve arka yer değiştirmiş",
  'cuboid334.centres.swap.text': "Ön ve arkanın üst merkezleri yer değiştirir: `Uw2 R2 Uw2 R2 Uw2 R2`. Üstün iki kenarı da onlarla yer değiştirir; onlar daha sonra düzelir.",
  'cuboid334.corners.title': "3. Köşeler",
  'cuboid334.corners.text': "Hedef: sekiz köşe yerinde. İki orta katman olduğu gibi kalır.",
  'cuboid334.outer.title': "4. Üst ve alt kenarlar",
  'cuboid334.outer.text': "Hedef: bulmacanın tamamı. Köşeler ve orta katmanlar yerinde kalır.",
  'cuboid334.outer.swap': "İkisi yer değiştirmiş",
  'cuboid334.outer.swap.text': "Üst sağ ve alt sağ kenar yer değiştirir: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid344.method': "Tek renkli parçalar, orta dilim, köşeler, öbür kenarlar",
  'cuboid344.intro.title': "3x4x4'ün parçaları",
  'cuboid344.intro.text': "3x4x4 üç katman genişliğinde, dört katman yüksekliğinde ve derinliğindedir. Sağ ve sol yüz 4x4'tür ve çeyrek turlarla döner; öbür dört yan yalnızca yarım turla. Parçaları: yüzlerin içinde on altı tek renkli parça, sağ ile sol arasındaki orta dilimin dört kenarı, sekiz köşe ve on altı öbür kenar. Hareketini görmek için aşağıdan bir parça çeşidi seç.",
  'cuboid344.intro.centres': "Tek renkli parçalar",
  'cuboid344.intro.slice': "Dilim kenarları",
  'cuboid344.intro.corners': "Köşeler",
  'cuboid344.intro.edges': "Öbür kenarlar",
  'cuboid344.notation.title': "Hamleler nasıl yazılır",
  'cuboid344.notation.text': "`R` ve `L` sağ ve sol yüzü çeyrek tur çevirir, yüze bakınca saat yönünde; ' öbür yöne çevirir. Öbür yanlar yalnızca yarım tur döner: `U2`, `D2`, `F2`, `B2`. `Uw2` gibi w ile yazılınca yüzün altındaki katman da birlikte döner.\n\nHer hamlenin oynatılışını görmek için aşağıdan ona bas.",
  'move.cuboid344.R': "`R`: sağ yüz çeyrek tur, sağdan bakınca saat yönünde.",
  'move.cuboid344.Ri': "`R'`: sağ yüz öbür yöne.",
  'move.cuboid344.U2': "`U2`: üst katman yarım tur.",
  'move.cuboid344.Uw2': "`Uw2`: üstteki iki katman birlikte yarım tur.",
  'cuboid344.centres.title': "1. Tek renkli parçalar",
  'cuboid344.centres.text': "Hedef: her yüzün içindeki parçalar yüzün rengini gösteriyor: sağda ve solda dörder, öbür yanların her birinde ikişer. Henüz başka hiçbir şeyin korunması gerekmez.",
  'cuboid344.centres.outer': "Ön ve arka",
  'cuboid344.centres.outer.text': "Ön yüzün içindeki üst parça arkaya gider, arkadan bir parça öne gelir: `U2 F2 Uw2 F2 U2 Uw2`. Başka parçalar da oynar; onlar daha sonra düzelir.",
  'cuboid344.centres.side': "Sağ ve sol",
  'cuboid344.centres.side.text': "Sağ yüzün içindeki bir parça, üstteki arka olan, sol yüze gider ve sol yüzden bir parça onun yerini alır: `U2 R Uw2 L' Uw2 L Uw2 R' U2 Uw2`. Başka parçalar da oynar; onlar daha sonra düzelir.",
  'cuboid344.slice.title': "2. Orta dilim",
  'cuboid344.slice.text': "Hedef: sağ ve sol yüz arasındaki orta dilimin dört kenarı yerinde. Yalnızca birbirleriyle yer değiştirirler.",
  'cuboid344.slice.three': "Üçü dönüyor",
  'cuboid344.slice.three.text': "Üç dilim kenarı döner ve başka hiçbir şey oynamaz: üst arka olan alt öne, alt ön olan üst öne, üst ön olan üst arkaya gider: `R2 F2 R2 U2 R2 F2 R2 U2`.",
  'cuboid344.corners.title': "3. Köşeler",
  'cuboid344.corners.text': "Hedef: sekiz köşe yerinde. Tek renkli parçalar ve dilim yerinde kalır.",
  'cuboid344.corners.turn': "Dönmüş bir yüz",
  'cuboid344.corners.turn.text': "Sağ yüz çeyrek tur kaymış: `R` onu geri çevirir.",
  'cuboid344.corners.three': "Üçü dönüyor",
  'cuboid344.corners.three.text': "Üç köşe döner ve başka hiçbir şey oynamaz: üst-arka-sağ köşe üst-ön-sola, üst-ön-sol köşe alt-ön-sola, alt-ön-sol köşe üst-arka-sağa gider: `R D2 R' U2 R D2 R' U2`.",
  'cuboid344.edges.title': "4. Öbür kenarlar",
  'cuboid344.edges.text': "Hedef: bulmacanın tamamı. Şimdiye kadar yapılan her şey yerinde kalır.",
  'cuboid344.edges.three': "Üçü dönüyor",
  'cuboid344.edges.three.text': "Üç kenar döner ve başka hiçbir şey oynamaz: arka soldaki üst kenar, üst sol kenarın ön yarısına gider; o, ön sağdaki üst yere gider; o da arka sola gider: `R U2 R' U2 Uw2 R U2 R' U2 Uw2`.",
  'cuboid344.edges.four': "Üst ve alt yer değiştirmiş",
  'cuboid344.edges.four.text': "Üst sağdaki iki kenar, alt sağdaki ikisiyle yer değiştirir: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`.",
  'cuboid355.method': "Tek renkli parçalar, orta dilim, köşeler, öbür kenarlar",
  'cuboid355.intro.title': "3x5x5'ün parçaları",
  'cuboid355.intro.text': "3x5x5 üç katman genişliğinde, beş katman yüksekliğinde ve derinliğindedir. Sağ ve sol yüz 5x5'tir ve çeyrek turlarla döner; öbür dört yan yarım turla (çeyrek tur küpün biçimini bozar). Parçaları: yüzlerin içinde otuz tek renkli parça (altı yüzün tam ortasındaki hiç yer değiştirmez), sağ ile sol arasındaki orta dilimin dört kenarı, sekiz köşe ve yirmi dört öbür kenar. Hareketini görmek için aşağıdan bir parça çeşidi seç.",
  'cuboid355.intro.centres': "Tek renkli parçalar",
  'cuboid355.intro.slice': "Dilim kenarları",
  'cuboid355.intro.corners': "Köşeler",
  'cuboid355.intro.edges': "Öbür kenarlar",
  'cuboid355.notation.title': "Hamleler nasıl yazılır",
  'cuboid355.notation.text': "`R` ve `L` sağ ve sol yüzü çeyrek tur çevirir, yüze bakınca saat yönünde; ' öbür yöne çevirir. Öbür yanlar burada yarım tur döner: `U2`, `D2`, `F2`, `B2`; `U` gibi bir çeyrek tur küpün biçimini bozar, bu derste geçmez. `Uw2` gibi w ile yazılınca yüzün altındaki katman da birlikte döner.\n\nHer hamlenin oynatılışını görmek için aşağıdan ona bas.",
  'move.cuboid355.R': "`R`: sağ yüz çeyrek tur, sağdan bakınca saat yönünde.",
  'move.cuboid355.Ri': "`R'`: sağ yüz öbür yöne.",
  'move.cuboid355.U2': "`U2`: üst katman yarım tur.",
  'move.cuboid355.Uw2': "`Uw2`: üstteki iki katman birlikte yarım tur.",
  'cuboid355.centres.title': "1. Tek renkli parçalar",
  'cuboid355.centres.text': "Hedef: her yüzün içindeki parçalar yüzün rengini gösteriyor: sağda ve solda dokuzar, öbür yanların her birinde üçer. Henüz başka hiçbir şeyin korunması gerekmez.",
  'cuboid355.centres.beside': "Ortanın yanındakiler",
  'cuboid355.centres.beside.text': "Sağ yüzde tam ortanın arkasındaki parça ortanın önüne, öndeki sol yüze gider ve sol yüzden bir parça sağa gelir: `Uw2 R2 Uw2 Fw2 Uw2 R2 Uw2 Fw2`. Başka parçalar da oynar; onlar daha sonra düzelir.",
  'cuboid355.slice.title': "2. Orta dilim",
  'cuboid355.slice.text': "Hedef: sağ ve sol yüz arasındaki orta dilimin dört kenarı yerinde. Yalnızca birbirleriyle yer değiştirirler.",
  'cuboid355.slice.two': "İkisi yer değiştirmiş",
  'cuboid355.slice.two.text': "Üstteki iki dilim kenarı yer değiştirmiş: `U2` onları geri çevirir. Yüzlerin içi rengini korur.",
  'cuboid355.corners.title': "3. Köşeler",
  'cuboid355.corners.text': "Hedef: sekiz köşe yerinde. Tek renkli parçalar ve dilim yerinde kalır.",
  'cuboid355.edges.title': "4. Öbür kenarlar",
  'cuboid355.edges.text': "Hedef: bulmacanın tamamı. Şimdiye kadar yapılan her şey yerinde kalır.",
  'cuboid355.edges.middle': "Ortadaki üç kenar",
  'cuboid355.edges.middle.text': "Yarı yükseklikte duran üç kenar döner ve başka hiçbir şey oynamaz: arka sağdaki ön sağa, ön sağdaki ön sola, ön soldaki arka sağa gider: `Uw2 R2 Uw2 F2 Uw2 R2 Uw2 F2`.",
  'cuboid355.edges.swap': "Üst ve alt yer değiştirmiş",
  'cuboid355.edges.swap.text': "Üst sağdaki üç kenar, alt sağdaki üçüyle yer değiştirir; yarı yükseklikte ön sağ ile ön soldaki kenarlar da birbirleriyle: `Uw2 R2 F2 Uw2 F2 R2 Uw2 F2`. Üçlü döngüler işi bitirmiyor, sonda hep yalnız iki kenar kalıyorsa bunu bir kez yap, sonra döngülerle sürdür.",
  'crystal.method': "Köşeler Kilominx gibi, sonra kenarlar üçer üçer",
  'crystal.intro.title': "Pyraminx Crystal'in parçaları",
  'crystal.intro.text': "Pyraminx Crystal'in Megaminx gibi on iki yüzü vardır ama merkezi yoktur: yirmi köşe (üç renkli) ve otuz kenar (iki renkli); dönüşleri de daha derin keser. Köşeler tek başına bir Kilominx'tir ve aynı şekilde çözülür; sonra kenarlar üçer üçer döner. Hareketini görmek için aşağıdan bir parça çeşidi seç.",
  'crystal.intro.corners': "Köşeler",
  'crystal.intro.edges': "Kenarlar",
  'crystal.co.title': "4. Beyaz köşeleri döndür",
  'crystal.co.text': "Hedef: yirmi köşenin hepsi doğru. Kenarlar hâlâ karışık.",
  'crystal.edges.title': "5. Kenarlar",
  'crystal.edges.text': "Hedef: bulmacanın tamamı. Üç kenar birden döner ve hiçbir köşe oynamaz.",
  'crystal.edges.right': "Üçü dönüyor",
  'crystal.edges.right.text': "`DR U DR' U'`: ön ile kırmızı yüz arasındaki kenar, kırmızı yüz ile arkasındaki yüz arasına (`BR`) gider; o, ön ile açık mavi yüz arasına (`DL`) gider; o da ön ile kırmızı yüz arasına gelir.",
  'crystal.edges.left': "Öbür yöne",
  'crystal.edges.left.text': "`U DR U' DR'` aynı üç kenarı öbür yöne döndürür.",
  'teraminx.method': "Üçer üçer: önce tek renkli parçalar, sonra kenarlar, sonra köşeler",
  'teraminx.intro.title': "Teraminx'in parçaları",
  'teraminx.intro.text': "Teraminx, her yüzün altında iki katman daha olan bir Megaminx'tir. Her yüzde aynı renkten otuz parça merkezin çevresinde iki halka halinde durur; her kenar beş parçadır: bir orta parça, iki yanında birer iç parça ve her ucunda bir dış parça; köşeler Megaminx'tekiler gibidir. Gigaminx'te olduğu gibi parçalar üçer üçer yerine konur: önce tek renkli parçalar, sonra kenarlar, sonra köşeler.",
  'teraminx.intro.centres': "Tek renkli parçalar",
  'teraminx.intro.edges': "Kenar parçaları",
  'teraminx.intro.corners': "Köşeler",
  'teraminx.notation.title': "Hamleler nasıl yazılır",
  'teraminx.notation.text': "Megaminx'in harfleri: `U` üst, `F` ön, `R` ve `L` önün yanındaki üst yüzler, `DR` ve `DL` onların altındakiler. Harf tek başına yalnızca yüzü çevirir; `Uw` gibi w ile yazılınca yüzün altındaki katman da birlikte döner; `3Uw` yüzü ve altındaki iki katmanı çevirir. Bir hamle beşte bir turdur, o yüze bakarken saat yönünde; ' ters yöne; 2 beşte iki tur.",
  'move.teraminx.U': "`U`: yalnızca üst yüz, yukarıdan bakarken saat yönünde beşte bir tur.",
  'move.teraminx.Uw': "`Uw`: üst yüz, altındaki katmanla birlikte.",
  'move.teraminx.3Uw': "`3Uw`: üst yüz, altındaki iki katmanla birlikte.",
  'move.teraminx.3Uwi': "`3Uw'`: aynı üç katman ters yöne.",
  'teraminx.centres.title': "1. Tek renkli parçalar",
  'teraminx.centres.text': "Hedef: her yüzde merkez ve çevresindeki otuz parça tek renk gösteriyor. Aynı renkli ve aynı çeşitten parçalar birbirine benzer, bu yüzden her biri yüzündeki o çeşit yerlerden herhangi birinde durabilir. Merkezden dışa doğru, aşağıdaki durumların sırasıyla çalış: her dizi yalnızca kendinden sonra gelen çeşitleri bozar.",
  'teraminx.centres.cross': "Merkeze değenler",
  'teraminx.centres.cross.text': "`F 3Uw F' 3Uw'` merkeze değen parçalardan üçünü döndürür.",
  'teraminx.centres.points': "Aralarındakiler",
  'teraminx.centres.points.text': "`F 3DRw F' 3Uw F 3DRw' F' 3Uw'` iç halkanın öbür parçalarından, merkezin köşelerindekilerden üçünü döndürür.",
  'teraminx.centres.outerCross': "Dış halka, bir yanın ortası",
  'teraminx.centres.outerCross.text': "`F Uw F' Uw'` dış halkanın, bir yanın ortasında duran parçalarından üçünü döndürür.",
  'teraminx.centres.between': "Dış halka, ortanın yanı",
  'teraminx.centres.between.text': "`F 3DRw F' Uw F 3DRw' F' Uw'` dış halkanın, bir yanın ortasının yanında duran parçalarından üçünü döndürür.",
  'teraminx.centres.betweenOther': "Ortanın öbür yanı",
  'teraminx.centres.betweenOther.text': "`F DRw F' 3Uw F DRw' F' 3Uw'` ortanın öbür yanındaki parçalar için aynısını yapar.",
  'teraminx.centres.outerPoints': "Dış halka, köşeler",
  'teraminx.centres.outerPoints.text': "`F DRw F' Uw F DRw' F' Uw'` dış halkanın köşe parçalarından üçünü döndürür.",
  'teraminx.edges.title': "2. Kenarlar",
  'teraminx.edges.text': "Hedef: her kenar tam: beş parçası doğru yerde ve doğru yöne bakıyor. Tek renkli parçalar olduğu gibi kalır.",
  'teraminx.edges.middle': "Orta parçalar",
  'teraminx.edges.middle.text': "`F U F' U'` kenarların üç orta parçasını döndürür.",
  'teraminx.edges.inner': "İç parçalar",
  'teraminx.edges.inner.text': "`F DR F' 3Uw F DR' F' 3Uw'` ortanın yanındaki parçalardan üçünü döndürür.",
  'teraminx.edges.outer': "Dış parçalar",
  'teraminx.edges.outer.text': "`F DR F' Uw F DR' F' Uw'` köşelere bitişik parçalardan üçünü döndürür.",
  'square0.method': "Küpe geri dönüş, orta, sonra sarı ve beyaz katman",
  'square0.intro.title': "Square-0'ın parçaları",
  'square0.intro.text': "Square-0, Square bulmacalarının en basitidir: her katman dört köşe bloğudur, orta ise iki yarımdır. Üst ve alt çeyrek turlarla döner, `/` ise bulmacanın sağ yarısını ters çevirir. Bloklar simetrik değildir, bu yüzden öbür katmana düşen bir blok orada ayna görüntüsüyle durur ve her blok kendi katmanına dönene kadar küp şekli kaybolur. Hareketini görmek için aşağıdan bir parça çeşidi seç.",
  'square0.intro.blocks': "Köşe blokları",
  'square0.intro.middle': "Orta",
  'square0.notation.title': "Hamleler nasıl yazılır",
  'square0.notation.text': "`U` üst katmanı çeyrek tur çevirir, yukarıdan bakınca saat yönünde; `D` alt katmanı, alttan bakınca saat yönünde; ' öbür yöne çevirir, 2 yarım tur yaptırır. `/` bulmacanın sağ yarısını ters çevirir: iki üst ve iki alt blok katman değiştirir, ortanın sağ yarısı da onlarla birlikte ters döner.\n\nHer hamlenin oynatılışını görmek için aşağıdan ona bas.",
  'move.square0.U': "`U`: üst katman çeyrek tur, yukarıdan bakınca saat yönünde.",
  'move.square0.Ui': "`U'`: üst katman öbür yöne.",
  'move.square0.D': "`D`: alt katman çeyrek tur, alttan bakınca saat yönünde.",
  'move.square0.slash': "`/`: sağ yarı ters döner; sağdaki üst ve alt bloklar katman değiştirir.",
  'square0.split.title': "1. Küpe geri dönüş",
  'square0.split.text': "Hedef: her blok kendi katmanında, beyazlar üstte, sarılar altta; bulmaca yine bir küp.",
  'square0.split.two': "İkişer ikişer",
  'square0.split.two.text': "Her katmanın sağındaki iki blok yanlış katmanda: `/` onları geri çevirir.",
  'square0.split.one': "Birer birer",
  'square0.split.one.text': "Bir beyaz blok altta, ön sağda, bir sarı blok üstte, ön solda: `/ U' /`. İlk `/` her renkten iki bloğu yanlış katmanda bırakır, `U'` üstteki iki sarıyı sağa getirir, ikinci `/` dördünü de evine çevirir.",
  'square0.middle.title': "2. Orta",
  'square0.middle.text': "Hedef: orta tam, sağ yarısı doğru yönde. Katmanlar şeklini korur.",
  'square0.middle.flip': "Yarısı ters",
  'square0.middle.flip.text': "Ortanın sağ yarısı baş aşağı: `/ U2 / U2 / U2` onu ters çevirir ve başka hiçbir şey oynamaz.",
  'square0.bottom.title': "3. Sarı katman",
  'square0.bottom.text': "Hedef: dört sarı blok yerinde, yan renkleri ortayla uyumlu.",
  'square0.bottom.turn': "Dönmüş katman",
  'square0.bottom.turn.text': "Sarı katman çeyrek tur kaymış: `D` onu geri çevirir.",
  'square0.bottom.three': "Üçü dönüyor",
  'square0.bottom.three.text': "Üç sarı blok döner ve başka hiçbir şey oynamaz: ön sağdaki ön sola, ön soldaki arka sola, arka soldaki ön sağa gider: `/ D U' / D / D' / U / D' /`.",
  'square0.top.title': "4. Beyaz katman",
  'square0.top.text': "Hedef: bulmacanın tamamı.",
  'square0.top.turn': "Dönmüş katman",
  'square0.top.turn.text': "Beyaz katman çeyrek tur kaymış: `U` onu geri çevirir.",
  'square0.top.right': "Üçü dönüyor",
  'square0.top.right.text': "Üç beyaz blok döner ve başka hiçbir şey oynamaz: arka sağdaki arka sola, arka soldaki ön sola, ön soldaki arka sağa gider: `/ U D' / U / U' / D / U' /`.",
  'square0.top.left': "Bir üçü daha",
  'square0.top.left.text': "Ön sağdaki arka sola, arka soldaki arka sağa, arka sağdaki ön sağa gider: `/ U D' / U' / D / D' / D /`.",

  // ---------- Fadi (Mosaic) cube ----------
  'fadi.method': "Önce köşeler, sonra kenar ortaları, sonra kanatlar; üçer üçer",
  'fadi.intro.title': "Fadi küpün parçaları",
  'fadi.intro.text': "Fadi küp (Mozaik küp de denir) 4x4 gibi görünür ama köşelerinin çevresinde, iki derinlikte döner. Sekiz köşesi (üç renkli), on iki ortası (iki renkli; her kenarın ortasında, ucu üstünde duran kareler) ve yirmi dört kanadı (iki renkli; köşelerin yanındaki küçük üçgenler) vardır. Sığ dönüş bir köşeyi yerinde çevirir ve üç kanadını döndürür; derin dönüş çevresindeki üç ortayı ve onların ötesindeki üç kanadı da götürür. Bir köşe yerinden hiç ayrılmaz. Renkler 3x3'teki gibi: beyaz üstte, sarı altta, yeşil önde, kırmızı sağda. Hareketini görmek için aşağıdan bir parça çeşidi seç.",
  'fadi.intro.corners': "Köşeler",
  'fadi.intro.middles': "Ortalar",
  'fadi.intro.wings': "Kanatlar",
  'fadi.notation.title': "Hamleler nasıl yazılır",
  'fadi.notation.text': "Bir dönüş köşesinin adını alır: `UFR` üst-ön-sağ. Yalın ad sığ dönüştür: köşe ve üç kanadı, üçte bir tur, köşeye bakınca saat yönünde. Sonuna w gelince derin dönüş olur: `UFRw` köşenin çevresindeki üç ortayı ve onların ötesindeki üç kanadı da götürür. ' öbür yöne çevirir.\n\nHer hamlenin oynatılışını görmek için aşağıdan ona bas.",
  'move.fadi.UFR': "`UFR`: üst-ön-sağ köşe üç kanadıyla yerinde döner, köşeden bakınca saat yönünde.",
  'move.fadi.UFRi': "`UFR'`: aynı köşe ve kanatlar öbür yöne.",
  'move.fadi.UFRw': "`UFRw`: derin dönüş: köşe, üç kanadı, çevresindeki üç orta ve onların ötesindeki üç kanat.",
  'move.fadi.UFRwi': "`UFRw'`: aynı derin dönüş öbür yöne.",
  'move.fadi.UBRw': "`UBRw`: üst-arka-sağ köşenin derin dönüşü.",
  'fadi.corners.title': "1. Köşeler",
  'fadi.corners.text': "Hedef: her köşe, renkleri doğru yüzlerde olacak şekilde dönük. Bir köşe yerinden hiç ayrılmaz, bu yüzden kendi sığ dönüşü onu düzeltir; kanatlar ve ortalar sonraki adımlarda düzelir.",
  'fadi.corners.clock': "Saat yönünde dönük",
  'fadi.corners.clock.text': "Üst-ön-sağ köşe saat yönünde dönmüş: `UFR'` onu geri çevirir.",
  'fadi.corners.anti': "Öbür yöne dönük",
  'fadi.corners.anti.text': "Üst-ön-sağ köşe saat yönünün tersine dönmüş: `UFR` onu geri çevirir.",
  'fadi.middles.title': "2. Ortalar",
  'fadi.middles.text': "Hedef: her orta yerinde, köşeler korunarak. İki derin dönüş ve geri alınmaları üç ortayı döndürür. Kanatlar da onlarla döner; son adımda düzelir.",
  'fadi.middles.right': "Üçü dönüyor",
  'fadi.middles.right.text': "Üst ön orta üst sağa, üst sağdaki arka sağa, arka sağdaki üst öne gider: `UFRw UBRw UFRw' UBRw'`.",
  'fadi.middles.left': "Öbür yöne",
  'fadi.middles.left.text': "Üst ön orta arka sağa, arka sağdaki üst sağa, üst sağdaki üst öne gider: `UBRw UFRw UBRw' UFRw'`.",
  'fadi.wings.title': "3. Kanatlar",
  'fadi.wings.text': "Hedef: bulmacanın tamamı. Bir sığ dönüş, yanındaki köşenin derin dönüşü ve bunların geri alınması yalnızca üç kanadı döndürür. Kanatlar, birbirine hiç karışmayan on ikişerlik iki ailedir: dört köşenin (üst-ön-sağ, üst-arka-sol, alt-ön-sol, alt-arka-sağ) yanındakiler ve öbür dördünün yanındakiler.",
  'fadi.wings.right': "Üçü dönüyor",
  'fadi.wings.right.text': "Üst ön kenarda üst-ön-sağ köşenin yanındaki kanat, üst sağ kenarda aynı köşenin yanına gider; oradaki arka sağ kenarın alt yarısına gider, o da üst öne gelir: `UFR UBRw UFR' UBRw'`.",
  'fadi.wings.left': "Öbür yöne",
  'fadi.wings.left.text': "Üst ön kenarda üst-ön-sağ köşenin yanındaki kanat arka sağ kenarın alt yarısına gider; oradaki üst sağ kenarda aynı köşenin yanına gider, o da üst öne gelir: `UBRw UFR UBRw' UFR'`.",
  'fadi.wings.other': "Öbür aile",
  'fadi.wings.other.text': "Üst ön kenarda üst-ön-sol köşenin yanındaki kanat arka sağ kenarın üst yarısına gider; oradaki üst sağ kenarda üst-arka-sağ köşenin yanına gider, o da üst öne gelir: `UBR UFRw UBR' UFRw'`.",
  'clock.method': "Önce ilk yüz, sonra arka yüz",
  'clock.intro.title': "Rubik's Clock'un parçaları",
  'clock.intro.text': "Saatin her yüzünde dokuz kadran, köşelerinde dört pim ve dört çark var. Yukarıdaki bir pimin köşesindeki çark, öndeki yüzde o köşenin dört kadranını birlikte çevirir. Köşe kadranları arkadakilere dişliyle bağlı: öndeki köşe döndükçe arkasındaki köşe ters yöne döner.\n\nHamleler WCA'nın yazdığı gibi: önce yukarıdaki pimler (tek pim «UR» gibi, iki pim «U» gibi, dördü de «ALL»), sonra kaç saat ve yönü: `UR3+` saat yönünde üç saat, `ALL2-` saat yönünün tersine iki saat. `y2` saati ters çevirir; sol ile sağ yer değiştirir.",
  'clock.intro.dials': "Kadranlar",
  'clock.intro.pins': "Pimler ve çarklar",
  'clock.cross.title': "1. İlk yüzün ortaları",
  'clock.cross.text': "Hedef: öndeki yüzün ortası ve dört kenar ortası 12'de. Önce ortaları aynı saate getir, sonra «ALL» ile dokuzunu birlikte 12'ye çevir.",
  'clock.cross.top': "Üst orta farklı",
  'clock.cross.top.text': "Üst orta 1'i, öbür dört orta 11'i gösteriyor: `D2+` alttakileri de 1'e getirir, `ALL1-` hepsini 12'ye çevirir.",
  'clock.corners.title': "2. İlk yüzün köşeleri",
  'clock.corners.text': "Hedef: öndeki dokuz kadranın hepsi 12'de, ortalar yerinde kalır. Bir köşe, öbür sekiz kadran onun saatine getirilip dokuzu birlikte geri çevrilerek düzelir. Arkadaki köşeler bunlara dişliyle bağlı olduğundan onlar da düzelir.",
  'clock.corners.right': "Sağ üst köşe",
  'clock.corners.right.text': "Sağ üst köşe 2'yi gösteriyor: `DL2-` `D2+` `L2+` öbür sekiz kadranı da 2'ye getirir, `ALL2-` dokuzunu 12'ye çevirir.",
  'clock.corners.left': "Sol üst köşe",
  'clock.corners.left.text': "Sol üst köşe 11'i gösteriyor: `DR1+` `R1-` `D1-` öbür sekizi de 11'e getirir, `ALL1+` dokuzunu 12'ye çevirir.",
  'clock.back.title': "3. Arka yüz",
  'clock.back.text': "Hedef: bütün saat. `y2` ile saati çevir; arkanın ortaları ilk yüzünkiler gibi düzelir. İlk yüzün köşeleri arkadakilerle birlikte döner ve onlarla 12'ye gelir; sonunda `y2` ilk yüzü yine öne getirir.",
  'clock.back.all': "Arkanın hepsi aynı",
  'clock.back.all.text': "Arkadaki dokuz kadran 3'ü, öndeki köşeler 9'u gösteriyor: `y2` saati çevirir, `ALL3-` dokuzunu 12'ye getirir (öndeki köşeler de onlarla döner), `y2` ilk yüzü öne getirir.",
  'clock.back.plus': "Arkada artı",
  'clock.back.plus.text': "Arkanın dört kenar ortası 1'i, ortası 2'yi gösteriyor: `y2` sonrası `U1-` `R1-` `D1-` `L1-` dokuz kadranı da 10'a getirir, `ALL2+` hepsini 12'ye çevirir, `y2` ilk yüzü öne getirir.",
  // ---------- Pyraminx Duo, Master Skewb, Rex ----------
  'pyraminxduo.method': "Önce köşeler, sonra merkezler ikişer ikişer",
  'pyraminxduo.intro.title': "Pyraminx Duo'nun parçaları",
  'pyraminxduo.intro.text': "Pyraminx Duo dört köşesinin çevresinde döner. Sekiz parçası vardır: dört köşe (üç renkli) ve her yüzün ortasında bir merkez (tek renkli). Bir dönüş köşeyi yerinde çevirir ve yanındaki üç merkezi üçte bir tur götürür; dördüncü merkez ve öbür köşeler yerinde kalır. Bir köşe yerinden hiç ayrılmaz.",
  'pyraminxduo.intro.corners': "Köşeler",
  'pyraminxduo.intro.centres': "Merkezler",
  'pyraminxduo.notation.title': "Hamleler nasıl yazılır",
  'pyraminxduo.notation.text': "Bir dönüş köşesinin harfini alır: `U` üst, `L` sol, `R` sağ, `B` arka köşe. O köşeyi ve yanındaki üç merkezi üçte bir tur, köşeden bakınca saat yönünde çevirir. ' öbür yöne çevirir. Aşağıdaki her hamleye basınca oynanır.",
  'move.pyraminxduo.U': "`U`: üst köşe ve yanındaki üç merkez döner, köşeden bakınca saat yönünde.",
  'move.pyraminxduo.Ui': "`U'`: aynı köşe ve merkezler öbür yöne.",
  'move.pyraminxduo.L': "`L`: sol köşe ve üç merkezi.",
  'move.pyraminxduo.R': "`R`: sağ köşe ve üç merkezi.",
  'move.pyraminxduo.B': "`B`: arka köşe ve üç merkezi.",
  'pyraminxduo.corners.title': "1. Köşeler",
  'pyraminxduo.corners.text': "Hedef: her köşe, renkleri doğru yüzlerde olacak şekilde dönük. Bir köşe yerinden hiç ayrılmaz, bu yüzden kendi dönüşü onu düzeltir; merkezler sonraki adımda.",
  'pyraminxduo.corners.clock': "Saat yönünde dönük",
  'pyraminxduo.corners.clock.text': "Üst köşe saat yönünde dönmüş: `U'` onu geri çevirir.",
  'pyraminxduo.corners.anti': "Öbür yöne dönük",
  'pyraminxduo.corners.anti.text': "Üst köşe saat yönünün tersine dönmüş: `U` onu geri çevirir.",
  'pyraminxduo.centres.title': "2. Merkezler",
  'pyraminxduo.centres.text': "Hedef: bulmacanın tamamı. Bir köşe, sonraki ve ikisi geri: dört merkez ikişer ikişer yer değiştirir, köşeler yolda döner ve geri gelir.",
  'pyraminxduo.centres.right': "İki çift",
  'pyraminxduo.centres.right.text': "Dört merkez ikişer ikişer yer değiştirir: `U L U' L'`.",
  'pyraminxduo.centres.left': "Öbür çiftler",
  'pyraminxduo.centres.left.text': "Burada başka çiftler yer değiştirmiş: `U R U' R'`. Üçüncü olasılık `U B U' B'` ile çözülür.",
  'masterskewb.notation.title': "Hamleler nasıl yazılır",
  'masterskewb.notation.text': "Bir dönüş köşesinin adını alır: `UFR` üst-ön-sağ, `UBR` üst-arka-sağ, `DFL` alt-ön-sol. Sekiz köşenin hepsi döner. Dönüş o köşenin çevresindeki parçaları üçte bir tur, köşeden bakınca saat yönünde çevirir; ' öbür yöne. «(…)x2» parantezdekini iki kez oynatır. Aşağıdaki her hamleye basınca oynanır.",
  'move.masterskewb.UFR': "`UFR`: üst-ön-sağ köşenin çevresindeki parçalar döner, köşeden bakınca saat yönünde.",
  'move.masterskewb.UFRi': "`UFR'`: aynı parçalar öbür yöne.",
  'move.masterskewb.UBR': "`UBR`: üst-arka-sağ köşenin çevresi.",
  'move.masterskewb.DFL': "`DFL`: alt-ön-sol köşenin çevresi.",
  'masterskewb.places.title': "1. Köşe grupları",
  'masterskewb.places.text': "Sekiz köşe iki dörtlü gruptur; bir gruptaki köşeler hiçbir kenarda yan yana gelmez, hep çapraz durur. Her grupta kendi yerinde duran köşeleri say (dönük durması önemli değil). Dördü de yerinde ya da hiçbiri yerinde değilse o grup hazır. Yalnız biri yerindeyse, bulmacanın içinden onun tam karşısına düşen köşeyi bir yöne ya da öbür yöne bir kez çevir: grubun dördü de yerine gelir. Sonraki adımlar bu düzeni bozmaz; atlanırsa son adım bitmeyebilir.",
  'masterskewb.places.clock': "Saat yönünde",
  'masterskewb.places.clock.text': "Dörtlüde yalnız alt-arka-sol köşe yerinde; karşısındaki köşeyi çevir: `UFR`.",
  'masterskewb.places.anti': "Öbür yöne",
  'masterskewb.places.anti.text': "Aynı durum, öbür yöne: `UFR'`.",
  'masterskewb.edges.title': "2. Kenarlar",
  'masterskewb.edges.text': "Hedef: on iki kenar yerinde, renkleri doğru yüzlerde. Kenarların yerini görmek kolaydır; öbür parçalar sonraki adımlarda. Bir köşe çifti ileri geri bir kez çevrilince kenarlar yer değiştirir.",
  'masterskewb.edges.one': "Bir kez",
  'masterskewb.edges.one.text': "Kenarlar bir köşe çiftiyle karışmış: `UFR UBR UFR' UBR'` onları yerine götürür.",
  'masterskewb.edges.two': "İki kez",
  'masterskewb.edges.two.text': "Aynı çift iki kez: `(UFR UBR UFR' UBR')x2`.",
  'masterskewb.intro.edges': "Kenarlar",
  'masterskewb.intro.centres': "Merkezler",
  'masterskewb.centres.title': "3. Merkezler",
  'rex.notation.title': "Hamleler nasıl yazılır",
  'rex.notation.text': "Bir dönüş köşesinin adını alır: `UFR` üst-ön-sağ, `UBR` üst-arka-sağ, `DFL` alt-ön-sol. Sekiz köşenin hepsi döner. Dönüş o köşenin çevresindeki parçaları üçte bir tur, köşeden bakınca saat yönünde çevirir; ' öbür yöne. «(…)x2» parantezdekini iki kez oynatır. Aşağıdaki her hamleye basınca oynanır.",
  'move.rex.UFR': "`UFR`: üst-ön-sağ köşenin çevresindeki parçalar döner, köşeden bakınca saat yönünde.",
  'move.rex.UFRi': "`UFR'`: aynı parçalar öbür yöne.",
  'move.rex.UBR': "`UBR`: üst-arka-sağ köşenin çevresi.",
  'move.rex.DFL': "`DFL`: alt-ön-sol köşenin çevresi.",
  'rex.edges.title': "1. Kenarlar",
  'rex.edges.text': "Hedef: on iki kenar yerinde, renkleri doğru yüzlerde. Kenarların iki rengi vardır, bu yüzden yerleri en kolay bulunur; öbür parçalar sonraki adımlarda. Bir köşe çifti ileri geri bir kez çevrilince kenarlar yer değiştirir.",
  'rex.edges.one': "Bir kez",
  'rex.edges.one.text': "Kenarlar bir köşe çiftiyle karışmış: `UFR UBR UFR' UBR'` onları yerine götürür.",
  'rex.edges.two': "İki kez",
  'rex.edges.two.text': "Aynı çift iki kez: `(UFR UBR UFR' UBR')x2`.",
  'rex.intro.edges': "Kenarlar",
  'rex.intro.centres': "Merkezler",
  'rex.centres.title': "2. Merkezler",
  'masterskewb.method': "Köşe grupları, kenarlar, merkezler, kanatlar, köşeler",
  'masterskewb.intro.title': "Master Skewb'ün parçaları",
  'masterskewb.intro.text': "Master Skewb, Skewb gibi sekiz köşesinin çevresinde döner, ama her yüzü daha çok parçaya bölünmüştür: sekiz köşe (üç renkli), on iki kenar (iki renkli), her yüzün ortasında bir merkez ve merkezin çevresinde dört kanat (tek renkli). Hiçbir dönüş öbür parçaları rahat bırakmaz; bu yüzden parçalar türlerine göre sırayla, bitmiş türleri bozmayan hamlelerle çözülür.",
  'masterskewb.intro.corners': "Köşeler",
  'masterskewb.intro.wings': "Kanatlar",
  'masterskewb.centres.text': "Hedef: altı merkez de yerinde, kenarlar bozulmadan. Bir köşe çifti üç kez ileri geri çevrilince kenarlar yerine döner, merkezler ve kanatlar yer değiştirir.",
  'masterskewb.centres.three': "Üç kez",
  'masterskewb.centres.three.text': "Çift üç kez, kenarlar yerinde kalır: `(UFR UBR UFR' UBR')x3`.",
  'masterskewb.centres.far': "Karşı köşelerle",
  'masterskewb.centres.far.text': "Birbirine değmeyen iki köşe iki kez: `(UFR DFL UFR' DFL')x2`; kenarlar yerinde kalır.",
  'masterskewb.wings.title': "4. Kanatlar",
  'masterskewb.wings.text': "Hedef: yirmi dört kanat da yerinde, kenarlar ve merkezler bozulmadan. Bir çift, başka bir çiftle karşılıklı oynanınca yalnız kanatlar ve köşeler yer değiştirir; köşeler son adımda.",
  'masterskewb.wings.right': "Bir yöne",
  'masterskewb.wings.right.text': "Kanatlar dolaşır: `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'masterskewb.wings.left': "Öbür yöne",
  'masterskewb.wings.left.text': "Öbür yöne: `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  'masterskewb.corners.title': "5. Köşeler",
  'masterskewb.corners.text': "Hedef: bulmacanın tamamı. Aynı karşılıklı oyun, son dönüşü uzak köşede olunca yalnız köşeleri değiştirir. Genelde üç ile beş oynayış gerekir: aralarda bulmacayı başka bir köşesi öne gelecek biçimde tut ve iki hamle dizisinden birini dene.",
  'masterskewb.corners.right': "Bir yöne",
  'masterskewb.corners.right.text': "Dört köşe ikişer ikişer yer değiştirir: `UFR DFL' UFR' DFL UBL DFL' UFR DFL UFR' UBL'`.",
  'masterskewb.corners.left': "Öbür yöne",
  'masterskewb.corners.left.text': "Öbür yöne: `UFR DFL' UFR' DFL UBL' DFL' UFR DFL UFR' UBL`.",
  'rex.method': "Kenarlar, merkezler, yapraklar",
  'rex.intro.title': "Rex küpün parçaları",
  'rex.intro.text': "Rex küp sekiz köşesinin çevresinde döner; kesikler düz değil, yüzlerin üstünde yay çizer. Kırk iki parçası vardır: her yüzün ortasında bir merkez, merkezin çevresinde dört yaprak (tek renkli) ve on iki kenar (iki renkli). Köşede kendi parçası yoktur; bir dönüş köşenin çevresindeki üç merkezi, dokuz yaprağı ve üç kenarı götürür. Parçalar türlerine göre sırayla çözülür.",
  'rex.intro.petals': "Yapraklar",
  'rex.centres.text': "Hedef: altı merkez de yerinde, kenarlar bozulmadan. Birbirine değmeyen iki köşe iki kez ileri geri çevrilince kenarlar yerinde kalır; merkezler ve yapraklar yer değiştirir.",
  'rex.centres.far': "Karşı köşelerle",
  'rex.centres.far.text': "Birbirine değmeyen iki köşe iki kez: `(UFR DFL UFR' DFL')x2`; kenarlar yerinde kalır.",
  'rex.centres.other': "Başka bir çift",
  'rex.centres.other.text': "Üst-ön-sağ ve üst-arka-sol iki kez: `(UFR UBL UFR' UBL')x2`.",
  'rex.petals.title': "3. Yapraklar",
  'rex.petals.text': "Hedef: bulmacanın tamamı. Bir çift, başka bir çiftle karşılıklı oynanınca yalnız yapraklar yer değiştirir.",
  'rex.petals.right': "Bir yöne",
  'rex.petals.right.text': "Yapraklar dolaşır: `UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'`.",
  'rex.petals.left': "Öbür yöne",
  'rex.petals.left.text': "Öbür yöne: `UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR`.",
  // ---------- Bicube ----------
  'bicube.method': "Yalnız dönebilen yüzlerle, adım adım geri",
  'bicube.intro.title': "Bicube'un parçaları",
  'bicube.intro.text': "Bicube bir 3x3'tür, ama parçaları bloklar hâlinde birbirine yapışıktır: yedi köşe birer kenarla, dört kenar birer merkezle, bir kenar da iki merkezle. Tek başına kalan parça bir köşedir. Bir yüz ancak hiçbir blok onun kesiminin iki yanına taşmıyorsa döner; bu yüzden her durumda yalnız birkaç yüz dönebilir.",
  'bicube.intro.blocks': "Bloklar",
  'bicube.intro.free': "Serbest köşe",
  'bicube.notation.title': "Hamleler nasıl yazılır",
  'bicube.notation.text': "Hamleler 3x3'teki gibidir: `U` üst, `R` sağ, `F` ön, «D» alt, «L» sol, «B» arka katman; «'» ters yön, «2» yarım tur. Çözülmüş küpte yalnız üst, sağ ve ön döner; öbürleri bir blok kesimin üstüne düştüğü için kilitlidir.",
  'move.bicube.U': "`U`: üst katman, üstten bakınca saat yönünde.",
  'move.bicube.Ui': "`U'`: üst katman öbür yöne.",
  'move.bicube.R': "`R`: sağ katman, sağdan bakınca saat yönünde.",
  'move.bicube.F': "`F`: ön katman, önden bakınca saat yönünde.",
  'bicube.solve.title': "1. Bütün küp",
  'bicube.solve.text': "Hedef: bütün küp. Bloklar yüzünden kısa formüller çoğu durumda yapılamaz; uygulama her an dönebilen yüzler arasından en kısa yolu bulur. Kısa karışıklıkları elle geri almak, hangi yüzün ne zaman açıldığını öğretir.",
  'bicube.solve.two': "İki hamle",
  'bicube.solve.two.text': "İki hamleyle karışmış: `R U` geri getirir.",
  'bicube.solve.three': "Üç hamle",
  'bicube.solve.three.text': "Üç hamleyle karışmış: «R F' U'» geri getirir; her hamleden sonra hangi yüzlerin açıldığına bak.",
};
