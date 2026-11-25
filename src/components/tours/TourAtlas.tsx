import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CalendarDays, CheckCircle2, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { SOURCE_FLIGHTS, localTodayIso, type SourceFlight } from '../../data/lebbeykTourInventory';
import { BRAND_ASSETS } from '../../data/brandAssets';
import { SiteMedia, alternatingTourCover } from '../media/SiteMedia';

const dateFormatter = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
function humanDate(iso: string) { return dateFormatter.format(new Date(iso + 'T12:00:00')); }
function getMonth(iso: string) { return iso.slice(0, 7); }
function norm(v: string) { return v.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
function sourceAirport(route: string) { return route.split('-')[0]; }
const MONTHS = [...new Set(SOURCE_FLIGHTS.map((x) => getMonth(x.departureDate)))];
const DURATIONS = [...new Set(SOURCE_FLIGHTS.map((x) => x.days))].sort((a,b)=>a-b);
const AIRPORTS = [...new Set(SOURCE_FLIGHTS.map((x) => sourceAirport(x.departureRoute)))];
const CARRIERS = [...new Set(SOURCE_FLIGHTS.map((x) => x.carrier).filter((x):x is string=>!!x))];

function JourneyRow({item, index, today}: {item: SourceFlight; index: number; today: string}) {
  const past = item.departureDate < today;
  const flagged = item.reviewFlags.length > 0;
  return (
    <article className="group relative border-b border-[#77583A]/20 transition-colors duration-500 hover:bg-[#EDE1CE] hover:rounded-xl">
      <Link
        to={'/ucus-programlari/' + encodeURIComponent(item.id)}
        className="relative grid gap-4 px-3 py-7 transition-[padding] duration-500 ease-out hover:px-5 sm:px-5 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-9"
        aria-label={humanDate(item.departureDate) + ' çıkışlı ' + item.days + ' günlük uçuş planını incele'}
      >
        <div className="relative overflow-hidden rounded-xl lg:col-span-1">
          <SiteMedia
            src={alternatingTourCover(Number(item.id.split('-').at(-1)) - 1)}
            fallback={Number(item.id.split('-').at(-1)) % 2 === 1 ? BRAND_ASSETS.makkahEditorialPhotoUrl : BRAND_ASSETS.madinahEditorialPhotoUrl}
            alt=""
            className="h-36 w-full object-cover sm:h-32 lg:h-[112px] lg:w-full"
          />
          <span className="absolute bottom-2 left-2 bg-[#24180F]/76 px-2 py-1 font-mono text-[11px] text-[#F8E5C7]">
            {String(index+1).padStart(2,'0')}
          </span>
        </div>
        <div className="lg:col-span-4">
          <span className="font-mono text-[11px] tracking-[0.12em] text-[#8A6235]">UMRE YOLCULUĞU · {item.id.slice(-3)}</span>
          <h3 className="mt-2 font-editorial text-[clamp(2.3rem,3.2vw,4.15rem)] font-medium leading-[1.05] tracking-[-0.023em] text-[#342117]">
            {humanDate(item.departureDate)}
          </h3>
          <p className="mt-2 text-sm text-[#74604D]">{item.departureTime ? item.departureTime + ' · ' : ''}{item.departureRoute.replaceAll('-', ' → ')}</p>
        </div>
        <div className="grid grid-cols-2 gap-7 lg:col-span-4 lg:gap-10">
          <div>
            <span className="block text-[11px] font-semibold tracking-[.07em] text-[#997A58]">DÖNÜŞ</span>
            <p className="mt-2 text-sm font-semibold text-[#453024]">{humanDate(item.returnDate)}</p>
            <p className="mt-1 text-xs text-[#74604D]">{item.returnRoute.replaceAll('-', ' → ')}</p>
          </div>
          <div>
            <span className="block text-[11px] font-semibold tracking-[.07em] text-[#997A58]">KONAKLAMA</span>
            <p className="mt-2 font-editorial text-2xl font-medium text-[#453024]">{item.nights} gece</p>
            <p className="text-xs text-[#74604D]">{item.days} gün · {item.carrier || 'Havayolu teyit edilecek'}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 lg:col-span-2">
          {past ? (
            <span className="text-xs font-medium text-[#86705B]">Geçmiş tarih</span>
          ) : (
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#6A4A2A]">
              <CheckCircle2 className="h-4 w-4" strokeWidth={1.5}/> Kaynak planı
            </span>
          )}
          {flagged && <span className="text-xs text-[#A35232]">Süre teyidi gerekli</span>}
        </div>
        <ArrowUpRight className="hidden h-5 w-5 justify-self-end text-[#865E34] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 lg:col-span-1 lg:block" />
      </Link>
    </article>
  );
}

/**
 * Premium data-driven discovery. Independent from four older planning blueprint
 * concepts. The flight information is source-transcribed, not booking inventory.
 */
export function TourAtlas() {
  const [query, setQuery] = useState('');
  const [month, setMonth] = useState('all');
  const [duration, setDuration] = useState('all');
  const [airport, setAirport] = useState('all');
  const [airline, setAirline] = useState('all');
  const [includePast, setIncludePast] = useState(false);
  const [limit, setLimit] = useState(12);
  const [today] = useState(localTodayIso);

  const reset = () => { setQuery('');setMonth('all');setDuration('all');setAirport('all');setAirline('all');setIncludePast(false);setLimit(12); };
  const filtered = useMemo(() => SOURCE_FLIGHTS.filter((item) => {
    if (!includePast && item.departureDate < today) return false;
    if (month !== 'all' && getMonth(item.departureDate) !== month) return false;
    if (duration !== 'all' && item.days !== Number(duration)) return false;
    if (airport !== 'all' && sourceAirport(item.departureRoute) !== airport) return false;
    if (airline !== 'all' && item.carrier !== airline) return false;
    if (query.trim()) {
      const haystack=norm([item.departureDate,item.returnDate,item.departureRoute,item.returnRoute,item.days+' gün',item.carrier || '',humanDate(item.departureDate)].join(' '));
      if(!haystack.includes(norm(query.trim())))return false;
    }
    return true;
  }),[query,month,duration,airport,airline,includePast,today]);
  const visible=filtered.slice(0,limit);

  return (
    <section className="relative isolate overflow-hidden bg-[#F6F0E5] text-[#2D1E15]" aria-labelledby="lbk-tour-heading">
      {/* This image is a cover, not a false per-tour hotel photograph. */}
      <div className="relative isolate min-h-[510px] overflow-hidden bg-[#21160F] text-[#FBF4E8] lg:min-h-[630px]">
        <img
          src={BRAND_ASSETS.makkahEditorialPhotoUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center] opacity-85"
          loading="eager"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1B100A]/95 via-[#1B100A]/75 to-[#1B100A]/20" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 -z-10 bg-gradient-to-t from-[#25180F]/90 to-transparent" />
        <div className="lbk-container flex min-h-[510px] flex-col justify-end pb-20 pt-40 lg:min-h-[630px] lg:pb-24">
          <p className="font-mono text-[11px] tracking-[.15em] text-[#E6C996]">
            LEBBEYK / 2026—2027 YOLCULUK ATLASI
          </p>
          <h1 id="lbk-tour-heading" className="mt-7 max-w-[940px] font-editorial text-[clamp(4.15rem,8.4vw,10rem)] font-medium leading-[.97] tracking-[-.028em]">
            Her yolculuk <span className="italic text-[#E6C996]">bir niyet.</span>
          </h1>
          <p className="mt-8 max-w-[620px] text-base leading-[1.85] text-[#F4E9D8]/88 sm:text-lg">
            Size uygun zamanı, yolculuk süresini ve çıkış noktasını seçin.
            Her kayıtta şeffaf uçuş bilgisi, kapsam ve ön talep yönlendirmesi.
          </p>
          <p className="mt-5 max-w-[690px] text-xs leading-[1.85] text-[#E6C996]/76">
            Kaynak görsellerden aktarılan ön uçuş planıdır. Kesin kalkış, fiyat, kontenjan ve otel teyit edilmeden rezervasyon garantisi içermez.
          </p>
        </div>
      </div>

      <div className="lbk-container pb-24 pt-14 lg:pb-36 lg:pt-20">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-7">
          <div>
            <p className="font-mono text-xs tracking-[.13em] text-[#875E31]">BÜTÜN YOLCULUK SEÇENEKLERİ</p>
            <h2 className="mt-4 font-editorial text-[clamp(2.9rem,5.1vw,6rem)] font-medium leading-[1.01] tracking-[-.025em]">
              Yolculuğunuzu <span className="italic text-[#92673B]">keşfedin.</span>
            </h2>
          </div>
          <div className="flex items-baseline gap-3 text-[#73573C]">
            <span className="font-editorial text-5xl font-medium text-[#4A3221]">{filtered.length}</span>
            <span className="text-sm">eşleşen plan / {SOURCE_FLIGHTS.length} kayıt</span>
          </div>
        </div>

        <div className="lbk-panel lbk-light-panel relative px-5 py-6 sm:px-7 lg:px-10 lg:py-9">
          <div className="mb-6 flex items-center justify-between gap-5">
            <div className="flex items-center gap-3 text-[#72502F]">
              <SlidersHorizontal className="h-4 w-4" />
              <span className="text-sm font-semibold">Yolculuğunuzu özelleştirin</span>
            </div>
            <button type="button" onClick={reset}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#755331] hover:text-[#3B281B]">
              <RotateCcw className="h-3.5 w-3.5" /> Sıfırla
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <label className="block space-y-2 lg:col-span-1">
              <span className="text-xs font-semibold text-[#5C4633]">Ara</span>
              <span className="relative block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7254]"/>
                <input value={query} onChange={(e)=>{setQuery(e.target.value);setLimit(12);}} placeholder="Tarih, rota, uçuş..."
                  className="lbk-control h-[52px] w-full border border-[#A98B66]/35 bg-[#FEFBF5] pl-10 pr-3 text-sm text-[#392719] placeholder:text-[#9A856F] focus:border-[#B8975A] focus:outline-none"/>
              </span>
            </label>
            <label className="block space-y-2">
              <span className="text-xs font-semibold text-[#5C4633]">Dönem</span>
              <select value={month} onChange={(e)=>{setMonth(e.target.value);setLimit(12);}}
                className="lbk-control h-[52px] w-full border border-[#A98B66]/35 bg-[#FEFBF5] px-3 text-sm text-[#392719] focus:border-[#B8975A] focus:outline-none">
                <option value="all">Tüm dönemler</option>
                {MONTHS.map((m)=><option key={m} value={m}>{new Intl.DateTimeFormat('tr-TR',{month:'long',year:'numeric'}).format(new Date(m+'-01T12:00:00'))}</option>)}
              </select>
            </label>
            <label className="block space-y-2">
              <span className="text-xs font-semibold text-[#5C4633]">Süre</span>
              <select value={duration} onChange={(e)=>{setDuration(e.target.value);setLimit(12);}}
                className="lbk-control h-[52px] w-full border border-[#A98B66]/35 bg-[#FEFBF5] px-3 text-sm text-[#392719] focus:border-[#B8975A] focus:outline-none">
                <option value="all">Tüm süreler</option>
                {DURATIONS.map((d)=><option key={d} value={d}>{d} gün</option>)}
              </select>
            </label>
            <label className="block space-y-2">
              <span className="text-xs font-semibold text-[#5C4633]">Kalkış</span>
              <select value={airport} onChange={(e)=>{setAirport(e.target.value);setLimit(12);}}
                className="lbk-control h-[52px] w-full border border-[#A98B66]/35 bg-[#FEFBF5] px-3 text-sm text-[#392719] focus:border-[#B8975A] focus:outline-none">
                <option value="all">Tüm havalimanları</option>
                {AIRPORTS.map((a)=><option key={a} value={a}>{a}</option>)}
              </select>
            </label>
            <label className="block space-y-2">
              <span className="text-xs font-semibold text-[#5C4633]">Havayolu</span>
              <select value={airline} onChange={(e)=>{setAirline(e.target.value);setLimit(12);}}
                className="lbk-control h-[52px] w-full border border-[#A98B66]/35 bg-[#FEFBF5] px-3 text-sm text-[#392719] focus:border-[#B8975A] focus:outline-none">
                <option value="all">Tümü</option>
                {CARRIERS.map((a)=><option key={a} value={a}>{a}</option>)}
              </select>
            </label>
          </div>
          <label className="mt-5 inline-flex cursor-pointer items-center gap-3">
            <input type="checkbox" checked={includePast} onChange={(e)=>{setIncludePast(e.target.checked);setLimit(12);}}
              className="h-4 w-4 accent-[#8D6333]"/>
            <span className="text-xs text-[#725B46]">Geçmiş dönem uçuşlarını da göster (arşiv)</span>
          </label>
        </div>

        <div className="mt-10 border-t border-[#8B704C]/30" aria-live="polite">
          {visible.length ? visible.map((item,index)=><JourneyRow key={item.id} item={item} index={index} today={today}/>) : (
            <div className="py-24 text-center">
              <CalendarDays className="mx-auto h-10 w-10 text-[#A78A65]" strokeWidth={1} />
              <h3 className="mt-6 font-editorial text-4xl text-[#392619]">Bu tercihlerle uçuş bulunamadı.</h3>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-[1.8] text-[#806951]">
                Başka bir dönem, süre veya kalkış noktası seçebilir; geçmiş dönemleri de listeleyebilirsiniz.
              </p>
              <button type="button" onClick={reset} className="mt-7 border-b border-[#8D6333] pb-2 text-sm font-semibold text-[#65401F]">
                Tüm filtreleri sıfırla
              </button>
            </div>
          )}
        </div>
        {filtered.length > visible.length && (
          <div className="mt-12 flex justify-center">
            <button type="button" onClick={()=>setLimit((prev)=>prev+12)}
              className="lbk-action">
              Daha Fazla Yolculuk <ArrowRight className="h-4 w-4"/>
            </button>
          </div>
        )}
        <div className="mt-20 grid gap-10 border-t border-[#8C6B49]/24 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-[.12em] text-[#875E31]">ÖZENLİ, ŞEFFAF VE GÜVENİLİR</p>
            <h2 className="mt-4 font-editorial text-[clamp(2.8rem,4.9vw,6rem)] leading-[1.04]">
              Her ayrıntı <span className="italic text-[#906639]">bir anlam taşır.</span>
            </h2>
            <p className="mt-5 max-w-[700px] text-base leading-[1.85] text-[#695443]">
              Uçuş listelerimiz, ziyarete dahil hizmetler ve dönemsel fiyat referansları ayrı tutulur.
              Kesin fiyat, otel ve kontenjan koşulları her program için yetkili danışman tarafından doğrulanır.
            </p>
          </div>
          <div className="flex items-end lg:col-span-4 lg:justify-end">
            <Link to="/on-rezervasyon" className="inline-flex items-center gap-4 border-b border-[#80552E] pb-3 text-sm font-semibold text-[#543820]">
              Ön Rezervasyon ve Bilgi <ArrowUpRight className="h-5 w-5"/>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
