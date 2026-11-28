import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin, Plane, Printer, Search } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { getPrivacyChoice, openPrivacyPreferences } from '../components/privacy/PrivacyPreferences';
import { GUIDE_ARTICLES } from '../data/editorialContent';
import { SACRED_PLACES } from '../data/sacredPlaces';
import { SOURCE_FLIGHTS, localTodayIso } from '../data/lebbeykTourInventory';

const groups = [
 { title:'Belgeler ve planlama', items:['Pasaport geçerliliğini ve gerekli belgeleri acenteyle kontrol ettim','Vize koşullarını ve gerekli başvuruları teyit ettim','Uçuş, transfer ve otel detaylarını yazılı olarak kontrol ettim'] },
 { title:'Sağlık ve kişisel ihtiyaçlar', items:['Sürekli kullandığım ilaçlar ve reçeteler için hazırlık yaptım','Gerekiyorsa seyahat sağlığı konusunda hekimime danıştım','Rahat yürüyüş ayakkabısı ve kişisel bakım ürünlerini hazırladım'] },
 { title:'Valiz ve ibadet hazırlığı', items:['İhram ve uygun kıyafetleri hazırladım','Tavaf, sa’y ve umre adımlarını rehberden okudum','Telefon, şarj ekipmanı ve önemli iletişim bilgilerini kaydettim'] },
 { title:'Hareket günü', items:['Buluşma yeri ve saatini acenteyle teyit ettim','Kimlik, pasaport ve gerekli seyahat evraklarını el bagajıma aldım','Yakınlarımı seyahat planım hakkında bilgilendirdim'] },
];
const allTasks=groups.flatMap(x=>x.items);
const steps=[
 {title:'İhram ve niyet',note:'Mikat öncesi hazırlık ve ihram yasaklarını görevli rehberinizle öğrenin.',term:'ihram'},
 {title:'Tavaf',note:'Kâbe etrafında yapılan tavafın uygulamasını, kalabalıkta nezaketi ve güvenliği öğrenin.',term:'tavaf'},
 {title:'Sa’y',note:'Safa ve Merve arasında yapılan sa’y ibadetinin sırasını ve anlamını inceleyin.',term:'sa'},
 {title:'Tıraş veya saç kısaltma',note:'Umrenin tamamlanışındaki bu aşamanın kişisel durumunuza uygun hükmünü rehberinize sorun.',term:'umre'},
 {title:'Medine ziyaret adabı',note:'Mescid-i Nebevî ve Ravza ziyaretinde sakinlik, sıra ve güncel kurallara riayet edin.',term:'medine'},
];
const resources=[
 {id:'valiz',title:'Valiz Kontrol Listesi',desc:'Belgeler, kişisel bakım, günlük ihtiyaçlar ve ibadet hazırlığı.',items:groups.flatMap(g=>g.items)},
 {id:'ucus',title:'Uçuş Günü Kartı',desc:'Buluşma, evrak, transfer ve iletişim için hatırlatma.',items:['Kesin uçuş saati ve terminali teyit edin','Buluşma noktası ve sorumlu görevli bilgisini kaydedin','Pasaport ve seyahat belgelerini el bagajında tutun','Acil iletişim numaralarını ayrı bir yerde saklayın']},
 {id:'ibadet',title:'Umre İbadet Adımları',desc:'Rehber eşliğinde uygulayacağınız temel aşamaların kısa özeti.',items:steps.map(s=>s.title+': '+s.note)},
 {id:'ravza',title:'Medine ve Ravza Hazırlık Notları',desc:'Randevu ve giriş süreçlerini resmî güncel kaynaklardan teyit etmeye yönelik kontrol listesi.',items:['Güncel Ravza ziyaret uygulamasını resmî kaynaklardan kontrol edin','Gerekli randevu ve izin koşullarını teyit edin','Giriş kapısı ve zaman bilgisini rehberinizden öğrenin','Grup buluşma noktasını önceden belirleyin']},
];
const KEY='lebbeyk-journey-companion-v1';
type Saved={tasks:string[];flightId:string;favorites:string[];ravza:string;ravzaNotes:string};
const initial:Saved={tasks:[],flightId:'',favorites:[],ravza:'',ravzaNotes:''};
const tabs=[['hazirlik','Hazırlık'],['ibadet','İbadet Rehberi'],['kutuphane','Yazdırılabilir Listeler'],['atlas','Mekân Atlası'],['plan','Yolculuğum']] as const;
type Tab=typeof tabs[number][0];
const pretty=(iso:string)=>new Intl.DateTimeFormat('tr-TR',{day:'numeric',month:'long',year:'numeric'}).format(new Date(iso+'T12:00:00'));
export function JourneyCompanionPage(){
 const location=useLocation();
 const [tab,setTab]=useState<Tab>(()=>{const p=new URLSearchParams(window.location.search).get('bolum');return tabs.some(t=>t[0]===p)?p as Tab:'hazirlik';});
 useEffect(()=>{const v=new URLSearchParams(location.search).get('bolum');if(tabs.some(t=>t[0]===v))setTab(v as Tab);},[location.search]);
 const [saved,setSaved]=useState<Saved>(initial);
 const [ready,setReady]=useState(false);
 const [storageAllowed,setStorageAllowed]=useState(false);
 const [query,setQuery]=useState('');
 const [city,setCity]=useState<'all'|'Mekke'|'Medine'>('all');
 const [resource,setResource]=useState(resources[0].id);
 const [selectedPlace,setSelectedPlace]=useState(SACRED_PLACES[0]?.slug||'');
 useEffect(()=>{
   const hydrate=()=>{
     const permitted=getPrivacyChoice()?.functionalStorage===true;
     setStorageAllowed(permitted);
     if(!permitted){setSaved(initial);try{localStorage.removeItem(KEY);}catch{/* Storage unavailable */}return;}
     try{const raw=localStorage.getItem(KEY);if(raw){const v=JSON.parse(raw) as Partial<Saved>;setSaved({tasks:Array.isArray(v.tasks)?v.tasks:[],flightId:typeof v.flightId==='string'?v.flightId:'',favorites:Array.isArray(v.favorites)?v.favorites:[],ravza:typeof v.ravza==='string'?v.ravza:'',ravzaNotes:typeof v.ravzaNotes==='string' ? v.ravzaNotes:''});}}catch{/* Storage unavailable */}
   };
   hydrate();setReady(true);
   window.addEventListener('lebbeyk:privacy-changed',hydrate);
   return()=>window.removeEventListener('lebbeyk:privacy-changed',hydrate);
 },[]);
 useEffect(()=>{if(!ready||!storageAllowed)return;try{localStorage.setItem(KEY,JSON.stringify(saved));}catch{/* Keep temporary session state */}},[ready,storageAllowed,saved]);
 const update=(value:Partial<Saved>)=>setSaved(p=>({...p,...value}));
 const choose=(value:Tab)=>{setTab(value);window.history.replaceState(null,'',window.location.pathname+'?bolum='+value);};
 const toggle=(task:string)=>update({tasks:saved.tasks.includes(task)?saved.tasks.filter(t=>t!==task):[...saved.tasks,task]});
 const toggleFav=(slug:string)=>update({favorites:saved.favorites.includes(slug)?saved.favorites.filter(s=>s!==slug):[...saved.favorites,slug]});
 const percent=Math.round(saved.tasks.filter(t=>allTasks.includes(t)).length/allTasks.length*100);
 const flight=SOURCE_FLIGHTS.find(f=>f.id===saved.flightId);
 const future=SOURCE_FLIGHTS.filter(f=>f.departureDate>=localTodayIso());
 const remaining=flight?Math.ceil((new Date(flight.departureDate+'T12:00:00').getTime()-Date.now())/86400000):null;
 const places=useMemo(()=>SACRED_PLACES.filter(p=>(city==='all'||p.city===city)&&[p.name,p.shortDescription,p.category].join(' ').toLocaleLowerCase('tr-TR').includes(query.toLocaleLowerCase('tr-TR'))),[query,city]);
 const current=SACRED_PLACES.find(p=>p.slug===selectedPlace);
 const printable=resources.find(r=>r.id===resource)||resources[0];
 return <div className="min-h-screen bg-[#F6F0E5] text-[#342719]">
   <PageMeta title="Lebbeyk Yolculuk Merkezi — Umre Hazırlık ve Rehber" description="Hazırlık listesi, umre ibadet rehberi, yazdırılabilir yolculuk kaynakları, kutsal mekân atlası ve kişisel uçuş planı."/>
   <section className="lbk-sand-field border-b border-[#A88C65]/25 bg-[#EDE0CE] pb-14 pt-28 lg:pb-20 lg:pt-36">
    <div className="lbk-container">
      <p className="micro-kicker text-[#855D31]">LEBBEYK / KİŞİSEL DİJİTAL REHBER</p>
      <h1 className="mt-5 max-w-[1050px] font-editorial text-[clamp(3.7rem,7vw,8rem)] leading-[.98]">Yolculuğunuzun <em className="text-[#987347]">yanı başında.</em></h1>
      <p className="mt-7 max-w-[750px] text-base leading-[1.85] text-[#65513E]">Umre öncesi hazırlık, ibadet adımları, kutsal mekân bilgileri ve seçtiğiniz yolculuk tek bir yerde. Hazırlıklarınızı bu oturumda kullanabilirsiniz. Kalıcı kaydetmek için isteğe bağlı cihaz depolamasını açabilirsiniz.</p>
      <button type="button" onClick={openPrivacyPreferences} className="mt-5 inline-flex items-center gap-2 border-b border-[#967447] pb-1 text-xs font-semibold text-[#815D34]">{storageAllowed?'Cihazda kaydetme açık — tercihi düzenle':'Cihazda kaydetmeyi isteğe bağlı etkinleştir'} <ArrowUpRight className="h-3.5 w-3.5"/></button>
      <div className="lbk-glass lbk-glass--champagne mt-8 inline-flex flex-wrap items-center gap-5 px-5 py-4"><div className="h-2 w-52 overflow-hidden rounded-full bg-[#CCB99D]"><div className="h-full rounded-full bg-[#A07840] transition-all" style={{width:percent+'%'}}/></div><span className="font-mono text-xs text-[#795735]">HAZIRLIK %{percent}</span></div>
    </div>
   </section>
   <div className="lbk-container py-10 lg:py-16">
    <nav aria-label="Yolculuk merkezi bölümleri" className="mb-12 flex flex-wrap gap-2 border-b border-[#9B7853]/25 pb-6">
      {tabs.map(([value,label])=><button key={value} type="button" onClick={()=>choose(value)} aria-current={tab===value?'page':undefined} className={'lbk-glass--compact rounded-xl border px-4 py-3 text-xs font-semibold transition-colors '+(tab===value?'border-[#8E6A3E] bg-[#5B422B] text-[#FFF8E9]':'border-[#A98B66]/30 bg-[#FFFCF6] text-[#684B32] hover:border-[#8E6A3E]')}>{label}</button>)}
    </nav>
    {tab==='hazirlik'&&<section aria-labelledby="preptitle">
      <h2 id="preptitle" className="font-editorial text-5xl">Hazırlık merkezi</h2>
      <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[#6D5845]">Bu liste genel bir hatırlatmadır; güncel pasaport, vize, sağlık ve uçuş koşulları için acentenizden ve ilgili resmî mercilerden teyit alın.</p>
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
      {groups.map(g=><article key={g.title} className="lbk-glass lbk-glass--ivory p-6 sm:p-8"><h3 className="font-editorial text-3xl">{g.title}</h3><div className="mt-5 space-y-4">{g.items.map(t=><label key={t} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed"><input type="checkbox" checked={saved.tasks.includes(t)} onChange={()=>toggle(t)} className="mt-1 h-4 w-4 accent-[#956A35]"/><span className={saved.tasks.includes(t)?'text-[#8B7B69] line-through':'text-[#513F31]'}>{t}</span></label>)}</div></article>)}
      </div>
      <button type="button" className="mt-8 border-b border-[#856236] pb-2 text-sm text-[#684C2C]" onClick={()=>update({tasks:[]})}>Hazırlık işaretlerini sıfırla</button>
    </section>}
    {tab==='ibadet'&&<section>
      <h2 className="font-editorial text-5xl">Adım adım umre rehberi</h2><p className="mt-4 max-w-3xl text-sm leading-[1.85] text-[#6D5845]">Bu içerik genel öğrenme amaçlıdır; uygulama ayrıntıları ve fıkhî farklılıklar için görevli din rehberinizin açıklamalarını esas alın.</p>
      <div className="mt-9 grid gap-5 md:grid-cols-2">{steps.map((step,i)=><article key={step.title} className="lbk-glass lbk-glass--ivory p-7"><span className="font-mono text-xs text-[#947247]">AŞAMA 0{i+1}</span><h3 className="mt-3 font-editorial text-3xl">{step.title}</h3><p className="mt-4 text-sm leading-[1.85] text-[#66513E]">{step.note}</p><Link className="mt-6 inline-flex items-center gap-2 border-b border-[#9A7648] pb-1 text-sm font-semibold text-[#76542D]" to="/umre-rehberi">Rehber yazılarını incele <ArrowRight className="h-4 w-4"/></Link></article>)}</div>
      <h3 className="mt-14 font-editorial text-3xl">Rehber arşivimizden</h3><div className="mt-6 grid gap-4 md:grid-cols-3">{GUIDE_ARTICLES.slice(0,6).map(a=><Link key={a.slug} to={'/umre-rehberi/'+a.slug} className="rounded-2xl border border-[#9A7648]/20 bg-white/70 p-5 text-sm font-medium text-[#62472E] hover:border-[#947247]">{a.title} <ArrowUpRight className="ml-2 inline h-4 w-4"/></Link>)}</div>
    </section>}
    {tab==='kutuphane'&&<section>
      <div className="rounded-[26px] border border-[#B8975A]/40 bg-[#F9F1E5] p-7 sm:p-9">
        <p className="font-mono text-[10px] tracking-[.15em] text-[#927047]">LEBBEYK / RESMÎ MARKA YAYINLARI</p>
        <h2 className="mt-3 font-editorial text-4xl">Orijinal PDF arşivimiz.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-[1.8] text-[#69513A]">2026–2027 Umre Bilgilendirme Sunumu ve özgün ziyaret fotoğraf arşivimizi Umre Rehberi'nde tek bir merkezden görüntüleyip indirebilirsiniz.</p>
        <div className="mt-6 flex flex-wrap gap-5">
          <Link to="/umre-rehberi#lebbeyk-pdf-arsivi" className="inline-flex items-center gap-2 rounded-xl bg-[#805B33] px-5 py-3 text-xs font-semibold text-white">PDF Arşivine Git <ArrowUpRight className="h-4 w-4"/></Link>
          <Link to="/yolculuk-galerisi" className="inline-flex items-center gap-2 border-b border-[#936B3F] pb-2 text-xs font-semibold text-[#76502D]">Journey Gallery <ArrowUpRight className="h-4 w-4"/></Link>
        </div>
      </div>
      <h2 className="mt-12 font-editorial text-5xl">Yazdırılabilir yolculuk listeleri</h2><p className="mt-4 max-w-3xl text-sm leading-[1.85] text-[#6D5845]">Bir rehber seçin ve “PDF olarak kaydet” düğmesine basın. Tarayıcının yazdırma penceresinde PDF olarak kaydet seçeneğini kullanın. Bu belgeler güncel resmî seyahat şartlarının yerine geçmez.</p>
      <div className="mt-9 grid gap-7 lg:grid-cols-[.85fr_1.15fr]">
       <div className="space-y-3">{resources.map(r=><button key={r.id} type="button" aria-pressed={resource===r.id} onClick={()=>setResource(r.id)} className={'w-full rounded-2xl border p-5 text-left '+(resource===r.id?'border-[#8A663C] bg-[#EDE0CE]':'border-[#A98B66]/30 bg-white/70')}><span className="block text-lg font-semibold">{r.title}</span><span className="mt-1 block text-xs leading-relaxed text-[#73604B]">{r.desc}</span></button>)}</div>
       <article className="lbk-print-sheet lbk-glass lbk-glass--ivory p-7 sm:p-10">
        <p className="font-mono text-[11px] tracking-[.16em] text-[#9A7543]">LEBBEYK TURİZM / YOLCULUK NOTLARI</p>
        <h3 className="mt-4 font-editorial text-4xl">{printable.title}</h3>
        <p className="mt-3 text-sm text-[#715944]">{printable.desc}</p>
        <ul className="mt-7 space-y-4">{printable.items.map((x,i)=><li key={i} className="flex gap-3 border-b border-[#9A7648]/15 pb-3 text-sm leading-[1.7]"><span className="text-[#A6804D]">□</span>{x}</li>)}</ul>
        <p className="mt-8 text-xs leading-relaxed text-[#806E5B]">Bilgiler genel hazırlık amaçlıdır. Güncel şartları acenteniz ve resmî kurumlarla teyit edin.</p>
       </article>
      </div>
      <button type="button" onClick={()=>window.print()} className="lbk-action mt-8"><Printer className="h-4 w-4"/> PDF olarak kaydet / Yazdır</button>
    </section>}
    {tab==='atlas'&&<section>
      <h2 className="font-editorial text-5xl">Kutsal mekânlar atlası</h2><p className="mt-4 max-w-3xl text-sm leading-[1.85] text-[#6D5845]">Mekke ve Medine mekânlarını keşfedin, açıklamaları inceleyin ve yolculuk panelinize kaydedin. Tarihî bilgilerle rivayet notlarını birbirinden ayırıyoruz.</p>
      <div className="mt-8 flex flex-wrap gap-3"><label className="flex min-w-[240px] flex-1 items-center gap-2 rounded-xl border border-[#AC8C62]/35 bg-white/75 px-4"><Search className="h-4 w-4 text-[#906B40]"/><input className="w-full bg-transparent py-3 text-sm outline-none" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Mekân ara"/></label>{(['all','Mekke','Medine'] as const).map(x=><button key={x} type="button" onClick={()=>setCity(x)} className={'rounded-xl px-4 py-3 text-sm '+(city===x?'bg-[#5B422B] text-white':'bg-[#E9DDCB]')}>{x==='all'?'Tümü':x}</button>)}</div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
       <div className="max-h-[590px] space-y-2 overflow-y-auto pr-2">{places.map(p=><button key={p.slug} type="button" onClick={()=>setSelectedPlace(p.slug)} className={'w-full rounded-xl border p-4 text-left text-sm '+(selectedPlace===p.slug?'border-[#8A663C] bg-[#E9DDCB]':'border-[#A98B66]/20 bg-white/65')}><span className="block text-xs text-[#8B6A46]">{p.city} · {p.category}</span><span className="mt-1 block font-semibold">{p.name}</span></button>)}</div>
       {current?<article className="lbk-glass lbk-glass--ivory p-7 sm:p-9"><p className="text-xs uppercase tracking-wider text-[#99744B]">{current.city} / {current.category}</p><h3 className="mt-4 font-editorial text-4xl">{current.name}</h3><p className="mt-5 text-sm leading-[1.85] text-[#65513E]">{current.shortDescription}</p><h4 className="mt-7 text-sm font-bold">Tarihî bağlam</h4><p className="mt-2 text-sm leading-[1.8] text-[#65513E]">{current.verifiedHistory}</p><h4 className="mt-7 text-sm font-bold">Rivayet ve atıf notu</h4><p className="mt-2 text-sm leading-[1.8] text-[#65513E]">{current.traditionAndAttributionNote}</p><div className="mt-7 flex flex-wrap gap-3"><button type="button" onClick={()=>toggleFav(current.slug)} className="lbk-action">{saved.favorites.includes(current.slug)?'Kaydedildi ✓':'Yolculuğuma kaydet'}</button><Link className="rounded-xl border border-[#9C7D54]/35 px-5 py-3 text-xs" to={'/ziyaret-noktalari/'+current.slug}>Detayını aç <ArrowUpRight className="inline h-4 w-4"/></Link><Link className="rounded-xl border border-[#9C7D54]/35 px-5 py-3 text-xs" to="/mekke-medine">3D keşif <ArrowUpRight className="inline h-4 w-4"/></Link></div></article>:<div className="rounded-2xl bg-[#E9DDCB] p-8">Mekân seçin.</div>}
      </div>
    </section>}
    {tab==='plan'&&<section>
      <h2 className="font-editorial text-5xl">Kişisel yolculuk panelim</h2><p className="mt-4 max-w-3xl text-sm leading-[1.85] text-[#6D5845]">Tur tercihinizi ve ziyaret notlarınızı bu cihazda saklayın. Bu ekran canlı rezervasyon, gerçek zamanlı uçuş takibi veya Ravza randevu sistemi değildir.</p>
      <div className="mt-9 grid gap-6 lg:grid-cols-2">
       <article className="lbk-card lbk-light-card p-7"><Plane className="h-6 w-6 text-[#906B40]"/><h3 className="mt-3 font-editorial text-3xl">Uçuş planım</h3><label htmlFor="my-flight" className="mt-5 block text-xs text-[#705742]">Kaynak uçuş listesinden tur seçin</label><select id="my-flight" value={saved.flightId} onChange={e=>update({flightId:e.target.value})} className="mt-2 w-full rounded-xl border border-[#A98B66]/40 bg-[#FFFCF6] p-3 text-sm"><option value="">Tur seçilmedi</option>{future.map(f=><option key={f.id} value={f.id}>{pretty(f.departureDate)} · {f.days} gün · {f.departureRoute}</option>)}</select>{flight&&<div className="mt-6 space-y-2 text-sm"><p><strong>Gidiş:</strong> {pretty(flight.departureDate)} · {flight.departureTime||'Saat teyit edilecek'}</p><p><strong>Dönüş:</strong> {pretty(flight.returnDate)} · {flight.returnTime||'Saat teyit edilecek'}</p><p><strong>Rota:</strong> {flight.departureRoute.replaceAll('-',' → ')}</p>{remaining!==null&&remaining>=0&&<p className="font-editorial text-3xl text-[#926B3C]">{remaining} gün kaldı</p>}<Link to={'/ucus-programlari/'+flight.id} className="inline-flex items-center gap-2 text-[#7A542B]">Uçuş detayına git <ArrowRight className="h-4 w-4"/></Link></div>}</article>
       <article className="lbk-card lbk-light-card p-7"><MapPin className="h-6 w-6 text-[#906B40]"/><h3 className="mt-3 font-editorial text-3xl">Ravza ziyaret notlarım</h3><p className="mt-3 text-xs leading-[1.8] text-[#78624D]">Ravza randevuları ve koşulları değişebilir. Bu alan yalnızca kişisel not içindir; randevu oluşturmaz veya doğrulamaz.</p><label htmlFor="ravza-date" className="mt-5 block text-xs">Teyit ettiğim tarih (isteğe bağlı)</label><input id="ravza-date" type="date" value={saved.ravza} onChange={e=>update({ravza:e.target.value})} className="mt-2 w-full rounded-xl border border-[#A98B66]/40 bg-[#FFFCF6] p-3"/><label htmlFor="ravza-notes" className="mt-4 block text-xs">Kapı, buluşma ve rehber notları</label><textarea id="ravza-notes" rows={4} value={saved.ravzaNotes} onChange={e=>update({ravzaNotes:e.target.value})} className="mt-2 w-full rounded-xl border border-[#A98B66]/40 bg-[#FFFCF6] p-3 text-sm" placeholder="Resmî teyitten sonra kişisel notunuzu girin"/><Link to="/umre-rehberi" className="mt-3 inline-flex items-center gap-2 text-xs text-[#775631]">Rehber içerikleri <ArrowUpRight className="h-4 w-4"/></Link></article>
       <article className="lbk-card lbk-light-card p-7 lg:col-span-2"><h3 className="font-editorial text-3xl">Kaydettiğim mekânlar</h3>{saved.favorites.length?<div className="mt-5 flex flex-wrap gap-3">{SACRED_PLACES.filter(p=>saved.favorites.includes(p.slug)).map(p=><Link key={p.slug} className="rounded-xl border border-[#A98B66]/35 px-4 py-3 text-sm text-[#76522E]" to={'/ziyaret-noktalari/'+p.slug}>{p.name}</Link>)}</div>:<p className="mt-4 text-sm text-[#735D49]">Henüz mekân kaydetmediniz. Atlas bölümünden ekleyebilirsiniz.</p>}<button type="button" onClick={()=>choose('atlas')} className="mt-5 text-sm font-semibold text-[#805D36]">Atlası aç <ArrowRight className="inline h-4 w-4"/></button></article>
      </div>
    </section>}
   </div>
 </div>;
}
