# Lebbeyk görsel entegrasyonu · 25.11.2026

## Gerçek dosya dizini

İkili görsellerin tek kaynak deposu:
\`public/assets/lebbeyk/media/\`

**12 dosyanın tam adları:**
- \`tour-makkah.webp\` — AI Mekke kapak; tekil uçuşlarda 1,3,5... sıra
- \`tour-madinah.webp\` — AI Medine kapak; tekil uçuşlarda 2,4,6... sıra
- \`hospitality-atmosphere.webp\` — AI temsili otel tanıtım atmosferi
- \`press-atmosphere.webp\` — AI temsili yayın arşivi atmosferi
- \`award-artistic-illustration.webp\` — AI temsili tasarım, asla gerçek ödül fotoğrafı değildir
- \`award-ceremony-real.webp\` — kullanıcıdan gelen *gerçek* ödül töreni fotoğrafı
- \`hotel-orinsis.webp\` — müşteri ZIP tanıtım görseli 2.png
- \`hotel-four-point.webp\` — ZIP 3.png
- \`hotel-ancyra.webp\` — ZIP 4.png
- \`hotel-castle.webp\` — ZIP 5.png
- \`hotel-grand-al-sahba.webp\` — ZIP 6.png
- \`hotel-new-medine.webp\` — ZIP 7.png

**Dosya transferi:** Bu özellik dalında React/TypeScript metinleri hazırlanmıştır.
GitHub metin-yazma bağlantısı ikili WebP dosyası kabul etmediğinden bu 12 görsel,
ChatGPT içindeki \`LEBBEYK_GORSEL_YAYIN_PAKETI.zip\` dosyasıyla aktarılır.
ZIP'i açıp içindeki \`public/assets/lebbeyk/media/\` dosyalarını aynı GitHub dizinine
yüklemeden yaratılan görsellerin gerçek boyutlu sürümü canlı kodda mevcut olmaz.
\`SiteMedia\` o zamana kadar daha önce mevcut \`mekke.webp\` ve \`medine.webp\`
yedeğini gösterir.

**Karıştırılmayacak:** AI ile üretilen otel atmosferi gerçek tesis fotoğrafı değildir.
Doğrulanmış ödül görseli yalnızca kullanıcının gönderdiği gerçek fotoğraftır.
Yüklenen otel sayfaları müşterinin tesis tanıtım posterleridir;
yıldız, metre, sözleşmeli tesis ataması ve 2027 kontenjanı için ayrıca doğrulama gerekir.

## Koda uygulananlar
- \`src/data/trustContent.ts\` — 6 müşteriden gelen otel tanıtımı, 1 kaynaklı ödül, 2 doğrulanmış yayın
- \`src/data/pressArchiveLinks.ts\` — 27 farklı kullanıcı kaynaklı diğer haber bağlantısı
- \`src/components/media/SiteMedia.tsx\` — kırık dosyaya karşı yedek görsel
- \`src/components/tours/TourAtlas.tsx\` — 43 turda sırayla Mekke / Medine
- \`src/pages/FlightJourneyDetailPage.tsx\` — aynı sırayla ilgili uçuş detay kapakları
- \`src/pages/AccommodationPage.tsx\` ve \`HotelPropertyDetailPage.tsx\` — 6 otel postu / şehir filtresi
- \`src/pages/PressPage.tsx\` ve \`AwardsPage.tsx\` — kaynakları açık, birbirinden bağımsız sayfa kurguları
- \`src/components/home/BrandTrustChapter.tsx\` — ana sayfa konaklama / basın / ödül bölümü
- \`src/components/Header.tsx\` — Otellerimiz ana navigasyona alındı

### QA
- TypeScript, test, üretim derleme ve Playwright smoke
- Mobil 390px, masaüstü 1440px ekran görüntüsü kontrolü
- WebP dosyalarının public dosya sistemine gerçek yüklenmesi ayrı yayın kapısıdır.
