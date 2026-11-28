# Karekod & Barkod — Çok Dilli Statik Web Uygulaması

Kayıt gerektirmeyen, tamamen tarayıcı tabanlı (client-side), 13 dil destekli ücretsiz QR kod ve barkod oluşturucu.

## Özellikler
- **13 Dil Desteği:** Türkçe (`/`), İngilizce (`/en/`), Arapça (`/ar/` RTL), İspanyolca (`/es/`), Fransızca (`/fr/`), Almanca (`/de/`), Rusça (`/ru/`), Portekizce (`/pt/`), İtalyanca (`/it/`), Felemenkçe (`/nl/`), Lehçe (`/pl/`), Japonca (`/ja/`), Basitleştirilmiş Çince (`/zh/`).
- **Tam SEO:** `hreflang`, `canonical`, Open Graph, Twitter Cards, Schema.org (`WebApplication`, `FAQPage`, `WebPage`), çok dilli `sitemap.xml` ve `robots.txt`.
- **Cloudflare Pages Hazır:** `_headers` (güvenlik + önbellek kuralları) ve özel `404.html` içerir.
- **Google AdSense Hazır:** `ads.txt` ve sıfır CLS için `.adslot` CSS kuralı hazır.

## Yayına Almadan Önce Yapılacaklar

### 1. Alan Adı ve E-posta Değişikliği
Tüm dosyalardaki `ORNEK-ALAN-ADI.com` ve `ornek@alan-adi.com` placeholder'larını kendi alan adınız ve e-posta adresinizle değiştirin:

```bash
# macOS / zsh
LC_ALL=C find . -type f \( -name "*.html" -o -name "*.xml" -o -name "*.txt" \) -exec sed -i '' 's/ORNEK-ALAN-ADI\.com/ALANADINIZ.com/g' {} +
LC_ALL=C find . -type f -name "*.html" -exec sed -i '' 's/ornek@alan-adi\.com/iletisim@ALANADINIZ.com/g' {} +
```

### 2. Google AdSense Ekleme
1. [ads.txt](ads.txt) dosyasındaki yorum satırını açıp kendi yayıncı kimliğinizi (`pub-XXXXXXXXXXXXXXXX`) yazın.
2. Google AdSense onay kodunu tüm HTML sayfalarının `<head>` bölümüne ekleyin.

### 3. Cloudflare Pages Kurulumu
- GitHub deposunu Cloudflare Pages'e bağlayın.
- **Build command:** *(boş bırakın)*
- **Build output directory:** `/`
