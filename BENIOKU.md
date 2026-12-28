# Asteroit Kâşifi web sitesi

Düz HTML site; GitHub Pages'te çalışır, sunucu veya veritabanı gerekmez.

## Dosyalar
- `index.html` anasayfa, `kampanyalar.html`, `kesifler.html`, `astrometrica.html`, `blog.html`, iki blog yazısı, `kvkk.html`
- `img/` tüm fotoğraf ve logolar
- `veri/ekip.js` **ekip kartları**: kurum (`org`), unvan (`role`), tanıtım (`bio`), fotoğraf (`photo`) ve fotoğrafın görünen kısmı (`pos`)
- `veri/ayarlar.js` e-posta listesi formunun Zoho Campaigns adresi
- `assets/dc-lite.js` sayaçlar, yol haritası ve Keşifler tablosu için küçük betik (değiştirmeyin)

## Ekip bilgisini değiştirmek
1. GitHub'da `veri/ekip.js` dosyasını açın, kalem simgesine basın.
2. İlgili kişinin `org:` veya `bio:` metnini değiştirin, tırnakları silmeyin.
3. Yeni fotoğraf için `img/` klasörüne yükleyin ve `photo: 'img/dosya-adi.jpg'` yazın.
4. "Commit changes" deyin; site 1–2 dakika içinde güncellenir.

## Formlar
- İletişim formu `https://basvuru.asteroitkasifi.com/iletisim.php` adresine gönderir (başvuru sunucusuna eklenecek dosya: iletisim-eklentisi.zip).
- E-posta listesi formu, `veri/ayarlar.js` içindeki `BULTEN_FORM_URL` doldurulunca çalışır.

## Alan adı
`CNAME` dosyası sitenin asteroitkasifi.com adresinden yayınlanmasını sağlar (28 Aralık 2026). Silmeyin.
