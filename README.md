# Mini Games

Bu depo, ağırlıklı olarak **JavaScript tabanlı geliştirilen web oyunlarını ve küçük tarayıcı deneylerini** bir araya getirir. Projeler; oyun mekaniği, Canvas kullanımı, DOM etkileşimleri, responsive arayüzler ve tarayıcı depolaması gibi konularda pratik yapmak amacıyla hazırlanmıştır.

> Bu çalışmalar öğrenme, deneme ve prototipleme amaçlıdır. Üretim ortamında kullanılmak üzere hazırlanmış tamamlanmış ürünler değildir.

## Projeler

| Klasör | Oyun / Proje | Açıklama | Durum |
| --- | --- | --- | --- |
| [`color-blast`](./color-blast/) | Color Blast | Renk odaklı bir mini oyun fikri için ayrılmış başlangıç klasörü. | Planlanıyor; kaynak dosyaları henüz boş. |
| [`colorex`](./colorex/) | Colorex | Tasarımcılar için minimal palet aracı: seçilen ya da rastgele üretilen renk için 5 açık / 5 koyu ton, açılır panelde analog, tamamlayıcı, triadik ve tetradik uyumlu renkler; HEX/RGB/HSL girişi, panoya kopyalama, İngilizce/Türkçe dil seçeneği. | Çalışır durumda; HTML, CSS ve JavaScript. |
| [`compball`](./compball/) | CompBall | Oyun alanının rengini seçerek bilgisayara karşı oynanan Canvas tabanlı bir Pong uyarlaması. Oyuncu raketini fare veya dokunmatik hareketlerle kontrol eder. | Çalışır durumda; HTML, CSS, JavaScript, Canvas ve Bootstrap. |
| [`cuberis`](./cuberis/) | Cuberis | Küp/blok temalı bir web oyunu fikri için oluşturulmuş başlangıç klasörü. | Planlanıyor; kaynak dosyaları henüz boş. |
| [`dobisko`](./dobisko/) | Dobisko | Yeni bir mini oyun prototipi için ayrılmış başlangıç klasörü. | Planlanıyor; kaynak dosyaları henüz boş. |
| [`download-calc`](./download-calc/) | İndirme Süresi Hesaplayıcı | Dosya boyutu ve bağlantı hızına göre tahmini indirme süresini hesaplayan; Türkçe/İngilizce dil ve açık/koyu tema seçenekleri sunan araç. | Çalışır durumda; HTML, CSS, JavaScript ve `localStorage`. |
| [`math-poly`](./math-poly/) | Matematik Serüveni | İki oyuncunun zar atarak ilerlediği ve bulunduğu karelerde matematik soruları çözdüğü eğitsel masa oyunu. İlkokul ve ortaokul seviyeleri ile isteğe bağlı süre sınırı içerir. | Çalışır durumda; HTML, CSS ve JavaScript. |
| [`mcolor-v1`](./mcolor-v1/) | Mcolor | Oyuncunun bir dakika içinde yan yana bulunan aynı renkli kutuları eşleştirerek puan topladığı, Türkçe ve İngilizce seçenekli renk eşleştirme oyunu. | Çalışır durumda; PHP, JavaScript, jQuery ve Canvas. |
| [`neon-snake`](./neon-snake/) | Neon Snake | Neon görsel stile sahip bir yılan oyunu fikri için oluşturulmuş başlangıç klasörü. | Planlanıyor; kaynak dosyaları henüz boş. |
| [`sudoku`](./sudoku/) | Sudoku | Her oyunda yeni bulmaca üreten; kolay, orta ve zor seviyeler, süre takibi, en iyi süre kaydı, açık/koyu tema, klavye ve sürükle-bırak desteği sunan Sudoku oyunu. | Çalışır durumda; HTML, CSS, JavaScript ve `localStorage`. |
| [`tic-tac-toe`](./tic-tac-toe/) | Tic-Tac-Toe | Aynı cihazda iki kişiyle oynanan, kazananı veya beraberliği algılayan klasik X-O oyunu. | Çalışır durumda; HTML, CSS ve JavaScript. |

## Yerel ortamda çalıştırma

Statik projeler için depo kökünde basit bir web sunucusu başlatabilirsiniz:

```bash
python3 -m http.server 8000
```

Ardından tarayıcıdan ilgili klasörü açın. Örneğin:

```text
http://localhost:8000/sudoku/
http://localhost:8000/compball/
http://localhost:8000/download-calc/
http://localhost:8000/tic-tac-toe/
```

PHP kullanan Mcolor için PHP'nin yerleşik sunucusunu kullanın:

```bash
php -S localhost:8000 -t mcolor-v1
```

Sonrasında `http://localhost:8000/` adresine gidin.

## Denenen başlıca konular

- Saf JavaScript ile oyun kuralları ve kullanıcı etkileşimleri
- Canvas üzerinde çizim, animasyon ve oyun döngüsü
- DOM yönetimi, modal pencereler ve responsive arayüzler
- Birim dönüşümleri ve bağlantı hızına göre süre hesaplama
- Rastgele içerik ve bulmaca üretimi
- `localStorage` ile tema, dil ve skor/süre bilgilerinin saklanması
- PHP ile basit sunucu tarafı akışları

Bazı projeler Google Fonts veya CDN üzerinden sunulan harici kaynakları kullandığından, tüm görsel öğelerin yüklenebilmesi için internet bağlantısı gerekebilir.
