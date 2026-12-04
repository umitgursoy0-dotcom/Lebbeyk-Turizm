# LEBBEYK 5.0 — E2E UX, TOUR DISCOVERY & MOTION EXPERIENCE CHECKLIST

**Tarih:** 25 Kasım 2026 · **Durum:** Plan / kabul kriterleri · **Kaynak:** GitHub \`main\` kod incelemesi  
**Hedef:** Krem ve sıcak taş yüzeyler + espresso/obsidyen sahneler + rafine altın detaylar; işlevsel tur bulma, karşılaştırma ve talep akışı; hareket ve mimari keşifle birbirine bağlanan özgün 20 sayfa türü.

> **Gerçek durum:** \`src/data/programs.ts\` içindeki dört tur kaydının tamamı \`planning_blueprint\`. Kesin tarih, doğrulanmış fiyat ve gerçek kontenjan kayıtları yok. Kodda olmayan ticari veriyi hiçbir UI veya motion, varmış gibi gösteremez.

## Hedef görsel deneyim

- [ ] **[P0/DS-01]** Orijinal \`public/assets/lebbeyk/logo.png\` her sayfada doğru oranla kullanılsın; yeni logo uydurulmasın.
- [ ] **[P0/DS-02]** Başlıkta Cormorant Garamond, body/UI'da Plus Jakarta Sans, küçük indekslerde IBM Plex Mono tutarlı biçimde kullanılsın; uzun Türkçe başlıklar bir bakışta okunabilsin.
- [ ] **[P0/DS-03]** Body 16–18px, normal metin en az 4.5:1, büyük metin en az 3:1 kontrast; altın küçük metinler açık zeminde koyu ceviz tonuna dönsün.
- [ ] **[P0/DS-04]** Görsel ritim: tam ekran dramatik açılış → koyu 3D Mekke → geçiş → aydınlık Medine → krem program keşfi → açık editoryal içerik → koyu kapanış. Koyu zemin aralıksız tekrarlanmasın.
- [ ] **[P0/DS-05]** Doku: hafif kâğıt/taş hissi ve mikroskobik grain; hiçbir metnin kontrastını veya performansı azaltmasın. Blur ve altın gradyan dekoratif gürültü oluşturmasın.
- [ ] **[P0/DS-06]** Layout: asimetrik editoryal kompozisyon, tam ekran görsel, kontrollü negatif alan ve ritmik ayırıcı. Her ekranda aynı kart ızgarası kullanılmasın.
- [ ] **[P1/DS-07]** Ortak \`DesignTokens\`, \`EditorialMasthead\`, \`SectionTransition\`, \`ProgramTile\`, \`FilterRail\`, \`EditorialList\`, \`PriceFact\`, \`ActionLink\`, \`InputField\` ve \`TrustNote\` görsel kuralları tanımlansın.
- [ ] **[P1/DS-08]** Header ve mobil menü premium ama sade; menüye ulaşım tek hareketle, logo/CTA görünür; alt/footer bir marka imzası gibi kurgulansın.
- [ ] **[P1/DS-09]** Light/dark tema rastgele CSS ters çevirme değil, sayfanın amacı ve anlatı bölümü tarafından belirlensin.
- [ ] **[P1/DS-10]** 390, 768, 1440 ve 1920px görünümde kesilme, satır taşması, okunamayan altın yazı ya da üst üste binen kontroller olmasın.

## Tur verisi ve gerçek yayınlama altyapısı (kritik bağımlılık)

- [ ] **[P0/DATA-01]** \`UmrahProgram\` (ürün/aile), \`TourDeparture\` (somut kalkış), \`PriceOption\` (oda/kişi ve para birimi), \`HotelAllocation\`, \`ProgramFeature\`, \`InventoryStatus\` ayrı, ilişkili veri modellerine dönüştürülsün.
- [ ] **[P0/DATA-02]** Tur adı, slug, hareket-dönüş tarihleri, şehir, gün/gece sayısı, Mekke/Medine geceleri, ulaşım, konaklama, oda seçenekleri, çocuk yaş aralıkları, dahil/hariç hizmetler, doğrulama durumu, son güncelleme alanları tanımlansın.
- [ ] **[P0/DATA-03]** Yalnızca doğrulanmış tarihler/fiyatlar yayınlansın. \`planning_blueprint\`, \`awaiting_verified_data\`, \`verified\`, \`sold_out\`, \`closed\` gibi durumların public gösterim kuralları belirlensin; mevcut \`status\` ile uyumlu migrasyon yapılsın.
- [ ] **[P0/DATA-04]** Tek kaynak: homepage vitrini, tüm turlar, takvim, detay, karşılaştırma ve rezervasyon aynı kayıtları kullansın. Artık dört ayrı sabit dizi aynı bilgiyi farklı üretmesin.
- [ ] **[P0/DATA-05]** Gerçek tur sayısı 0 olduğunda “Yakında / Ön Bilgi Talebi” dürüst boş durum gösterilsin; boş sonuç otomatik olarak sahte turlarla doldurulmasın.
- [ ] **[P1/DATA-06]** Yetkili kullanıcılar için tarih/fiyat/oda/hizmet bilgisi ekleme, doğrulama, yayından kaldırma, önizleme ve değişiklik geçmişi sağlayan CMS/admin akışı tanımlansın.
- [ ] **[P1/DATA-07]** Fiyatların para birimi, kişi başı/oda bazlı tanımı, vergiler/ilave hizmetler açıkça belirtilsin. “...$'dan başlayan” yalnızca gerçek uygun oda için doğrulansın.
- [ ] **[P1/DATA-08]** Bağlı fotoğraflar, gerçek oteller ve turlar için lisans/onay kaydı, açıklama, alt metin ve alternatif mobil kadraj bulunsun.

## Tur keşfi — premium filtreleme deneyimi

### Görsel kural
İlk ekranda **bir büyük seçili tur sahnesi** (görsel + anlamlı birkaç bilgi), altında **sıkışık olmayan editoryal tur listesi**. Krem/kum yüzey, espresso başlıklar ve yalnızca karar noktalarında altın. Filtreler tablo veya 10 kontrollü dashboard gibi görünmesin; masaüstünde sakin yatay rail, mobilde erişilebilir modal/sheet.

- [ ] **[P0/FILTER-01]** Türkçe karakter duyarlı arama: program adı, dönem ve doğrulanmış anahtar kelimeler; boş sorgu + sonuçsuz sorgu.
- [ ] **[P0/FILTER-02]** Kalkış ayı ve kesin tarih/aralık filtresi; doğrulanmamış programlar için kesin tarih seçimi varmış gibi görünmesin.
- [ ] **[P0/FILTER-03]** Süre filtresi: kısa / orta / uzun veya gerçek gün aralığı; mevcut 7–8, 9–12, 13+ mantığı etiketlerle tutarlı.
- [ ] **[P0/FILTER-04]** Oda: 2/3/4 kişilik ve aile; seçenekler tur verisine göre etkinleşsin.
- [ ] **[P0/FILTER-05]** Yetişkin/çocuk/bebek yolcu sayıları; oda kapasitesi ve yaş bandı kurallarına göre net davranış. Şimdiki \`travelerCount\` sadece tercih bağlamıdır, gerçek fiyat hesapladığını iddia etmesin.
- [ ] **[P0/FILTER-06]** “Kesinleşmiş turlar” filtresi ile planlama taslakları ayrı görünsün; gerçek kontenjanı olmayanlar “müsait” olarak işaretlenmesin.
- [ ] **[P1/FILTER-07]** Kalkış şehri yalnızca desteklenen rotalarda; aktarma hizmeti dahil/haric bilgisinden ayrıştırılsın.
- [ ] **[P1/FILTER-08]** Fiyat aralığı / bütçe slider'ı yalnızca doğrulanmış sayısal fiyatlar sisteme girdikten sonra açılsın.
- [ ] **[P1/FILTER-09]** Özel dönem etiketleri: yarıyıl, Ramazan, aile, uzun konaklama; gerçek tur özelliklerinden türetilsin.
- [ ] **[P1/FILTER-10]** Sıralama: önerilen, en yakın gerçek tarih, süre, doğrulanmış toplam fiyat (veri yoksa ilgili seçenek gizli).
- [ ] **[P0/FILTER-11]** Aktif filtre chip'leri, sonuç sayısı, “tümünü temizle”, boş sonuçta akıllı ama dürüst alternatifler.
- [ ] **[P0/FILTER-12]** Homepage filtresinden “Tüm Turları Gör” tıklandığında filtreler URL query ile kataloğa taşınsın; geri tuşu ve doğrudan link aynı sonucu açsın.
- [ ] **[P0/FILTER-13]** Filtre değişimi akıcı (~200–450ms), layout zıplaması yok; arama yazarken her harfte sahne kilitlenmesin.
- [ ] **[P0/FILTER-14]** Mobilde filtre sheet'i erişilebilir: aç/kapat, uygula/temizle, odak yönetimi, ekran klavyesi, gövde scroll kilidi.
- [ ] **[P1/FILTER-15]** Katalog liste/dergi görünümü alternatifleri gerekliyse tasarlansın; işlevsellik artmıyorsa gereksiz görünüm anahtarları eklenmesin.
- [ ] **[P1/FILTER-16]** Vitrin/büyük görselde doğrulanmış tur fotoğrafı, aksi hâlde etiketi açıkça belirtilen temsili atmosfer; yeniden kullanılan aynı iki fotoğrafla sahte çeşitlilik yaratılmasın.

## Tur kartı, detay sayfası, takvim ve karşılaştırma

- [ ] **[P0/TOUR-01]** Her tur için fotoğraf, gerçek tarih/durum, süre, şehir geceleri, uygun oda seçenekleri ve tek ana eylem. Fiyat varsa hesaplamanın kapsamı açıkça yazılsın.
- [ ] **[P0/TOUR-02]** Tur detayında büyük açılış, gün gün rota zaman çizelgesi, hizmetler, otel/transfer, dahil/hariç, rezervasyon notları ve görsel hikâye.
- [ ] **[P0/TOUR-03]** “Bu Turla İlgileniyorum” eylemi doğru \`programSlug\`, tarih, yolcu, oda ve tercih bağlamını formun ilk adımına taşısın.
- [ ] **[P1/TOUR-04]** Kullanıcı en çok 3 turu karşılaştırabilsin; limit açıkça açıklansın, sessizce eski seçimi silme davranışı yeniden değerlendirilsin.
- [ ] **[P1/TOUR-05]** Karşılaştırmada süre, tarih, oda, kişi bazlı doğrulanmış fiyat, konaklama, transfer, hizmetler ve durum yan yana görünsün; mobilde kaydırılabilir ve sticky başlıklı.
- [ ] **[P1/TOUR-06]** Takvim yalnızca gerçek hareket günlerini kesin olarak işaretlesin; planlama ayları ayrı renk/etiketle gösterilsin.
- [ ] **[P1/TOUR-07]** Tur detayından aynı filtrelere geri dönülsün; seçili karşılaştırma mümkünse yolculuk boyunca korunsun.
- [ ] **[P1/TOUR-08]** Aynı kalkışa ait farklı oda/fiyat seçenekleri birer ayrı tur gibi çoğaltılmasın; tek detay altında seçilsin.

## Ön rezervasyon, formlar ve kurumsal güven

- [ ] **[P0/FORM-01]** Üç adım: program & tarih → kişi & oda → iletişim & KVKK; açık ilerleme göstergesi, geri gidince veri kaybı olmasın.
- [ ] **[P0/FORM-02]** Hatalar ilgili alan yanında; başarısız API sonucu “başarılı” gösterilmesin.
- [ ] **[P0/FORM-03]** Gönderim \`/api/pre-reservations\` ve iletişim \`/api/enquiries\` API'leri üzerinden doğrulansın; çift gönderim engellensin.
- [ ] **[P0/FORM-04]** Mevcut sunucu dosya deposunun dağıtım ortamında kalıcılığı doğrulansın; üretimde dayanıklı veritabanı, yetki, yedekleme ve kayıt erişim süreci tanımlansın.
- [ ] **[P0/FORM-05]** KVKK aydınlatma, açık rıza/iletişim izni ayrımı ve saklama politikası hukuken doğrulanarak yayınlansın.
- [ ] **[P1/FORM-06]** Gönderim onayı referans numarası, özet, net takip sonraki adım ve güvenli iletişim bilgileri içersin.
- [ ] **[P1/FORM-07]** Sunucu/sistem erişilemediğinde dürüst ve kullanışlı hata durumu; e-posta/WhatsApp kanalları yalnızca doğrulanmışsa verilsin.

## Motion & 3D koreografi

- [ ] **[P0/MOTION-01]** GSAP/ScrollTrigger için tek hareket grameri; rastgele entrance efektleri veya scroll hijack olmasın.
- [ ] **[P0/MOTION-02]** Homepage: Niyet → Mekke (mekânsal kamera) → Medine'ye ışık dönüşümü → Medine 3D → açık program keşfi → sosyal kanıt → koyu CTA. Aralardaki bütün geçişler görsel storyboard ile kabul edilsin.
- [ ] **[P0/MOTION-03]** Başlık maskeleri okunabilir; kamera ve ışık eşzamanlı; ilerleme sırasında metin erişilebilir ve CTA tıklanabilir.
- [ ] **[P0/MOTION-04]** Program değişince fotoğraf + başlık + gerçek bilgiler tek sekansla değişsin, eski fiyat birkaç an yeni programa aitmiş gibi görünmesin.
- [ ] **[P0/MOTION-05]** İkon/hover 180–300ms; tutarlı ease, minimal translate/scale; gereksiz sürekli dönen veya mouse takip eden obje yok.
- [ ] **[P0/MOTION-06]** \`prefers-reduced-motion\`, desteklenmeyen WebGL, düşük güç ve mobil için net statik fallback; asla beyaz/siyah boş ekran.
- [ ] **[P1/MOTION-07]** Ekran dışında 3D render maliyeti azaltılsın; GPU/bellek tüketimi, scroll jank ve giriş gecikmesi ölçülsün.
- [ ] **[P1/MOTION-08]** 3D temsiller mimari olarak doğruymuş gibi sunulmasın; doğrulanmış GLB modelleri varsa ayrı üretim sürecine alınsın.

## 20 rota / sayfa türü kapsama haritası

Her satır için *görsel tasarım*, *fonksiyon*, *mobil*, *motion*, *boş durum*, *erişilebilirlik* ve *SEO* ayrı ayrı kabul edilecektir.

| Rota | Görsel karakter | E2E odak |
| --- | --- | --- |
| \`/\` | Sinematik film + ışık değişimi | Bölüm akışı, 3D, tura geçiş |
| \`/umre-programlari\` | Krem tur atlası | Filtre, arama, sıralama, URL |
| \`/umre-programlari/:slug\` | Büyük tur dosyası | Somut kalkış, oda, detay |
| \`/umre-takvimi\` | Açık takvim deneyimi | Doğrulanmış tarih / ön talep |
| \`/mekke-medine\` | Mekânsal keşif | 3D, kamera, yazılı açıklama |
| \`/ziyaret-noktalari\` | Editoryal arşiv | Şehir/kategori keşfi |
| \`/ziyaret-noktalari/:slug\` | Tarihî dosya | Kaynak, görsel, ziyaret bilgisi |
| \`/konaklama\` | Fotoğraf ağırlıklı portfolyo | Şehir, hizmet ve doğrulama |
| \`/konaklama/:slug\` | Otel dosyası | Gerçek otel/fotoğraf/mesafe |
| \`/hizmetler\` | Dört aşamalı editoryal akış | Hizmet kapsamı ve CTA |
| \`/umre-rehberi\` | Aydınlık okuma arşivi | Kategori, arama, keşif |
| \`/umre-rehberi/:slug\` | Okuma odası | İçindekiler, kaynaklar |
| \`/rehberlerimiz\` | İnsan merkezli portre | Onaylı biyografi / fotoğraf |
| \`/misafir-deneyimleri\` | Belgesel film odası | İzinli video, gerçek tanıklık |
| \`/hakkimizda\` | Krem manifesto | Marka güveni, ilkeler |
| \`/sss\` | Sakin soru kütüphanesi | Arama, accordion, klavye |
| \`/iletisim\` | Aydınlık danışmanlık | Kanallar, form ve sunucu |
| \`/kurumsal-belgeler\` | Belge arşivi | Doğrulama, güvenli açma |
| \`/program-karsilastir\` | Kontrastı yüksek veri okuma | 3 tur, responsive tablo |
| \`/on-rezervasyon\` | 3 aşamalı rehberli yolculuk | Doğru veri, onay ve hata |

## E2E otomatik test senaryoları

- [ ] **[E2E-01]** Ana sayfa açılır → logo ve ilk ekran görünür → Kâbe sahnesi/temsil fallback → tüm bölümler kaydırılabilir.
- [ ] **[E2E-02]** Ana sayfada filtre seç → tüm turlara geç → seçili filtre URL'den geri yüklenir.
- [ ] **[E2E-03]** Türkçe arama: "Ramazan", "mekke", "Medine" → beklenen sonuç; varyant diakritikler.
- [ ] **[E2E-04]** Süre/ay/oda/kişi filtreleri birleştir → doğru sonuç; sıfırlama çalışır.
- [ ] **[E2E-05]** "Yalnızca kesin turlar" → henüz doğrulanmış yoksa dürüst boş durum; aktifmiş gibi uydurma sonuç yok.
- [ ] **[E2E-06]** Fiyat ve kalkış şehri filtreleri gerçek veri yokken yanlış sonuç üretmez veya gösterilmez.
- [ ] **[E2E-07]** Filtre sonucu tur detayı → geri → arama durumunu korur.
- [ ] **[E2E-08]** Karşılaştırma 1/2/3 tur → 4. seçimde anlaşılır uyarı; mobil kaydırma.
- [ ] **[E2E-09]** Katalog → tur detayı → ön rezervasyon, program/tarih/oda/yolcu alanları doğru taşınır.
- [ ] **[E2E-10]** Ön rezervasyon hatalı form → alan hatası → düzelt → sunucu onayı → referans.
- [ ] **[E2E-11]** API kapalı/yavaş → dürüst hata, çift gönderim yok; kullanıcı verisi kaybolmaz.
- [ ] **[E2E-12]** İletişim formu, KVKK ve gerçek sunucu sonucu.
- [ ] **[E2E-13]** Tüm 20 rota doğrudan açılır; iç linkler, aktif menü ve geri tuşu çalışır.
- [ ] **[E2E-14]** 390/768/1440/1920px; overflow, clipping, düşük kontrast, görünmez CTA veya menü yok.
- [ ] **[E2E-15]** Klavye/ekran okuyucu: menüler, filtre dialog, tab semantiği, focus, form hata durumları.
- [ ] **[E2E-16]** Reduce motion açık ve düşük GPU: site kullanışlı; kamera/pin animasyonları içerik tüketimini engellemez.
- [ ] **[E2E-17]** Bütün turlarda asılsız fiyat, tarih, kontenjan, belge veya görüş görünmez.
- [ ] **[E2E-18]** Lighthouse/gerçek kullanıcı verisi: LCP <=2.5s, CLS <=0.1, INP <=200ms hedefleri gerçek ölçümle doğrulanır; sonuç gelmeden "başarı" etiketi yok.
- [ ] **[E2E-19]** 3D sahnelerde route değiştirme/bellek sızıntısı, scroll trigger cleanup ve yazıların doğru yerleşimi.
- [ ] **[E2E-20]** Sosyal paylaşım başlıkları, canonical, sitemap ve site içi SEO doğru; örnek turlar satış programı olarak indekslenmiyor.

## Sprint sıralaması / tamamlanma kapıları

**Sprint A (P0) — Gerçek tur modeli ve temel marka sistemi**  
Veri şeması, editör/yayın durumu, okunabilir açık/koyu token'lar, tasarım örneği (desktop+mobile). **Exit:** gerçek programla sahte planlama taslağı ayırt edilebilir.

**Sprint B (P0) — Tur Discovery 2.0**  
Krem görsel katalog, tek filtre modeli, URL senkronizasyonu, mobil filtre sheet, gerçek boş durum. **Exit:** E2E-02–07, 14–15 geçer.

**Sprint C (P0) — Detay, takvim, karşılaştırma, ön talep**  
Tüm veri tek kaynaktan; 3 aşamalı form gerçekten çalışır. **Exit:** E2E-08–12 geçer.

**Sprint D (P1) — Motion, 3D ve ana sayfa master koreografi**  
Kamera/ışık/typography, gerçek performans, reduced-motion. **Exit:** kayıtlı masaüstü/mobil scroll demoları; E2E-01,16,19 geçer.

**Sprint E (P1) — 20 sayfada özgün editoryal dil**  
Her rota kendi karakterinde; medya doğruluğu, kontrol listesi. **Exit:** E2E-13–15,17 geçer.

**Sprint F (P1) — Yayın öncesi sağlamlık**  
API kalıcılığı, veri güvenliği, onay ve analitik, Core Web Vitals, SEO. **Exit:** E2E-10–20; üretim altyapısı gerçekten doğrulanmış.

### Her sprint için Definition of Done
- [ ] GitHub PR ile değişiklik kapsamı ve geri alma yolu
- [ ] \`npm run lint\` ve \`npm run build\` başarılı
- [ ] Playwright ekranları: 390/768/1440/1920px, açık ve koyu bölümler
- [ ] İşlevsel Playwright E2E senaryoları (gerekli testler o sprintte otomatikleştirilmiş)
- [ ] Video/motion incelemesi; kullanıcı onayı; erişilebilirlik
- [ ] Uydurulmuş bilgiler, gizlenen hata mesajları veya kırılan API akışı yok
- [ ] Ancak bundan sonra \`main\` merge ve Google AI Studio Pull

## Mevcut koddan doğrulananlar (işaretlemeler tamamlanmış test anlamına gelmez)
- \`src/data/programs.ts\`: 4 kayıt, tamamı \`planning_blueprint\`.
- \`src/lib/programFilters.ts\`: arama, ay, süre, oda, doğrulama durumu, süreye göre sıralama; tek \`travelerCount\`.
- \`src/components/home/EditorialProgramCollection.tsx\` ve \`src/components/ProgramDiscovery.tsx\`: ortak filtre fonksiyonunu kullanan farklı UI/state bileşenleri.
- \`src/context/ComparisonContext.tsx\`: 3 seçim limiti; 4. seçim eski ilk öğeyi otomatik çıkarıyor.
- \`src/pages/PreReservationPage.tsx\`: üç adımlı form, query'den kısmi ön dolum, sunucu isteği.
- \`server.ts\`: dosya tabanlı kayıt; dağıtım kalıcılığı ayrıca kanıtlanmalı.
- \`src/data/brandAssets.ts\`: orijinal logo ve AI oluşturulmuş iki sanatsal ortam; gerçek tur görselleri henüz atanmış değil.

**Kapsam notu:** Bu belge tamamlanmış UI değildir; uygulanabilir kabul/teslim listesi ve teknik tasarım sözleşmesidir. Her kutu ancak gözlemlenebilir test kanıtıyla işaretlenecektir.
