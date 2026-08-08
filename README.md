# AeroAtlas — GitHub Pages hazır proje

Mobil öncelikli havacılık + genel kültür çalışma sitesi. Build aracı gerekmez; statik HTML/CSS/JS ile GitHub Pages üzerinde çalışır.

## Sayfalar

- `index.html` — ana sayfa, küçük interaktif harita, AB/Schengen hızlı listeleri
- `map.html` — tam ekran dokunmatik dünya haritası, başkent katmanı, ISO ve IATA/ICAO bilgileri
- `culture.html` — tüm ISO ülke/bölge kayıtları için aranabilir başkent rehberi
- `course.html` — eğitim programı
- `documents.html` — seyahat belgeleri ve güvenlik konuları
- `regions.html` — Schengen/UK/Kanada vb. çalışma notları
- `quiz.html` — eğitim + dünya başkentleri karışık quiz
- `sources.html` — kullanılan resmî/temel doğrulama kaynakları

## En kolay kurulum

1. ZIP'i açın.
2. ZIP'in içindeki **tüm dosya ve klasörleri** GitHub reposunun ana dizinine yükleyin.
3. GitHub → Settings → Pages → `Deploy from a branch` → `main` → `/ (root)` seçin.

Repo kökü örneği:

```text
index.html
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

## Başkent katmanı

`assets/capital-data.js` tamamen yerel statik veridir; sayfa açılırken harici bir başkent API'si çağırmaz. Haritadaki başkent noktaları varsayılan olarak açıktır. Dünya görünümünde noktalar görünür; yakınlaştırınca başkent adları açılır. “Başkentler” düğmesiyle katman kapatılıp açılabilir.

Tek bir cevapla anlatılması yanıltıcı olabilecek ülkelerde roller ayrıca gösterilir. Örneğin Güney Afrika, Bolivya, Sri Lanka ve Esvatini için çoklu başkent/merkez yapıları; Endonezya için devam eden Nusantara geçişi açıklama notuyla verilir.

## Yerelde test

Sadece `index.html` dosyasını klasörden ayırmayın. CSS, JavaScript ve ülke bazlı havalimanı JSON dosyaları göreli yollarla çağrılır. Yerelde test için Live Server gibi küçük bir HTTP sunucusu, doğrudan `file://` açmaktan daha sağlıklıdır...
