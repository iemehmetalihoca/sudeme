# Sude — Sinematik Doğum Günü Sitesi

Bu proje yalnızca HTML, CSS ve JavaScript kullanır. Kurulum gerekmez.

## Açma

1. ZIP dosyasını klasöre çıkar.
2. `index.html` dosyasına çift tıkla.
3. En iyi sonuç için Chrome veya Edge kullan.

Alternatif olarak klasörde `BASLAT.bat` dosyasını çalıştır. Bilgisayarda Python varsa site yerel sunucuda açılır.

## Kendi fotoğraflarını koyma

1. Fotoğrafları `assets/images/` klasörüne kopyala.
2. `content.js` dosyasını Not Defteri veya VS Code ile aç.
3. Örnek:

```js
cover: "assets/images/kapak.jpg"
```

Galeri için:

```js
image: "assets/images/biz-01.jpg"
```

Önerilen fotoğraf boyutları:
- Kapak: yatay veya dikey, en az 2000 px
- Galeri: dikey fotoğraflar çok iyi görünür
- JPG veya WebP kullan

## Metinleri değiştirme

Bütün isimler, tarihler, şiir, mektup, aşk sözleri ve sebepler `content.js` dosyasındadır. HTML'e dokunmadan düzenlenebilir.

Önemli alanlar:
- Sude’nin doğum tarihi **8 Temmuz 2004** olarak kişiselleştirmede korunur; açılıştaki doğum günü geri sayımı kaldırılmıştır.
- `relationshipStart`: tanışma tarihi — şu anda 3 Ekim 2025 olarak ayarlı
- `hero`: açılış ekranı
- `memories`: fotoğraflar ve anı metinleri
- `originalPoem`: şiir
- `reasons`: seni sevme sebepleri
- `letter`: mektup

## Müzik

Sitenin ana müziği Mehmet Ali ve Sude’nin şarkısı olan **“Seni Gördüm Rüyamda — Şenceylik ft. Canozan”**dır. Dosya `assets/music/bizim-sarkimiz-seni-gordum-ruyamda.mp3` konumundadır.

Tarayıcıların sesli otomatik oynatma kuralı nedeniyle müzik ilk bilinçli dokunuşta yumuşakça başlar. Sağ üstteki ses düğmesiyle durdurulup devam ettirilebilir. “Filmi başlat” seçeneği de şarkıyı sinema akışıyla birlikte başlatır.

Bu müzik dosyası kişisel kullanım amacıyla projeye kullanıcı tarafından eklenmiştir. Site herkese açık yayımlanacaksa ilgili müzik kullanım hakları ayrıca değerlendirilmelidir.

## Özellikler

- Sinematik açılış ve film dokusu
- Masaüstünde yatay, kaydırmalı fotoğraf hikâyesi
- Mobil uyumlu galeri
- Otomatik yazılan şiir
- Dönen klasik aşk sözleri
- Değişen sevme sebepleri
- Açılan zarf ve mektup
- Size ait şarkıyla yumuşak başlayan müzik deneyimi
- Konfeti ve final sürprizi
- Sinema modu ile otomatik ilerleme
- 4K ekranlara ve telefona uyumlu responsive tasarım
- Hareket hassasiyeti olan kullanıcılar için reduced-motion desteği

## V5 — Gerçek fotoğraflar

Bu sürümde dış bağlantılı örnek fotoğraflar tamamen kaldırıldı. Mehmet Ali ve Sude'nin gerçek fotoğrafları tarih sırasına göre `assets/images` klasörüne eklendi.

- Açılışta 29 Kasım 2025 tarihli alın öpücüğü fotoğrafı kullanılır.
- Galeride 6 Ekim 2025–20 Haziran 2026 arasındaki anılar kronolojik ilerler.
- “Bizim tablomuz” galerinin son sahnesinde ve finalin atmosferik arka planında kullanılır.
- Site internetsiz çalışır; ana görseller için harici bağlantı yoktur.

## V6 — Bizim şarkımız

İlk tanışma döneminizde Sude’nin Mehmet Ali’ye gönderdiği “Seni Gördüm Rüyamda” siteye ana müzik olarak eklendi. Eski yapay ambient ses sistemi kaldırıldı.
