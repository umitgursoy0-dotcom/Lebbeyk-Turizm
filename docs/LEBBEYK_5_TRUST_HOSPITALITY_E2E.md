# Lebbeyk 5.0 — Tur, Konaklama, Basın ve Ödül Deneyimi

## 05A — İlk somut teslim (bu dal)
- /otellerimiz: Krem–espresso otel keşfi, iki şehir filtreleri, gerçek oteller için doğrulanmış portföy, ayrı konaklama kriterleri.
- /otellerimiz/:slug: Gerçek otellerin onaylı görsellerini, erişim notunu, oda/olanak bilgilerini ve kaynağını gösterecek detay mimarisi.
- /konaklama ve /konaklama/:slug: Mevcut konaklama standartları korunur, editoryal tasarıma taşınır.
- /basinda-biz: Kaynaklı basın arşivi, tarih/yayın/bağlantı alanları.
- /odullerimiz: Ödül veren kurum, yıl, kategori ve doğrulama kaynağı olan ödül arşivi.
- Header kurumsal alt menü, mobil menü, footer ve sitemap bağlantıları.
- Sahte otel/ödül/basın içeriği olmadan güvenli boş durumlar; kaynaklı yayınlama kapıları.
- TypeScript birim testleri + Playwright browser smoke.

## 05B — Tur veri motoru ve filtreleme (sonraki dal)
1. Gerçek tur kayıtları: yayın durumu, kesin tarihler, kalkış, fiyat/oda/yaş grubu, otel ataması.
2. Örnek planlamalar gerçek satış programlarından ayrı tutulacak.
3. URL ile paylaşılabilir filtreler, aktif seçim etiketleri, mobil tam ekran filtre paneli.
4. Tek tur → detay → karşılaştırma → ön rezervasyon akışı; seçilen oda/tarih/yolcu verisi korunmalı.
5. Tarih/kontenjan/fiyat sıralamaları yalnızca doğrulanmış yapısal veri geldiğinde açılmalı.

## 05C — Otel portföyünü gerçek verilerle doldurma
Kullanıcı/kurum tarafından teyit edilmesi gereken her kayıt için:
- Otelin ticari adı, şehir, bölge ve resmi URL
- Sözleşme/tedarik doğrulama tarihi, yetkili doğrulayan
- Kullanım izni alınmış oda/lobi/dış cephe fotoğrafları, fotoğraf kredileri
- Oda tipleri, çocuk/aile uygunluğu, yemek/transfer dahil şartları
- Harem veya Mescid-i Nebevî'ye erişim notu; **metre verilecekse yöntem ve kaynak**
- Hangi tur ve dönemlerle ilişkili olduğu
- Yayın onayı
Arşiv verisi: \`src/data/trustContent.ts\`. Şu an doğrulanmış portföy **bilerek boştur**.

## 05D — Basın ve ödül envanteri
**Basın:** Yayın kuruluşu, haber başlığı, yayın tarihi, doğrulanabilir orijinal haber URL'si,
özet, medya kullanım izni, onaylayan.

**Ödül:** Ödülün resmî adı, veren kurum, yıl, kategori, kurumun doğrulama linki veya
belgesi, kullanılabilir görsel ve onaylayan.

Bu bilgiler gelmedikçe örnek/sahte basın logosu, ödül heykeli veya gerçekmiş gibi
başarı hikâyesi yayımlanmayacak.

## 05E — Marka kanıtı / eklemeler
- Basın kiti: indirilebilir logo, resmi tanıtım ve iletişim (doğrulandığında).
- Kurumsal iş ortaklıkları: onaylı logo ve şirket ortaklığı doğrulaması.
- Sertifikalar & yetki belgeleri: kaynak ve tarihli PDF.
- Misafir röportajları: açık izin, gerçek tarih ve yayın hakları.
- Fotoğraf galerisi: Mekke/Medine gerçek çekimleri ve AI sanatsal tasvirler **etiketleri farklı**.

Bu alanlar “Ödüllerimiz” ile karıştırılmayacak; yalnızca doğru kanıt türüne ait olmalı.

## E2E test kapıları

### P0 (bloklayıcı)
- Filtre yanlış şehirdeki oteli gösteriyor.
- Onaysız otel, ödül veya basın kaydı yayında.
- Uydurma otel mesafesi, oda fiyatı, haber, ödül veya kontenjan.
- Mobilde CTA engelleniyor; kırık link veya erişilemeyen gezinme.
- TypeScript, build, test veya browser smoke başarısız.

### P1 (görsel/deneyim)
- 390px/768px/1440px/1920px görüntü karşılaştırması.
- Krem gövde ve espresso başlık arasında WCAG AA kontrast.
- Koyu-altın bölümler yalnızca önemli marka anlarında.
- Basın/ödül/otel sayfaları tek şablon gibi görünmemeli.
- Kutu tekrarları yerine editorial listeler/galeriler ve dengeli boşluk.
- Scroll ilerlerken metin kesilmesi, pin trap, oynak yükseklik yok.
- \(prefers-reduced-motion\) içeriği engellemiyor.

### E2E çekirdek akışlar
- Otellerimiz → Medine → Mekke → Tümü → standard detayı → ilgili program → ön rezervasyon.
- Basında Biz → boş/doğrulanmış kayıt → kaynak bağlantısı → kurumsal iletişim.
- Ödüllerimiz → boş/doğrulanmış kayıt → kurum doğrulama bağlantısı.
- Kurumsal menü masaüstü hover/focus ve mobil menü erişimi.
- Eski /konaklama bağlantısı da çalışır; yeni /otellerimiz bağlantısı ana giriş olur.

**İlk paket, doğrulanmış otel ve basın/ödül kayıtları hazır olana kadar sayfaların
boş kalmasını bilinçli kabul eder. Bu bir hata değil, kurumsal güven gereğidir.**
