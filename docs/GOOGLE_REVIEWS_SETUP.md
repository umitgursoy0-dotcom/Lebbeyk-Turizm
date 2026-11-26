# Lebbeyk — Otomatik Google yorumları

Anasayfada tur kartlarının hemen ardından `GuestGoogleReviews` bölümü yer alır. Sunucu `/api/google-reviews` üzerinden yalnızca **Google kaynağındaki 5 yıldızlı ve metin içeren yorumları** iletir; isim, yorum ve tarih uydurmaz. Tarayıcı bu veriyi sayfa açılınca, sekme yeniden görünür olunca ve açık kaldığı sürece yaklaşık 15 dakikada bir tekrar getirir.

## Tercih edilen: Google Business Profile API (daha geniş ve sürekli yorum akışı)

Bu yöntem için doğrulanmış Lebbeyk Turizm işletme kaydını yönetme izni olan Google hesabının **OAuth izni** ve Business Profile API erişimi gerekir. Sunucu ortamına aşağıdaki *secret/environment variables* eklenir:

```env
GOOGLE_BUSINESS_LOCATION_NAME=accounts/ACCOUNT_ID/locations/LOCATION_ID
GOOGLE_BUSINESS_CLIENT_ID=...
GOOGLE_BUSINESS_CLIENT_SECRET=...
GOOGLE_BUSINESS_REFRESH_TOKEN=...
GOOGLE_BUSINESS_MAPS_URL=https://www.google.com/maps/...
```

En fazla sekiz sayfalık, sayfa başına 50 yorumluk kayıt taranır ve en fazla 30 metinli, 5 yıldızlı yorum gösterilir. İçerikler Google tarafındaki güncellemelerle her yeni sorguda yenilenir. Buradaki rakamlar Google'daki toplam puan veya tüm yorumlar değildir; genel puan ayrı gösterilir.

`GOOGLE_BUSINESS_MAPS_URL`, kurumun doğrulanmış Google Maps işletme sayfası olmalıdır. İşletme hesabının mevcut olduğu varsayılmamalı ve OAuth erişimi olmadan Business Profile API çalışır denmemelidir.

## Alternatif: Places API (New)

Business Profile API erişimi henüz sağlanmadıysa, Google Cloud projesinde **Places API (New)** ve faturalandırma etkinleştirildikten sonra sunucu ortamına:

```env
GOOGLE_PLACE_ID=GERCEK_GOOGLE_PLACE_ID
GOOGLE_PLACES_API_KEY=GOOGLE_CLOUD_API_KEY
```

eklenir. **Places API en fazla beş ilgili yorum döndürür.** Kod bu beş yorum arasındaki metinli, 5 yıldızlı olanları seçer; beş yıldızlı yorum bulunmadığında gerçek olmayan kartlar göstermez. Bu yöntem tüm geçmiş yorumları veya kesinlikle en son eklenen yorumu getirmeyi garanti edemez.

## Uygulama / operasyon

- Credentials **yalnızca sunucuda** tutulur. `VITE_` ile başlayan değişkenler kullanmayın; tarayıcıya sır açığa çıkar.
- Sistemde iki yöntem de tanımlıysa önce Business Profile kullanılır.
- Kimlik bilgileri yoksa site bölümü yine görünür; kullanıcı Google Maps'teki yorumlara yönlendirilir.
- Google Maps yorum içerikleri kalıcı veritabanına veya dosyaya kopyalanmaz. API yanıtları `Cache-Control: no-store` ile iletilir.
- Google Maps kaynak gösterimi, kullanıcı adı, profil fotoğrafı (varsa), tarih, bireysel yorum bağlantısı ve **seçim kriteri** bileşende yer alır.
- Bu API çağrıları faturalandırılabilir; kullanımdan önce Google Cloud API kotaları ve bütçe uyarıları ayarlanmalıdır.
- Canlı deneme: `GET /api/google-reviews`; `status: "ready"` ve `reviews` dizisinin dolu olması gerçek verinin geldiğini gösterir. Kimlik bilgileri eksikse `status: "unconfigured"` döner.
- Test komutları: `npm run lint && npm test && npm run build`. Production sunucusu: `npm start`.

Referanslar:
- Places API: https://developers.google.com/maps/documentation/places/web-service/place-details
- Business Profile Reviews: https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list
- Google Maps içerik ve kaynak gösterimi: https://developers.google.com/maps/documentation/places/web-service/policies

**Not:** Bu entegrasyon otomatik yenileme altyapısını kurar. Gerçek Lebbeyk yorumlarının sitede görünmesi için doğrulanmış işletme kimliği ve Google API erişim bilgilerinin deployment ortamına eklenmesi gerekir.
