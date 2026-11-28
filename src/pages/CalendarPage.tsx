import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, Plane, RotateCcw } from 'lucide-react';
import { SOURCE_FLIGHTS, localTodayIso } from '../data/lebbeykTourInventory';
import { PageMeta } from '../components/PageMeta';

const fmt = (date: string) => new Intl.DateTimeFormat('tr-TR',{day:'numeric',month:'long',year:'numeric'}).format(new Date(date+'T12:00:00'));
const monthFmt = (key:string) => new Intl.DateTimeFormat('tr-TR',{month:'long',year:'numeric'}).format(new Date(key+'-01T12:00:00'));
const months=[...new Set(SOURCE_FLIGHTS.map(x=>x.departureDate.slice(0,7)))].sort();

export function CalendarPage(){
  const [month,setMonth]=useState('all');
  const [includePast,setIncludePast]=useState(false);
  const [today]=useState(localTodayIso);
  const grouped=useMemo(()=>{
    const items=SOURCE_FLIGHTS.filter(f=>(includePast||f.departureDate>=today)&&(month==='all'||f.departureDate.startsWith(month))).sort((a,b)=>a.departureDate.localeCompare(b.departureDate));
    return months.map(key=>({key,items:items.filter(x=>x.departureDate.startsWith(key))})).filter(x=>x.items.length);
  },[month,includePast,today]);
  const total=grouped.reduce((n,g)=>n+g.items.length,0);
  return <section className="min-h-screen bg-[#F4ECDD] pb-28 pt-36 text-[#302116] lg:pt-44">
    <PageMeta title="Umre Takvimi — Lebbeyk Turizm" description="Lebbeyk kaynak uçuş envanterinden tarih ve süre bazlı umre planları. Tur atlası ve takvim aynı bilgileri kullanır."/>
    <div className="lbk-container">
      <p className="font-mono text-xs tracking-[.16em] text-[#987447]">LEBBEYK / UÇUŞ TAKVİMİ</p>
      <h1 className="mt-5 font-editorial text-[clamp(3.8rem,8vw,9rem)] leading-[.98]">Yolculuğunuzun <span className="italic text-[#957044]">zamanı.</span></h1>
      <p className="mt-6 max-w-3xl text-sm leading-[1.9] text-[#715C47]">Buradaki tarihler, tur atlasımızla aynı kaynak uçuş envanterinden gelir. Yıl, uçuş, fiyat ve kontenjan kayıtları teyit edilmeden kesin rezervasyon sayılmaz.</p>
      <div className="mt-12 flex flex-wrap items-end justify-between gap-5 border-y border-[#B8975A]/30 py-6">
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="calendar-month" className="text-xs font-semibold">Dönem</label>
          <select id="calendar-month" className="min-h-12 rounded-xl border border-[#AA8960]/40 bg-[#FFFBF4] px-4 text-sm" value={month} onChange={e=>setMonth(e.target.value)}>
            <option value="all">Tüm dönemler</option>
            {months.map(key=><option key={key} value={key}>{monthFmt(key)}</option>)}
          </select>
          <label className="flex items-center gap-2 text-xs text-[#69523A]"><input type="checkbox" checked={includePast} onChange={e=>setIncludePast(e.target.checked)} className="accent-[#987447]"/> Geçmiş tarihleri göster</label>
        </div>
        <span className="font-mono text-xs text-[#806548]">{total} ÖN UÇUŞ KAYDI</span>
      </div>
      {grouped.length===0&&<div className="py-20 text-center"><p className="font-editorial text-4xl">Bu dönemde uçuş planı bulunmuyor.</p><button type="button" onClick={()=>{setMonth('all');setIncludePast(false)}} className="mt-6 inline-flex items-center gap-2 border-b border-[#8D6333] pb-2 text-sm"><RotateCcw className="h-4 w-4"/> Filtreleri temizle</button></div>}
      {grouped.map(g=><section key={g.key} className="mt-14" aria-label={monthFmt(g.key)}>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#9B7951]/30 pb-6"><h2 className="font-editorial text-5xl">{monthFmt(g.key)}</h2><span className="font-mono text-xs text-[#8E6A3E]">{g.items.length} KAYIT</span></div>
        <div className="mt-6 grid gap-3 lg:grid-cols-2">
          {g.items.map(f=><article key={f.id} className="group grid gap-5 rounded-2xl border border-[#B69B74]/30 bg-[#FFFBF4] p-6 shadow-[0_16px_40px_rgba(57,40,19,.04)] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div><p className="font-mono text-[10px] tracking-wider text-[#9B7449]">{f.id} · {f.days} GÜN / {f.nights} GECE</p><h3 className="mt-2 font-editorial text-[clamp(2rem,3vw,3rem)]">{fmt(f.departureDate)}</h3><div className="mt-3 flex flex-wrap gap-4 text-xs text-[#6F5740]"><span className="inline-flex items-center gap-1"><Plane className="h-3.5 w-3.5"/>{f.departureRoute.replaceAll('-',' → ')}</span><span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5"/>{fmt(f.returnDate)}</span></div><p className="mt-2 text-[11px] text-[#977344]">{f.reviewFlags.length?'Kaynak bilgisi kontrol gerektiriyor':'Kaynak uçuş planı · Satış durumu teyit edilecek'}</p></div>
            <Link to={'/ucus-programlari/'+f.id} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#76502B] px-5 text-xs font-semibold text-white">Detayı Gör <ArrowUpRight className="h-4 w-4"/></Link>
          </article>)}
        </div>
      </section>)}
      <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-[#9B7951]/30 pt-7"><p className="text-xs text-[#715940]">Tur atlası ve takvim artık aynı uçuş kayıtlarına bağlıdır.</p><Link to="/umre-programlari" className="inline-flex items-center gap-2 border-b border-[#947044] pb-2 text-sm font-semibold">Tüm Turlara Git <ArrowUpRight className="h-4 w-4"/></Link></div>
    </div>
  </section>;
}
