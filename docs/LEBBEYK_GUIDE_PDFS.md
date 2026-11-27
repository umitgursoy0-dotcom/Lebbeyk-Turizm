# Lebbeyk — Umre Rehberi PDF yayınları

Kullanıcının yüklediği iki özgün PDF'nin katalog bilgisi `src/components/guides/GuideDocumentLibrary.tsx` içinde yer alır.

1. **Lebbeyk-Bilgilendirme-PDF.pdf** — 11 sayfa. 2026–2027 umre tur tarihleri, Mekke ve Medine ziyaret yerleri, pakete dahil hizmetler, pasaport/kayıt koşulları, uçuş-bagaj, konaklama/yemek ve dönemsel referans fiyatları.
2. **Foto-Galeri_compressed.pdf** — 16 sayfa. Kâbe, Mescid-i Nebevî, Arafat, Ci'râne, Hudeybiye, Taif, Kuba, Kıbleteyn, Hira ve diğer ziyaret noktalarından gerçek fotoğraf derlemesi.

Her iki kaynak yeni sitede şu alanlarda tanıtılır:
- `/umre-rehberi`
- `/yolculuk-merkezi?bolum=kutuphane`

## Orijinal PDF dosyalarını erişilebilir kılma

Kaynak dosyalar henüz GitHub deposuna binary olarak aktarılmamıştır. GitHub'un bu sohbet üzerinden erişilebilen metin dosyası aracı binary PDF baytlarını yükleyemediği için kartlar **kırık bağlantı sunmaz**.

Orijinal iki PDF dosyasını kendi deployment kaynaklarınızda şu dosya yollarına yükleyin:

- `public/assets/lebbeyk/guides/lebbeyk-bilgilendirme-2026-2027.pdf`
- `public/assets/lebbeyk/guides/lebbeyk-fotograf-galerisi.pdf`

Ardından Vite'nin build ortamına şu iki environment variable'ı ekleyin:

```env
VITE_LEBBEYK_INFO_PDF_URL=/assets/lebbeyk/guides/lebbeyk-bilgilendirme-2026-2027.pdf
VITE_LEBBEYK_GALLERY_PDF_URL=/assets/lebbeyk/guides/lebbeyk-fotograf-galerisi.pdf
```

Alternatif olarak tam URL (HTTPS) kullanabilirsiniz; belgeyi güvenilir bir yerde barındırın. `/assets/lebbeyk/guides/` altındaki yollar PDF dosyaları yüklenmeden aktif edilmeyin. Bu alanlar dolu değilse 'PDF dosyası yayın bağlantısı bekliyor' metni gösterilir.

Son build sonrasında PDF URL'lerine doğrudan GET ile erişildiğini, içerik türünün `application/pdf` olduğunu ve 200 dönüldüğünü doğrulayın. Mobil görüntüleyici ve indirme işlemini kontrol edin. Fotoğraf arşivindeki ziyaretçi görsellerinin yayın izinlerini kurumsal açıdan doğrulayın.

**İçerik notu:** Bilgilendirme PDF'sindeki ücret ve tarihler tarihsel bağlam taşır; 2026–2027 sezonu dışında güncel satış fiyatı gibi sunulmamalıdır. Resmî seyahat ve bagaj kuralları güncel operatör koşullarıyla yeniden doğrulanır.
