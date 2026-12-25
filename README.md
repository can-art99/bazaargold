# Bazaar Gold

Gold buy and sell simulator

Kapalıçarşı'da bir kuyumcu atölyesi. Müşterinin getirdiği takıyı tart, damgasını oku, mihenkte dene, pazarlıkla al; bezle parlat, vitrinden sat ya da gramla altın tart. Telefonu yatay tutarak oynanır. Fiyatlar oyun parasıdır.

Derleme adımı yok: `index.html` doğrudan açılır (yerelde bir web sunucusuyla, örneğin `python3 -m http.server`).

## Dosyalar

| Yol | İçerik |
|---|---|
| `js/ayar.js` | Denge: para, fiyatlar, müşteri sayısı, aletlerin günü, takı türleri |
| `js/soz.js` | Müşteri sözleri ve günün notları |
| `js/temel.js`, `js/firca.js` | Tuval ve ölçek; yazı, yüzey ve ışık çizimleri |
| `js/takilar.js` | Takıların rengi, kiri, damgası (biçimleri `gorsel/`) |
| `js/kisiler.js` | On müşteri: altı halktan, dördü seçkin kesimden |
| `js/dukkan.js` | Kapalıçarşı, vitrin, tezgâh |
| `js/oyun.js` | Oyunun kuralları ve kayıt |
| `js/sahne.js`, `js/ekranlar.js` | Oyun ekranı; giriş, sabah, akşam, hafta sonu, mola |
| `js/ses.js`, `js/titresim.js` | Ses ve müzik çalma; iPhone titreşim desenleri (ses adlarıyla aynı adda) |
| `js/basarim.js` | Başarımlar (14, 18, 22 ayar mühür), ayarlar penceresi |
| `js/giris.js` | Dokunma, boyutlandırma, döngü |
| `gorsel/` | 21 takının ışıklı resmi, altısı taşlı (`araclar/taki.py`); dükkân, tezgâh, aletler ve toptancı çantası (`araclar/sahne/`, Blender) |
| `ses/` | Sesler ve müzik, müzik `araclar/ses.py`, efektler gerçek kayıtlardan `araclar/ses_kayit.py` ile hazırlanır, kaynaklar `ses/KAYNAKLAR.md` |
| `font/` | Yeseva One ve Alegreya Sans (OFL). Alegreya Sans'ın rakamları düz hâle getirildi |

## Ekran

Genişlik 1280 birimdir, yükseklik telefonun oranına göre 592 ile 790 arasında değişir. Çentikli ve adalı telefonlarda oyun, adanın olduğu yanı boş bırakıp daralır; duvar ve tezgâh o boşluğa uzanır (`adaPayi`, `js/giris.js`).

## Kayıt

Tek kayıt vardır, telefonda durur (`sakla` ve `devamEt`, `js/oyun.js`). Gün ortasında kapanan oyun aynı müşteriyle, akşam kapanan oyun akşam hesabıyla açılır.

Ayarlar `bazaar-gold-ses`, başarımlar `bazaar-gold-basarim` adıyla ayrı durur. Yeni oyun ikisini de silmez.

## iPhone uygulaması

`ios/` aynı dosyaları uygulamanın içine koyan ince bir kabuktur. Proje dosyası `cd ios && xcodegen generate` ile oluşur. Her değişiklikte `.github/workflows/ios.yml` derler ve simülatörde açıp ekran görüntüsü alır. TestFlight'a yükleme ayrı ve elle başlayan `.github/workflows/testflight.yml` akışındadır.
