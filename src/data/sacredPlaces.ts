import type { SacredPlace } from '../types/models';

export const SACRED_PLACES: SacredPlace[] = [
  {
    id: 'place-mescid-i-haram',
    slug: 'mescid-i-haram-ve-kabe',
    city: 'Mekke',
    name: 'Mescid-i Haram ve Kâbe-i Muazzama',
    arabicName: 'المسجد الحرام والكعبة المشرفة',
    category: 'Kıble ve İbadet Merkezi',
    coordinatesLabel: '21°25′21″K · 39°49′34″D',
    shortDescription:
      'İslam dünyasının kıblesi olan Kâbe-i Muazzama ve etrafını kuşatan tavaf avlusu (Metaf) ile Mescid-i Haram külliyesi.',
    verifiedHistory:
      'Kur’an-ı Kerim’de insanlar için kurulan ilk mabed olarak zikredilen Kâbe (Âl-i İmrân, 96), Hz. İbrahim ve Hz. İsmail (a.s.) tarafından temelleri yükseltilerek inşa edilmiştir. Tarih boyunca Emevî, Abbâsî, Memlûk, Osmanlı ve modern dönemlerde genişletilen Mescid-i Haram, bugün katmanlı mimarisiyle milyonlarca mümini aynı eksende buluşturur.',
    traditionAndAttributionNote:
      'Kâbe’nin ilk inşasının Hz. Âdem’e (a.s.) dayandığına ve Hacerü’l-Esved’in kökenine dair detaylar klasik İslam tarih ve siyer kaynaklarında nakledilen rivayetler çerçevesinde aktarılır; kesin arkeolojik kayıtlar ile rivayet mirası rehberlik anlatımlarında ayrı ayrı belirtilir.',
    architecturalContext:
      'Yaklaşık kübik taş yapı, siyah ipek üzerine altın hat işlemeli Kisve örtüsü, doğu köşesindeki Hacerü’l-Esved, kuzeybatıdaki yarım daire Hicr-i İsmail duvarı ve karşısındaki Makam-ı İbrahim ile yalın ama anıtsal bir mekânsal düzen kurar.',
    visitingEtiquette: [
      'Mescid-i Haram’a sükûnet, vakar ve dua bilinciyle adım atmak',
      'Tavaf esnasında diğer misafirlerin hakkına ve geçiş akışına özen göstermek',
      'Dijital görselleştirmelerin ibadet yerine geçmediğini, yalnızca hazırlık ve tanıma amacı taşıdığını unutmamak',
    ],
    visualPlate: 'kaaba-axis',
  },
  {
    id: 'place-safa-merve',
    slug: 'safa-ve-merve-mesasi',
    city: 'Mekke',
    name: 'Safa ve Merve (Mes’â)',
    arabicName: 'الصفا والمروة',
    category: 'Sa’y Hattı',
    coordinatesLabel: '21°25′22″K · 39°49′41″D',
    shortDescription:
      'Umrenin rükünlerinden sa’y ibadetinin eda edildiği, Safa tepesinden Merve tepesine uzanan tarihî yürüyüş koridoru.',
    verifiedHistory:
      'Kur’an-ı Kerim’de “Allah’ın nişanelerinden” olarak anılan Safa ve Merve (Bakara, 158), Hz. Hacer’in oğlu Hz. İsmail için su arayışının ve tevekkülünün hatırasını taşır. Yaklaşık 395 metre uzunluğundaki Mes’â koridoru, yedi şavt boyunca sabır ve gayreti temsil eder.',
    traditionAndAttributionNote:
      'Yeşil ışıklarla işaretlenen bölümde erkeklerin hafif tempolu yürüyüşü (hervele), Hz. Hacer’in vadi çukurunda çocuğunu gözden kaybetmemek için hızlandığına dair siyer rivayetlerine dayanır.',
    architecturalContext:
      'Günümüzde Mescid-i Haram’ın doğu kanadına bütünleşmiş çok katlı mermer galeri, doğal taş yüzeylerin korunduğu Safa ve Merve uç noktaları ile ferah bir yürüyüş aksı sunar.',
    visitingEtiquette: [
      'Sa’ya Safa tepesinden kıbleye yönelerek başlamak',
      'Yürüyüş sırasında kalabalık içinde itişmeden, sakin ve düzenli ilerlemek',
      'Yaşlı ve hareket kısıtlı misafirler için ayrılmış erişilebilir katları kullanmak',
    ],
    visualPlate: 'safa-marwa',
  },
  {
    id: 'place-nur-dagi',
    slug: 'nur-dagi-ve-hira-magarasi',
    city: 'Mekke',
    name: 'Nur Dağı ve Hira Mağarası',
    arabicName: 'جبل النور وغار حراء',
    category: 'Siyer ve Vahiy Tarihi',
    coordinatesLabel: '21°27′27″K · 39°51′34″D',
    shortDescription:
      'Mescid-i Haram’ın kuzeydoğusunda yükselen, ilk vahyin indiği Hira Mağarası’na ev sahipliği yapan kayalık zirve.',
    verifiedHistory:
      'İslam tarihinin dönüm noktası olan ilk vahiy (“Oku!” — Alak Suresi, 1-5), 610 yılında Hz. Peygamber’in (s.a.v.) tefekkür ve uzlet için çekildiği Hira Mağarası’nda nazil olmuştur.',
    traditionAndAttributionNote:
      'Ziyaretin manevi değeri vahiy tarihini tefekkür etmekten gelir; dağa tırmanmak umre ibadetinin şartı veya zorunlu bir rüknü değildir. Sağlık durumu elverişli olmayan misafirler için etek bölgesinden panoramik anlatım tercih edilir.',
    architecturalContext:
      'Keskin granit sırtları ve Mekke vadisine bakan doğal kaya nişi, doğal topografyanın yalın heybetini taşır.',
    visitingEtiquette: [
      'Tırmanışın fiziksel zorluğunu gözeterek yalnızca uygun sağlık koşullarında çıkmak',
      'Tarihî kaya dokusuna zarar vermemek ve sessizliği korumak',
    ],
    visualPlate: 'jabal-nur',
  },
  {
    id: 'place-arafat',
    slug: 'arafat-ve-cebel-i-rahme',
    city: 'Mekke',
    name: 'Arafat ve Cebel-i Rahme',
    arabicName: 'عرفات وجبل الرحمة',
    category: 'Tarihî Ziyaret Alanı',
    coordinatesLabel: '21°21′17″K · 39°59′02″D',
    shortDescription:
      'Mekke’nin güneydoğusunda yer alan, Veda Hutbesi’nin irad edildiği ve insanlık bilincini hatırlatan geniş ova.',
    verifiedHistory:
      'Hicretin 10. yılında Hz. Peygamber (s.a.v.) Veda Haccı sırasında Arafat’ta insan hakları, eşitlik ve emanet bilincini vurgulayan Veda Hutbesi’ni irad etmiştir. Umre ziyaretlerinde tarihî ve manevi hafızayı tazelemek amacıyla ziyaret edilir.',
    traditionAndAttributionNote:
      'Hz. Âdem ile Hz. Havva’nın Arafat’ta buluştuğuna dair anlatım klasik tarih ve tefsir kaynaklarında yer alan köklü bir rivayet geleneğidir.',
    architecturalContext:
      'Geniş çöl düzlüğünün ortasında yükselen granit tepe (Cebel-i Rahme) ve Nemire Mescidi hattı, ufuk çizgisinde yalın bir odak noktası oluşturur.',
    visitingEtiquette: [
      'Arafat’ta dua ve tefekkürle vakit geçirmek',
      'Yüksek güneş altında su tüketimi ve gölge molalarına dikkat etmek',
    ],
    visualPlate: 'arafat-plain',
  },
  {
    id: 'place-mescid-i-nebevi',
    slug: 'mescid-i-nebevi-ve-ravza-i-mutahhara',
    city: 'Medine',
    name: 'Mescid-i Nebevî ve Ravza-i Mutahhara',
    arabicName: 'المسجد النبوي والروضة الشريفة',
    category: 'Medine’nin Kalbi',
    coordinatesLabel: '24°28′06″K · 39°36′39″D',
    shortDescription:
      'Hicret sonrasında Hz. Peygamber’in (s.a.v.) bizzat inşasına katıldığı mescit, Kubbe-i Hadra ve Ravza-i Mutahhara.',
    verifiedHistory:
      '622 yılında Hicret’in hemen ardından inşa edilen Mescid-i Nebevî, İslam medeniyetinin ilk eğitim, istişare ve ibadet merkezi olmuştur. Zaman içinde Emevî, Memlûk, Osmanlı (özellikle Sultan Abdülmecid dönemi) ve modern genişletmelerle bugünkü zarif kimliğine kavuşmuştur.',
    traditionAndAttributionNote:
      'Hz. Peygamber’in (s.a.v.) evi ile minberi arasındaki bölümün “cennet bahçelerinden bir bahçe” (Ravza-i Mutahhara) olduğuna dair hadis sahih hadis kaynaklarında (Buhârî, Müslim) yer alır. Ravza ziyareti güncel resmi randevu sistemiyle düzenlenir.',
    architecturalContext:
      'Yeşil Kubbe (Kubbe-i Hadra), sütunlu revaklar, hareketli gölgelik şemsiyeler ve fildişi-kumtaşı mermer avlu Medine’de benzersiz bir sükûnet atmosferi yaratır.',
    visitingEtiquette: [
      'Mescid-i Nebevî’de sesi alçaltmak ve nezaketle hareket etmek',
      'Ravza ziyareti için resmi dijital randevu kurallarına uymak',
      'Selamlama esnasında geçiş akışını aksatmadan edep üzere yürümek',
    ],
    visualPlate: 'nabawi-dome',
  },
  {
    id: 'place-kuba',
    slug: 'kuba-mescidi',
    city: 'Medine',
    name: 'Kuba Mescidi',
    arabicName: 'مسجد قباء',
    category: 'İlk Mescid',
    coordinatesLabel: '24°26′21″K · 39°37′02″D',
    shortDescription:
      'Hicret yolculuğunda Medine girişinde inşa edilen, İslam tarihinin ilk mescidi.',
    verifiedHistory:
      'Hz. Peygamber (s.a.v.) 622 yılında Medine’ye ulaşmadan önce Kuba köyünde konaklamış ve ilk mescidin temelini burada atmıştır. Kur’an-ı Kerim’de “ilk günden temeli takva üzerine kurulan mescit” (Tevbe, 108) ifadesi müfessirlerin büyük çoğunluğunca Kuba Mescidi’ne atfedilir.',
    traditionAndAttributionNote:
      'Abdestli olarak Kuba Mescidi’ne gidip iki rekât namaz kılmanın faziletine dair rivayetler Sünen kaynaklarında (Tirmizî, İbn Mâce) nakledilir.',
    architecturalContext:
      'Beyaz kubbe dizilimi, dört zarif minaresi ve ferah iç avlusuyla Medine’nin aydınlık mimari karakterini yansıtır.',
    visitingEtiquette: [
      'Otelden abdestli çıkarak Kuba Mescidi’nde nafile namaz kılmak',
      'Mescid çevresindeki hurma bahçeleri hattında sakin yürüyüşle Medine dokusunu hissetmek',
    ],
    visualPlate: 'quba-light',
  },
  {
    id: 'place-uhud',
    slug: 'uhud-dagi-ve-sehitligi',
    city: 'Medine',
    name: 'Uhud Dağı ve Şehitliği',
    arabicName: 'جبل أحد وشهداء أحد',
    category: 'Siyer ve Vefa Durağı',
    coordinatesLabel: '24°30′11″K · 39°36′43″D',
    shortDescription:
      'Medine’nin kuzeyinde uzanan kızıl renkli dağ silsilesi, Okçular Tepesi (Ayneyn) ve Hz. Hamza (r.a.) ile Uhud şehitlerinin kabristanı.',
    verifiedHistory:
      'Hicretin 3. yılında (625) gerçekleşen Uhud Gazvesi’ne tanıklık eden bölge, sadakat, disiplin ve vefa derslerinin hatırlandığı en anlamlı Medine duraklarından biridir.',
    traditionAndAttributionNote:
      '“Uhud öyle bir dağdır ki o bizi sever, biz de onu severiz” mealindeki hadis sahih hadis kaynaklarında yer alır.',
    architecturalContext:
      'Medine’nin kuzey ufkunu sınırlayan kızıl volkanik kayalık kütle, çevresindeki sakin meydan ve Seyyidü’ş-Şüheda Mescidi ile bütünleşir.',
    visitingEtiquette: [
      'Şehitlik çevresinde vakar ve dua bilinciyle bulunmak',
      'Tarihî okuma esnasında rehber anlatımını sakinlikle dinlemek',
    ],
    visualPlate: 'uhud-ridge',
  },
  {
    id: 'place-kibleteyn',
    slug: 'kibleteyn-mescidi',
    city: 'Medine',
    name: 'Kıbleteyn Mescidi',
    arabicName: 'مسجد القبلتين',
    category: 'Tarihî Mescid',
    coordinatesLabel: '24°29′03″K · 39°34′43″D',
    shortDescription:
      'Kıblenin Mescid-i Aksa’dan Kâbe-i Muazzama’ya çevrilmesinin hatırasını taşıyan tarihî Medine mescidi.',
    verifiedHistory:
      'Hicretin 2. yılında nazil olan Bakara Suresi 144. ayet ile Müslümanların kıblesi Kudüs’ten Mekke’deki Mescid-i Haram’a yönelmiştir. Kıbleteyn (İki Kıbleli) Mescidi bu tarihî yönelişin sembol mekânıdır.',
    traditionAndAttributionNote:
      'Kıble değişikliğinin namaz esnasında bu mescidde gerçekleştiğine dair güçlü yerel siyer rivayetleri yanında, farklı vakit ve mekân aktarımları da klasik tarih kaynaklarında tartışılmaktadır.',
    architecturalContext:
      'İki kubbeli ve iki minareli çağdaş restorasyon mimarisi, iç mekânda eski Kudüs yönünü işaret eden zarif hatıra nişiyle dikkat çeker.',
    visitingEtiquette: [
      'Kıble bilinci ve ümmet birliği üzerine tefekkür etmek',
      'Mescid içi ibadet sessizliğini korumak',
    ],
    visualPlate: 'qiblatayn-arch',
  },
];
