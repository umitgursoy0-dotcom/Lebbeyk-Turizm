import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Download, Maximize2, X } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

const source = '/assets/lebbeyk/guides/lebbeyk-fotograf-galerisi.pdf';
const chapters = [
  { page: 1, title: 'Yolculuk Arşivi', group: 'Giriş' },
  { page: 2, title: 'Kâbe Ziyareti', group: 'Mekke' },
  { page: 3, title: 'Mescid-i Nebevî', group: 'Medine' },
  { page: 4, title: 'Deve Çiftliği', group: 'Ziyaret' },
  { page: 5, title: 'Arafat', group: 'Mekke' },
  { page: 6, title: 'Ci’râne Umresi', group: 'Mekke' },
  { page: 7, title: 'Hudeybiye Umresi', group: 'Mekke' },
  { page: 8, title: 'Taif Umresi', group: 'Ziyaret' },
  { page: 9, title: 'Kuba Mescidi', group: 'Medine' },
  { page: 10, title: 'Mescid Çevresi', group: 'Medine' },
  { page: 11, title: 'Hz. Ali Mescidi', group: 'Medine' },
  { page: 12, title: 'Bulut Mescidi', group: 'Medine' },
  { page: 13, title: 'Kıbleteyn Mescidi', group: 'Medine' },
  { page: 14, title: 'Hira Dağı', group: 'Mekke' },
  { page: 15, title: 'Cennetü’l-Muallâ', group: 'Mekke' },
  { page: 16, title: 'İletişim', group: 'Kapanış' },
] as const;

export function JourneyGalleryPage() {
  const [page, setPage] = useState(2);
  const [group, setGroup] = useState('Tümü');
  const [full, setFull] = useState(false);
  const chapter = chapters.find(c => c.page === page) ?? chapters[1];
  const filtered = group === 'Tümü' ? chapters.filter(c => c.page > 1 && c.page < 16) : chapters.filter(c => c.group === group);
  useEffect(() => {
    if (!full) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setFull(false);
      if (ev.key === 'ArrowRight') setPage(p => Math.min(15,p+1));
      if (ev.key === 'ArrowLeft') setPage(p => Math.max(2,p-1));
    };
    window.addEventListener('keydown',onKey);
    return () => window.removeEventListener('keydown',onKey);
  },[full]);
  return (
    <>
      <PageMeta title="Lebbeyk Journey Gallery — Umre Ziyaretlerinden Fotoğraflar" description="Lebbeyk'in özgün 16 sayfalık fotoğraf arşivinden Mekke, Medine ve ziyaret noktaları."/>
      <section className="lbk-sand-field bg-[#F3EBDF] pb-28 pt-36 text-[#302015] lg:pt-44">
        <div className="lbk-container">
          <Link to="/umre-rehberi" className="inline-flex items-center gap-2 text-xs font-semibold text-[#805C36]"><ArrowLeft className="h-4 w-4"/> Rehber arşivine dön</Link>
          <div className="mt-8 grid gap-8 border-b border-[#9B774E]/25 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] tracking-[.17em] text-[#946B3E]">LEBBEYK / GERÇEK YOLCULUKLARDAN KARELER</p>
              <h1 className="mt-5 font-editorial text-[clamp(3.8rem,8vw,9rem)] leading-[.99]">Yolculuğun <span className="italic text-[#9A7648]">izleri.</span></h1>
            </div>
            <p className="text-sm leading-[1.9] text-[#725A42] lg:col-span-4">Lebbeyk'in özgün 16 sayfalık PDF arşivindeki fotoğrafları, değiştirilmemiş kaynak sayfaları üzerinden keşfedin. Bu kareler geçmiş ziyaretleri gösterir; belirli bir tur programının taahhüdü değildir.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Fotoğraf arşivi kategorileri">
            {['Tümü','Mekke','Medine','Ziyaret'].map(g=><button key={g} type="button" aria-pressed={group===g} onClick={()=>{setGroup(g);const first=chapters.find(c=>c.group===g&&c.page<16);if(first)setPage(first.page);}} className={'rounded-full border px-5 py-2.5 text-xs font-semibold transition-colors '+(group===g?'border-[#7C5731] bg-[#38271B] text-[#F6E9D5]':'border-[#A58A6A]/45 text-[#78583B] hover:bg-white')}>{g}</button>)}
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_270px]">
            <div className="min-w-0 overflow-hidden rounded-3xl border border-[#B8975A]/30 bg-[#23170F] shadow-[0_28px_75px_rgba(55,32,14,.17)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D9BC8A]/20 p-4 text-[#F5E8D2] sm:px-6">
                <div><p className="font-mono text-[10px] text-[#D7B888]">SAYFA {String(page).padStart(2,'0')} / 16</p><h2 className="mt-1 font-editorial text-2xl">{chapter.title}</h2></div>
                <div className="flex items-center gap-2">
                  <button type="button" aria-label="Büyüt" onClick={()=>setFull(true)} className="rounded-full border border-[#D9BC8A]/35 p-3"><Maximize2 className="h-4 w-4"/></button>
                  <a href={source} target="_blank" rel="noopener noreferrer" aria-label="Orijinal fotoğraf PDF dosyasını aç" className="rounded-full border border-[#D9BC8A]/35 p-3"><BookOpen className="h-4 w-4"/></a>
                </div>
              </div>
              <iframe key={page} title={chapter.title+' PDF sayfası'} src={source+'#page='+page+'&toolbar=0&navpanes=0&view=FitH'} loading="lazy" className="block h-[470px] w-full bg-[#E5D7C5] sm:h-[700px]" />
              <div className="flex items-center justify-between p-4 text-[#F4E7D2] sm:px-6">
                <button type="button" disabled={page<=2} onClick={()=>setPage(p=>Math.max(2,p-1))} className="inline-flex items-center gap-2 text-xs disabled:opacity-35"><ArrowLeft className="h-4 w-4"/> Önceki</button>
                <span className="font-mono text-[10px] text-[#D2B584]">ÖZGÜN PDF ARŞİVİ</span>
                <button type="button" disabled={page>=15} onClick={()=>setPage(p=>Math.min(15,p+1))} className="inline-flex items-center gap-2 text-xs disabled:opacity-35">Sonraki <ArrowRight className="h-4 w-4"/></button>
              </div>
            </div>
            <aside aria-label="Fotoğraf konumları" className="min-w-0">
              <p className="mb-4 font-mono text-[11px] tracking-[.13em] text-[#957145]">ARŞİV DİZİNİ · {filtered.length} KARE</p>
              <div className="grid max-h-[850px] grid-cols-2 gap-2 overflow-y-auto pr-1 lg:grid-cols-1">
                {filtered.map(c=><button type="button" key={c.page} onClick={()=>setPage(c.page)} aria-current={c.page===page?'true':undefined} className={'group flex min-h-16 items-center gap-3 rounded-xl border p-3 text-left transition-colors '+(page===c.page?'border-[#93704A] bg-[#E1D0B5]':'border-[#C6B499]/50 bg-white/40 hover:bg-white/80')}>
                  <span className="font-editorial text-3xl text-[#9C7548]">{String(c.page).padStart(2,'0')}</span>
                  <span><span className="block text-xs font-semibold text-[#473222]">{c.title}</span><span className="mt-1 block font-mono text-[9px] uppercase tracking-wider text-[#806549]">{c.group}</span></span>
                </button>)}
              </div>
              <a href={source} download className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8A673D] p-4 text-xs font-semibold text-white"><Download className="h-4 w-4"/> Fotoğraf Arşivini İndir</a>
              <Link to="/ziyaret-noktalari" className="mt-5 inline-flex items-center gap-2 border-b border-[#8A673D] pb-2 text-xs text-[#745437]">Ziyaret noktalarının hikâyelerini keşfedin <ArrowUpRight className="h-3.5 w-3.5"/></Link>
            </aside>
          </div>
          <p className="mt-5 text-xs leading-[1.8] text-[#735A43]">Fotoğraflar PDF içinden doğrudan gösterilir. Bazı mobil tarayıcılar gömülü PDF sayfa seçimini desteklemez; bu durumda “Orijinal PDF” bağlantısından tüm belgeyi açabilirsiniz.</p>
        </div>
      </section>
      {full && <div role="dialog" aria-modal="true" aria-label={chapter.title+' büyük görünüm'} className="fixed inset-0 z-[100] flex flex-col bg-[#130E0B]/98 p-3 sm:p-6">
        <div className="flex items-center justify-between gap-3 pb-3 text-[#F5E8D2]"><p className="font-editorial text-2xl">{chapter.title}</p><button type="button" onClick={()=>setFull(false)} aria-label="Galeriyi kapat" className="rounded-full border border-[#E7C991]/50 p-3"><X className="h-5 w-5"/></button></div>
        <iframe title={chapter.title+' tam ekran PDF'} src={source+'#page='+page+'&toolbar=0&navpanes=0&view=Fit'} className="min-h-0 flex-1 rounded-xl bg-[#EFE5D6]" />
      </div>}
    </>
  );
}
