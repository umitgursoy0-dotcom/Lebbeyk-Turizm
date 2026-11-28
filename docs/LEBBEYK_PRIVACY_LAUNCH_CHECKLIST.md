# Lebbeyk Turizm — Hukuki yayına hazırlık kontrolü (28 Kasım 2026)

Bu belge üretim öncesi **zorunlu kurumsal doğrulama listesi**dir. Hukuki tavsiye veya tam KVKK uyumluluğu sertifikası değildir.

## Kodda uygulananlar
- /kvkk-aydinlatma — KVKK madde 10 çerçevesinde kaynak veri türleri, işleme amaçları, genel hukuki sebep kategorileri, aktarım ve başvuru hakları
- /gizlilik-politikasi — formlar, server file storage, localStorage ve üçüncü taraf bağlantıları
- /cerez-politikasi — mevcut tarayıcı depolaması; proje kaynak kodunda bulunmayan reklam/analitik araçları varmış gibi göstermez
- /veri-sahibi-basvurusu — ilgili kişi hakları ve resmî kanalların yetkili şirketçe doğrulanması gerekliliği
- /on-rezervasyon-kosullari — başvurunun kesin satış ve fiyat taahhüdü olmadığına dair bildirim
- Footer hukuki sayfa bağlantıları ve Gizlilik Tercihleri paneli
- İsteğe bağlı cihaz depolaması kapalıyken Yolculuk Merkezi'nin kişisel notlarını localStorage'a kaydetmeme
- İletişim / ön rezervasyon formlarında `privacyNoticeAcknowledged` beyanı; ticari ileti ve pazarlama rızası gibi sunulmaz

## Yayın öncesi kurumsal tamamlamalar — yüksek öncelik
1. **Veri sorumlusunun tam ticaret unvanı, MERSİS/vergisel kimliği ve tebligat adresi:** Lebbeyk markasının işletmecisi belgelerle doğrulanmalı.
2. **İlgili kişi başvuru kanalları:** kayıtlı işyeri adresi, KEP ve/veya mevzuata uygun e-posta adresi; ilgili kişinin talebini alıp 30 gün içinde yanıtlayacak operasyon.
3. **İşleme envanteri:** amaç/hukuki sebep/veri kategorisi/alıcı grubu bazında gerçek faaliyet analizi; KVKK madde 5 ve gerektiğinde madde 6.
4. **Saklama ve imha:** başvurular, iletişim talepleri, pazarlama izinleri, sunucu logları, tarayıcıdaki kişisel notlar için hukuki saklama süresi, silme ve otomatik imha prosedürü.
5. **Güvenli form depolaması:** `server.ts` halen `data/submissions.json` dosyasına kişisel veri yazıyor. Bu üretim için güçlü bir KVKK kayıt sistemi değildir; özel erişim, yedekleme, veri şifreleme, imha ve yetkilendirme kontrolleri tasarlanmalı. `/api/health` ortam değişkeni ile Firestore yapılandırmasını algılasa da form kayıtları hâlen JSON dosyasına yazılır. Firestore varmış gibi anlatılmamalı.
6. **Barındırma, Google yorumları, medya ve diğer hizmet sağlayıcılar:** tüm gerçek veri işleyenler, ülke ve olası yurt dışı aktarımlar envanterle doğrulanmalı. Özellikle seyahat sözleşmesi başladığında Suudi Arabistan'daki iş ortakları.
7. **Ticari ileti:** SMS / e-posta / WhatsApp kampanya pazarlaması devreye girdiğinde bağımsız, isteğe bağlı izin ve İYS süreçleri. Bugünkü form beyanları ticari ileti izni değildir.
8. **Özel nitelikli veri:** sağlık, ilaç, engellilik veya dinî bilgi gibi verilerin serbest metin formuna yazılmaması; gerekli olacaksa ayrı gereklilik, koruma ve aktarım değerlendirmesi.
9. **Fotoğraf/video:** gerçek misafirler ve çocukların medya kullanımı için uygun hukuki dayanak ve yayın izinlerinin belgelenmesi.
10. **Çerez envanteri:** gerçek production deployment, üçüncü taraf embed, CDN, analytics ve reklam scriptleri tarayıcı ile taranmalı. Gerekiyorsa KVKK çerez rehberindeki önceden rıza, simetrik kabul/ret ve geri alma akışı etkinleştirilmeli.
11. **Paket tur sözleşmeleri:** kesin satış/ödeme açılmadan önce yürürlükteki turizm ve tüketici mevzuatına uygun sözleşme, ön bilgilendirme ve iptal/iade koşulları yetkili hukukçu ile hazırlanmalı.
12. **VERBİS:** kayıt yükümlülüğü işletmeci ölçeği ve istisnalara göre ayrıca kontrol edilmeli; otomatik olarak zorunlu ya da muaf kabul edilmemeli.

## Hukuki dayanak kontrol kaynakları
- [KVKK Aydınlatma Yükümlülüğü](https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-)
- [KVKK Çerez Uygulamaları Hakkında Rehber](https://www.kvkk.gov.tr/Icerik/7353/Cerez-Uygulamalari-Hakkinda-Rehber)
- [2026/347 Aydınlatma ve açık rıza ayrımı](https://www.kvkk.gov.tr/Icerik/8710/veri-sorumlulari-tarafindan-acik-riza-ve-aydinlatma-metinlerinin-ayri-ayri-duzenlenmesi-gerektigi-hakkinda-kisisel-verileri-koruma-kurulunun-18-02-2026-tarihli-ve-2026-347-sayili-ilke-kararina-iliskin-kamuoyu-duyurusu)
- [İYS](https://ticaret.gov.tr/ic-ticaret/ticari-elektronik-iletiler/ileti-yonetim-sistemi-iys)

Yayından önce her metin şirketin veri sorumlusu kayıtlarıyla tamamlanmalı ve hukuk danışmanı tarafından onaylanmalıdır.
