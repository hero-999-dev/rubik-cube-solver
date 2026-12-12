// The app's words in its three languages. The code is written in Turkish: a Turkish text is its own
// key, and WORDS gives for it the English and the Polish one, in that order. {name} stands for a
// part put in when the text is shown.
export const LANGS = { tr: 'Türkçe', en: 'English', pl: 'Polski' };
const ORDER = ['en', 'pl'];

export const WORDS = {
  // ---- the page ----
  'Küp türü': ['Puzzle type', 'Rodzaj kostki'],
  'Küpün üstünde sürükle: katmanı çevir · Boşlukta ya da sağ tuşla sürükle: küpün çevresinde serbestçe dön · Tekerlek: yakınlaş': [
    'Drag on the cube: turn a layer · Drag in the empty space or with the right button: move freely round the cube · Wheel: zoom',
    'Przeciągnij po kostce: obróć warstwę · Przeciągnij po pustym miejscu lub prawym przyciskiem: swobodnie obracaj widok wokół kostki · Kółko: przybliż'],
  'Küpün açılımı': ['The cube unfolded', 'Siatka kostki'],
  'Görünüm': ['View', 'Widok'],
  'Yalnızca 3D küp': ['The 3D cube only', 'Tylko kostka 3D'],
  'Açılım': ['Unfolded', 'Siatka'],
  'İkisi': ['Both', 'Oba'],
  'Yalnızca küpün düz serilmiş hali': ['Only the cube laid flat', 'Tylko kostka rozłożona na płasko'],
  '3D küp ile açılımı yan yana': ['The 3D cube and the unfolded one side by side', 'Kostka 3D i jej siatka obok siebie'],
  'Bu bulmacanın düz açılımı yok': ['This puzzle has no flat net', 'Ta układanka nie ma płaskiej siatki'],
  'Çözüm adımları': ['Solution steps', 'Kroki rozwiązania'],
  'Başa dön': ['Back to the start', 'Na początek'],
  'Önceki adım (←)': ['Previous step (←)', 'Poprzedni krok (←)'],
  'Önceki adım': ['Previous step', 'Poprzedni krok'],
  'Oynat / duraklat (boşluk)': ['Play / pause (space)', 'Odtwórz / wstrzymaj (spacja)'],
  'Sonraki adım (→)': ['Next step (→)', 'Następny krok (→)'],
  'Sonraki adım': ['Next step', 'Następny krok'],
  'Sona git': ['Go to the end', 'Na koniec'],
  'Hız': ['Speed', 'Szybkość'],
  'Sağa doğru hızlanır': ['Faster to the right', 'W prawo szybciej'],
  'Çözümü kapat': ['Close the solution', 'Zamknij rozwiązanie'],
  'Kapat': ['Close', 'Zamknij'],
  'Elle çevirme': ['Turning by hand', 'Obracanie ręczne'],
  'Katman': ['Layer', 'Warstwa'],
  'geniş': ['wide', 'szeroko'],
  'Boyama rengi': ['Paint colour', 'Kolor malowania'],
  'Karıştır': ['Scramble', 'Pomieszaj'],
  'Sıfırla': ['Reset', 'Resetuj'],
  'Geri al': ['Undo', 'Cofnij'],
  'Tuşların kaçıncı katmanı çevireceği: 1 dış yüz, büyüdükçe içe doğru': ['Which layer the turn keys turn: 1 is the outer face, higher goes further in', 'Którą warstwę obracają przyciski: 1 to zewnętrzna ściana, wyższe idą w głąb'],
  'Dış yüzden seçilen katmana kadar hepsi birlikte döner': ['Every layer from the outer face to the chosen one turns together', 'Wszystkie warstwy od zewnętrznej ściany do wybranej obracają się razem'],
  'Katman 1: tuşlar dış yüzü çevirir. Büyük bir sayı seçersen içteki dilim döner; «geniş» ile dıştan o katmana kadar hepsi birlikte döner.': [
    'Layer 1: the keys turn the outer face. Pick a higher number to turn an inner slice; with «wide», every layer from the outside to that one turns together.',
    'Warstwa 1: przyciski obracają zewnętrzną ścianę. Wybierz większą liczbę, by obrócić wewnętrzny plaster; z «szeroko» obracają się razem wszystkie warstwy od zewnątrz do niej.'],
  'Tuşlar dıştaki {d} katmanı birlikte çevirir: R → sağdaki {d} katman ({d}Rw).': [
    'The keys turn the outer {d} layers together: R → the {d} layers on the right ({d}Rw).',
    'Przyciski obracają razem {d} zewnętrzne warstwy: R → {d} warstwy z prawej ({d}Rw).'],
  'Tuşlar yalnızca dıştan {d}. katmanı çevirir, dış yüz yerinde kalır: R → sağdan {d}. dilim ({d}R).': [
    'The keys turn only layer {d} from the outside; the outer face stays: R → slice {d} from the right ({d}R).',
    'Przyciski obracają tylko {d}. warstwę od zewnątrz, zewnętrzna ściana zostaje: R → {d}. plaster od prawej ({d}R).'],
  'Kendi bilgisayarında kendi yapay zekânla konuşmak istersen': ['To talk with your own AI on your own computer,', 'Aby rozmawiać z własnym AI na własnym komputerze,'],
  'uygulamayı indirebilirsin': ['download the app', 'pobierz aplikację'],
  'Masaüstü sürümü: Windows, macOS, Linux': ['Desktop app: Windows, macOS, Linux', 'Aplikacja na komputer: Windows, macOS, Linux'],
  'İleri al': ['Redo', 'Ponów'],
  'Son değişikliği geri al (Ctrl+Z)': ['Undo the last change (Ctrl+Z)', 'Cofnij ostatnią zmianę (Ctrl+Z)'],
  'Geri alınanı yeniden yap (Ctrl+Y)': ['Redo what was undone (Ctrl+Y)', 'Ponów cofniętą zmianę (Ctrl+Y)'],
  'Çözüm yolu': ['Way of solving', 'Sposób rozwiązania'],
  'Çöz': ['Solve', 'Rozwiąż'],
  'Sohbet': ['Chat', 'Czat'],
  'Yeni': ['New', 'Nowy'],
  'Sohbeti sıfırla': ['Start the chat anew', 'Zacznij czat od nowa'],
  'Ayarlar': ['Settings', 'Ustawienia'],
  'Fotoğraf ekle': ['Add a photo', 'Dodaj zdjęcie'],
  'Küpün üstünde kaydır: katmanı çevir · Boşlukta kaydır: küpü döndür · İki parmak: yakınlaş': ['Swipe on the puzzle: turn a layer · Swipe beside it: turn the puzzle around · Two fingers: zoom', 'Przesuń po kostce: obróć warstwę · Przesuń obok: obróć kostkę · Dwa palce: przybliż'],
  'Kamera': ['Camera', 'Aparat'],
  'Galeri': ['Gallery', 'Galeria'],
  'Tuşlar': ['Keys', 'Przyciski'],
  'Fotoğraflar': ['Photos', 'Zdjęcia'],
  'Paneller': ['Panels', 'Panele'],
  'Bunlar çözülmüş hâlinden beri yapılan hamlelerin tersi: en kısa yol onları geri almak.': ['These undo the moves made since it was solved: taking them back is the shortest way.', 'To cofnięcie ruchów wykonanych od ułożenia: ich wycofanie to najkrótsza droga.'],
  'Kısa bir aramayla bulundu: bundan az hamleli yol yok.': ['Found by a short search: there is no way with fewer turns.', 'Znalezione krótkim przeszukaniem: nie ma drogi z mniejszą liczbą ruchów.'],
  'Kısa bir aramayla bulundu.': ['Found by a short search.', 'Znalezione krótkim przeszukaniem.'],
  'Fotoğraf çek': ['Take a photo', 'Zrób zdjęcie'],
  'Fotoğraf at ya da yaz…': ['Drop a photo or write…', 'Upuść zdjęcie albo napisz…'],
  'Mesaj': ['Message', 'Wiadomość'],
  'Gönder': ['Send', 'Wyślij'],
  'Dil': ['Language', 'Język'],
  'Tema': ['Theme', 'Motyw'],
  'Koyu': ['Dark', 'Ciemny'],
  'Açık': ['Light', 'Jasny'],
  'Yapay zekâ aracı': ['AI tool', 'Narzędzie AI'],
  'Bu bilgisayardaki yapay zekâ araçlarını yeniden ara': ['Search this computer for AI tools again', 'Wyszukaj ponownie narzędzia AI na tym komputerze'],
  'Yeniden ara': ['Search again', 'Szukaj ponownie'],
  'Model': ['Model', 'Model'],
  'Düşünme': ['Thinking', 'Myślenie'],
  'Uygulama, bu bilgisayarda kurulu araçları kendisi bulur. Hangisini seçersen seç aynı uygulama rehberini alır ve yalnızca okuyabilir: dosya yazamaz, komut çalıştıramaz. Fotoğraflar bu bilgisayarda kalır; yalnızca seçtiğin araç okur.': [
    'The app finds the tools installed on this computer by itself. Whichever you choose gets the same app guide and can only read: it cannot write files or run commands. Photos stay on this computer; only the tool you chose reads them.',
    'Aplikacja sama znajduje narzędzia zainstalowane na tym komputerze. Każde z nich dostaje ten sam przewodnik aplikacji i może tylko czytać: nie zapisuje plików ani nie uruchamia poleceń. Zdjęcia zostają na tym komputerze; czyta je tylko wybrane narzędzie.'],
  'Rehberi göster': ['Show the guide', 'Pokaż przewodnik'],
  'Vazgeç': ['Cancel', 'Anuluj'],
  'Kaydet': ['Save', 'Zapisz'],
  'Araçların rehberi': ['The tools’ guide', 'Przewodnik narzędzi'],
  'Sohbetten çağrılan her araç, uygulamanın içinde nasıl çalışacağını bu metinden öğrenir.': [
    'Every tool called from the chat learns from this text how to work inside the app.',
    'Każde narzędzie wywołane z czatu dowiaduje się z tego tekstu, jak pracować w aplikacji.'],
  'Fotoğrafları bırak': ['Drop the photos', 'Upuść zdjęcia'],

  // ---- names ----
  'Süper 3x3': ['Super 3x3', 'Super 3x3'],
  'Oktahedron': ['Octahedron', 'Ośmiościan'],
  'Fıçı': ['Barrel', 'Beczka'],
  'Beyaz': ['White', 'Biały'],
  'Sarı': ['Yellow', 'Żółty'],
  'Kırmızı': ['Red', 'Czerwony'],
  'Turuncu': ['Orange', 'Pomarańczowy'],
  'Yeşil': ['Green', 'Zielony'],
  'Mavi': ['Blue', 'Niebieski'],
  'Üst': ['Top', 'Góra'],
  'Alt': ['Bottom', 'Dół'],
  'Sağ': ['Right', 'Prawo'],
  'Sol': ['Left', 'Lewo'],
  'Ön': ['Front', 'Przód'],
  'Arka': ['Back', 'Tył'],
  'Boya': ['Paint', 'Maluj'],
  '{colour} — seç, sonra bir kareye tıkla': ['{colour} — pick it, then click a square', '{colour} — wybierz, potem kliknij pole'],
  'Dama tahtası': ['Checkerboard', 'Szachownica'],
  'Altı nokta': ['Six spots', 'Sześć kropek'],
  'Küp içinde küp': ['Cube in a cube', 'Kostka w kostce'],
  'Süper çevirme (bütün kenarlar ters)': ['Superflip (every edge flipped)', 'Superflip (wszystkie krawędzie odwrócone)'],

  // ---- the cube laid flat ----
  'Aşağıdan bir renk seç, sonra kareye tıkla: 3D küp de aynı anda boyanır.': [
    'Pick a colour below, then click a square: the 3D cube is painted at the same time.',
    'Wybierz kolor na dole, potem kliknij pole: kostka 3D zostanie pomalowana jednocześnie.'],
  'İki parçaya sırayla tıkla: yer değiştirirler. Aynı parçaya iki kez tıkla: yerinde döner. Açık renk = yüksek parça.': [
    'Click two pieces one after the other: they change places. Click the same piece twice: it turns where it is. Lighter = taller piece.',
    'Kliknij kolejno dwa elementy: zamienią się miejscami. Kliknij dwa razy ten sam element: obróci się w miejscu. Jaśniejszy kolor = wyższy element.'],
  'Küpün altı yüzü düz serilmiş hali; küpü çevirdikçe değişir.': [
    'The six faces of the cube laid flat; it changes as you turn the cube.',
    'Sześć ścian kostki rozłożonych na płasko; zmienia się, gdy obracasz kostkę.'],

  // ---- one turn in words ----
  'yarım tur çevir (180°)': ['a half turn (180°)', 'o pół obrotu (180°)'],
  'saat yönünün tersine çevir ({d}°)': ['anticlockwise ({d}°)', 'przeciwnie do ruchu wskazówek zegara ({d}°)'],
  'saat yönünde çevir ({d}°)': ['clockwise ({d}°)', 'zgodnie z ruchem wskazówek zegara ({d}°)'],
  'Sağ ile sol arasındaki orta katmanı, sol yüze bakarak {how}': [
    'Turn the middle layer between right and left {how}, looking at the left face',
    'Obróć środkową warstwę między prawą a lewą ścianą {how}, patrząc na lewą ścianę'],
  'Üst ile alt arasındaki orta katmanı, alt yüze bakarak {how}': [
    'Turn the middle layer between top and bottom {how}, looking at the bottom face',
    'Obróć środkową warstwę między górną a dolną ścianą {how}, patrząc na dolną ścianę'],
  'Ön ile arka arasındaki orta katmanı, ön yüze bakarak {how}': [
    'Turn the middle layer between front and back {how}, looking at the front face',
    'Obróć środkową warstwę między przednią a tylną ścianą {how}, patrząc na przednią ścianę'],
  '{from} {n}. katmanı, o yüze bakarak {how}': ['Turn layer {n} {from} {how}, looking at that face', 'Obróć {n}. warstwę {from} {how}, patrząc na tę ścianę'],
  '{what} {how}': ['Turn {what} {how}', 'Obróć {what} {how}'],
  '{what}, {look} {how}': ['Turn {what} {how}, {look}', 'Obróć {what} {how}, {look}'],
  'Üstten': ['from the top', 'od góry'],
  'Alttan': ['from the bottom', 'od dołu'],
  'Sağdan': ['from the right', 'od prawej'],
  'Soldan': ['from the left', 'od lewej'],
  'Önden': ['from the front', 'od przodu'],
  'Arkadan': ['from the back', 'od tyłu'],
  'Üst yüzü': ['the top face', 'górną ścianę'],
  'Alt yüzü': ['the bottom face', 'dolną ścianę'],
  'Sağ yüzü': ['the right face', 'prawą ścianę'],
  'Sol yüzü': ['the left face', 'lewą ścianę'],
  'Ön yüzü': ['the front face', 'przednią ścianę'],
  'Arka yüzü': ['the back face', 'tylną ścianę'],
  'Arka-sağ yüzü': ['the back-right face', 'tylną prawą ścianę'],
  'Arka-sol yüzü': ['the back-left face', 'tylną lewą ścianę'],
  'Alt-sağ yüzü': ['the down-right face', 'dolną prawą ścianę'],
  'Alt-sol yüzü': ['the down-left face', 'dolną lewą ścianę'],
  'Alt-arka-sağ yüzü': ['the down-back-right face', 'dolną tylną prawą ścianę'],
  'Alt-arka-sol yüzü': ['the down-back-left face', 'dolną tylną lewą ścianę'],
  'o köşeye bakarak': ['looking at that corner', 'patrząc na ten róg'],
  'o yüze bakarak': ['looking at that face', 'patrząc na tę ścianę'],
  'üstten bakarak': ['looking from above', 'patrząc z góry'],
  'alttan bakarak': ['looking from below', 'patrząc z dołu'],
  'Sağ yarıyı ters çevir (180°)': ['Flip the right half over (180°)', 'Przewróć prawą połowę (180°)'],
  'üst': ['top', 'góra'],
  'alt': ['bottom', 'dół'],
  'ön': ['front', 'przód'],
  'arka': ['back', 'tył'],
  'sağ': ['right', 'prawo'],
  'sol': ['left', 'lewo'],
  '{c} köşenin çevresindeki yarıyı': ['the half around the {c} corner', 'połowę wokół rogu {c}'],
  '{c} yüzün çevresindeki yarıyı': ['the half around the {c} face', 'połowę wokół ściany {c}'],
  '{c} köşeyi üç parçasıyla': ['the {c} corner with its three pieces', 'róg {c} z jego trzema elementami'],
  'Üst köşeyi iki katmanıyla': ['the top corner with its two layers', 'górny róg z dwiema warstwami'],
  'Sol köşeyi iki katmanıyla': ['the left corner with its two layers', 'lewy róg z dwiema warstwami'],
  'Sağ köşeyi iki katmanıyla': ['the right corner with its two layers', 'prawy róg z dwiema warstwami'],
  'Arka köşeyi iki katmanıyla': ['the back corner with its two layers', 'tylny róg z dwiema warstwami'],
  'Üst köşenin yalnızca ucunu': ['only the tip of the top corner', 'sam czubek górnego rogu'],
  'Sol köşenin yalnızca ucunu': ['only the tip of the left corner', 'sam czubek lewego rogu'],
  'Sağ köşenin yalnızca ucunu': ['only the tip of the right corner', 'sam czubek prawego rogu'],
  'Arka köşenin yalnızca ucunu': ['only the tip of the back corner', 'sam czubek tylnego rogu'],
  'Üst katmanı': ['the top layer', 'górną warstwę'],
  'Alt katmanı': ['the bottom layer', 'dolną warstwę'],
  'Sağ yarıyı': ['the right half', 'prawą połowę'],
  'Sol yarıyı': ['the left half', 'lewą połowę'],
  'Ön yarıyı': ['the front half', 'przednią połowę'],
  'Arka yarıyı': ['the back half', 'tylną połowę'],
  'Sağ sırayı': ['the right row', 'prawy rząd'],
  'Sol sırayı': ['the left row', 'lewy rząd'],
  'Ön sırayı': ['the front row', 'przedni rząd'],
  'Arka sırayı': ['the back row', 'tylny rząd'],

  // ---- solving ----
  'Parça parça çöz': ['Solve piece by piece', 'Rozwiąż element po elemencie'],
  'En kısa yol': ['Shortest way', 'Najkrótsza droga'],
  'Katman katman (başlangıç yöntemi)': ['Layer by layer (beginner’s method)', 'Warstwa po warstwie (metoda dla początkujących)'],
  'Yalnızca alt artı': ['Only the bottom cross', 'Tylko dolny krzyż'],
  'Yalnızca alt katman': ['Only the bottom layer', 'Tylko dolna warstwa'],
  'Yalnızca ilk iki katman': ['Only the first two layers', 'Tylko dwie pierwsze warstwy'],
  'Desen: {name}': ['Pattern: {name}', 'Wzór: {name}'],
  'Köşeler ve orta kenarlar': ['Corners and middle edges', 'Rogi i środkowe krawędzie'],
  'Köşeler': ['Corners', 'Rogi'],
  'Kenarlar': ['Edges', 'Krawędzie'],
  'Şekil': ['Shape', 'Kształt'],
  'Parçalar': ['Pieces', 'Elementy'],
  'Kenar parçaları': ['Edge pieces', 'Elementy krawędzi'],
  'Merkezler': ['Centres', 'Środki'],
  'Kalanı (en kısa yol)': ['The rest (shortest way)', 'Reszta (najkrótsza droga)'],
  'Merkezlerin yönü': ['Direction of the centres', 'Obrót środków'],
  'Alt artı': ['Bottom cross', 'Dolny krzyż'],
  'Alt köşeler': ['Bottom corners', 'Dolne rogi'],
  'Orta katman kenarları': ['Middle layer edges', 'Krawędzie środkowej warstwy'],
  'Üst artı': ['Top cross', 'Górny krzyż'],
  'Üst yüz': ['Top face', 'Górna ściana'],
  'Üst köşelerin yeri': ['Place of the top corners', 'Położenie górnych rogów'],
  'Üst kenarların yeri': ['Place of the top edges', 'Położenie górnych krawędzi'],
  'Uçlar': ['Tips', 'Czubki'],
  'Küpü ekrandaki gibi tut': ['Hold the cube as on the screen', 'Trzymaj kostkę tak jak na ekranie'],
  'Küpü böyle tut — üstte {up}, önde {front} merkez': [
    'Hold the cube like this — top centre {up}, front centre {front}',
    'Trzymaj kostkę tak — środek na górze: {up}, środek z przodu: {front}'],
  'Bu çözüm yolu {name} küpünde yok. Çöz düğmesinin yanındaki listede olanlar geçerli.': [
    'The {name} has no such way of solving. The ones in the list beside the Solve button are the ones that work.',
    'Układanka {name} nie ma takiego sposobu rozwiązania. Dostępne są te z listy obok przycisku Rozwiąż.'],
  'Küp zaten çözülmüş.': ['The cube is already solved.', 'Kostka jest już ułożona.'],
  'Çözüm hesaplanırken küp değişti. Yeniden «Çöz»e bas.': [
    'The cube changed while the solution was being worked out. Press «Solve» again.',
    'Kostka zmieniła się podczas obliczania rozwiązania. Naciśnij «Rozwiąż» jeszcze raz.'],
  'Bu dizilim gerçek bir küpte oluşamaz: en az bir kare yanlış. Alttaki renklerden birini seçip yanlış karelere tıklayarak düzelt ya da daha net fotoğraf gönder.': [
    'This arrangement cannot come about on a real cube: at least one square is wrong. Pick one of the colours below and click the wrong squares to put them right, or send a clearer photo.',
    'Taki układ nie może powstać na prawdziwej kostce: co najmniej jedno pole jest błędne. Wybierz kolor na dole i kliknij błędne pola, żeby je poprawić, albo wyślij wyraźniejsze zdjęcie.'],
  'Çözücü hata verdi: {error}': ['The solver gave an error: {error}', 'Program rozwiązujący zgłosił błąd: {error}'],
  'Bu hedef zaten tamam; yapılacak hamle yok.': ['This goal is already reached; there is no move to make.', 'Ten cel jest już osiągnięty; nie ma żadnego ruchu do wykonania.'],
  'Hazır: {n} hamle.': ['Ready. Moves: {n}.', 'Gotowe. Liczba ruchów: {n}.'],
  'Aşamalar: {list}': ['Stages: {list}', 'Etapy: {list}'],
  '{hold}, sonra soldaki ▶ ile adım adım ilerle. Her hamlede yüze karşıdan baktığını düşün: saat yönü ona göre.': [
    '{hold}, then go step by step with ▶ on the left. At every move think of looking straight at that face: clockwise is meant from there.',
    '{hold}, potem przechodź krok po kroku przyciskiem ▶ po lewej. Przy każdym ruchu wyobraź sobie, że patrzysz na ścianę na wprost: kierunek zegara liczy się od tej strony.'],
  'Başlamak için ▶ (sonraki adım) ya da Oynat': ['To begin: ▶ (next step) or Play', 'Aby zacząć: ▶ (następny krok) albo Odtwórz'],
  '{step} — tamam ✔': ['{step} — done ✔', '{step} — gotowe ✔'],
  '⏸ Duraklat': ['⏸ Pause', '⏸ Wstrzymaj'],
  '▶ Oynat': ['▶ Play', '▶ Odtwórz'],

  // ---- photos ----
  'Gönderilen fotoğraf': ['Photo sent', 'Wysłane zdjęcie'],
  '“{name}” açılamadı. JPG ya da PNG olarak gönder (HEIC desteklenmiyor).': [
    '“{name}” could not be opened. Send it as JPG or PNG (HEIC is not supported).',
    'Nie udało się otworzyć „{name}”. Wyślij jako JPG albo PNG (HEIC nie jest obsługiwany).'],
  'Eklenecek fotoğraf {n}': ['Photo to add {n}', 'Zdjęcie do dodania {n}'],
  'Çıkar': ['Remove', 'Usuń'],
  'Büyüt': ['Enlarge', 'Powiększ'],
  'Sağa döndür': ['Turn right', 'Obróć w prawo'],
  'Sola döndür': ['Turn left', 'Obróć w lewo'],
  'Önceki fotoğraf': ['Previous photo', 'Poprzednie zdjęcie'],
  'Sonraki fotoğraf': ['Next photo', 'Następne zdjęcie'],
  'Fotoğraf {i}/{n}': ['Photo {i}/{n}', 'Zdjęcie {i}/{n}'],
  'Fotoğraf {n}: çıkar': ['Photo {n}: remove', 'Zdjęcie {n}: usuń'],
  'Fotoğraf {n}: büyüt': ['Photo {n}: enlarge', 'Zdjęcie {n}: powiększ'],
  'Fotoğraf {n}: sağa döndür': ['Photo {n}: turn right', 'Zdjęcie {n}: obróć w prawo'],
  'Bu fotoğraf hangi yüz?': ['Which face is this photo?', 'Którą ścianę pokazuje to zdjęcie?'],
  'Fotoğraf {n} hangi yüz': ['Which face photo {n} is', 'Którą ścianę pokazuje zdjęcie {n}'],
  'Yüz?': ['Face?', 'Ściana?'],
  'sol üst': ['top left', 'lewy górny'],
  'üst orta': ['top middle', 'górny środkowy'],
  'sağ üst': ['top right', 'prawy górny'],
  'sol orta': ['middle left', 'lewy środkowy'],
  'orta': ['centre', 'środek'],
  'sağ orta': ['middle right', 'prawy środkowy'],
  'sol alt': ['bottom left', 'lewy dolny'],
  'alt orta': ['bottom middle', 'dolny środkowy'],
  'sağ alt': ['bottom right', 'prawy dolny'],
  'Etiketler ölçülüyor {i}/{n}': ['Measuring the stickers {i}/{n}', 'Mierzę naklejki {i}/{n}'],
  'Parçalar yerleştiriliyor': ['Placing the pieces', 'Układam elementy'],
  'Fotoğraflar ölçülemedi: {error}': ['The photos could not be measured: {error}', 'Nie udało się zmierzyć zdjęć: {error}'],
  'Yüzü tam karşıdan, küpten farklı renkte düz bir zeminde çek; etiketlerin üstüne gölge ve parlama düşmesin.': [
    'Take the face straight on, on a plain ground of another colour than the cube; keep shadow and glare off the stickers.',
    'Fotografuj ścianę dokładnie na wprost, na gładkim tle w innym kolorze niż kostka; na naklejki nie może padać cień ani odblask.'],
  'Altı fotoğrafı yeniden çekip birlikte gönder.': ['Take the six photos again and send them together.', 'Zrób sześć zdjęć jeszcze raz i wyślij je razem.'],
  'Yalnızca o fotoğrafları yeniden çekip aynı yüz işaretiyle göndermen yeter; ötekiler bende duruyor.': [
    'It is enough to take only those photos again and send them with the same face marks; I still have the others.',
    'Wystarczy zrobić jeszcze raz tylko te zdjęcia i wysłać je z tymi samymi oznaczeniami ścian; pozostałe mam.'],
  'Yalnızca o fotoğrafı yeniden çekip aynı yüz işaretiyle göndermen yeter; ötekiler bende duruyor.': [
    'It is enough to take only that photo again and send it with the same face mark; I still have the others.',
    'Wystarczy zrobić jeszcze raz tylko to zdjęcie i wysłać je z tym samym oznaczeniem ściany; pozostałe mam.'],
  'Altı fotoğrafı birlikte yeniden gönder; her birinin yüzünü işaretlersen sonra tek fotoğrafı değiştirebilirsin.': [
    'Send the six photos together again; if you mark the face of each, you can replace a single photo later.',
    'Wyślij sześć zdjęć razem jeszcze raz; jeśli oznaczysz ścianę każdego z nich, później będzie można wymienić pojedyncze zdjęcie.'],
  '{n}. fotoğraf': ['photo {n}', 'zdjęcie {n}'],
  '{photos}: küpün yüzünü seçemedim.': ['{photos}: I could not make out the face of the cube.', '{photos}: nie udało mi się rozpoznać ściany kostki.'],
  'Etiketleri ölçtüm ama ölçüler tek bir küpte birleşmedi.': [
    'I measured the stickers, but the measures did not come together into one cube.',
    'Zmierzyłem naklejki, ale pomiary nie złożyły się w jedną kostkę.'],
  'En çok uymayan: {photos}.': ['Fitting worst: {photos}.', 'Najgorzej pasuje: {photos}.'],
  'Ayna küp fotoğraflardan kuruldu ✔': ['The mirror cube was built from the photos ✔', 'Kostka lustrzana została zbudowana ze zdjęć ✔'],
  'Ayna küpü kurdum ama emin değilim ⚠': ['I built the mirror cube, but I am not sure ⚠', 'Zbudowałem kostkę lustrzaną, ale nie mam pewności ⚠'],
  '({count} kenar ölçüsünden {fit} tanesi tuttu).': ['({fit} of {count} side measures fitted).', '(pasuje {fit} z {count} pomiarów boków).'],
  'Küpünü 3D modeldeki gibi tut: {u} üstte, {f} sana bakacak (sağda {r}, arkada {b}, solda {l}, altta {d}).': [
    'Hold your cube like the 3D model: {u} on top, {f} facing you ({r} on the right, {b} at the back, {l} on the left, {d} underneath).',
    'Trzymaj kostkę tak jak model 3D: {u} na górze, {f} zwrócone do ciebie (po prawej {r}, z tyłu {b}, po lewej {l}, na dole {d}).'],
  'İşaretlediğin yüzler ölçülere uymadı; yüzlerin yerini ölçülerden buldum.': [
    'The faces you marked did not fit the measures; I found where the faces go from the measures.',
    'Oznaczone przez ciebie ściany nie pasowały do pomiarów; położenie ścian ustaliłem z pomiarów.'],
  'Altı yüzün altısı da işaretli olmadığı için işaretleri kullanmadım; yüzlerin yerini ölçülerden buldum.': [
    'Not all six faces were marked, so I did not use the marks; I found where the faces go from the measures.',
    'Nie wszystkie sześć ścian było oznaczonych, więc nie użyłem oznaczeń; położenie ścian ustaliłem z pomiarów.'],
  'Yüzler işaretli olmadığı için yerlerini ölçülerden buldum.': [
    'The faces were not marked, so I found where they go from the measures.',
    'Ściany nie były oznaczone, więc ich położenie ustaliłem z pomiarów.'],
  'Ölçüler iki ayrı dizilime neredeyse eşit uyuyor; kurduğum küp birkaç parçada yanlış olabilir.': [
    'The measures fit two different arrangements almost equally; the cube I built may be wrong in a few pieces.',
    'Pomiary pasują prawie jednakowo do dwóch różnych układów; zbudowana kostka może być błędna w kilku elementach.'],
  'Köşe ve kenarlarda tam emin değilim: başka bir dizilim de ölçülere yakın düşüyor.': [
    'I am not quite sure of the corners and edges: another arrangement also comes close to the measures.',
    'Nie mam pełnej pewności co do rogów i krawędzi: inny układ też jest bliski pomiarom.'],
  'Kararı verecek etiketler — {where}. Bunlar gölgede ya da yarım görünüyorsa o fotoğrafı yeniden çekip parantezdeki yüz işaretiyle tek başına gönder; yerine koyup yeniden ölçerim.': [
    'The stickers that would settle it — {where}. If these are in shadow or only half seen, take that photo again and send it alone with the face mark in brackets; I will put it in its place and measure again.',
    'Naklejki, które to rozstrzygną — {where}. Jeśli są w cieniu albo widać je tylko częściowo, zrób to zdjęcie jeszcze raz i wyślij je samo z oznaczeniem ściany podanym w nawiasie; wstawię je na miejsce i zmierzę ponownie.'],
  'Orta parçaların kalınlığı karşıdan görünmez; kameraya yakınlıklarından kestirdim, ölçüler bu duruşu belirgin biçimde gösteriyor.': [
    'How thick the middle pieces are cannot be seen from the front; I judged it from how near they are to the camera, and the measures show this stance clearly.',
    'Grubości środkowych elementów nie widać na wprost; oszacowałem ją z ich odległości od aparatu, a pomiary wyraźnie wskazują to ustawienie.'],
  'Orta parçaların kalınlığı karşıdan görünmez; kameraya yakınlıklarından kestirdim ama emin değilim.': [
    'How thick the middle pieces are cannot be seen from the front; I judged it from how near they are to the camera, but I am not sure.',
    'Grubości środkowych elementów nie widać na wprost; oszacowałem ją z ich odległości od aparatu, ale nie mam pewności.'],
  '3D küp seninkine benzemiyorsa düğmeyle öbür {n} duruşu dene.': [
    'If the 3D cube does not look like yours, try the other {n} stances with the button.',
    'Jeśli kostka 3D nie przypomina twojej, wypróbuj przyciskiem pozostałe ustawienia ({n}).'],
  'Hazırsan «çöz» yaz.': ['When you are ready, write «solve».', 'Gdy będziesz gotowy, napisz «rozwiąż».'],
  '3D küp elindekiyle aynı görünüyorsa «çöz» yaz.': [
    'If the 3D cube looks the same as the one in your hand, write «solve».',
    'Jeśli kostka 3D wygląda tak samo jak ta w twojej ręce, napisz «rozwiąż».'],
  'Ortaları değiştir ({i}/{n})': ['Change the middles ({i}/{n})', 'Zmień środki ({i}/{n})'],
  '3D modeli kendi küpünle karşılaştır; yanlış kare görürsen alttan rengi seçip karenin üstüne tıkla.': [
    'Compare the 3D model with your own cube; if you see a wrong square, pick the colour below and click the square.',
    'Porównaj model 3D ze swoją kostką; jeśli zobaczysz błędne pole, wybierz kolor na dole i kliknij to pole.'],
  'Küp fotoğraflardan kuruldu ve geçerli ✔': ['The cube was built from the photos and is valid ✔', 'Kostka została zbudowana ze zdjęć i jest poprawna ✔'],
  'Küp kuruldu. Okunan hâli gerçek bir küp olmuyordu; bazı yüzlerin yerini ve yönünü düzelterek geçerli hâle getirdim.': [
    'The cube is built. As read it was not a real cube; I made it valid by correcting the place and the direction of some faces.',
    'Kostka zbudowana. W odczytanej postaci nie była prawdziwą kostką; poprawiłem położenie i obrót niektórych ścian, żeby była poprawna.'],
  'Küp kuruldu. Okunan hâli gerçek bir küp olmuyordu; bazı yüzlerin yönünü düzelterek geçerli hâle getirdim.': [
    'The cube is built. As read it was not a real cube; I made it valid by correcting the direction of some faces.',
    'Kostka zbudowana. W odczytanej postaci nie była prawdziwą kostką; poprawiłem obrót niektórych ścian, żeby była poprawna.'],
  'Birden çok olası düzeltme vardı, bu yüzden karşılaştırman önemli.': [
    'There was more than one possible correction, so comparing matters.',
    'Możliwych poprawek było kilka, dlatego porównanie jest ważne.'],
  'Doğruysa «çöz» yaz.': ['If it is right, write «solve».', 'Jeśli się zgadza, napisz «rozwiąż».'],
  'Renk sayıları tutmuyor (her renkten {want} olmalı): {off}. Küpü yine de yükledim; yanlış kareleri boyayarak düzelt ya da daha net fotoğraf gönder.': [
    'The colour counts do not add up (there must be {want} of each colour): {off}. I loaded the cube anyway; put the wrong squares right by painting them, or send a clearer photo.',
    'Liczby kolorów się nie zgadzają (każdego koloru powinno być {want}): {off}. Mimo to wczytałem kostkę; popraw błędne pola, malując je, albo wyślij wyraźniejsze zdjęcie.'],
  'Renk sayıları doğru ama bu dizilim gerçek bir küpte oluşamaz; bir iki kare yanlış okunmuş.': [
    'The colour counts are right, but this arrangement cannot come about on a real cube; a square or two was read wrongly.',
    'Liczby kolorów się zgadzają, ale taki układ nie może powstać na prawdziwej kostce; jedno lub dwa pola zostały błędnie odczytane.'],

  // ---- chat ----
  'Fotoğraflara bakıyor': ['Looking at the photos', 'Ogląda zdjęcia'],
  'Düşünüyor': ['Thinking', 'Myśli'],
  'Durdur': ['Stop', 'Zatrzymaj'],
  'Araç': ['The tool', 'AI'],
  'Bu bilgisayarda çağrılabilecek bir yapay zekâ aracı bulunamadı. Birini kurduysan Ayarlar’da «Yeniden ara»ya bas.': [
    'No AI tool that can be called was found on this computer. If you have installed one, press «Search again» in Settings.',
    'Na tym komputerze nie znaleziono narzędzia AI, które można wywołać. Jeśli któreś zainstalowałeś, naciśnij «Szukaj ponownie» w Ustawieniach.'],
  'Seçili model fotoğraf göremiyor. Ayarlar’dan başka bir model ya da başka bir araç seç.': [
    'The chosen model cannot see photos. Choose another model or another tool in Settings.',
    'Wybrany model nie widzi zdjęć. Wybierz w Ustawieniach inny model albo inne narzędzie.'],
  'Durduruldu.': ['Stopped.', 'Zatrzymano.'],
  '{tool} zamanında yanıt vermedi. Tekrar dene.': ['{tool} did not answer in time. Try again.', 'Narzędzie {tool} nie odpowiedziało na czas. Spróbuj ponownie.'],
  'Önceki mesaj hâlâ işleniyor.': ['The previous message is still being worked on.', 'Poprzednia wiadomość jest jeszcze przetwarzana.'],
  '{tool} hata verdi: {error}': ['{tool} gave an error: {error}', 'Narzędzie {tool} zgłosiło błąd: {error}'],
  'İşlem yapılamadı ({type}): {error}': ['The action could not be done ({type}): {error}', 'Nie udało się wykonać działania ({type}): {error}'],
  'bilinmeyen küp {name}': ['unknown puzzle {name}', 'nieznana układanka {name}'],
  'ayna küp için altı yüzün altı fotoğrafı tek mesajda gerekli': [
    'the mirror cube needs six photos of the six faces in one message',
    'kostka lustrzana wymaga sześciu zdjęć sześciu ścian w jednej wiadomości'],
  'bilinmeyen işlem': ['unknown action', 'nieznane działanie'],
  'küp tanımı eksik': ['the cube is not fully described', 'opis kostki jest niepełny'],
  '{face} yüzü {n} satır değil': ['face {face} does not have {n} rows', 'ściana {face} nie ma {n} wierszy'],
  '{face} yüzünde hatalı satır: {row}': ['bad row on face {face}: {row}', 'błędny wiersz na ścianie {face}: {row}'],
  'Küpünün fotoğraflarını buraya sürükle, yapıştır (Ctrl+V) ya da 📎 ile ekle.': [
    'Drag the photos of your cube here, paste them (Ctrl+V) or add them with 📎.',
    'Przeciągnij tutaj zdjęcia swojej kostki, wklej je (Ctrl+V) albo dodaj przyciskiem 📎.'],
  'Altı yüzün hepsi görünmeli: her yüz için bir fotoğraf ya da karşılıklı iki köşeden 2 fotoğraf (her birinde 3 yüz). Küp ekranda kurulunca «çöz» yaz; adımlar solda tek tek oynar.': [
    'All six faces must be seen: one photo for each face, or 2 photos from two opposite corners (3 faces in each). When the cube is built on the screen, write «solve»; the steps play one by one on the left.',
    'Musi być widać wszystkie sześć ścian: po jednym zdjęciu każdej ściany albo 2 zdjęcia z dwóch przeciwległych rogów (po 3 ściany na każdym). Gdy kostka pojawi się na ekranie, napisz «rozwiąż»; kroki odtwarzają się po kolei po lewej.'],
  'Katmanları fareyle de çevirebilirsin: küpün üstünde sürükle. Çöz düğmesinin yanındaki listeden çözüm yolunu seç (en kısa, katman katman, yalnızca bir bölüm ya da bir desen); «katman katman çöz», «dama deseni yap» da yazabilirsin.': [
    'You can also turn the layers with the mouse: drag on the cube. Choose the way of solving from the list beside the Solve button (shortest, layer by layer, only one part, or a pattern); you can also write «solve layer by layer» or «make a checkerboard pattern».',
    'Warstwy możesz też obracać myszą: przeciągnij po kostce. Sposób rozwiązania wybierz z listy obok przycisku Rozwiąż (najkrótszy, warstwa po warstwie, tylko jedna część albo wzór); możesz też napisać «rozwiąż warstwa po warstwie» albo «zrób wzór szachownica».'],

  // ---- with no AI: the app reads the photos itself ----
  '1 · Fotoğraf ekle': ['1 · Add photos', '1 · Dodaj zdjęcia'],
  '2 · Küpü kur': ['2 · Build the cube', '2 · Zbuduj kostkę'],
  'Fotoğraflar aşağıda bekliyor: fazla olanları × ile çıkar.': [
    'The photos are waiting below: remove the extra ones with ×.',
    'Zdjęcia czekają poniżej: usuń nadmiarowe przyciskiem ×.'],
  'Bu fotoğraflardaki küp tek renkli: ayna küp olarak kuruyorum.': [
    'The cube in these photos is all one colour: I am building it as a mirror cube.',
    'Kostka na tych zdjęciach jest jednokolorowa: buduję ją jako kostkę lustrzaną.'],
  'Bu fotoğraflar {was} değil, {now} gösteriyor: {now} olarak kuruyorum.': [
    'These photos show a {now}, not a {was}: I am building it as a {now}.',
    'Te zdjęcia pokazują {now}, nie {was}: buduję ją jako {now}.'],
  'Bu fotoğraflardaki küp renkli, ayna küp değil: düz küp olarak kuruyorum.': [
    'The cube in these photos is coloured, not a mirror cube: I am building it as a plain cube.',
    'Kostka na tych zdjęciach jest kolorowa, to nie kostka lustrzana: buduję ją jako zwykłą kostkę.'],
  'Hazırsan küpün altındaki «Çöz» düğmesine bas.': [
    'When you are ready, press «Solve» under the cube.',
    'Gdy będziesz gotów, naciśnij «Rozwiąż» pod kostką.'],
  '3D küp elindekiyle aynı görünüyorsa küpün altındaki «Çöz» düğmesine bas.': [
    'If the 3D cube looks like the one in your hand, press «Solve» under the cube.',
    'Jeśli kostka 3D wygląda jak ta w twojej dłoni, naciśnij «Rozwiąż» pod kostką.'],
  'Doğruysa küpün altındaki «Çöz» düğmesine bas.': [
    'If it is right, press «Solve» under the cube.',
    'Jeśli się zgadza, naciśnij «Rozwiąż» pod kostką.'],
  'Fotoğraflar aşağıda bekliyor: eksik yüzleri ekle.': [
    'The photos are waiting below: add the missing faces.',
    'Zdjęcia czekają poniżej: dodaj brakujące ściany.'],
  '{n}/6 fotoğraf, {m} yüz işaretli': ['{n}/6 photos, {m} faces marked', 'Zdjęcia: {n}/6, oznaczone ściany: {m}'],
  'Renkler okunuyor {i}/{n}': ['Reading the colours {i}/{n}', 'Odczytuję kolory {i}/{n}'],
  'Küp fotoğraflardan ölçülerek kuruldu ✔': ['The cube was built by measuring the photos ✔', 'Kostka została zbudowana z pomiaru zdjęć ✔'],
  'Küpü kurdum ama emin değilim ⚠: fotoğraflar birden çok küpe uyuyor.': [
    'I built the cube, but I am not sure ⚠: the photos fit more than one cube.',
    'Zbudowałem kostkę, ale nie mam pewności ⚠: zdjęcia pasują do więcej niż jednej kostki.'],
  'Küp fotoğraflardan ölçülerek kuruldu ✔ Fotoğraflar {n} küpe uyuyor; renkleri alışılmış dizilişte olan tek küp bu.': [
    'The cube was built by measuring the photos ✔ The photos fit {n} cubes; this is the only one with its colours in the usual arrangement.',
    'Kostka została zbudowana z pomiaru zdjęć ✔ Zdjęcia pasują do {n} kostek; tylko ta ma kolory w zwykłym układzie.'],
  '3D model küpüne benzemiyorsa «Öbür küp»e bas.': [
    'If the 3D model does not look like your cube, press «Other cube».',
    'Jeśli model 3D nie wygląda jak twoja kostka, naciśnij «Inna kostka».'],
  '{n}/{need} fotoğraf · her yüzden bir tane, bulmacanın üstü yukarıda': [
    '{n}/{need} photos · one of each face, the top of the puzzle up',
    'Zdjęcia: {n}/{need} · po jednym z każdej ściany, górą łamigłówki do góry'],
  'Yapay zekâ aracı olmadan fotoğrafları kendim ölçerim: bu bulmaca için her yüzden bir fotoğraf, {need} fotoğraf birlikte gerekli. Şimdi {n} fotoğraf var.': [
    'Without an AI tool I measure the photos myself: for this puzzle I need one photo of each face, {need} photos together. There are {n} photos now.',
    'Bez narzędzia AI sam mierzę zdjęcia: dla tej łamigłówki potrzebuję po jednym zdjęciu każdej ściany, razem {need} zdjęć. Teraz zdjęć jest {n}.'],
  '{photos}: bulmacanın yüzünü seçemedim.': ['{photos}: I could not make out a face of the puzzle.', '{photos}: nie udało mi się rozpoznać ściany łamigłówki.'],
  'Şekli aranıyor': ['Finding its shape', 'Szukam kształtu'],
  'Her yüzü tam karşıdan ve ayrı fotoğrafta çek; yan yüzlerde bulmacanın üstü yukarıda dursun. Zemin bulmacadan farklı renkte olsun, etiketlere gölge ve parlama düşmesin.': [
    'Take each face straight on, in a photo of its own; on the side faces keep the top of the puzzle up. Use a background of another colour than the puzzle, with no shadow or glare on the stickers.',
    'Fotografuj każdą ścianę na wprost, na osobnym zdjęciu; przy ścianach bocznych góra łamigłówki ma być u góry. Tło ma mieć inny kolor niż łamigłówka, bez cieni i odblasków na naklejkach.'],
  'Fotoğraflardaki yüzler bu bulmacanın yüzlerine uymuyor: her yüzden bir fotoğraf olmalı.': [
    'The faces in the photos do not match this puzzle\'s faces: there must be one photo of each face.',
    'Ściany na zdjęciach nie pasują do ścian tej łamigłówki: potrzebne jest jedno zdjęcie każdej ściany.'],
  'Renkleri okudum ama parçalar gerçek bir bulmaca vermiyor: birkaç kare yanlış okunmuş olmalı.': [
    'I read the colours, but the pieces do not make a real puzzle: a few stickers must have been read wrong.',
    'Odczytałem kolory, ale elementy nie tworzą prawdziwej łamigłówki: kilka naklejek musiało zostać źle odczytanych.'],
  'Bulmacayı kurdum ama emin değilim ⚠: fotoğraflar birden çok bulmacaya uyuyor.': [
    'I built the puzzle, but I am not sure ⚠: the photos fit more than one puzzle.',
    'Zbudowałem łamigłówkę, ale nie mam pewności ⚠: zdjęcia pasują do więcej niż jednej łamigłówki.'],
  'Bulmaca fotoğraflardan ölçülerek kuruldu ✔': ['The puzzle was built by measuring the photos ✔', 'Łamigłówka została zbudowana z pomiaru zdjęć ✔'],
  '{n} karenin rengi parçalara uymadı ({photos}); onları parçalara göre koydum.': [
    'The colour of {n} stickers fitted no piece ({photos}); I set them as the pieces need.',
    'Kolor naklejek ({n}) nie pasował do żadnego elementu ({photos}); ustawiłem je według elementów.'],
  'Boşluk küpün ortası görünmez: ortaları köşelere ve kenarlara uyacak gibi koydum.': [
    'A void cube\'s centres cannot be seen: I set them to suit the corners and edges.',
    'Środków kostki void nie widać: ustawiłem je tak, by pasowały do narożników i krawędzi.'],
  '3D modeli kendi bulmacanla karşılaştır.': ['Compare the 3D model with your puzzle.', 'Porównaj model 3D ze swoją łamigłówką.'],
  '3D model bulmacana benzemiyorsa «Öbür okuma»ya bas.': [
    'If the 3D model does not look like your puzzle, press «Other reading».',
    'Jeśli model 3D nie wygląda jak twoja łamigłówka, naciśnij «Inny odczyt».'],
  'Öbür okuma ({i}/{n})': ['Other reading ({i}/{n})', 'Inny odczyt ({i}/{n})'],
  'Fotoğraflara uyan {n} okumadan {i}. okuma duruyor.': [
    'Reading {i} of the {n} that fit the photos is shown.',
    'Pokazany jest odczyt {i} z {n} pasujących do zdjęć.'],
  'Öbür küp ({i}/{n})': ['Other cube ({i}/{n})', 'Inna kostka ({i}/{n})'],
  'Fotoğraflara uyan {n} küpten {i}. küp duruyor.': [
    'This is cube {i} of the {n} that fit the photos.',
    'To jest kostka {i} z {n} pasujących do zdjęć.'],
  'Birbirine çok yakın iki rengin yerini değiştirdim ({a} ↔ {b}); ancak öyle gerçek bir küp oldu.': [
    'I changed over two colours that were very close to each other ({a} ↔ {b}); only so did it become a real cube.',
    'Zamieniłem miejscami dwa bardzo zbliżone kolory ({a} ↔ {b}); dopiero wtedy wyszła prawdziwa kostka.'],
  'İşaretlediğin yüzler parçalara uymadı; yüzlerin yerini parçalardan buldum.': [
    'The faces you marked did not fit the pieces; I found where the faces go from the pieces.',
    'Oznaczone przez ciebie ściany nie pasowały do elementów; położenie ścian ustaliłem z elementów.'],
  'Küp fotoğraflardan ölçülerek kuruldu ✔ İşaretlediğin yüzlere uyan tek küp bu; bir yüz yanlış işaretlendiyse «Öbür küp» başka bir küp gösterir.': [
    'The cube was built by measuring the photos ✔ It is the only cube that fits the faces you marked; if a face was marked wrong, «Other cube» shows another one.',
    'Kostka została zbudowana z pomiarów zdjęć ✔ To jedyna kostka pasująca do oznaczonych przez ciebie ścian; jeśli ściana została oznaczona błędnie, «Inna kostka» pokaże inną.'],
  'Bu küpte bazı fotoğraflar işaretlediğin yüzde değil: bir yüz yanlış işaretlendiyse doğru küp bu olabilir.': [
    'In this cube some photos are not on the face you marked: if a face was marked wrong, this may be the right cube.',
    'W tej kostce niektóre zdjęcia nie leżą na oznaczonej przez ciebie ścianie: jeśli ściana została oznaczona błędnie, to może być właściwa kostka.'],
  'Altı yüzün altısı da işaretli olmadığı için işaretleri kullanmadım; yüzlerin yerini parçalardan buldum.': [
    'Not all six faces were marked, so I did not use the marks; I found where the faces go from the pieces.',
    'Nie wszystkie sześć ścian było oznaczonych, więc nie użyłem oznaczeń; położenie ścian ustaliłem z elementów.'],
  'Yüzler işaretli olmadığı için yerlerini parçalardan buldum.': [
    'The faces were not marked, so I found where they go from the pieces.',
    'Ściany nie były oznaczone, więc ich położenie ustaliłem z elementów.'],
  '{a} ile {b}: orta kareler aynı renkte görünüyor. Aynı yüz iki kez çekilmiş olabilir.': [
    '{a} and {b}: the middle squares look the same colour. The same face may have been photographed twice.',
    '{a} i {b}: środkowe pola wyglądają na ten sam kolor. Możliwe, że ta sama ściana została sfotografowana dwa razy.'],
  'Her renkten {want} kare olmalı; şimdi: {off}.': ['There must be {want} squares of every colour; now: {off}.', 'Liczba pól każdego koloru musi wynosić {want}; teraz: {off}.'],
  'Çerçeveli kareler birbirine uymayan parçalarda: önce onlara bak.': [
    'The framed squares are on pieces that do not fit each other: look at those first.',
    'Pola w ramce leżą na elementach, które do siebie nie pasują: sprawdź je najpierw.'],
  'Fotoğraflarda {name} küp gördüm; ona geçtim.': ['I saw a {name} cube in the photos and switched to it.', 'Na zdjęciach zobaczyłem kostkę {name}; przełączyłem na nią.'],
  '{r}. satır, {c}. sütun': ['row {r}, column {c}', 'rząd {r}, kolumna {c}'],
  'Renkleri okudum ama parçalar gerçek bir küp vermiyor: birkaç kare yanlış okunmuş olmalı.': [
    'I read the colours, but the pieces do not make a real cube: a few squares must have been read wrong.',
    'Odczytałem kolory, ale elementy nie tworzą prawdziwej kostki: kilka pól musiało zostać odczytanych błędnie.'],
  'Aşağıda her fotoğraftan okuduğum renkler duruyor. Fotoğrafıyla tutmayan kareye tıkla (renk sırayla değişir), sonra «Yeniden kur»a bas; ya da o fotoğrafı yeniden çek.': [
    'Below are the colours I read from each photo. Click a square that does not match its photo (the colour changes in turn), then press «Build again»; or take that photo again.',
    'Poniżej są kolory odczytane z każdego zdjęcia. Kliknij pole, które nie zgadza się ze zdjęciem (kolor zmienia się po kolei), a potem naciśnij «Zbuduj ponownie»; albo zrób to zdjęcie jeszcze raz.'],
  'Yeniden kur': ['Build again', 'Zbuduj ponownie'],
  'Fotoğrafları ölçerek okuyamadım; yapay zekâya soruyorum.': ['I could not read the photos by measuring; I am asking the AI.', 'Nie udało mi się odczytać zdjęć pomiarem; pytam AI.'],
  'Yapay zekâ aracı olmadan fotoğrafları kendim ölçerim: bunun için altı yüzün altı fotoğrafı birlikte gerekli (her yüz tam karşıdan, ayrı fotoğrafta). Şimdi {n} fotoğraf var.': [
    'With no AI tool I measure the photos myself: for that the six photos of the six faces are needed together (each face straight on, in a photo of its own). There are {n} now.',
    'Bez narzędzia AI sam mierzę zdjęcia: potrzeba do tego sześciu zdjęć sześciu ścian naraz (każda ściana dokładnie na wprost, na osobnym zdjęciu). Teraz jest ich {n}.'],
  'Çevrimdışı çalışıyorum: yapay zekâ aracı yok ya da kapalı. Düz küpleri (2x2–15x15) ve ayna küpü altı fotoğraftan kendim ölçerim.': [
    'I am working offline: there is no AI tool, or it is off. I measure plain cubes (2x2–15x15) and the mirror cube from six photos myself.',
    'Pracuję offline: nie ma narzędzia AI albo jest wyłączone. Zwykłe kostki (2x2–15x15) i kostkę lustrzaną sam mierzę z sześciu zdjęć.'],
  '1 · «Fotoğraf ekle»ye bas (sürüklemek ve Ctrl+V de olur): altı yüzün her biri için tam karşıdan bir fotoğraf, küpten farklı renkte düz bir zeminde.': [
    '1 · Press «Add photos» (dragging and Ctrl+V work too): one photo straight on for each of the six faces, on a plain ground of another colour than the cube.',
    '1 · Naciśnij «Dodaj zdjęcia» (można też przeciągnąć albo Ctrl+V): po jednym zdjęciu dokładnie na wprost dla każdej z sześciu ścian, na gładkim tle w innym kolorze niż kostka.'],
  'İstersen her fotoğrafın altındaki listeden yüzünü seç: 3D küp o duruşta kurulur. Seçmezsen yüzlerin yerini parçalardan bulurum.': [
    'If you like, choose each photo’s face from the list under it: the 3D cube is then built held that way. If you do not, I find where the faces go from the pieces.',
    'Jeśli chcesz, wybierz ścianę każdego zdjęcia z listy pod nim: kostka 3D zostanie zbudowana w tym ułożeniu. Jeśli nie, położenie ścian ustalę z elementów.'],
  '2 · «Küpü kur»a bas.': ['2 · Press «Build the cube».', '2 · Naciśnij «Zbuduj kostkę».'],
  '3 · Küp ekrana gelince küpün altındaki «Çöz» düğmesine bas (yanındaki listeden çözme yolunu seçebilirsin); adımlar solda tek tek oynar.': [
    '3 · When the cube is on the screen, press «Solve» under the cube (the list beside it chooses the way of solving); the steps play one by one on the left.',
    '3 · Gdy kostka pojawi się na ekranie, naciśnij «Rozwiąż» pod kostką (lista obok wybiera sposób ułożenia); kroki odtwarzają się po kolei po lewej.'],
  'Burada yazı yazılmaz: fotoğrafları ekler, küpü kurarsın. Karıştır, Sıfırla, Geri al ve İleri al küpün altında. Katmanları fareyle de çevirebilirsin: küpün üstünde sürükle.': [
    'There is no writing here: you add the photos and build the cube. Scramble, Reset, Undo and Redo are under the cube. You can also turn the layers with the mouse: drag on the cube.',
    'Tutaj się nie pisze: dodajesz zdjęcia i budujesz kostkę. Pomieszaj, Resetuj, Cofnij i Ponów są pod kostką. Warstwy możesz też obracać myszą: przeciągnij po kostce.'],

  // ---- settings ----
  'Kapalı': ['Off', 'Wyłączone'],
  'Yok': ['None', 'Brak'],
  'En az': ['Minimal', 'Minimalne'],
  'Az (hızlı yanıt)': ['Low (quick answer)', 'Małe (szybka odpowiedź)'],
  'Orta': ['Medium', 'Średnie'],
  'Çok': ['High', 'Duże'],
  'Daha çok': ['Higher', 'Większe'],
  'En çok (yavaş)': ['Max (slow)', 'Największe (wolno)'],
  'Ultra (en yavaş)': ['Ultra (slowest)', 'Ultra (najwolniej)'],
  'Fable (en güçlü, en pahalı)': ['Fable (strongest, most expensive)', 'Fable (najmocniejszy, najdroższy)'],
  'Haiku (en hızlı)': ['Haiku (fastest)', 'Haiku (najszybszy)'],
  'Auto (Copilot seçer)': ['Auto (Copilot chooses)', 'Auto (wybiera Copilot)'],
  '(fotoğraf göremez)': ['(cannot see photos)', '(nie widzi zdjęć)'],
  'yapay zekâ aracı bulunamadı': ['no AI tool found', 'nie znaleziono narzędzia AI'],
  'tarayıcı sürümü': ['browser version', 'wersja w przeglądarce'],
  'yapay zekâ araçları aranıyor…': ['searching for AI tools…', 'szukam narzędzi AI…'],
  'düşünme: {level}': ['thinking: {level}', 'myślenie: {level}'],
  'Aracın kendi modeli (liste alınamadı)': ['The tool’s own model (the list could not be read)', 'Własny model narzędzia (nie udało się pobrać listy)'],
  'sürüm {v}': ['version {v}', 'wersja {v}'],
  'yapay zekâ kapalı': ['AI off', 'AI wyłączone'],
  'çevrimdışı': ['offline', 'offline'],
  'Çevrimdışı mod — yapay zekâ aracı olmadan, yalnızca kodla çalış': ['Offline mode — work by code alone, with no AI tool', 'Tryb offline — praca samym kodem, bez narzędzia AI'],
  'Çevrimdışı menü': ['Offline menu', 'Menu offline'],
  'Çevrimdışı mod açık: sohbete yalnızca fotoğraf eklenir ve küp buradan kurulur; çözmek için küpün altındaki «Çöz» düğmesine bas.': [
    'Offline mode is on: only photos go into the chat and the cube is built here; to solve it, press «Solve» under the cube.',
    'Tryb offline jest włączony: do czatu dodaje się tylko zdjęcia i tu buduje się kostkę; aby ją ułożyć, naciśnij «Rozwiąż» pod kostką.'],
  'Çevrimdışı modda yapay zekâ çağrılmaz, her işi uygulamanın kodu yapar: düz küpleri (2x2–15x15) ve ayna küpü altı fotoğraftan ölçer. Sohbete yalnızca fotoğraf eklenir; yazı kutusunun yerinde fotoğraf ekleme ve küpü kurma düğmeleri durur. Çözme yolları, desenler, karıştır, sıfırla, geri al ve ileri al küpün altındadır.': [
    'In offline mode no AI is called and the app’s own code does everything: it measures plain cubes (2x2–15x15) and the mirror cube from six photos. Only photos go into the chat; in place of the text box there are buttons to add photos and build the cube. The ways of solving, patterns, scramble, reset, undo and redo are under the cube.',
    'W trybie offline AI nie jest wywoływane, wszystko robi kod aplikacji: zwykłe kostki (2x2–15x15) i kostkę lustrzaną mierzy z sześciu zdjęć. Do czatu dodaje się tylko zdjęcia; w miejscu pola tekstowego są przyciski do dodawania zdjęć i budowania kostki. Sposoby układania, wzory, pomieszaj, resetuj, cofnij i ponów są pod kostką.'],
  'Bu bilgisayarda bir yapay zekâ aracı bulunamadı. Claude Code, Codex, GitHub Copilot, Grok Build, Mistral Vibe, Antigravity ya da Cursor Agent kur, sonra «Yeniden ara»ya bas.': [
    'No AI tool was found on this computer. Install Claude Code, Codex, GitHub Copilot, Grok Build, Mistral Vibe, Antigravity or Cursor Agent, then press «Search again».',
    'Na tym komputerze nie znaleziono narzędzia AI. Zainstaluj Claude Code, Codex, GitHub Copilot, Grok Build, Mistral Vibe, Antigravity albo Cursor Agent, a potem naciśnij «Szukaj ponownie».'],
  'Aranıyor…': ['Searching…', 'Szukam…'],
  'Araç ya da model değişti: yeni seçim önceki konuşmayı bilmiyor, ekrandaki küpü ise her mesajda görür.': [
    'The tool or the model changed: the new choice does not know the earlier conversation, but it sees the cube on the screen with every message.',
    'Zmieniło się narzędzie albo model: nowy wybór nie zna wcześniejszej rozmowy, ale przy każdej wiadomości widzi kostkę na ekranie.'],
};

let lang = 'tr';
// Texts asked for in English or Polish that WORDS does not have (the self-test reports them).
export const missing = new Set();

export const getLang = () => lang;
export function setLang(next) {
  lang = Object.hasOwn(LANGS, next) ? next : 'tr';
  return lang;
}

const fill = (text, vars) => (vars ? text.replace(/\{(\w+)\}/g, (all, name) => (name in vars ? vars[name] : all)) : text);
const known = (key) => {
  const at = ORDER.indexOf(lang);
  return at >= 0 && Object.hasOwn(WORDS, key) ? WORDS[key][at] : null;
};

// The text in the language chosen, its {parts} filled in.
export function t(key, vars) {
  const text = known(key);
  if (text === null && lang !== 'tr') missing.add(key);
  return fill(text === null ? key : text, vars);
}
// For names that may have no other form (a model, a puzzle): translated where WORDS knows them.
export const maybe = (key) => known(key) ?? key;

// Elements of the page marked data-i18n="text title aria placeholder" (any of them) carry Turkish
// in the markup; what they carried is remembered, so the page can be written again and again.
const ATTR = { title: 'title', aria: 'aria-label', placeholder: 'placeholder' };
const sources = new WeakMap();
export function translatePage(doc) {
  for (const el of doc.querySelectorAll('[data-i18n]')) {
    let source = sources.get(el);
    if (!source) {
      source = {};
      for (const what of el.dataset.i18n.split(' ')) source[what] = what === 'text' ? el.textContent : el.getAttribute(ATTR[what]);
      sources.set(el, source);
    }
    for (const [what, text] of Object.entries(source)) {
      if (what === 'text') el.textContent = t(text);
      else el.setAttribute(ATTR[what], t(text));
    }
  }
  doc.documentElement.lang = lang;
}
