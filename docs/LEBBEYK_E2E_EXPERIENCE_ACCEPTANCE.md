# LEBBEYK 5.0 — E2E Tasarım, Tur Kataloğu ve Deneyim Kabul Listesi

**Tarih:** 25 Kasım 2026  
**Durum:** Plan ve test kabul kriterleri; tamamlanmış uygulama veya test sonucu değildir.  
**Dayanak:** GitHub ana dalındaki React/TypeScript sayfaları, mevcut \`UMRAH_PROGRAMS\`, \`filterAndSortPrograms\`, \`ProgramDiscovery\`, \`CompareProgramsPage\` ve \`PreReservationPage\`.

## Kritik mevcut durum

- \`src/data/programs.ts\` içinde 4 tur **planning_blueprint** statüsünde; doğrulanmış fiyat/tarih/otel/boş kontenjan verisi yok. Bunlar gerçek satışa açık turlar olarak etiketlenmemeli.
- \`src/lib/programFilters.ts\` arama, ay, süre aralığı, oda tipi, doğrulanmış kayıt filtresi ve süre sıralamasını destekliyor. \`travelerCount\` görüntüleniyor ama şu an filtreleme sonucunu değiştirmiyor.
- Karşılaştırma en fazla 3 tur seçebiliyor; dördüncü tur seçilince en eskiyi sessizce çıkarıyor. Bu davranışın anlaşılır geri bildirimi gerekiyor.
- Takvim ay bazlı planlama kayıtlarından oluşuyor; gün bazlı kesin kalkış tarihi/koltuk/oda kontenjanı sağlamıyor.
- Ön rezervasyon 3 adımlı ve sunucuya POST ediyor. İletişim API'si ayrıca korunmalı.
- Tasarımın 04A sürümünde okunaklı font dönüşü ve ilk krem yüzeyler var, ancak 20 ekran türünün tümü bağımsız sanat yönetiminden geçmedi.

## Onaylanan sanat yönetimi

- **Ana karakter:** yumuşak fildişi, sıcak krem, açık kum, espresso/koyu kahve ve kontrollü antik altın.
- **Tipografi:** Cormorant Garamond (gösterim/başlık), Plus Jakarta Sans (okuma/arayüz), IBM Plex Mono (sınırlı indekste).
- **Yüzey akışı:** güçlü sinematik koyu açılış → dramatik Mekke → koyudan aydınlığa Medine → açık krem tur keşfi → açık editoryal bilgi → seçici koyu video/CTA → güçlü kapanış.
- **Hareket:** GSAP + ScrollTrigger + mevcut Three.js; tek motion grameri, erişilebilir statik alternatif; scroll-jacking yok.
- **İş ilkesi:** Gerçek olmayan fiyat, kontenjan, tarih, otel, izin, yorum veya 3D mimari doğruluk iddiası yok.

## A — Marka ve tasarım sistemi

- [ ] A01 Logo: orijinal \`public/assets/lebbeyk/logo.png\` doğru oran, kontrast, boşluk, retina ve mobil testleri.
- [ ] A02 Semantik tokenlar: cream/sand/ivory/espresso/obsidian/gold/Medina green + dark/light text states.
- [ ] A03 Krem sayfalarda koyu kahverengi metin; küçük boyutta altın metin yerine yeterli kontrastlı ceviz/kahve.
- [ ] A04 Başlık hiyerarşisi H1/H2/H3, uzun Türkçe satır kırılımı, 390–1920px, clipping yok.
- [ ] A05 Paragraf tabanı 16–18px, uygun satır aralığı ve 60–75 karakterlik okuma ölçüsü.
- [ ] A06 Her sayfaya aynı blokları vermeden 8 ekran arketipi (film, 3D, atlas, tur dosyası, arşiv, mekân/otel dosyası, adımlı işlem, okuma).
- [ ] A07 UI aksiyonları: tek baskın CTA, ikincil metin aksiyonu, tutarlı hover/focus/disabled/loading.
- [ ] A08 Form/input/select/checkbox/stepper/tab/accordion/error/success/empty states erişilebilir ve tasarım diline uygun.
- [ ] A09 Mekânsal oranlar, boşluk, bölüm geçişi, kenar ritmi, yüzey dokusu; aşırı sınır/kutu tekrarları yok.
- [ ] A10 Gerçek ekran görüntüleriyle masaüstü+mobil inceleme; yalnızca build sonucu kabul değil.

## B — Gerçek tur verisi ve içerik yönetimi (KRİTİK ÖNKOŞUL)

- [ ] B01 “Tur” kaydı ile “örnek planlama kurgusu” veri modelinde ve UI'da ayrı.
- [ ] B02 Program alanları: ID, slug, başlık, kategori, program durumu, kalkış tarihi, dönüş tarihi, süre, gün/gece, şehirdeki geceler.
- [ ] B03 Kalkış şehri/havalimanı, ulaşım sağlayıcısı ve transfer koşulları doğrulanabilir alanlar.
- [ ] B04 Oda 2/3/4 kişi, çocuk/yaş grubu, aile odası, tek kişi opsiyonu; uygunluk kuralları bağımsız alanlar.
- [ ] B05 Her fiyat için döviz türü, oda tipi, kişi başı mı/oda başı mı, geçerlilik tarih aralığı; “danışınız” ayrı durum.
- [ ] B06 Kontenjan ancak yetkili kaynaktan güncel veri varsa gösterilir. Geri kalanlar “bilgi al/ön talep”.
- [ ] B07 Mekke/Medine oteli, bölge, erişim/mesafe iddiaları yalnızca belgeyle doğrulandığında yayınlanır.
- [ ] B08 Program kapsamı, hariçler, vize, uçuş, rehberlik, transfer, ziyaretler, iptal şartları.
- [ ] B09 Program görselleri ve fotoğrafların hakları/kaynakları/kullanım izinleri.
- [ ] B10 Yayınlama iş akışı: taslak → veri kontrol → onaylı/yayında → değişiklik geçmişi → pasif/arşiv.
- [ ] B11 Yetkili kullanıcıların yeni tur girip düzenleyebildiği sürdürülebilir kaynak (CMS/DB); kod içindeki statik dizi uzun vadeli tek gerçek kaynak olmamalı.
- [ ] B12 Kontrol: tüm güncel Lebbeyk turları tek tek bu modele aktarılmış; kayıp veya mükerrer tur yok.

## C — Premium tur keşfi ve filtreleme

- [ ] C01 Hero altında “Yolculuğunuzu keşfedin” görsel atlas; tur kartlarının yerine büyük görselli, editoryal ve açık-krem liste.
- [ ] C02 Masaüstünde kompakt sticky filtre rayı, mobilde tam erişilebilir filtre paneli; filtre sonucu hep görünür.
- [ ] C03 Türkçe karakter duyarsız arama: Mekke/mekke, İstanbul/istanbul ve Türkçe İ/ı kuralları.
- [ ] C04 Ay + gerçek tarih aralığı filtreleri; ay-planlama ve kesin kalkış tarihleri ayrı.
- [ ] C05 Süre: gün ve gece ayrımı, aralık seçimi, mantıklı varsayılanlar.
- [ ] C06 Kalkış şehri, kategoriler (yarıyıl, Ramazan, kısa/uzun, aile vb.) yalnızca veri mevcutsa etkin.
- [ ] C07 Oda tipi, yolcu sayısı ve çocuk yaşları filtreleri gerçek uygunluğu etkiler; mevcut travelerCount yalnızca görsel değil.
- [ ] C08 Fiyat aralığı ve sıralama sadece doğrulanmış/nümerik fiyat verisi olan kayıtlar için; aksi halde kapalı ve açıklamalı.
- [ ] C09 Durum filtresi: onaylı tur / ön kayıt / planlama kurgusu; reklamda kesinlik iması yok.
- [ ] C10 Birden çok filtre AND mantığıyla birleşir; aktif filtre çipleri, tekli kaldırma, tümünü sıfırlama.
- [ ] C11 Filtreler URL query parametrelerinde temsil edilir; kopyalanan link aynı sonucu açar, geri/ileri tarayıcı geçmişi çalışır.
- [ ] C12 Sonuç sıralaması deterministik, sonuç sayısı doğru ve boş sonuç yönlendirici.
- [ ] C13 Gerçek görsellerde aspect-ratio, yüklenme iskeleti, geçiş animasyonu, görüntü kırpılma kontrolü.
- [ ] C14 390px mobilde 2–3 hareketle filtreye erişim; sabit CTA filtre panelini örtmez.
- [ ] C15 Masaüstü ve mobil tur listesi aynı veriyi/fiyatı gösterir.
- [ ] C16 Filtre hareketi 200–400ms, yükseklik sıçraması ve yanlış sonuç flash yok.

## D — Tur detay → karşılaştırma → ön rezervasyon

- [ ] D01 Her tur kartından doğru slug/detail sayfasına geçiş.
- [ ] D02 Detay hero: gerçek tur adı, süre, tarih doğruluğu, program kimliği, fiyat statüsü, birincil CTA.
- [ ] D03 Mekke/Medine gün-gün akış okunabilir timeline; zorunlu olarak gerçek rezervasyon kuralı değil.
- [ ] D04 Oda/fiyat tablo-matrisinde hangi ücretin hangi seçeneğe ait olduğu açık.
- [ ] D05 Ziyaretler, konaklama, ulaşım, dahil/hariç ve koşullar gezinilebilir bölümlerde.
- [ ] D06 Karşılaştır: 0/1/2/3 seçim durumları; 4. eklemede sessizce eskisini silme yerine açık bilgi/uyarı.
- [ ] D07 Karşılaştırma mobilde okunur, kolon kayması ve erişilemeyen aksiyon yok.
- [ ] D08 Detay → ön rezervasyon linki seçili tur/ay/yolcu sayılarını doğru taşır.
- [ ] D09 Ön rezervasyon 1→2→3 adımları ileri/geri ve veri koruma testi.
- [ ] D10 Formlar Zod validasyonu, KVKK onayı, sunucu hatası ve duplicate submit koruması.
- [ ] D11 Başarı mesajı yalnızca backend doğrulanmış kayıttan sonra; referans kodu test.
- [ ] D12 Başvurunun kalıcı kayıt saklama/iletim zinciri doğrulaması; yalnızca başarı ekranı yetmez.

## E — Motion ve 3D deneyimi

- [ ] E01 Ana sayfa açılışının ilk boyamasında karartıcı perde/boş ekran yok; başlık ve CTA görünür.
- [ ] E02 Kâbe bölümünde kamera hareketleri scroll ile anlamlı, pan/zoom düşük cihazda akıcı.
- [ ] E03 Mekke→Medine geçişinde ışık, renk ve metin bir zaman çizelgesinde; kapalı içeriği erişilemez kılmıyor.
- [ ] E04 Medine bölümünde farklı ışık/negatif alan/kontrast; kopya Mekke sahnesi hissi yok.
- [ ] E05 3D hotspot'lar mouse, touch ve klavye ile işliyor; hotspot içerikleri ekran okuyucuyla erişilebilir.
- [ ] E06 Route animasyonu sayfa navigasyonunu/odak/focus yönetimini bloke etmiyor.
- [ ] E07 Scroll-trigger observer/timeline route unmount sırasında doğru temizleniyor; memory leak yok.
- [ ] E08 Otomatik motion belirli bir ritimle sınırlı; animasyon her hover'da rastgele tekrar etmiyor.
- [ ] E09 Reduced motion açıkken içerik, 3D alternatif, buton ve navigasyon eksiksiz.
- [ ] E10 LCP/CLS/INP ve 3D performansı gerçek cihazda ölçülüyor; durdurulabilir/lazy render.
- [ ] E11 Mobile 390/430 ekran, desktop 1440/1920, düşük GPU ve yavaş bağlantı testleri.
- [ ] E12 Hareketli görüntü/görsel AI temsili ise bu gerçek fotoğraf veya mimari doğruluk iddiasıyla sunulmuyor.

## F — 20 ekran türü için E2E görsel/işlevsel kapsam

- [ ] F01 / — Niyet→Mekke→Medine→Turlar→Deneyim→CTA tek akış.
- [ ] F02 /umre-programlari — katalog/filtreler.
- [ ] F03 /umre-programlari/:slug — tur detayı, varsayılanlar ve başvuru.
- [ ] F04 /umre-takvimi — ay/gerçek tarih ayrımı ve takvim→tur bağlantısı.
- [ ] F05 /mekke-medine — 3D ve mekânsal keşif.
- [ ] F06 /ziyaret-noktalari — Mekke/Medine filtreleri ve arşiv.
- [ ] F07 /ziyaret-noktalari/:slug — yer detayları, kaynak/kanıt ayrımı.
- [ ] F08 /konaklama — doğrulanabilir otel standardı ve görsel galeri.
- [ ] F09 /konaklama/:slug — konaklama dosyası, doğrulanmış mesafeler.
- [ ] F10 /hizmetler — dört aşamalı hizmet anlatısı.
- [ ] F11 /umre-rehberi — içerik kategorileri ve arama.
- [ ] F12 /umre-rehberi/:slug — erişilebilir uzun okuma ve kaynak.
- [ ] F13 /rehberlerimiz — doğrulanmış ekip profilleri.
- [ ] F14 /misafir-deneyimleri — izinli video/yazılı içerikler ve medya kontrolleri.
- [ ] F15 /hakkimizda — kurumsal anlatım, kanıt ve açık-koyu denge.
- [ ] F16 /sss — kategori/arama/akordeon erişilebilirliği.
- [ ] F17 /iletisim — iletişim, doğrulama, kayıt/hata durumları.
- [ ] F18 /kurumsal-belgeler — geçerli dosya/link/doğrulama.
- [ ] F19 /program-karsilastir — 3 tur karşılaştırması ve mobil kullanılabilirlik.
- [ ] F20 /on-rezervasyon — adım akışı, API, onay.

## G — Site geneli kalite ve yayına alma

- [ ] G01 Her route ilk açılış, refresh, doğrudan URL, 404, geri/ileri.
- [ ] G02 390/768/1440/1920 responsive screenshot; yatay overflow, metin kesilmesi, boş alan/CTA çakışması yok.
- [ ] G03 Gerçek Türkçe başlıklar, tipografik okunurluk, font loading ve fallback.
- [ ] G04 WCAG AA renk kontrastı, klavye, focus, skip link, ARIA ve temel ekran okuyucu.
- [ ] G05 Lighthouse/gerçek kullanıcı performansı; görsel dosya bütçesi ve lazy loading.
- [ ] G06 API hata/success, gizlilik/çerez/KVKK, sahte veri yok.
- [ ] G07 OpenGraph, meta açıklamaları, canonical, sitemap, uygun görsel alt metinleri.
- [ ] G08 Kırık link, 404 görsel, CORS, konsol hataları ve üretim environment doğrulaması.
- [ ] G09 GitHub CI typecheck + build + Playwright smoke + ekran görüntüsü artefaktları.
- [ ] G10 Google AI Studio Pull sadece incelenmiş main birleşiminden sonra; Studio'daki push edilmemiş değişiklikler yedekli.

## Gerçek E2E senaryoları (Playwright yazılacak)

**E2E-01 — Tur keşif ana akışı:** /umre-programlari → arama → süre+oda filtresi → sonuç seç → detay → ön rezervasyon; doğru slug/ay/yolcu.

**E2E-02 — Çoklu filtre:** Türkçe karakter + 2027-01 + long + 4-kisilik → doğru sonuç veya doğrulanmış boş durum; reset tüm varsayılanları getirir.

**E2E-03 — URL ve geri dönüş:** query parametreyle filtreli sayfa aç; detaydan browser-back; filtreler korunur.

**E2E-04 — Karşılaştırma:** 3 tur seç → 4. seçme → açık geri bildirim; 3 tur doğru tablo; birini kaldır.

**E2E-05 — Doğrulanmış/örnek ayrımı:** verifiedOnly aç → 4 blueprint çıkmaz; UI bunu gerçeğe uygun açıklar.

**E2E-06 — Rezervasyon validasyonu:** zorunlu alan boş → adım bazlı hata; sonra geçerli veri → mock backend yanıtı ile tek başarı, duplicate yok.

**E2E-07 — API arızası:** 500/offline/network fail → sahte başarı yok, erişilebilir hata ve yeniden deneme.

**E2E-08 — Mobil tur deneyimi:** 390px filtre paneli aç/kapa, scroll, filtre sonucu, karta tıkla, sabit CTA ve klavye görünümü.

**E2E-09 — Hareket azaltma:** prefers-reduced-motion:reduce → açık bilgi, çalışan navigasyon, kullanılabilir 3D alternatif, hiçbir pin trap yok.

**E2E-10 — Navigasyon/3D:** hero→Mekke→Medine→tur; odak kaybı, konsol hatası, scroll kilidi yok.

**E2E-11 — Gerçek tüm rota smoke:** 20 rota arketipi + örnek slug'lar ilk yüklenme, linkler ve hata sınırları.

**E2E-12 — Kaynak ve görsel doğruluğu:** resmi logo dosyası, AI çizim etiketi, gerçek otel/konaklama görseli veya dürüst placeholder.

## Kabul koşulları

### P0 — Bloklayan
- Yanlış fiyat/tarih/uygunluk gösterimi, sahte başarı, kırık rezervasyon, mobilde erişilemeyen aksiyon, tipografi okunmazlığı, büyük konsol hatası.
- **P0 açıkken merge/yayın yok.**

### P1 — Büyük görsel/deneyim kusuru
- Kutu temelli tekrar, uzun ve tek renk koyu bloklar, scroll geçişinde sarsıntı, mobil görüntü kırpılması, zayıf filtre/hiyerarşi.
- P1 olmadan bir sayfa “tasarım onaylı” sayılmaz.

### P2 — İnce kalite
- Mikro animasyon ritmi, hover hassasiyetleri, doku/ışık inceliği, görsel detay varyasyonları.

### Yayın kabul kriteri
- Bütün ilgili E2E testleri geçiyor.
- Masaüstü ve mobil görseller gerçek tarayıcı çıktılarıyla görülüp art-direction onayı alıyor.
- Gerçek tur veri kaynağı ve yayın süreci doğrulanıyor.
- Müşteri için gerekli resmî bilgilendirmeler kaynaktan teyit ediliyor.
- Performans, erişilebilirlik, motion ve veri güvenilirliği ölçülüyor.


## H — Otellerimiz & Konaklama yeni E2E kapsamı

- [ ] H01 /otellerimiz ve /konaklama aynı güvenilir portföye yönlendirsin; eski bağlantılar bozulmasın.
- [ ] H02 Mekke/Medine/Tümü filtresi şehirleri doğru göstersin; boş liste doğru açıklansın.
- [ ] H03 Planlama standartları otel ismi/tesis ilanı gibi sunulmasın.
- [ ] H04 Doğrulanmış otel yayını için kaynak, onaylayan, tarih ve görsel izinleri zorunlu olsun.
- [ ] H05 Doğru otel adı, görsel, oda/olanak, erişim ve kaynak bilgilerinin detay sayfasında uyumu.
- [ ] H06 Mesafe ancak ölçüm yöntemi ve linkiyle yayımlansın; gerçek rota ile düz çizgi karıştırılmasın.
- [ ] H07 Otel → ilgili program → ön rezervasyon akışı tutarlı.
- [ ] H08 Mobil 390px, 768px, 1440px, 1920px: taşma, örtüşme, tipografi ve doku/motion kalitesi.
- [ ] H09 Onaylanmamış otel URL'si doğrulanmış kart üretmesin.
- [ ] H10 Fotoğraf kullanımı ve haklar/izinler takip edilebilsin.

## I — Basında Biz & Ödüllerimiz E2E kapsamı

- [ ] I01 /basinda-biz ve /odullerimiz doğrudan/refresh ile açılır.
- [ ] I02 Desktop Kurumsal alt menüsü ve mobil menüden ulaşılabilir.
- [ ] I03 Hiç doğrulanmış kayıt yoksa kurgusal haber/ödül üretilmez; açık boş durum gösterilir.
- [ ] I04 Basın: yayıncı, tarih, asıl URL, editoryal onay ve görsel izinleri doğrulanır.
- [ ] I05 Ödül: veren kurum, yıl, kategori, kaynak ve onaylayan alanları doğrulanır.
- [ ] I06 Kaynak bağlantıları yalnızca güvenli http(s) URL'lerdir; yeni sekmede güvenli açılır.
- [ ] I07 İki arşivde kayıtlar tarih/yıl bakımından ters kronolojik sıralanır.
- [ ] I08 Kaynakta kaldırılan haber/ödül yayından çekilebilir.
- [ ] I09 Kurumsal sayfa/menü/footer ve sitemap ilgili arşivlere doğru bağlantı verir.
- [ ] I10 Mobil ve masaüstünde medya/ödül içerikleri okunabilir ve motion azaltma seçeneği desteklenir.

**Uygulama notu:** İlk kurulan otel, basın ve ödül yayınlama modülleri
\`src/data/trustContent.ts\` altındadır ve doğrulanmış kayıtlar gelene kadar
bilerek boş tutulur. Birim testleri doğrulama kapılarını, Playwright smoke
oteller sayfası şehir filtresini ve arşivlerin gerçek tarayıcıda açılmasını denetler.
