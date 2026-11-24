import type {
  CorporateDocumentSlot,
  FaqItem,
  GuestStory,
  GuideArticle,
  HotelRecord,
  ReligiousGuide,
  ServiceOffering,
} from '../types/models';

export const HOTELS: HotelRecord[] = [
  {
    id: 'hotel-makkah-harem-yakin',
    slug: 'mekke-harem-cevresi-dogrulanmis-konaklama-standardi',
    city: 'Mekke',
    name: 'Mekke · Harem Çevresi Yakın Erişim Standardı',
    status: 'awaiting_verified_data',
    distanceContext: 'Kesin yürüyüş mesafesi sözleşmeli otel atamasıyla yayınlanır',
    walkingAccessNote: 'Eğimsiz erişim ve namaz vakitlerinde kolay dönüş önceliği',
    categoryLabel: 'Doğrulanmış Otel Listesi Atanacak · Konaklama Sınıfı',
    summary:
      'Mescid-i Haram’a yürüme erişimi öncelikli konaklama çerçevesi. Gerçek otel isimleri, kesin metre ölçümleri ve oda görselleri yalnızca aktif sezon sözleşmesi doğrulandığında yayınlanır.',
    verifiedFactsNote:
      'Şeffaflık ilkemiz gereği sözleşmesi kesinleşmemiş otel isimleri, yıldız dereceleri veya gerçek dışı mesafe iddiaları bu sayfada yer almaz.',
    suitabilityTags: ['Yürüme erişimi önceliği', 'Büyükler için rahat ulaşım', 'Sessiz dinlenme alanları'],
    relatedProgramSlugs: ['7-gunluk-huzur-umresi-kurgusu', '10-gunluk-mekke-medine-dengeli-kurgu'],
    visualPlate: 'sanctuary-suite',
  },
  {
    id: 'hotel-makkah-servisli',
    slug: 'mekke-duzenli-ring-erisimli-sakin-konaklama-standardi',
    city: 'Mekke',
    name: 'Mekke · Düzenli Ring Erişimli Sakin Konaklama Standardı',
    status: 'awaiting_verified_data',
    distanceContext: 'Harem ring/servis süresi doğrulanmış sezon planıyla paylaşılır',
    walkingAccessNote: 'Yoğunluktan uzak, ferah oda yerleşimine odaklı seçenek',
    categoryLabel: 'Doğrulanmış Otel Listesi Atanacak · Konaklama Sınıfı',
    summary:
      'Daha geniş oda seçenekleri ve bütçe dengesi arayan aileler ile uzun süreli umre misafirleri için planlanan, düzenli servis hatlı konaklama çerçevesi.',
    verifiedFactsNote:
      'Aktif dönemin onaylı otel adı, servis sıklığı ve yemek düzeni ön talep değerlendirmesi sırasında yazılı olarak sunulur.',
    suitabilityTags: ['Aile odası esnekliği', 'Uzun konaklama dengesi', 'Sakin çevre'],
    relatedProgramSlugs: ['14-gunluk-derinlik-ve-ziyaret-kurgusu'],
    visualPlate: 'courtyard-stone',
  },
  {
    id: 'hotel-madinah-merkeziye',
    slug: 'medine-merkeziye-avlu-erisimi-standardi',
    city: 'Medine',
    name: 'Medine · Merkeziye ve Avlu Erişimi Standardı',
    status: 'awaiting_verified_data',
    distanceContext: 'Mescid-i Nebevî avlu kapılarına mesafe doğrulama sonrası eklenir',
    walkingAccessNote: 'Düz zeminli yürüyüş ve sabah-akşam vakitlerinde huzurlu erişim',
    categoryLabel: 'Doğrulanmış Otel Listesi Atanacak · Konaklama Sınıfı',
    summary:
      'Medine’nin dingin atmosferine uygun, Mescid-i Nebevî avlusuna yürüyerek ulaşılabilecek Merkeziye bölgesi konaklama kriterleri.',
    verifiedFactsNote:
      'Gerçek otel adı, oda metrekareleri ve restoran/kahvaltı detayları yalnızca doğrulanmış tedarik kaydı girildiğinde gösterilir.',
    suitabilityTags: ['Düz yürüyüş aksı', 'Aile ve yaşlı dostu', 'Mescid-i Nebevî yakınlığı'],
    relatedProgramSlugs: [
      '7-gunluk-huzur-umresi-kurgusu',
      '10-gunluk-mekke-medine-dengeli-kurgu',
      'ramazan-ayi-manevi-hazirlik-kurgusu',
    ],
    visualPlate: 'sanctuary-suite',
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    id: 'srv-hazirlik',
    number: '01',
    title: 'Niyet ve Yolculuk Öncesi Hazırlık',
    stage: 'Hazırlık',
    summary:
      'Umre yolculuğu havalimanında değil, bilinçli bir hazırlıkla başlar. Resmî prosedürlerden ibadet fıkhına kadar her adım şeffaf biçimde planlanır.',
    details: [
      'Pasaport, vize ve güncel seyahat gereklilikleri kontrol listesi',
      'İhram, tavaf, sa’y ve ziyaret adabı üzerine hazırlık semineri',
      'Sağlık, iklim ve bavul hazırlığı bilgilendirmesi',
    ],
    verificationNote: 'Hizmet kapsamı seçilen programın yazılı sözleşmesinde madde madde teyit edilir.',
  },
  {
    id: 'srv-ulasim',
    number: '02',
    title: 'Ulaşım ve İki Şehir Arası Geçiş',
    stage: 'Yolculuk',
    summary:
      'Karşılamadan Mekke-Medine geçişine kadar beklemeleri azaltan, düzenli ve sakin bir transfer mimarisi kuruyoruz.',
    details: [
      'Havalimanı karşılama ve grup koordinasyonu',
      'Mekke – Medine arası transfer planlaması (yüksek hızlı tren veya konforlu otobüs opsiyonu)',
      'Bagaj ve yaşlı/özel ihtiyaç destek yönlendirmesi',
    ],
    verificationNote: 'Uçuş havayolu ve transfer tipi her doğrulanmış programda açıkça belirtilir.',
  },
  {
    id: 'srv-rehberlik',
    number: '03',
    title: 'İrşad, Tarihî Anlatım ve Refakat',
    stage: 'Mekke & Medine',
    summary:
      'Kalabalık içinde aceleye getirilmeyen, sahih bilgiye dayalı ve misafirlerin ibadet özgürlüğüne saygılı bir rehberlik anlayışı.',
    details: [
      'İlk umre ibadetinde adım adım eşlik',
      'Mekke ve Medine ziyaret noktalarında tarihî kaynak temelli anlatım',
      'Ravza randevusu ve günlük pratik destek için 7/24 saha iletişimi',
    ],
    verificationNote: 'Görevli din rehberlerinin özgeçmişleri yayın öncesi doğrulanarak paylaşılır.',
  },
  {
    id: 'srv-donus',
    number: '04',
    title: 'Dingin Veda ve Dönüş Desteği',
    stage: 'Dönüş',
    summary:
      'Yolculuğun son gününde dahi telaşsız bir veda tavafı, düzenli dönüş ve yolculuk sonrası geri bildirim takibi.',
    details: [
      'Veda tavafı ve çıkış zamanlaması rehberliği',
      'Zemzem ve bagaj kuralları hakkında güncel bilgilendirme',
      'Dönüş sonrası misafir değerlendirme ve şeffaf geri bildirim süreci',
    ],
    verificationNote: 'Resmî havayolu ve gümrük kuralları seyahat haftasında yeniden teyit edilir.',
  },
];

export const RELIGIOUS_GUIDES: ReligiousGuide[] = [
  {
    id: 'guide-slot-01',
    name: 'Baş Rehber & İrşad Koordinatörü Profili',
    role: 'Doğrulanmış Ekip Kaydı Bekleniyor',
    status: 'awaiting_verified_data',
    focusAreas: ['Umre Fıkhı', 'Siyer-i Nebî', 'Grup İrşad Programları'],
    bio: 'Lebbeyk Turizm kadrosunda görev alan din görevlilerinin gerçek isimleri, ilahiyat/diyanet tecrübe kayıtları ve portre fotoğrafları kurumsal onay sonrasında bu alana eklenecektir.',
    languages: ['Türkçe', 'Arapça'],
  },
  {
    id: 'guide-slot-02',
    name: 'Hanım Misafirler İrşad Rehberi Profili',
    role: 'Doğrulanmış Ekip Kaydı Bekleniyor',
    status: 'awaiting_verified_data',
    focusAreas: ['Hanımlara Özel Hazırlık Buluşmaları', 'Ravza Ziyaret Eşliği', 'Aile Danışmanlığı'],
    bio: 'Hanım misafirlerimizin hazırlık ve saha süreçlerinde birebir danışabileceği rehber kadromuzun doğrulanmış özgeçmişleri burada yayınlanacaktır.',
    languages: ['Türkçe'],
  },
  {
    id: 'guide-slot-03',
    name: 'Mekke & Medine Saha Operasyon Sorumlusu',
    role: 'Doğrulanmış Ekip Kaydı Bekleniyor',
    status: 'awaiting_verified_data',
    focusAreas: ['Havalimanı & Transfer Koordinasyonu', 'Konaklama Takibi', 'Sağlık & Acil Destek'],
    bio: 'Kutsal topraklarda 24 saat ulaşılabilir saha ekibimizin doğrulanmış profil ve iletişim bilgileri kurumsal yayınla aktive edilecektir.',
    languages: ['Türkçe', 'Arapça', 'İngilizce'],
  },
];

export const GUEST_STORIES: GuestStory[] = [
  {
    id: 'story-slot-01',
    title: 'İlk Umre Deneyimi · Belgesel Röportaj Slotu 01',
    format: 'video-roportaj',
    status: 'awaiting_verified_data',
    guestNameLabel: 'Doğrulanmış Misafir İzni Bekleniyor',
    journeyContext: 'Mekke & Medine · Belgesel Anlatı',
    summary:
      'Gerçek Lebbeyk Turizm misafirlerinin kendi rızalarıyla kaydedilen video röportajları burada yayınlanacaktır. Yapay veya kurgusal misafir yorumu kesinlikle eklenmez.',
    videoDurationSlot: 'Video yayını bekleniyor',
  },
  {
    id: 'story-slot-02',
    title: 'Ailece Kutsal Topraklar · Belgesel Röportaj Slotu 02',
    format: 'video-roportaj',
    status: 'awaiting_verified_data',
    guestNameLabel: 'Doğrulanmış Misafir İzni Bekleniyor',
    journeyContext: 'Üç Kuşak Aile Yolculuğu',
    summary:
      'Ebeveynleriyle birlikte umreye giden ailelerin yolculuk hazırlığı, konaklama rahatlığı ve rehberlik deneyimini aktardığı özgün kayıt alanı.',
    videoDurationSlot: 'Video yayını bekleniyor',
  },
  {
    id: 'story-slot-03',
    title: 'Yolculuk Sonrası Notlar · Yazılı Deneyim Arşivi',
    format: 'yazili-deneyim',
    status: 'awaiting_verified_data',
    guestNameLabel: 'Doğrulanmış Misafir İzni Bekleniyor',
    journeyContext: 'Dönüş Değerlendirmesi',
    summary:
      'Misafirlerimizin yazılı onayları ve gerçek seyahat dönemleriyle doğrulanan değerlendirmeleri yayın politikamız doğrultusunda bu arşivde paylaşılacaktır.',
  },
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: 'art-ihram-mikat',
    slug: 'ihram-bilinci-ve-mikat-sinirlari',
    category: 'İbadet Rehberi',
    title: 'İhram Bilinci, Niyet ve Mikat Sınırları',
    subtitle: 'Yalnızca iki parça beyaz örtü değil; dünya telaşını geride bırakmanın somut başlangıcı.',
    readTimeMinutes: 6,
    authorNote: 'Lebbeyk Eğitim & Rehberlik Masası',
    summary:
      'İhramın fıkhi çerçevesi, mikat sınırlarının anlamı, telbiye adabı ve yolculuk öncesinde bilinmesi gereken temel esaslar.',
    visualPlate: 'ihram-study',
    sections: [
      {
        heading: 'Niyetle Başlayan Eşitlik',
        body: [
          'İhram, sözlükte “haram kılmak” anlamına gelir; umre niyetiyle birlikte normal zamanlarda helal olan bazı davranışlardan belirli bir süre uzaklaşarak tamamen kulluğa yönelmeyi ifade eder.',
          'Erkekler için dikişsiz iki parça örtü (izar ve rida), statü ve dünyevi ayrımların geride bırakılmasını simgeler. Hanımlar ise tesettür ölçülerine uygun, sade ve rahat günlük kıyafetleriyle ihrama girerler.',
        ],
        callout: 'İhramı başlatan şey yalnızca örtüye bürünmek değil, kalpten gelen niyet ve dil ile söylenen telbiyedir.',
      },
      {
        heading: 'Mikat Sınırları ve Güzergâha Göre Hazırlık',
        body: [
          'Mekke’ye doğrudan uçuşla giden misafirler için mikat sınırı genellikle uçuş rotası üzerinde havada geçilir; bu nedenle ihram kıyafeti hareket havalimanında giyilir ve mikat anonsuyla niyet edilip telbiye getirilir.',
          'Yolculuğa Medine-i Münevvere’den başlayan misafirler ise Mekke’ye hareket gününde Medine çıkışındaki Zülhuleyfe (Âbâr-ı Ali) mikatında ihrama girerler.',
        ],
      },
      {
        heading: 'Telbiye ve İhram Yasaklarında Dikkat',
        body: [
          '“Lebbeyk Allâhümme lebbeyk...” cümlesi, davete icabetin en yalın ifadesidir. İhramlıyken güzel koku sürünmemek, saç-tırnak kesmemek, kırıcı söz ve tartışmadan kaçınmak hem fıkhi hem ahlaki bir özen gerektirir.',
        ],
      },
    ],
    sourceNote: 'Bu rehber genel bilgilendirme amacı taşır; özel fıkhi durumlarda yetkin din görevlilerimizle birebir görüşmeniz önerilir.',
  },
  {
    id: 'art-tavaf-say',
    slug: 'tavaf-ve-say-ibadetinin-adabi',
    category: 'İbadet Rehberi',
    title: 'Tavaf ve Sa’y İbadetinin Ruhu ve Adabı',
    subtitle: 'Kâbe çevresinde yedi şavtın ritmi ve Safa ile Merve arasındaki tevekkül yürüyüşü.',
    readTimeMinutes: 7,
    authorNote: 'Lebbeyk Eğitim & Rehberlik Masası',
    summary:
      'Kâbe ile ilk karşılaşma anından Hacerü’l-Esved hizasında başlayan yedi şavta, Makam-ı İbrahim namazından sa’y ve tıraşa kadar adım adım umre akışı.',
    visualPlate: 'makkah-dawn',
    sections: [
      {
        heading: 'Kâbe’yi İlk Gördüğünüz An',
        body: [
          'Mescid-i Haram kapısından geçip Kâbe-i Muazzama ile ilk kez göz göze gelindiğinde telaşa kapılmadan durmak, hamd etmek ve kalpten gelen ilk duaları samimiyetle dile getirmek en kıymetli anlardan biridir.',
        ],
      },
      {
        heading: 'Tavafta Ritim ve Sükûnet',
        body: [
          'Tavaf, Kâbe sol tarafta kalacak şekilde Hacerü’l-Esved hizasından başlar ve yedi dönüş (şavt) ile tamamlanır. Kalabalıkta Hacerü’l-Esved’e yaklaşmak için kimseyi incitmeden uzaktan selamlamak (istilam) sünnete uygun ve zarif bir davranıştır.',
          'Tavafın ardından uygun bir alanda iki rekât tavaf namazı kılınır ve zemzem suyu içilerek Safa tepesine geçilir.',
        ],
        callout: 'Tavaf bir hız yarışı değil; her adımda kalbin yönünü tazeleyen bir zikir yürüyüşüdür.',
      },
      {
        heading: 'Safa ile Merve Arasında Sa’y ve İhramdan Çıkış',
        body: [
          'Safa’dan Merve’ye gidiş 1., Merve’den Safa’ya dönüş 2. şavt sayılarak toplam 7 şavt Merve’de tamamlanır. Ardından erkeklerin saçlarını tıraş etmesi veya kısaltması, hanımların saç uçlarından parmak ucu kadar kesmesiyle umre tamamlanır ve ihramdan çıkılır.',
        ],
      },
    ],
    sourceNote: 'Mezheplere göre ayrıntı gösteren konularda hazırlık seminerlerimizde ayrı başlıklar halinde rehberlik sunulur.',
  },
  {
    id: 'art-medine-adabi',
    slug: 'medine-ziyaret-kulturu-ve-ravza-adabi',
    category: 'Manevi Hazırlık',
    title: 'Medine-i Münevvere Ziyaret Kültürü ve Ravza Adabı',
    subtitle: 'Mekke’nin heybetinden sonra Medine’nin sükûnetine ve nezaketine adım atmak.',
    readTimeMinutes: 5,
    authorNote: 'Lebbeyk Eğitim & Rehberlik Masası',
    summary:
      'Mescid-i Nebevî’de bulunma bilinci, Ravza-i Mutahhara randevu hazırlığı ve Medine’nin sakin atmosferini koruyan ziyaret ilkeleri.',
    visualPlate: 'madinah-courtyard',
    sections: [
      {
        heading: 'Sesin Alçaldığı Şehir',
        body: [
          'Medine’ye yaklaşırken misafirlerin en çok hissettiği şey atmosferin yumuşamasıdır. Mescid-i Nebevî çevresinde yüksek sesle konuşmamak, acele etmemek ve nezaketi ön planda tutmak bu şehrin köklü edebinin parçasıdır.',
        ],
      },
      {
        heading: 'Ravza-i Mutahhara Randevu ve Ziyaret Düzeni',
        body: [
          'Ravza-i Mutahhara girişleri günümüzde dijital randevu sistemiyle koordine edilmektedir. Belirlenen vakitten önce avluda hazır bulunmak, görevlilerin yönlendirmelerine uymak ve kısıtlı sürede sakin bir kalple namaz ve dua etmek ziyaretin bereketini artırır.',
        ],
      },
    ],
    sourceNote: 'Güncel resmi ziyaret ve randevu uygulaması prosedürleri yolculuk haftasında ekibimizce teyit edilir.',
  },
  {
    id: 'art-hazirlik-valiz',
    slug: 'umre-yolculugu-icin-saglik-ve-valiz-hazirligi',
    category: 'Yolculuk Pratikleri',
    title: 'Umre Yolculuğu İçin Sağlık, İklim ve Valiz Hazırlığı',
    subtitle: 'Zihninizi yalnızca ibadete odaklamanızı sağlayan sade ve eksiksiz hazırlık listesi.',
    readTimeMinutes: 5,
    authorNote: 'Lebbeyk Operasyon & Sağlık Danışmanlığı',
    summary:
      'Yürüyüş konforu, sıcak/serin mevsim kıyafet seçimi, düzenli kullanılan ilaçların taşınması ve hafif valiz planlaması.',
    visualPlate: 'sanctuary-arch',
    sections: [
      {
        heading: 'Yürüyüş Konforu Her Şeyin Önündedir',
        body: [
          'Mekke ve Medine günlerinde günlük adım sayısı beklenenden yüksek olabilir. İlk kez yolculukta giyilecek yeni ayakkabılar yerine daha önce denenmiş, nefes alan, kaymaz tabanlı rahat sandalet veya yürüyüş ayakkabıları seçilmelidir.',
        ],
      },
      {
        heading: 'İlaçlar, Su Dengesi ve Hafiflik',
        body: [
          'Kronik rahatsızlığı olan misafirlerin düzenli ilaçlarını orijinal kutuları ve doktor raporuyla el bagajında taşımaları gerekir. Gün boyu yeterli su tüketimi ve öğle sıcağında dinlenme molaları ibadet enerjisini korur.',
        ],
      },
    ],
    sourceNote: 'Tıbbi tavsiyeler kişisel sağlık durumunuza göre hekiminiz tarafından değerlendirilmelidir.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Hazırlık & Vize',
    question: 'Umre için pasaport geçerlilik süresi ne kadar olmalıdır?',
    answer:
      'Genel uygulama olarak pasaportun seyahat dönüş tarihinden itibaren en az 6 ay geçerli olması ve vize/giriş damgaları için boş sayfalarının bulunması gerekir. Güncel konsolosluk kuralları başvuru haftasında yeniden teyit edilir.',
  },
  {
    id: 'faq-2',
    category: 'Hazırlık & Vize',
    question: 'Lebbeyk Turizm yalnızca umre organizasyonları mı düzenliyor?',
    answer:
      'Evet. Lebbeyk Turizm odağını tamamen umre yolculuğuna ayırmıştır; hazırlık seminerlerinden Mekke ve Medine saha refakatine kadar tüm uzmanlığımız umre deneyiminin niteliğine odaklanır.',
  },
  {
    id: 'faq-3',
    category: 'Program & Konaklama',
    question: 'Web sitesinde neden kesin fiyat veya boş koltuk sayısı yazmıyor?',
    answer:
      'Doğrulanmamış veya güncelliğini yitirebilecek fiyat ve kontenjan bilgilerini gerçekmiş gibi sunmuyoruz. Sezonluk uçuş ve otel sözleşmeleri kesinleştiğinde doğrulanmış programlar yayınlanır; öncesinde ön talep formu ile güncel ve yazılı bilgilendirme alabilirsiniz.',
  },
  {
    id: 'faq-4',
    category: 'Program & Konaklama',
    question: 'Mekke ve Medine’deki otellerin Harem’e mesafesi nasıl doğrulanır?',
    answer:
      'Her doğrulanmış programda sözleşmeli otelin tam adı, Harem veya Mescid-i Nebevî avlusuna gerçek yürüme/servis mesafesi ve yemek düzeni kayıt öncesi yazılı olarak paylaşılır.',
  },
  {
    id: 'faq-5',
    category: 'İbadet & Rehberlik',
    question: 'İlk kez umreye gideceğim; ibadet adımlarında yalnız kalır mıyım?',
    answer:
      'Hayır. Yolculuk öncesi hazırlık buluşmasından mikatta niyet etmeye, ilk tavaf ve sa’y ibadetinden Medine ziyaretlerine kadar din görevlilerimiz ve saha ekibimiz her adımda yanınızda olur.',
  },
  {
    id: 'faq-6',
    category: 'İbadet & Rehberlik',
    question: 'Web sitesindeki 3D Mekke ve Medine sahneleri ne amaçla hazırlandı?',
    answer:
      'İnteraktif 3D sahneler, yolculuk öncesinde kutsal mekânların genel yerleşimini, temel mimari noktalarını ve tarihî bağlamını tanımaya yardımcı olan açıklayıcı eğitim ortamlarıdır; hiçbir şekilde ibadetin yerine geçmez.',
  },
  {
    id: 'faq-7',
    category: 'İbadet & Rehberlik',
    question: 'Ravza-i Mutahhara ziyareti nasıl planlanıyor?',
    answer:
      'Ravza-i Mutahhara ziyaretleri Suudi Arabistan’ın resmi dijital randevu sistemi üzerinden yürütülmektedir. Ekibimiz misafirlerimizin randevu başvuru sürecine rehberlik eder; ancak nihai saat onayı resmi sistem tarafından belirlenir.',
  },
  {
    id: 'faq-8',
    category: 'Sağlık & Ulaşım',
    question: 'Yaşlı veya yürüme güçlüğü olan misafirler için destek sağlanıyor mu?',
    answer:
      'Ön rezervasyon aşamasında özel ihtiyaçlarınızı belirtmeniz halinde havalimanı tekerlekli sandalye talebi, Mescid-i Haram’da erişilebilir tavaf/sa’y katları yönlendirmesi ve yakın konaklama danışmanlığı planlanır.',
  },
  {
    id: 'faq-9',
    category: 'Sağlık & Ulaşım',
    question: 'Mekke ile Medine arasındaki geçiş nasıl yapılıyor?',
    answer:
      'Seçilen programın doğrulanmış akışına göre Haremeyn Yüksek Hızlı Treni veya konforlu grup otobüsleriyle transfer gerçekleştirilir.',
  },
  {
    id: 'faq-10',
    category: 'Program & Konaklama',
    question: 'Ön rezervasyon formunu doldurduğumda ödeme taahhüdü oluşur mu?',
    answer:
      'Hayır. Ön rezervasyon formu yalnızca dönem, süre, kişi sayısı ve oda tercihinizi ilettiğiniz bağlayıcı olmayan bir danışmanlık talebidir. Kesin kayıt yalnızca yazılı program ve fiyat onayınızla yapılır.',
  },
];

export const CORPORATE_DOCUMENTS: CorporateDocumentSlot[] = [
  {
    id: 'doc-tursab',
    title: 'TÜRSAB Seyahat Acentası İşletme Belgesi',
    authority: 'Türkiye Seyahat Acentaları Birliği',
    status: 'awaiting_verified_data',
    description:
      'Lebbeyk Turizm’e ait resmi TÜRSAB belge numarası, doğrulama bağlantısı ve yüksek çözünürlüklü belge örneği kurumsal doğrulama sonrası bu alanda yayınlanacaktır.',
    documentCodePlaceholder: 'Doğrulanmış belge numarası bekleniyor',
  },
  {
    id: 'doc-umre-yetki',
    title: 'Umre Organizasyonu Yetki ve Sözleşme Çerçevesi',
    authority: 'İlgili Resmî Kurumlar',
    status: 'awaiting_verified_data',
    description:
      'Dönemlik umre organizasyon yetki belgeleri ve standart paket tur bilgilendirme formları aktif sezon onaylarıyla birlikte eklenecektir.',
    documentCodePlaceholder: 'Sezonluk yetki kaydı bekleniyor',
  },
  {
    id: 'doc-kvkk',
    title: 'KVKK Kişisel Verilerin Korunması Aydınlatma Metni',
    authority: '6698 Sayılı Kanun Uyum Çerçevesi',
    status: 'verified',
    description:
      'İletişim ve ön rezervasyon formlarıyla iletilen ad, soyad, telefon ve e-posta verileri yalnızca umre danışmanlığı talebinize yanıt vermek amacıyla işlenir; üçüncü taraflarla izinsiz paylaşılmaz.',
    documentCodePlaceholder: 'Yürürlükte · Veri Gizliliği İlkesi',
  },
  {
    id: 'doc-seffaflik',
    title: 'Şeffaf Bilgilendirme ve Gerçek Veri Taahhüdü',
    authority: 'Lebbeyk Turizm Yayın Politikası',
    status: 'verified',
    description:
      'Bu dijital platformda doğrulanmamış fiyat, koltuk kontenjanı, otel sözleşmesi, belge numarası veya misafir yorumu gerçekmiş gibi sunulmaz; tüm taslak alanlar açıkça işaretlenir.',
    documentCodePlaceholder: 'Yürürlükte · Yayın Standardı',
  },
];
