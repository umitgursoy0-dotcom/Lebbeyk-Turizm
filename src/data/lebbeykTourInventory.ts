/**
 * Kaynak: Kullanıcı tarafından 25.11.2026 tarihinde paylaşılan iki uçuş görseli,
 * dönem fiyat tablosu, iki ziyaret listesi ve dahil hizmetler listesi.
 *
 * ÖNEMLİ: Uçuş görsellerinde yıl belirtilmiyor; Kasım/Aralık=2026, Ocak–Nisan=2027
 * sezon bağlamından çıkarıldı. Bu kayıtlar tarih/fiyat/kontenjan teyidinden önce
 * SATIŞA AÇIK rezervasyon veya kesinleşmiş kalkış olarak SUNULAMAZ.
 *
 * İkinci uçuş görselinin son "Seyir / Uzman" sütunu talep gereği atlanmıştır.
 * İsimsiz sayısal sütun doluluk/kontenjan değildir; kaynakta etiketlenmemiştir.
 */

export interface SourceFlight {
  id: string;
  departureDate: string;
  departureTime: string | null;
  departureRoute: string;
  returnDate: string;
  returnTime: string | null;
  returnRoute: string;
  nights: number;
  days: number;
  carrier: string | null;
  sourceUnlabeledNumber: number;
  reviewFlags: string[];
  sourceYearsInferred: true;
  status: 'source_transcribed_unconfirmed';
}
export interface PeriodPrice {
  days: number;
  period: string;
  single: number | null;
  double: number;
  triple: number;
  quadruple: number;
  yearVerified: false;
  status: 'period_reference_only';
}

const FLIGHT_ROWS = String.raw`
2026-11-06|09:15|İST-YANBU|2026-11-16|14:05|TAİF-İST|13|14|THY|98
2026-11-07|09:15|İST-YANBU|2026-11-21|14:05|TAİF-İST|13|14|THY|49
2026-11-12|15:25|İST-JED|2026-11-21|08:40|MED-İST|9|10|Saudia|50
2026-11-12||SAW-JED|2026-11-25||MED-SAW|13|14|AJet|100
2026-11-14|09:10|İST-TİF|2026-11-22|13:40|YANBU-İST|8|9|THY|80
2026-11-14|15:25|İST-JED|2026-11-27|08:40|MED-İST|13|14|Saudia|50
2026-11-14||SAW-JED|2026-11-23||MED-SAW|9|10|AJet|50
2026-11-15|09:15|İST-YANBU|2026-11-28|14:05|TAİF-İST|13|14|THY|79
2026-11-21|09:15|İST-YANBU|2026-12-05|14:05|TAİF-İST|14|15|THY|49
2026-11-22|09:15|İST-YANBU|2026-12-05|14:05|TAİF-İST|13|14|THY|49
2026-11-22|09:15|İST-YANBU|2026-12-12|14:05|TAİF-İST|20|21|THY|40
2026-11-23|09:10|İST-TİF|2026-12-06|13:40|YANBU-İST|13|14|THY|98
2026-11-24|09:15|İST-YANBU|2026-12-07|14:05|TAİF-İST|13|14|THY|49
2026-11-25||SAW-MED|2026-12-08||JED-SAW|13|14|AJet|100
2026-12-01|09:15|İST-YANBU|2026-12-14|14:05|TAİF-İST|13|14|THY|99
2026-12-08||SAW-JED|2026-12-21||MED-SAW|13|14|AJet|100
2026-12-12|09:10|İST-TİF|2026-12-26|13:40|YANBU-İST|13|14|THY|49
2026-12-13|09:15|İST-YANBU|2026-12-26|14:05|TAİF-İST|13|14|THY|98
2026-12-14|09:10|İST-TİF|2026-12-27|13:40|YANBU-İST|13|14|THY|49
2026-12-21||SAW-MED|2027-01-03||JED-SAW|13|14|AJet|100
2026-12-26|09:15|İST-YANBU|2027-01-04|14:05|TAİF-İST|9|10|THY|20
2026-12-26|09:15|İST-YANBU|2027-01-09|14:05|TAİF-İST|13|14|THY|49
2026-12-26|09:15|İST-YANBU|2027-01-14|14:05|TAİF-İST|19|20|THY|30
2026-12-27|09:15|İST-YANBU|2027-01-09|14:05|TAİF-İST|13|14|THY|49
2026-12-30|09:10|İST-TİF|2027-01-12|13:40|YANBU-İST|13|14|THY|89
2026-12-31|09:15|İST-YANBU|2027-01-13|14:05|TAİF-İST|13|14|THY|89
2027-01-03||SAW-JED|2027-01-23||MED-SAW|20|21|AJet|50
2027-01-19|00:40|SAW-JED|2027-02-01|00:00|MED-SAW|13|14||50
2027-01-20|00:25|ESB-JED|2027-02-02|04:10|MED-ESB|13|14||90
2027-01-20|13:30|İST-MED|2027-02-04|17:05|JED-İST|15|16||45
2027-01-20|18:25|İST-JED|2027-02-02|08:40|MED-İST|13|14||45
2027-01-22|22:20|SAW-MED|2027-02-05|03:40|JED-SAW|14|15||40
2027-01-22|22:30|SAW-JED|2027-02-05|03:40|MED-SAW|14|15||45
2027-01-23|00:05|ESB-MED|2027-02-05|06:05|JED-ESB|13|14||50
2027-01-23|13:30|İST-MED|2027-02-05|13:20|JED-İST|13|14||50
2027-01-23|22:30|SAW-JED|2027-02-06|03:40|MED-SAW|14|15||45
2027-01-23||SAW-MED|2027-02-06||JED-SAW|14|15|AJet|189
2027-01-24|13:30|İST-MED|2027-02-06|13:20|JED-İST|13|14||50
2027-01-25|11:55|İST-JED|2027-02-07|08:40|MED-İST|13|14||49
2027-01-25|13:30|İST-MED|2027-02-07|17:05|JED-İST|13|14||50
2027-01-26|22:30|SAW-JED|2027-02-06|06:00|MED-SAW|11|12||50
2027-03-12||SAW-MED|2027-03-25||JED-SAW|13|14|AJet|189
2027-03-25||SAW-JED|2027-04-07||MED-SAW|13|14|AJet|189
`;

const SPECIAL_SOURCE_CONFLICTS: Record<number, string> = {
  5: '14 Kasım THY, birleşik tabloda 8 gece/9 gün; THY alt tablosunda 13 gece/14 gün',
};

export const SOURCE_FLIGHTS: SourceFlight[] = FLIGHT_ROWS.trim().split('\n').map((line, index) => {
  const [departureDate, departureTime, departureRoute, returnDate, returnTime, returnRoute, nights, days, carrier, number] = line.split('|');
  const nightsCount = Number(nights);
  const delta = Math.round((Date.parse(returnDate + 'T00:00:00Z') - Date.parse(departureDate + 'T00:00:00Z')) / 86400000);
  const warnings = [];
  if (delta !== nightsCount) warnings.push('Tarih/gece sayısı uyuşmuyor');
  if (SPECIAL_SOURCE_CONFLICTS[index + 1]) warnings.push(SPECIAL_SOURCE_CONFLICTS[index + 1]);
  return {
    id: 'LBK-2026-27-' + String(index + 1).padStart(3, '0'),
    departureDate, departureTime: departureTime || null, departureRoute,
    returnDate, returnTime: returnTime || null, returnRoute,
    nights: nightsCount, days: Number(days), carrier: carrier || null,
    sourceUnlabeledNumber: Number(number), reviewFlags: warnings,
    sourceYearsInferred: true, status: 'source_transcribed_unconfirmed',
  };
});

const PRICE_ROWS = String.raw`
10|Haziran–Temmuz–Ağustos|1450|1250|1200|1150
10|Eylül|1550|1300|1250|1200
10|Ekim|1650|1450|1350|1300
10|Kasım|1750|1550|1450|1400
10|Aralık|1800|1600|1500|1450
10|Ocak|1800|1600|1500|1450
14|Haziran–Temmuz–Ağustos|1550|1300|1250|1200
14|Eylül|1600|1350|1300|1250
14|Ekim|1750|1500|1400|1350
14|Kasım|1850|1600|1500|1450
14|Aralık|2000|1650|1550|1500
14|Ocak|2000|1650|1550|1500
20|Haziran–Temmuz–Ağustos|1700|1400|1350|1300
20|Eylül|1750|1450|1400|1350
20|Ekim|1950|1600|1500|1400
20|Kasım|2050|1700|1600|1550
20|Aralık|2200|1750|1650|1600
20|Ocak|2200|1750|1650|1600
14|Mart (Şevval)||1600|1550|1500
`;

export const PERIOD_PRICES: PeriodPrice[] = PRICE_ROWS.trim().split('\n').map((line) => {
  const [days, period, single, double, triple, quadruple] = line.split('|');
  return {
    days: Number(days), period,
    single: single ? Number(single) : null,
    double: Number(double), triple: Number(triple), quadruple: Number(quadruple),
    yearVerified: false, status: 'period_reference_only',
  };
});

export const MAKKAH_VISITS = [
  'Peygamberimiz’in (s.a.v.) Doğduğu Ev', 'Cebel-i Ebu Kubeys',
  'Mescid-i Cin', 'Mescid-i Şecere', 'Cennetü’l-Muallâ',
  'Sevr Dağı ve Mağarası', 'Mescid-i Nemire', 'Müzdelife',
  'Arafat', 'Mina', 'Cebel-i Rahme', 'Mescid-i Sahrat',
  'Mescid-i Hayf', 'Cemerat', 'Nur Dağı ve Hira Mağarası',
  'Dârü’l-Erkam', 'Mescid-i Âişe', 'Mescid-i Cirâne',
] as const;

export const MADINAH_VISITS = [
  'Hz. Ebû Bekir Bahçesi', 'Hz. Selmân-ı Fârisî Hurma Bahçesi',
  'Işık (Nur) Mescidi', 'Gavs Kuyusu', 'Cennetü’l-Bakî',
  'Mescid-i Gamâme (Musallâ)', 'Mescid-i Ebû Bekir es-Sıddîk',
  'Mescid-i Ali b. Ebû Tâlib', 'Medine İstasyonu',
  'Uhud Dağı', 'Mescid-i Kıbleteyn', 'Mescid-i Kuba',
] as const;

export const INCLUDED_SERVICES = [
  { title: 'Gidiş-dönüş uçak bileti', note: '' },
  { title: 'Türkiye’nin her yerinden ücretsiz iç hat aktarma', note: 'Saudi Hava Yolları hariç; şartları teyit ediniz' },
  { title: 'Mekke ve Medine konaklamaları', note: 'Kesin oteller tur bazında teyit edilir' },
  { title: 'Açık büfe sabah kahvaltısı ve akşam yemeği', note: 'Tesis koşulları teyit edilir' },
  { title: 'Havalimanı ve şehirler arası transferler', note: 'Mekke ve Medine' },
  { title: 'Ziyaret turları', note: 'Lüks otobüslerle; fiili duraklar programa göre değişir' },
  { title: 'Vize işlemleri', note: '' },
  { title: 'Seyahat sigortası', note: 'Poliçe kapsamı teyit edilir' },
  { title: 'Rehberlik ve irşad hizmetleri', note: '' },
] as const;

export function localTodayIso(): string {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
}
