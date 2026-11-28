import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, CheckCircle2, Plane, Clock3, GitCompareArrows } from 'lucide-react';
import { useComparison } from '../../context/ComparisonContext';
import type { SourceFlight } from '../../data/lebbeykTourInventory';
import { BRAND_ASSETS } from '../../data/brandAssets';
import { SiteMedia, alternatingTourCover } from '../media/SiteMedia';

const dateFormatter = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
const dateLabel = (iso: string) => dateFormatter.format(new Date(iso + 'T12:00:00'));

export function TourCoverCard({ item, index, today }: { item: SourceFlight; index: number; today: string }) {
  const past = item.departureDate < today;
  const { isSelected, toggleSlug, selectedSlugs } = useComparison();
  const compared = isSelected(item.id);
  const coverIndex = Number(item.id.split('-').at(-1)) - 1;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#B8975A]/20 bg-[#FFFCF6] shadow-[0_14px_40px_rgba(58,39,20,.06)] transition-all duration-500 hover:-translate-y-1 hover:border-[#B8975A]/45 hover:shadow-[0_22px_52px_rgba(58,39,20,.12)]">
      <Link to={'/ucus-programlari/' + encodeURIComponent(item.id)} className="flex h-full flex-col" aria-label={dateLabel(item.departureDate) + ' tarihli ' + item.days + ' günlük tur detayları'}>
        <div data-image-reveal className="relative aspect-[16/9] w-full overflow-hidden bg-[#EDE2D2]">
          {/* Artwork remains fully visible regardless of its original dimensions. */}
          <SiteMedia
            src={alternatingTourCover(coverIndex)}
            fallback={coverIndex % 2 === 0 ? BRAND_ASSETS.makkahEditorialPhotoUrl : BRAND_ASSETS.madinahEditorialPhotoUrl}
            alt={coverIndex % 2 === 0 ? 'Mekke tur kapak görseli' : 'Medine tur kapak görseli'}
            className="absolute inset-0 h-full w-full object-contain"
          />
          <span className="absolute right-3 top-3 rounded-full bg-[#FFFCF6]/90 px-2.5 py-1 font-mono text-[10px] text-[#71543B]">{String(index + 1).padStart(2, '0')}</span>
          <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-[#FFFCF6]/95 px-3 py-1.5 text-[10px] font-semibold tracking-[.08em] text-[#5A422B] shadow-sm">
            {item.days} GÜN · {item.nights} GECE
          </span>
          <div className="pointer-events-none absolute inset-x-3 bottom-3 hidden translate-y-3 rounded-2xl border border-[#E4C698]/35 bg-[#251B14]/92 p-4 text-[#F7E9D5] opacity-0 shadow-2xl backdrop-blur-xl transition-[transform,opacity] duration-300 motion-reduce:transform-none motion-reduce:transition-none group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 lg:block">
            <p className="font-mono text-[9px] tracking-[.13em] text-[#E4C48D]">HIZLI TUR BAKIŞI</p>
            <div className="mt-2 grid grid-cols-2 gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5 text-[#DBB980]"/>{item.nights} gece</span>
              <span className="inline-flex items-center gap-1.5"><Plane className="h-3.5 w-3.5 text-[#DBB980]"/>{item.carrier || 'Uçuş teyidi'}</span>
            </div>
            <p className="mt-3 border-t border-[#D7B888]/20 pt-2 text-[10px] leading-[1.6] text-[#E8D6BA]">Fiyat ve otel ataması danışman teyidine tabidir.</p>
          </div>
        </div>
        <div className="flex flex-1 flex-col border-t border-[#B8975A]/10 bg-[#FFFCF6] p-5 sm:p-6">
          <span className="font-mono text-[10px] tracking-[.14em] text-[#936B3A]">
            {coverIndex % 2 === 0 ? 'MEKKE' : 'MEDİNE'} / UMRE YOLCULUĞU
          </span>
          <h3 className="mt-2 font-editorial text-[clamp(1.6rem,2vw,2.2rem)] leading-[1.08] text-[#342719]">
            {dateLabel(item.departureDate)}
          </h3>
          <p className="mt-3 text-xs leading-relaxed text-[#735D49]">
            {item.departureRoute.replaceAll('-', ' → ')} · {item.carrier || 'Havayolu teyit edilecek'}
          </p>
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#9B7853]/20 pt-4 text-xs text-[#69513B]">
            <span className="inline-flex items-center gap-1.5">
              {past ? <CalendarDays className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5 text-[#94713E]" />}
              {past ? 'Geçmiş dönem' : item.reviewFlags.length ? 'Detay teyidi gerekli' : 'Ön uçuş planı'}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#6B4927]">
              İncele <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
      <button type="button" disabled={!compared && selectedSlugs.length>=3} onClick={()=>toggleSlug(item.id)} aria-pressed={compared} className={'mx-5 mb-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors disabled:opacity-35 sm:mx-6 sm:mb-6 ' + (compared ? 'border-[#80603A] bg-[#EAD8BE] text-[#5D3D1D]' : 'border-[#B8975A]/40 text-[#6C4E30] hover:bg-[#EFE4D1]')}>
        <GitCompareArrows className="h-4 w-4"/> {compared ? 'Karşılaştırmadan Çıkar' : 'Karşılaştırmaya Ekle'}
      </button>
    </article>
  );
}
