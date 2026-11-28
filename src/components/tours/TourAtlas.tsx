import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CalendarDays, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { SOURCE_FLIGHTS, localTodayIso } from '../../data/lebbeykTourInventory';
import { BRAND_ASSETS } from '../../data/brandAssets';
import { TourCoverCard } from './TourCoverCard';
import { useComparison } from '../../context/ComparisonContext';

function getMonth(iso: string) { return iso.slice(0, 7); }
function norm(v: string) { return v.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
function sourceAirport(route: string) { return route.split('-')[0]; }
const MONTHS = [...new Set(SOURCE_FLIGHTS.map((x) => getMonth(x.departureDate)))];
const DURATIONS = [...new Set(SOURCE_FLIGHTS.map((x) => x.days))].sort((a,b)=>a-b);
const AIRPORTS = [...new Set(SOURCE_FLIGHTS.map((x) => sourceAirport(x.departureRoute)))];
const CARRIERS = [...new Set(SOURCE_FLIGHTS.map((x) => x.carrier).filter((x):x is string=>!!x))];

/**
 * Premium data-driven discovery. Independent from four older planning blueprint
 * concepts. The flight information is source-transcribed, not booking inventory.
 */
export function TourAtlas() {
  const { selectedSlugs } = useComparison();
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
      const haystack=norm([item.departureDate,item.returnDate,item.departureRoute,item.returnRoute,item.days+' gün',item.carrier || '',item.departureDate].join(' '));
      if(!haystack.includes(norm(query.trim())))return false;
    }
    return true;
  }),[query,month,duration,airport,airline,includePast,today]);
  const visible=filtered.slice(0,limit);

  return (
    <section className="lbk-sand-field relative isolate overflow-hidden bg-[#F6F0E5] text-[#2D1E15]" aria-labelledby="lbk-tour-heading">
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

        <div className="lbk-glass lbk-glass--ivory relative px-5 py-6 sm:px-7 lg:px-10 lg:py-9">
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

        {selectedSlugs.length>0&&<div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#B8975A]/40 bg-[#EAE0CD] px-6 py-4">
          <p className="text-sm text-[#60442B]"><strong>{selectedSlugs.length}/3 tur</strong> karşılaştırmak için seçildi.</p>
          <Link to="/program-karsilastir" className="inline-flex items-center gap-2 rounded-xl bg-[#7F5D35] px-5 py-3 text-xs font-semibold text-white">Turları Karşılaştır <ArrowUpRight className="h-4 w-4"/></Link>
        </div>}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4" aria-live="polite">
          {visible.length ? visible.map((item,index)=><TourCoverCard key={item.id} item={item} index={index} today={today}/>) : (
            <div className="py-24 text-center sm:col-span-2 xl:col-span-4">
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
