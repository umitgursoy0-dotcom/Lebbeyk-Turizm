import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, GitCompareArrows, Plus, X } from 'lucide-react';
import { SOURCE_FLIGHTS, localTodayIso } from '../data/lebbeykTourInventory';
import { useComparison } from '../context/ComparisonContext';
import { PageMeta } from '../components/PageMeta';
const fmt=(date:string)=>new Intl.DateTimeFormat('tr-TR',{day:'numeric',month:'long',year:'numeric'}).format(new Date(date+'T12:00:00'));

export function CompareProgramsPage(){
  const {selectedSlugs,toggleSlug,clearComparison}=useComparison();
  const today=localTodayIso();
  const selected=SOURCE_FLIGHTS.filter(f=>selectedSlugs.includes(f.id));
  const available=SOURCE_FLIGHTS.filter(f=>f.departureDate>=today&&!selectedSlugs.includes(f.id)).sort((a,b)=>a.departureDate.localeCompare(b.departureDate));
  const compare=(label:string,render:(f:typeof SOURCE_FLIGHTS[number])=>string)=>(
    <tr className="border-t border-[#D7C5A5]/15">
      <th scope="row" className="w-44 min-w-44 p-4 text-left text-xs font-medium text-[#E2C798] sm:p-6">{label}</th>
      {selected.map(f=><td key={f.id} className="min-w-[215px] border-l border-[#D7C5A5]/15 p-4 text-sm leading-[1.8] text-[#F4EBDC] sm:p-6">{render(f)}</td>)}
    </tr>
  );
  return <section className="min-h-screen bg-[#140F0B] pb-28 pt-36 text-[#F6EBDD] lg:pt-44">
    <PageMeta title="Umre Turlarını Karşılaştır — Lebbeyk Turizm" description="Gerçek kaynaklı uçuş planlarını kalkış, dönüş, süre ve havayolu özelliklerine göre karşılaştırın."/>
    <div className="lbk-container">
      <p className="font-mono text-[11px] tracking-[.15em] text-[#D5B57F]">LEBBEYK / UÇUŞ PLANI KARŞILAŞTIRMA</p>
      <h1 className="mt-6 max-w-5xl font-editorial text-[clamp(3.8rem,7vw,8rem)] leading-[1]">Kararınız <span className="italic text-[#D8B780]">netleşsin.</span></h1>
      <p className="mt-6 max-w-3xl text-sm leading-[1.9] text-[#D8C6AE]">En fazla üç uçuş planını kaynak verileriyle yan yana inceleyin. Gece dağılımı, kesin otel, fiyat ve kontenjan doğrulanmadığı sürece karşılaştırma tablosunda tahmin olarak gösterilmez.</p>
      <div className="mt-10 border-y border-[#C5A271]/24 py-7">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <p className="inline-flex items-center gap-2 text-sm font-semibold"><GitCompareArrows className="h-5 w-5 text-[#D7B581]"/> Seçili turlar: {selected.length}/3</p>
          {selected.length>0&&<button type="button" onClick={clearComparison} className="text-xs text-[#D7B581] underline underline-offset-4">Seçimleri temizle</button>}
        </div>
        {selected.length<3&&<div className="mt-6 flex flex-wrap gap-2">
          {available.slice(0,20).map(f=><button type="button" key={f.id} onClick={()=>toggleSlug(f.id)} className="inline-flex items-center gap-2 rounded-xl border border-[#B8975A]/35 px-3 py-2.5 text-xs text-[#F0E4D1] transition-colors hover:border-[#D7B581]"><Plus className="h-3.5 w-3.5 text-[#D7B581]"/>{fmt(f.departureDate)} · {f.days} gün</button>)}
        </div>}
        <p className="mt-5 text-xs text-[#C6AF91]">Daha fazla turu karşılaştırmak için <Link to="/umre-programlari" className="underline underline-offset-4 text-[#E7C78C]">Tur Atlası</Link> üzerindeki karşılaştır butonlarını kullanın.</p>
      </div>
      {selected.length===0?<div className="py-20 text-center"><GitCompareArrows className="mx-auto h-12 w-12 text-[#B8975A]"/><h2 className="mt-6 font-editorial text-4xl">Karşılaştırma listeniz boş.</h2><p className="mt-4 text-sm text-[#C9B89E]">Yukarıdaki tarihleri seçebilir ya da Tur Atlası’ndan program ekleyebilirsiniz.</p><Link to="/umre-programlari" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#C9A36D] px-6 py-3 text-sm font-semibold text-[#23170F]">Turlara Git <ArrowRight className="h-4 w-4"/></Link></div>:
        <div className="mt-10 overflow-x-auto rounded-2xl border border-[#D7C5A5]/16">
          <table className="w-full min-w-[620px] border-collapse">
            <thead><tr className="bg-[#281C13]"><th className="p-5 text-left font-mono text-[10px] tracking-wider text-[#D7B581]">KRİTER</th>{selected.map(f=><th key={f.id} className="border-l border-[#D7C5A5]/15 p-5 text-left align-top"><div className="flex items-start justify-between gap-3"><div><span className="font-mono text-[10px] text-[#D7B581]">{f.id}</span><Link to={'/ucus-programlari/'+f.id} className="mt-2 block font-editorial text-2xl font-medium">{fmt(f.departureDate)}</Link></div><button type="button" aria-label={fmt(f.departureDate)+' programını karşılaştırmadan çıkar'} onClick={()=>toggleSlug(f.id)}><X className="h-4 w-4 text-[#D7B581]"/></button></div></th>)}</tr></thead>
            <tbody className="bg-[#18120E]">
              {compare('Süre',f=>f.days+' gün · '+f.nights+' gece')}
              {compare('Gidiş',f=>fmt(f.departureDate)+' · '+f.departureRoute.replaceAll('-',' → ')+(f.departureTime?' · '+f.departureTime:''))}
              {compare('Dönüş',f=>fmt(f.returnDate)+' · '+f.returnRoute.replaceAll('-',' → ')+(f.returnTime?' · '+f.returnTime:''))}
              {compare('Havayolu',f=>f.carrier||'Teyit edilecek')}
              {compare('Fiyat / Otel',()=> 'Sefer bazlı teyit gerekli')}
              {compare('Durum',f=>f.reviewFlags.length?'Kaynak verisi inceleme bekliyor':'Ön uçuş planı; satış koşulları teyit edilecek')}
              <tr className="border-t border-[#D7C5A5]/15"><th className="p-5 text-left text-xs text-[#D7B581]">İncele</th>{selected.map(f=><td key={f.id} className="border-l border-[#D7C5A5]/15 p-5"><Link to={'/ucus-programlari/'+f.id} className="inline-flex items-center gap-2 rounded-xl bg-[#D7B581] px-4 py-3 text-xs font-semibold text-[#23170F]">Tur Detayı <ArrowUpRight className="h-4 w-4"/></Link></td>)}</tr>
            </tbody>
          </table>
        </div>}
    </div>
  </section>;
}
