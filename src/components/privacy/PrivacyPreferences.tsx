import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, X, SlidersHorizontal } from 'lucide-react';
const KEY='lebbeyk-privacy-settings-v1';
type PrivacyChoice={functionalStorage:boolean;updatedAt:string};
export function getPrivacyChoice():PrivacyChoice|null{
  if(typeof window==='undefined')return null;
  try {const s=window.localStorage.getItem(KEY);if(!s)return null;const v=JSON.parse(s);return typeof v.functionalStorage==='boolean'?v as PrivacyChoice:null;}catch{return null;}
}
export function PrivacyPreferences(){
  const [open,setOpen]=useState(false);
  const [choice,setChoice]=useState<PrivacyChoice|null>(null);
  const [functional,setFunctional]=useState(false);
  useEffect(()=>{const previous=getPrivacyChoice();setChoice(previous);setFunctional(previous?.functionalStorage??false);},[]);
  useEffect(()=>{const handler=()=>{setFunctional(getPrivacyChoice()?.functionalStorage??false);setOpen(true);};window.addEventListener('lebbeyk:privacy-open',handler);return()=>window.removeEventListener('lebbeyk:privacy-open',handler);},[]);
  const save=(yes:boolean)=>{
    const next={functionalStorage:yes,updatedAt:new Date().toISOString()};
    try{
      window.localStorage.setItem(KEY,JSON.stringify(next));
      if(!yes)window.localStorage.removeItem('lebbeyk-journey-companion-v1');
    }catch{/*Private browsing / storage may be disabled*/}
    setChoice(next);setFunctional(yes);setOpen(false);
    window.dispatchEvent(new CustomEvent('lebbeyk:privacy-changed',{detail:next}));
  };
  return <>
    {!choice&&!open&&<div data-native-cursor="true" role="region" aria-label="Gizlilik bilgilendirmesi" className="lbk-privacy-surface fixed inset-x-4 bottom-4 z-[95] mx-auto max-w-[760px] rounded-[22px] border border-[#C7A26E]/35 bg-[#1B140F]/97 p-5 text-[#F6ECE0] shadow-[0_24px_75px_rgba(0,0,0,.42)] backdrop-blur-xl sm:p-6">
      <div className="flex gap-3"><ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#D8B780]"/><div className="flex-1"><p className="font-editorial text-2xl">Gizliliğiniz, yolculuğunuz kadar değerli.</p><p className="mt-2 text-xs leading-[1.9] text-[#D7C5A5]">Sitemiz şu anda reklam ve analitik izleme araçlarını çalıştırmıyor. Yolculuk listenizi bu cihazda saklamayı isteğe bağlı olarak seçebilirsiniz. <Link to="/cerez-politikasi" className="underline underline-offset-4">Çerez ve depolama bilgileri</Link></p></div></div>
      <div className="mt-5 flex flex-wrap gap-2 sm:justify-end"><button type="button" onClick={()=>save(false)} className="min-h-11 rounded-xl border border-[#C1A577]/50 px-5 text-xs font-semibold">Yalnızca Gerekli</button><button type="button" onClick={()=>setOpen(true)} className="min-h-11 rounded-xl bg-[#D2AE79] px-5 text-xs font-semibold text-[#25170E]">Tercihleri Yönet</button></div>
    </div>}
    {open&&<div data-native-cursor="true" className="lbk-privacy-surface fixed inset-0 z-[105] flex items-center justify-center bg-black/75 p-4" role="presentation">
      <section role="dialog" aria-modal="true" aria-labelledby="privacy-dialog-title" className="w-full max-w-[560px] rounded-[26px] border border-[#D8B780]/35 bg-[#21170F] p-6 text-[#F6ECE0] shadow-[0_30px_100px_rgba(0,0,0,.6)] sm:p-9">
        <div className="flex items-start justify-between gap-3"><div><p className="font-mono text-[10px] tracking-[.16em] text-[#D8B780]">LEBBEYK / GİZLİLİK</p><h2 id="privacy-dialog-title" className="mt-3 font-editorial text-4xl">Gizlilik tercihleri</h2></div><button type="button" aria-label="Pencereyi kapat" onClick={()=>setOpen(false)} className="rounded-full border border-[#D8B780]/40 p-2"><X className="h-5 w-5"/></button></div>
        <p className="mt-5 text-xs leading-[1.9] text-[#D7C5A5]">Yalnızca gerekli site işlevleri açık kalır. İsteğe bağlı tercihiniz reklam/pazarlama izni değildir.</p>
        <div className="mt-6 divide-y divide-[#D8B780]/20 rounded-xl border border-[#D8B780]/25 p-5">
          <div className="flex items-center justify-between gap-3 pb-4"><div><p className="text-sm font-semibold">Zorunlu işlevler</p><p className="mt-1 text-xs text-[#D7C5A5]">Site ve başvuru güvenliği</p></div><span className="text-xs text-[#D8B780]">Etkin</span></div>
          <label className="flex cursor-pointer items-center justify-between gap-4 py-4"><span><span className="block text-sm font-semibold">Yolculuk tercihlerini bu cihazda sakla</span><span className="mt-1 block text-xs leading-[1.6] text-[#D7C5A5]">Hazırlık listesi, seçili uçuş ve kişisel notlar; tarayıcı depolaması</span></span><input type="checkbox" checked={functional} onChange={e=>setFunctional(e.target.checked)} className="h-5 w-5 shrink-0 accent-[#D4AE76]"/></label>
          <div className="pt-4"><p className="text-sm font-semibold">Analitik ve pazarlama</p><p className="mt-1 text-xs leading-[1.8] text-[#D7C5A5]">Bu sürümde etkin izleme entegrasyonu bulunmuyor. İleride eklenirse ayrıca, önceden açık rıza alınması gereken hâllerde izniniz istenir.</p></div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3"><button type="button" onClick={()=>save(false)} className="min-h-12 flex-1 rounded-xl border border-[#D8B780]/45 px-5 text-xs font-semibold">İsteğe Bağlıyı Reddet</button><button type="button" onClick={()=>save(functional)} className="min-h-12 flex-1 rounded-xl bg-[#D4AF77] px-5 text-xs font-semibold text-[#26190F]">Tercihleri Kaydet</button></div>
        <Link to="/cerez-politikasi" onClick={()=>setOpen(false)} className="mt-5 inline-flex items-center gap-2 text-xs text-[#D8B780]"><SlidersHorizontal className="h-4 w-4"/> Çerez ve depolama politikasını oku</Link>
      </section>
    </div>}
  </>;
}
export function openPrivacyPreferences(){if(typeof window!=='undefined')window.dispatchEvent(new Event('lebbeyk:privacy-open'));}
