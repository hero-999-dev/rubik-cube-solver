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
};
