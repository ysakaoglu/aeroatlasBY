# AeroAtlas — GitHub Pages hazır proje

Mobil öncelikli, rol bazlı havacılık + seyahat belgesi çalışma sitesi. Build aracı gerekmez; statik HTML/CSS/JS ile GitHub Pages üzerinde çalışır.

## Sayfalar

- `index.html` — ana sayfa, rol yolları, küçük interaktif harita, AB/Schengen hızlı listeleri
- `roles.html` — profiler, check-in/gate, bilet satış ve pasaport kontrolü için bilgi öncelikleri
- `map.html` — tam ekran aranabilir dünya referansı, başkent katmanı, ISO ve IATA/ICAO bilgileri
- `culture.html` — program rotaları öncelikli, tüm ISO kayıtları isteğe bağlı ülke/başkent referansı
- `course.html` — eğitim programı
- `documents.html` — seyahat belgeleri, güvenlik ve profiler görüşme ilkeleri
- `regions.html` — Schengen/UK/Kanada vb. çalışma notları
- `quiz.html` — kurs çekirdeği ve rol bazlı quizler; genel kültür ayrı mod
- `sources.html` — kullanılan resmî/temel doğrulama kaynakları

## En kolay kurulum

1. ZIP'i açın.
2. ZIP'in içindeki **tüm dosya ve klasörleri** GitHub reposunun ana dizinine yükleyin.
3. GitHub → Settings → Pages → `Deploy from a branch` → `main` → `/ (root)` seçin.

Repo kökü örneği:

```text
index.html
roles.html
map.html
culture.html
course.html
documents.html
regions.html
quiz.html
sources.html
.nojekyll
assets/
  styles.css
  country-data.js
  capital-data.js
  common.js
  home.js
  map.js
  culture.js
  navigation.js
  ...
data/
  airports/
    TR.json
    DE.json
    ...
```

## Öğrenme kapsamı

Sitedeki 249 ISO kaydı ve binlerce havalimanı kaydı zorunlu bir ezber müfredatı değildir. Varsayılan yaklaşım üç katmanlıdır:

1. Görev istasyonu, çalışılan havayolunun ağı, sık transfer merkezleri ve ilgili kodlar akıcı öğrenilir.
2. Programdaki Schengen, UK, Kanada, Kazakistan, Etiyopya, Güney Amerika ve Singapur başlıkları rota bağlamıyla çalışılır.
3. Vize, transit, pasaport süresi, sağlık şartları, nadir kodlar ve ağ dışı ülkeler işlem anında güncel yetkili kaynaktan doğrulanır.

İşveren veya yetkili kurumun verdiği sınav/hat listesi varsa her zaman bu genel çalışma planından önce gelir.

## Başkent katmanı ve küresel referans

`assets/capital-data.js` tamamen yerel statik veridir; sayfa açılırken harici bir başkent API'si çağırmaz. Haritadaki başkent noktaları varsayılan olarak açıktır. Dünya görünümünde noktalar görünür; yakınlaştırınca başkent adları açılır. “Başkentler” düğmesiyle katman kapatılıp açılabilir. Bu katman isteğe bağlı genel kültür ve rota bağlamı içindir.

Tek bir cevapla anlatılması yanıltıcı olabilecek ülkelerde roller ayrıca gösterilir. Örneğin Güney Afrika, Bolivya, Sri Lanka ve Esvatini için çoklu başkent/merkez yapıları; Endonezya için devam eden Nusantara geçişi açıklama notuyla verilir.

## Yerelde test

Sadece `index.html` dosyasını klasörden ayırmayın. CSS, JavaScript ve ülke bazlı havalimanı JSON dosyaları göreli yollarla çağrılır. Yerelde test için Live Server gibi küçük bir HTTP sunucusu, doğrudan `file://` açmaktan daha sağlıklıdır...
