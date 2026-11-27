import { CalendarDays, MapPin, Plane, ArrowRight, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
type Props = {
  departureDate: string;
  returnDate: string;
  departureRoute: string;
  returnRoute: string;
  nights: number;
  days: number;
  airline: string | null;
};
const fmt=(v:string)=>new Intl.DateTimeFormat('tr-TR',{day:'numeric',month:'short',year:'numeric'}).format(new Date(v+'T12:00:00'));
export function JourneyTimeline({departureDate,returnDate,departureRoute,returnRoute,nights,days,airline}:Props){
  const stages=[
    {number:'01',name:'Yola Çıkış',eyebrow:'KALKIŞ',value:fmt(departureDate),detail:departureRoute.replaceAll('-',' → '),Icon:Plane},
    {number:'02',name:'Kutsal Şehirler',eyebrow:'MEKKE & MEDİNE',value:nights+' gece · '+days+' gün',detail:'Şehirler arası sıra ve gece dağılımı teyit bekliyor',Icon:MapPin},
    {number:'03',name:'Dönüş Yolculuğu',eyebrow:'DÖNÜŞ',value:fmt(returnDate),detail:returnRoute.replaceAll('-',' → '),Icon:CalendarDays},
  ];
  return <section id="tur-zaman-cizelgesi" aria-labelledby="journey-timeline-title" className="lbk-sand-field relative overflow-hidden bg-[#EAE0D0] py-20 text-[#342519] lg:py-28">
    <div className="lbk-container">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-mono text-xs tracking-[.16em] text-[#946B3C]">LEBBEYK / YOLCULUK ZAMAN ÇİZELGESİ</p>
          <h2 id="journey-timeline-title" className="mt-5 font-editorial text-[clamp(3rem,5.7vw,7rem)] leading-[1.02]">Bir niyetin <span className="italic text-[#986D3E]">üç durağı.</span></h2>
        </div>
        <p className="text-sm leading-[1.8] text-[#735B43] lg:col-span-4">Kaynak uçuş planındaki tarih ve rotalara dayanan özet. Mekke ve Medine'de gece dağılımı, transfer şekli ve kesin ziyaret sırası bu kayıt için henüz teyit edilmemiştir.</p>
      </div>
      <div className="relative mt-12 grid gap-5 lg:grid-cols-3 lg:gap-0">
        <div className="pointer-events-none absolute left-[10%] right-[10%] top-[38px] hidden h-px bg-gradient-to-r from-[#9D7644] via-[#D6B47A] to-[#9D7644] lg:block" aria-hidden="true"/>
        {stages.map(stage=><article key={stage.number} data-motion-reveal className="relative flex flex-col rounded-2xl border border-[#BEA783]/40 bg-[#FAF5EB]/78 p-6 lg:mx-2 lg:mt-5 lg:min-h-[305px] lg:p-8">
          <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#AE8B5E]/45 bg-[#F2E4CE] shadow-[0_0_0_7px_#EFE4D3]"><stage.Icon className="h-6 w-6 text-[#926A3A]" strokeWidth={1.4}/></div>
          <span className="font-mono text-[10px] tracking-[.16em] text-[#936C3D]">{stage.number} / {stage.eyebrow}</span>
          <h3 className="mt-4 font-editorial text-[clamp(2rem,2.9vw,3.4rem)] leading-[1.1]">{stage.name}</h3>
          <p className="mt-4 text-base font-semibold text-[#62472B]">{stage.value}</p>
          <p className="mt-2 text-xs leading-[1.8] text-[#7C6149]">{stage.detail}</p>
        </article>)}
      </div>
      <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-[#9B784E]/20 pt-6">
        <span className="inline-flex items-center gap-2 text-xs text-[#80613F]"><Clock3 className="h-4 w-4"/> Havayolu: {airline || 'Henüz teyit edilmedi'}</span>
        <Link to="/yolculuk-merkezi" className="inline-flex items-center gap-2 text-sm font-semibold text-[#735028]">Yolculuk hazırlık rehberi <ArrowRight className="h-4 w-4"/></Link>
      </div>
    </div>
  </section>;
}
