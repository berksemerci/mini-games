# Mini Games

Bu depo artık yalnızca bir **dizin** görevi görüyor. Oyunların ve küçük tarayıcı deneylerinin güncel kaynak kodu [portfolio](https://github.com/berksemerci/portfolio) deposundaki [`public/projects`](https://github.com/berksemerci/portfolio/tree/main/public/projects) klasöründe tutulur ve [berksemerci.com](https://berksemerci.com) üzerinden yayınlanır.

> Bu çalışmalar öğrenme, deneme ve prototipleme amaçlıdır. Üretim ortamında kullanılmak üzere hazırlanmış tamamlanmış ürünler değildir.

## Projeler

| Oyun / Proje | Açıklama | Teknolojiler | Kaynak | Canlı |
| --- | --- | --- | --- | --- |
| Color Blast | Gittikçe zorlaşan, renk desenlerini eşleştirmeye dayalı bulmaca oyunu. | HTML, CSS, JavaScript | [`color-blast`](https://github.com/berksemerci/portfolio/tree/main/public/projects/color-blast) | [Oyna](https://berksemerci.com/projects/color-blast/) |
| Colorex | Tasarımcılar için renk stüdyosu: HEX, RGB ve HSL dönüşümü, tonlar ve uyumlu paletler. | HTML, CSS, JavaScript | [`colorex`](https://github.com/berksemerci/portfolio/tree/main/public/projects/colorex) | [Aç](https://berksemerci.com/projects/colorex/) |
| Cuberis | Düşen blokları döndürüp satırları temizlediğin, Tetris'ten ilham alan oyun. | HTML, CSS, JavaScript | [`cuberis`](https://github.com/berksemerci/portfolio/tree/main/public/projects/cuberis) | [Oyna](https://berksemerci.com/projects/cuberis/) |
| Dobisko | Hayaletlerden kaçıp puan topladığın retro labirent oyunu. | HTML, CSS, JavaScript | [`dobisko`](https://github.com/berksemerci/portfolio/tree/main/public/projects/dobisko) | [Oyna](https://berksemerci.com/projects/dobisko/) |
| Download Calculator | Dosya boyutu ve bağlantı hızına göre tahmini indirme süresini hesaplayan araç. | HTML, CSS, JavaScript | [`download-calculator`](https://github.com/berksemerci/portfolio/tree/main/public/projects/download-calculator) | [Aç](https://berksemerci.com/projects/download-calculator/) |
| MathPoly | İlkokul ve ortaokul öğrencileri için iki kişilik matematik masa oyunu. | HTML, CSS, JavaScript | [`math-poly`](https://github.com/berksemerci/portfolio/tree/main/public/projects/math-poly) | [Oyna](https://berksemerci.com/projects/math-poly/) |
| Neon Hockey | Duyarlı kontroller ve özel çarpışma fiziğiyle neon stilinde hava hokeyi. | HTML, CSS, JavaScript | [`neon-hockey`](https://github.com/berksemerci/portfolio/tree/main/public/projects/neon-hockey) | [Oyna](https://berksemerci.com/projects/neon-hockey/) |
| Neon Snake | Klasik yılan oyununun hızlı, ızgara tabanlı kontrollere sahip neon yorumu. | HTML, CSS, JavaScript | [`digi-snake`](https://github.com/berksemerci/portfolio/tree/main/public/projects/digi-snake) | [Oyna](https://berksemerci.com/projects/digi-snake/) |
| Sudoku | Otomatik üretilen bulmacalar ve birden fazla zorluk seviyesiyle klasik mantık oyunu. | HTML, CSS, JavaScript | [`open-sudoku`](https://github.com/berksemerci/portfolio/tree/main/public/projects/open-sudoku) | [Oyna](https://berksemerci.com/projects/open-sudoku/) |
| Süper Lig 2026/27 | Bir takım seç, 2026/27 Süper Lig fikstürünün 34 haftasını tahmin et, oluşan puan tablosunu takip edip arkadaşlarınla paylaş. | React, Vite, JavaScript | [`super-lig`](https://github.com/berksemerci/portfolio/tree/main/public/projects/super-lig) | [Oyna](https://berksemerci.com/projects/super-lig/) |
| Tic-Tac-Toe | Aynı ekranda iki kişiyle oynanan klasik X-O oyunu. | HTML, CSS, JavaScript | [`tic-tac-toe`](https://github.com/berksemerci/portfolio/tree/main/public/projects/tic-tac-toe) | [Oyna](https://berksemerci.com/projects/tic-tac-toe/) |

## Yerel ortamda çalıştırma

Projeler portfolio deposunun içinde statik dosyalar olarak durur. Portfolio deposunu klonladıktan sonra `public` klasöründe basit bir web sunucusu başlatabilirsin:

```bash
cd public
python3 -m http.server 8000
```

Ardından tarayıcıdan ilgili klasörü aç, örneğin `http://localhost:8000/projects/open-sudoku/`.

## Arşiv

Bu depodaki eski kopyalar (CompBall, Mcolor vb. dahil) git geçmişinde duruyor; ihtiyaç olursa önceki commit'lerden erişilebilir.
