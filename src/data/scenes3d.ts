import { BRAND_ASSETS } from './brandAssets';

export interface SceneViewpoint {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  cameraPosition: [number, number, number];
  targetPosition: [number, number, number];
  hotspotPosition: [number, number, number];
  verifiedHistory: string;
  attributionNote?: string;
  architecturalNote: string;
}

export interface ExplorerSceneConfig {
  id: 'makkah' | 'madinah';
  chapterLabel: string;
  title: string;
  subtitle: string;
  modelStatusLabel: string;
  modelDisclaimer: string;
  worshipDisclaimer: string;
  glbAssetUrl: string | null; // Verified licensed GLB/glTF path plugs in here when available
  viewpoints: SceneViewpoint[];
}

export const MAKKAH_SCENE_CONFIG: ExplorerSceneConfig = {
  id: 'makkah',
  chapterLabel: 'Bölüm 02 · Mekke-i Mükerreme',
  title: 'Mescid-i Haram & Kâbe Mimari Keşfi',
  subtitle: 'Tavaf eksenini, temel mimari referans noktalarını ve mekânsal yönelimi sakin bir 3D ortamda inceleyin.',
  modelStatusLabel: 'Açıklayıcı Mimari 3D Sahne · Doğrulanmış GLB Model Entegrasyonuna Hazır',
  modelDisclaimer:
    'Bu 3D sahne, Mescid-i Haram ve Kâbe çevresinin genel yerleşimini tanıtan açıklayıcı bir mimari modeldir; birebir arkeolojik veya mühendislik rekonstrüksiyonu iddiası taşımaz. Lisanslı GLB/glTF modelleri doğrudan bu motor üzerine bağlanabilir.',
  worshipDisclaimer:
    'Bu dijital deneyim yalnızca yolculuk öncesi eğitim ve mekânsal tanıma amacı taşır; hiçbir şekilde ibadetin yerine geçmez.',
  glbAssetUrl: BRAND_ASSETS.makkahGlbUrl,
  viewpoints: [
    {
      id: 'kabe-genel',
      index: '01',
      title: 'Kâbe-i Muazzama & Metaf Ekseni',
      subtitle: 'Merkezî kübik yapı ve tavaf avlusu',
      cameraPosition: [15.8, 10.6, 15.8],
      targetPosition: [0, 3.0, 0],
      hotspotPosition: [0, 6.5, 0],
      verifiedHistory:
        'Kur’an-ı Kerim’de yeryüzünde insanlar için kurulan ilk mabed olarak anılan Kâbe, Hz. İbrahim ve Hz. İsmail (a.s.) tarafından yükseltilmiştir. Tüm dünyadaki Müslümanların namazda yöneldiği ortak kıbledir.',
      architecturalNote:
        'Yaklaşık 13 metre yüksekliğindeki sade kübik kütle, siyah ipek Kisve örtüsü ve üst kuşaktaki altın hat bandıyla çevresindeki beyaz mermer Metaf avlusunun odak noktasını oluşturur.',
    },
    {
      id: 'hacerul-esved',
      index: '02',
      title: 'Hacerü’l-Esved Köşesi & Tavaf Başlangıcı',
      subtitle: 'Doğu köşesi ve yedi şavtın başlangıç hizası',
      cameraPosition: [9.2, 4.6, 10.2],
      targetPosition: [2.4, 2.2, 2.4],
      hotspotPosition: [2.6, 2.6, 2.6],
      verifiedHistory:
        'Tavaf ibadeti, Kâbe’nin doğu köşesindeki Hacerü’l-Esved hizasından başlar ve Kâbe sol tarafta kalacak biçimde yedi dönüşle tamamlanır.',
      attributionNote:
        'Hacerü’l-Esved’in kökenine ilişkin ayrıntılar klasik hadis ve tarih kaynaklarındaki rivayetler çerçevesinde aktarılır.',
      architecturalNote:
        'Gümüş çerçeve içine yerleştirilmiş bu köşe, tavaf avlusundaki yönelim çizgisiyle birlikte milyonlarca ziyaretçiye aynı başlangıç eksenini gösterir.',
    },
    {
      id: 'makam-i-ibrahim',
      index: '03',
      title: 'Makam-ı İbrahim',
      subtitle: 'Kâbe doğu cephesi karşısındaki tarihî hatıra noktası',
      cameraPosition: [12.8, 5.2, 4.5],
      targetPosition: [5.4, 1.8, 0.8],
      hotspotPosition: [5.4, 3.0, 0.8],
      verifiedHistory:
        'Hz. İbrahim’in (a.s.) Kâbe duvarlarını yükseltirken üzerine bastığı taşın hatırasını taşıyan Makam-ı İbrahim, Kur’an-ı Kerim’de namazgâh edinilmesi tavsiye edilen (Bakara, 125) bir nişanedir.',
      architecturalNote:
        'Altın-bronz kafes ve koruyucu kristal muhafaza içinde, tavaf akışını engellemeyecek biçimde Kâbe’nin doğu yönünde konumlanır.',
    },
    {
      id: 'hicr-i-ismail',
      index: '04',
      title: 'Hicr-i İsmail (Hatîm)',
      subtitle: 'Kuzeybatı cephesindeki yarım daire duvar',
      cameraPosition: [-12, 8.2, -10.5],
      targetPosition: [-3.4, 1.8, -3.4],
      hotspotPosition: [-3.8, 2.5, -3.8],
      verifiedHistory:
        'Kâbe’nin kuzeybatı duvarı önündeki yarım daire alanın bir bölümü Kâbe’nin asli temellerine dâhildir; bu nedenle tavaf bu yarım daire duvarın dışından yapılır.',
      architecturalNote:
        'Kavisli mermer alçak duvar, Kâbe’nin keskin dikdörtgen geometrisiyle zarif bir mimari karşıtlık kurar ve üst hizada altın oluk (Mîzâb-ı Rahmet) yer alır.',
    },
    {
      id: 'revaklar-panoramik',
      index: '05',
      title: 'Mescid-i Haram Revakları & Minareler',
      subtitle: 'Avluyu kuşatan kemerli mimari çeper',
      cameraPosition: [-18.5, 16.5, 19.5],
      targetPosition: [0, 3.2, 0],
      hotspotPosition: [-18.5, 7.2, -18.5],
      verifiedHistory:
        'Osmanlı döneminin kubbeli revak mirası ile modern genişletme yapıları, farklı yüzyılların mimari dilini aynı avlu çevresinde bir araya getirir.',
      architecturalNote:
        'Tekrarlayan sivri kemer dizileri ve yükselen minareler, geniş avluya insan ölçeğinde bir ritim ve ışık-gölge dengesi kazandırır.',
    },
  ],
};

export const MADINAH_SCENE_CONFIG: ExplorerSceneConfig = {
  id: 'madinah',
  chapterLabel: 'Bölüm 03 · Medine-i Münevvere',
  title: 'Mescid-i Nebevî & Avlu Mimari Keşfi',
  subtitle: 'Mekke’nin vakarından Medine’nin aydınlık sükûnetine geçiş: Kubbe-i Hadra, revaklar ve gölgelik avlular.',
  modelStatusLabel: 'Açıklayıcı Mimari 3D Sahne · Doğrulanmış GLB Model Entegrasyonuna Hazır',
  modelDisclaimer:
    'Bu 3D sahne, Mescid-i Nebevî’nin Kubbe-i Hadra, revaklar ve avlu gölgeliklerinden oluşan mekânsal karakterini tanıtmak amacıyla hazırlanmış açıklayıcı bir mimari temsildir; birebir ölçülü rekonstrüksiyon değildir.',
  worshipDisclaimer:
    'Bu dijital keşif alanı yalnızca hazırlık ve tarihî farkındalık amaçlıdır; ibadet ve ziyaretin yerine geçmez.',
  glbAssetUrl: BRAND_ASSETS.madinahGlbUrl,
  viewpoints: [
    {
      id: 'kubbe-i-hadra',
      index: '01',
      title: 'Kubbe-i Hadra (Yeşil Kubbe)',
      subtitle: 'Medine ufkunun huzurlu mimari simgesi',
      cameraPosition: [16.0, 12.6, 24.5],
      targetPosition: [1.5, 5.2, -2.5],
      hotspotPosition: [3.2, 9.8, -2.5],
      verifiedHistory:
        'Hücre-i Saadet’in üzerinde yükselen kubbe ilk kez Memlûk döneminde ahşap olarak inşa edilmiş, Osmanlı Sultanı II. Mahmud döneminde kurşun kaplanarak 1837 yılında yeşil renge boyanmıştır.',
      architecturalNote:
        'Fildişi ve kumtaşı tonlarındaki yatay revak kütlelerinin üzerinde yükselen derin yeşil kubbe, Medine’nin ışıkla yumuşayan dingin kimliğini taşır.',
    },
    {
      id: 'ravza-ekseni',
      index: '02',
      title: 'Ravza-i Mutahhara Ekseni',
      subtitle: 'Minber ile Hücre-i Saadet arasındaki mübarek alan',
      cameraPosition: [11, 6.2, 10],
      targetPosition: [1.2, 2.2, -2.2],
      hotspotPosition: [0.5, 3.4, -2.0],
      verifiedHistory:
        'Hz. Peygamber’in (s.a.v.) evi ile minberi arasındaki bölüm, sahih hadis kaynaklarında “cennet bahçelerinden bir bahçe” olarak nitelendirilir.',
      attributionNote:
        'Ziyaret kuralları ve randevu saatleri güncel resmi düzenlemelere tabidir; rehberlerimiz yolculuk öncesinde adım adım bilgilendirme sağlar.',
      architecturalNote:
        'İç mekânda mermer sütun dizileri, zarif kemer geçişleri ve sakin ışık akışıyla diğer bölümlerden ayrışır.',
    },
    {
      id: 'avlu-semsiyeleri',
      index: '03',
      title: 'Avlu Gölgelik Şemsiyeleri',
      subtitle: 'Güneş ışığını süzen çağdaş mühendislik ve geleneksel zarafet',
      cameraPosition: [-14, 9.2, 16],
      targetPosition: [-6.5, 3.5, 5.5],
      hotspotPosition: [-6.5, 6.8, 5.5],
      verifiedHistory:
        'Modern genişletme sürecinde Mescid-i Nebevî avlularına yerleştirilen açılır-kapanır gölgelik şemsiyeler, sıcak iklimde yüz binlerce ziyaretçiye serin bir ibadet avlusu sunar.',
      architecturalNote:
        'Her bir gölgelik direği, ışık kırılımı ve geometrik tavan dokusuyla avlu zemininde sakin gölge ritimleri oluşturur.',
    },
    {
      id: 'medine-minareleri',
      index: '04',
      title: 'Medine Minareleri & Geniş Avlu',
      subtitle: 'Aydınlık mermer avlu ve göğe uzanan ince minareler',
      cameraPosition: [-18, 14, -14],
      targetPosition: [0, 4.5, 0],
      hotspotPosition: [-11.5, 11.8, -10.5],
      verifiedHistory:
        'Mescid-i Nebevî’nin çok katlı minareleri, tarihî Osmanlı ve Memlûk üsluplarının oranlarını çağdaş taş işçiliğiyle sürdürür.',
      architecturalNote:
        'Açık kumtaşı mermer avlu, günün her saatinde yumuşak yansımalar oluşturarak Mekke’nin derin kontrastlı vakarından dingin bir aydınlığa geçiş hissi verir.',
    },
  ],
};
