import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, MessageCircle, ShieldCheck, Users } from 'lucide-react';
import { COMPANY_CONFIG } from '../../data/companyConfig';
import type { PeriodPrice } from '../../data/lebbeykTourInventory';
import { calculateGroupPrice, formatUsd } from '../../lib/tourPricing';

type Occupancy = '2-kisilik' | '3-kisilik' | '4-kisilik';
const options: { value: Occupancy; label: string; key: 'double' | 'triple' | 'quadruple' }[] = [
  { value: '2-kisilik', label: '2 Kişilik', key: 'double' },
  { value: '3-kisilik', label: '3 Kişilik', key: 'triple' },
  { value: '4-kisilik', label: '4 Kişilik', key: 'quadruple' },
];
function whatsappUrl(message: string): string | null {
  const digits = (COMPANY_CONFIG.whatsapp || '').replace(/[^\d]/g, '');
  return /^\d{10,15}$/.test(digits) ? 'https://wa.me/' + digits + '?text=' + encodeURIComponent(message) : null;
}
type Props = {
  title: string;
  days: number;
  departureDate?: string;
  flightId?: string;
  programSlug?: string;
  tariff?: PeriodPrice;
  variant?: 'hero' | 'sidebar';
};
export function TourBookingPanel({ title, days, departureDate, flightId, programSlug, tariff, variant = 'hero' }: Props) {
  const [room, setRoom] = useState<Occupancy>('2-kisilik');
  const [travelers, setTravelers] = useState(2);
  const selected = options.find(item => item.value === room) ?? options[0];
  const monthlyReference = tariff?.[selected.key];
  const quote = calculateGroupPrice(monthlyReference, room, travelers);
  const isHistorical = Boolean(departureDate && departureDate < new Date().toLocaleDateString('sv-SE'));
  const params = useMemo(() => {
    const next = new URLSearchParams({
      program: programSlug || 'ucus-talebi',
      oda: room,
      yolcu: String(travelers),
      sure: [7, 10, 14].includes(days) ? String(days) + '-gun' : 'esnek',
    });
    if (flightId && departureDate) {
      next.set('ucus', flightId);
      next.set('donem', departureDate.slice(0, 7));
    }
    return '/on-rezervasyon?' + next.toString();
  }, [programSlug, room, travelers, days, flightId, departureDate]);
  const message = 'Merhaba Lebbeyk Turizm, ' + title +
    (flightId ? ' (' + flightId + ')' : '') +
    ' hakkında güncel fiyat, konaklama ve kontenjan bilgisi istiyorum. ' +
    selected.label + ' oda tercihi, ' + travelers + ' yolcu' +
    (quote ? ' (dönemsel referans: kişi başı ' + formatUsd(quote.perPerson) + ', toplam ' + formatUsd(quote.total) + '; kesin fiyat değildir).' : '.');
  const whatsapp = whatsappUrl(message);

  return (
    <div className={'lbk-glass lbk-glass--ivory relative overflow-hidden border border-[#C6A371]/60 p-5 text-[#302016] shadow-[0_24px_65px_rgba(14,10,8,.21)] sm:p-7 ' + (variant === 'sidebar' ? 'lg:sticky lg:top-28' : '')}>
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#8F6636] via-[#E9C88E] to-[#8F6636]" aria-hidden="true" />
      <p className="font-mono text-[10px] tracking-[.16em] text-[#986F41]">FİYAT & YOLCULUK TERCİHLERİ</p>
      <h2 className="mt-3 font-editorial text-3xl leading-[1.1] sm:text-4xl">Size uygun <span className="italic text-[#936632]">yolculuk.</span></h2>
      <p className="mt-3 text-xs leading-[1.8] text-[#745D45]">Oda ve yolcu tercihlerinizi belirleyin; güncel tur koşullarını birlikte teyit edelim.</p>
      <fieldset className="mt-6">
        <legend className="mb-3 text-xs font-semibold text-[#59412A]">Oda tercihi</legend>
        <div className="grid grid-cols-3 gap-2">
          {options.map(opt => <button key={opt.value} type="button" onClick={() => setRoom(opt.value)} aria-pressed={room===opt.value} className={'min-h-12 rounded-xl border px-2 py-2 text-center text-[11px] font-semibold transition-colors ' + (room===opt.value ? 'border-[#936B40] bg-[#362519] text-[#FAF0E1]' : 'border-[#C9B596] bg-white/50 text-[#59412A] hover:border-[#936B40]')}>{opt.label}</button>)}
        </div>
      </fieldset>
      <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-[#B99B72]/30 bg-white/50 px-4 py-3">
        <span className="inline-flex items-center gap-2 text-sm font-semibold"><Users className="h-4 w-4 text-[#97713F]"/> Yolcu sayısı</span>
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Yolcu sayısını azalt" disabled={travelers<=1} onClick={() => setTravelers(n=>Math.max(1,n-1))} className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#A88C67]/60 text-xl disabled:opacity-30">−</button>
          <output aria-live="polite" className="min-w-4 text-center font-mono text-sm tabular-nums">{travelers}</output>
          <button type="button" aria-label="Yolcu sayısını artır" disabled={travelers>=20} onClick={() => setTravelers(n=>Math.min(20,n+1))} className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#A88C67]/60 text-xl disabled:opacity-30">+</button>
        </div>
      </div>
      <p className="mt-2 text-xs leading-[1.6] text-[#816445]">Oda tercihi yolcu sayısından bağımsızdır. {travelers} kişi için {selected.label.toLocaleLowerCase('tr-TR')} tercih ettiniz.</p>
      {quote?.occupancyNeedsConfirmation && <p role="status" className="mt-3 rounded-xl border border-[#B99B72]/40 bg-[#F3E5CE]/60 p-3 text-xs leading-[1.75] text-[#765331]">Seçilen oda kapasitesi tam dolmuyor. Paylaşımlı konaklama, tek kullanım veya ek ücret durumu danışmanımız tarafından teyit edilecektir. Hesaplanan tutara olası farklar dahil değildir.</p>}
      <div className="mt-6 border-t border-[#A88C67]/30 pt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[.12em] text-[#8B6742]">{tariff ? 'Dönemsel referans · Kesin fiyat değildir' : 'Güncel fiyat bilgisi'}</p>
        {quote ? (
          <div aria-live="polite" className="mt-3 space-y-3">
            <div className="flex items-end justify-between gap-3 border-b border-[#A88C67]/20 pb-3">
              <span className="text-xs text-[#6E5540]">Kişi başı referans</span>
              <span className="font-editorial text-[clamp(1.8rem,2.2vw,2.6rem)] leading-none text-[#3A291C]">{formatUsd(quote.perPerson)}</span>
            </div>
            <div className="rounded-xl bg-[#E9D8BD]/65 p-4">
              <p className="text-xs font-semibold uppercase tracking-[.10em] text-[#7D5937]">Tahmini grup toplamı · {quote.travelers} kişi</p>
              <p className="mt-2 font-editorial text-[clamp(2.6rem,4vw,4rem)] leading-none text-[#342318]">{formatUsd(quote.total)}</p>
              <p className="mt-2 text-[11px] text-[#73593E]">{formatUsd(quote.perPerson)} × {quote.travelers} yolcu = {formatUsd(quote.total)} · {quote.roomCount} oda için kapasite referansı</p>
            </div>
          </div>
        ) : (
          <p className="mt-2 font-editorial text-[clamp(2.1rem,3vw,3.4rem)] leading-none text-[#3A291C]">Güncel Fiyat Sorunuz</p>
        )}
        <p className="mt-3 text-xs leading-[1.75] text-[#80654C]">
          {tariff
            ? 'Kişi başı dönem referansı seçilen kişi sayısıyla çarpılmıştır. Oda paylaşımı, tek kullanım farkı ve tarifenin güncelliği doğrulanmadığından toplam kesin satış bedeli değildir.'
            : 'Kesin ücret, müsaitlik ve otel bilgileri yetkili danışman tarafından paylaşılır.'}
        </p>
      </div>
      {isHistorical && <p className="mt-4 rounded-xl border border-[#C7A273]/40 bg-[#E6CC9E]/35 p-3 text-xs text-[#69492A]">Bu kalkış tarihi geçmiş olabilir. Yeni dönem seçenekleri için danışmanlık isteyebilirsiniz.</p>}
      <div className="mt-6 space-y-3">
        <Link to={params} className="flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#805A30] px-4 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#604020]">Ön Rezervasyon Talebi <ArrowUpRight className="h-4 w-4" /></Link>
        {whatsapp ? <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-13 w-full items-center justify-center gap-2 rounded-xl border border-[#967449]/60 px-4 py-3.5 text-center text-sm font-semibold text-[#5D3E23] transition-colors hover:bg-white/60"><MessageCircle className="h-4 w-4" /> WhatsApp ile Bilgi Al</a> : <Link to="/iletisim" className="flex min-h-13 w-full items-center justify-center gap-2 rounded-xl border border-[#967449]/60 px-4 py-3.5 text-center text-sm font-semibold text-[#5D3E23]">Danışmanımıza Ulaşın <ArrowUpRight className="h-4 w-4"/></Link>}
      </div>
      <p className="mt-5 flex items-start gap-2 text-[11px] leading-[1.65] text-[#765D42]"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#967044]"/> Ön talep ödeme veya kesin rezervasyon oluşturmaz; bilgiler başvuru sonrası teyit edilir.</p>
      <div className="mt-4 flex items-center gap-2 text-[10px] text-[#8B7254]"><CheckCircle2 className="h-3.5 w-3.5" /> Seçimleriniz başvuru formuna aktarılır.</div>
    </div>
  );
}

export function MobileTourBookingBar({ title, days, flightId, departureDate, programSlug }: Omit<Props, 'tariff' | 'variant'>) {
  const whatsapp = whatsappUrl('Merhaba Lebbeyk Turizm, ' + title + (flightId ? ' ('+flightId+')':'') + ' için güncel fiyat ve kontenjan bilgisi alabilir miyim?');
  return <div className="fixed inset-x-0 bottom-0 z-[46] border-t border-[#B8975A]/45 bg-[#21170F]/95 px-4 py-3 text-[#FAEEDD] shadow-[0_-10px_35px_rgba(0,0,0,.2)] backdrop-blur-xl lg:hidden" style={{paddingBottom:'calc(12px + env(safe-area-inset-bottom, 0px))'}}>
    <div className="mx-auto flex max-w-xl items-center gap-2">
      <div className="min-w-0 flex-1"><p className="truncate text-[10px] text-[#D7BC90]">{days} Günlük Umre</p><p className="text-xs font-semibold">Fiyat & Ön Talep</p></div>
      {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ile bilgi al" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B8975A]/65 text-[#EFD3A3]"><MessageCircle className="h-5 w-5"/></a>}
      <a href="#tur-fiyat-secimi" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#D8B478] px-4 py-2 text-xs font-bold text-[#26180D]">Oda & Fiyat Seç <ArrowUpRight className="h-4 w-4"/></a>
    </div>
  </div>;
}
