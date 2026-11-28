# Lebbeyk · PDF Yayınları (28.11.2026)

## Tek kanonik PDF arşivi

Resmî yayın vitrini: **/umre-rehberi#lebbeyk-pdf-arsivi**.

Kaynak belgeler:
- **2026–2027 Umre Bilgilendirme Sunumu** — 11 sayfa, `public/assets/lebbeyk/guides/lebbeyk-bilgilendirme-2026-2027.pdf`
- **Lebbeyk Umre Fotoğraf Galerisi** — 16 sayfa, `public/assets/lebbeyk/guides/lebbeyk-fotograf-galerisi.pdf`

Her iki orijinal PDF GitHub'da doğru konuma yüklenmiş ve `src/components/guides/GuideDocumentLibrary.tsx` üzerinden **doğrudan yayın URL'lerine** bağlanmıştır. Artık `VITE_LEBBEYK_INFO_PDF_URL` veya `VITE_LEBBEYK_GALLERY_PDF_URL` ortam değişkeni gerekli değildir.

## İlgili sayfalar
- **Umre Rehberi:** Belgelerin tam yayın kartları ve indir/aç aksiyonları
- **Yolculuk Merkezi → Yazdırılabilir Listeler:** Belgeler ikinci kez sunulmaz; ana PDF arşivine kısa bağlantı vardır
- **/yolculuk-galerisi:** Fotoğraf PDF'sinin sayfalarından oluşturulan ayrı keşif deneyimi

**Kaynak ihtiyatı:** Bilgilendirme PDF'sindeki dönemsel ücret ve tarih bilgilerinin güncelliği sefer bazında doğrulanmalıdır. Bunlar kesin satış verisi değildir. Fotoğraf arşivindeki gerçek misafir görsellerinin yayını için kurumsal izin ve mahremiyet süreçleri uygulanmalıdır.

## Dağıtım kontrolü
1. Üretim build'inin tamamlandığını doğrulayın.
2. Her iki PDF'nin `/assets/lebbeyk/guides/...` URL'sinde HTTP 200 döndürdüğünü kontrol edin.
3. Mobilde PDF görüntüleyici davranışını test edin. Bazı mobil tarayıcılar URL `#page=` seçimini desteklemez; tam PDF açma aksiyonu bu nedenle korunur.
