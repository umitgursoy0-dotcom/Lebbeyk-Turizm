import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, CalendarDays, CheckCircle2, Headphones, MapPin, Plane, ShieldCheck, Sparkles } from 'lucide-react';
import { BRAND_ASSETS } from '../../data/brandAssets';
import { AppStoreBadges } from '../app/AppStoreBadges';

const benefits = [
  { Icon: CalendarDays, label: 'Program takibi' },
  { Icon: BookOpen, label: 'Dijital umre rehberi' },
  { Icon: CheckCircle2, label: 'Hazırlık listeleri' },
  { Icon: MapPin, label: 'Ziyaret noktaları' },
  { Icon: Plane, label: 'Uçuş bilgileri' },
  { Icon: Headphones, label: 'Yolculuk desteği' },
];

function PhoneFrame({ variant, className = '' }: { variant: 'journey' | 'home' | 'places'; className?: string }) {
  const isHome = variant === 'home';
  const picture = variant === 'journey' ? BRAND_ASSETS.madinahEditorialPhotoUrl : BRAND_ASSETS.makkahEditorialPhotoUrl;
  return (
    <div
      className={['relative overflow-hidden rounded-[40px] border-[5px] border-[#8E7555] bg-[#090807] p-[5px] shadow-[0_28px_60px_rgba(4,3,2,.5),inset_0_0_0_1px_rgba(255,234,181,.4)]', className].join(' ')}
      aria-label={isHome ? 'Lebbeyk uygulama ana ekranı kavramsal ön izlemesi' : variant === 'journey' ? 'Hazırlık merkezi ekranı kavramsal ön izlemesi' : 'Ziyaret noktaları ekranı kavramsal ön izlemesi'}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[31px] bg-[#F9F1E5] text-[#281C13]">
        <div className="pointer-events-none absolute left-1/2 top-2 z-20 h-[19px] w-[74px] -translate-x-1/2 rounded-full bg-black shadow-inner" />
        <div className="relative min-h-[43%] overflow-hidden bg-[#352316]">
          <img className="absolute inset-0 h-full w-full object-cover opacity-85" src={picture} alt="" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1D130F]/40 via-transparent to-[#F9F1E5]" />
          <span className="absolute left-5 top-4 z-10 font-mono text-[8px] text-white">9:41</span>
          <span className="absolute right-5 top-4 z-10 font-mono text-[8px] text-white">●●●</span>
          <div className="absolute inset-x-0 bottom-6 z-10 px-5">
            {isHome ? (
              <>
                <img src={BRAND_ASSETS.officialLogoSvgUrl} alt="Lebbeyk Turizm" className="mb-3 h-16 w-28 object-contain object-left drop-shadow-md" />
                <p className="font-editorial text-[26px] leading-[.95] text-[#342416]">Yolculuk, <span className="italic text-[#926E3C]">bir niyetle.</span></p>
              </>
            ) : (
              <>
                <p className="font-mono text-[8px] tracking-[.18em] text-[#896134]">{variant === 'journey' ? 'YOLCULUĞUM' : 'KUTSAL MEKÂNLAR'}</p>
                <p className="mt-1 font-editorial text-[25px] leading-[.95]">{variant === 'journey' ? 'Her adımda hazır.' : 'Mekânların hafızası.'}</p>
              </>
            )}
          </div>
        </div>

        <div className="relative z-10 flex-1 px-4 pb-4">
          {variant === 'home' ? (
            <>
              <p className="mb-2 font-mono text-[8px] tracking-[.12em] text-[#8A6D48]">LEBBEYK / DİJİTAL DENEYİM</p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { icon: CalendarDays, label: 'Umre Programları' },
                  { icon: Plane, label: 'Yolculuğum' },
                  { icon: BookOpen, label: 'Umre Rehberi' },
                  { icon: MapPin, label: 'Ziyaretler' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex min-h-[78px] flex-col items-start justify-between rounded-xl border border-[#B89C71]/25 bg-white/75 p-3 shadow-sm">
                    <Icon className="h-5 w-5 text-[#A17A40]" strokeWidth={1.5} />
                    <span className="text-[9px] font-semibold leading-tight">{label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-xl border border-[#E5CC9F]/70 bg-[#EBD5B2] p-3">
                <p className="text-[9px] font-bold">Yolculuk Merkezi</p>
                <p className="mt-1 text-[8px] text-[#73553A]">Hazırlıklarınız tek yerde.</p>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/70"><div className="h-full w-[67%] rounded-full bg-[#A17A40]" /></div>
              </div>
            </>
          ) : variant === 'journey' ? (
            <>
              <div className="mb-3 flex items-end justify-between"><p className="font-editorial text-[20px]">Hazırlıklarım</p><span className="text-[10px] font-semibold text-[#9B723B]">%72</span></div>
              <div className="h-1.5 rounded-full bg-[#E4D5BE]"><div className="h-full w-[72%] rounded-full bg-[#AE8544]" /></div>
              <div className="mt-4 space-y-2">{['Pasaport kontrolü','Yolculuk belgeleri','Valiz hazırlığı','Uçuş detayları'].map((t,i)=><div className="flex items-center gap-2 rounded-lg border border-[#D6BE9D]/35 bg-white/65 px-2.5 py-3" key={t}><CheckCircle2 className={'h-4 w-4 '+(i<2?'text-[#99723B]':'text-[#B9A58E]')}/><span className="text-[10px]">{t}</span></div>)}</div>
            </>
          ) : (
            <>
              <p className="mb-3 font-editorial text-[20px]">Keşfetmeye başlayın.</p>
              <div className="space-y-2">{['Mescid-i Haram','Mescid-i Nebevî','Safa ve Merve','Ziyaret adabı'].map(t=><div className="flex items-center justify-between rounded-xl border border-[#D6BE9D]/35 bg-white/70 p-3" key={t}><span className="text-[10px] font-semibold">{t}</span><ArrowUpRight className="h-3.5 w-3.5 text-[#9A713B]"/></div>)}</div>
              <p className="mt-4 text-[8px] leading-relaxed text-[#765E45]">Tarih, rehberlik ve ziyaret notları tek yerde.</p>
            </>
          )}
        </div>
        <div className="flex shrink-0 items-center justify-around border-t border-[#BCA281]/30 bg-[#FFFCF7] px-3 py-3 text-[#937446]">
          <CalendarDays className="h-4 w-4"/><MapPin className="h-4 w-4"/><BookOpen className="h-4 w-4"/><ShieldCheck className="h-4 w-4"/>
        </div>
        <div className="flex h-3 items-center justify-center bg-[#FFFCF7]"><span className="h-[3px] w-16 rounded-full bg-[#342618]"/></div>
      </div>
    </div>
  );
}

export function AppPromoSection() {
  return (
    <section id="lebbeyk-mobil-uygulama" aria-labelledby="lbk-app-title" className="relative overflow-hidden bg-[#EEE3D4] py-20 text-[#F7ECDD] lg:py-28">
      <div className="lbk-container">
        <div className="relative isolate overflow-hidden rounded-[32px] border border-[#A68A60]/35 bg-[#241912] shadow-[0_40px_100px_rgba(40,27,17,.18)] lg:rounded-[42px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{background:'radial-gradient(ellipse 65% 65% at 78% 32%,rgba(190,139,76,.30),transparent 68%),radial-gradient(ellipse 52% 70% at 3% 94%,rgba(145,94,47,.15),transparent 72%),linear-gradient(132deg,#251A13 15%,#392719 65%,#1A130F 100%)'}}/>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-6 h-px bg-gradient-to-r from-transparent via-[#D9B987]/35 to-transparent" />
          <div className="relative grid min-w-0 items-center gap-12 px-6 pb-10 pt-14 sm:px-10 lg:min-h-[730px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6 lg:px-14 lg:pb-12 lg:pt-14 xl:px-20">
            <div className="relative z-10 min-w-0">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D6B57B]/30 bg-[#D9B987]/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[.15em] text-[#E3C18F]">
                <Sparkles className="h-3.5 w-3.5" /> ÇOK YAKINDA · LEBBEYK APP
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[.21em] text-[#D6B57B]">YOLCULUĞUNUZ HER AN YANINIZDA</p>
              <h2 id="lbk-app-title" className="mt-5 max-w-[650px] font-editorial text-[clamp(3.7rem,5.5vw,7rem)] font-medium leading-[.98] tracking-[-.035em]">
                Lebbeyk <span className="block italic text-[#DDBB84]">cebinizde.</span>
              </h2>
              <p className="mt-7 max-w-[530px] text-base leading-[1.9] text-[#E7D9C6]/84">
                Umre yolculuğunuzun her aşamasında size eşlik edecek mobil deneyim için hazırlanıyoruz. Programlar, hazırlık listeleri, ziyaret noktaları ve rehber içerikleri tek bir yerde.
              </p>
              <div className="mt-9 grid max-w-[525px] grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3">
                {benefits.map(({ Icon, label }) => (
                  <div key={label} className="flex items-center gap-2.5 text-xs leading-[1.6] text-[#F3E4D0]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#CEAB73]/27 bg-[#D2B17B]/10"><Icon className="h-4 w-4 text-[#DFBD82]" strokeWidth={1.5} /></span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[.14em] text-[#D8BD97]">İLK DUYURULAR İÇİN MAĞAZANIZI SEÇİN</p>
                <AppStoreBadges />
                <p className="mt-3 text-xs leading-relaxed text-[#D7C5A5]/65">Uygulama geliştirme aşamasındadır. Mağaza bağlantıları yayınlandığında etkinleştirilecektir.</p>
              </div>
              <Link to="/yolculuk-merkezi" className="mt-7 inline-flex items-center gap-2 border-b border-[#D8B982]/70 pb-2 text-sm font-semibold text-[#F3D6A8] transition-colors hover:text-white">
                Mevcut Dijital Yolculuk Merkezi'ni keşfet <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            {/* Static grid intentionally avoids absolute offsets and transforms.
                Each device owns its column and cannot escape the mockup viewport. */}
            <div aria-label="Lebbeyk mobil uygulaması konsept ekran ön izlemesi" className="relative mx-auto w-full min-w-0 max-w-[610px] self-center py-5 sm:py-9 lg:py-12">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_50%_50%,rgba(234,191,121,.22),transparent_67%)]" />
              <div className="relative grid w-full min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1.24fr)_minmax(0,1fr)] items-center gap-2 sm:gap-3 lg:gap-4">
                <PhoneFrame variant="journey" className="aspect-[9/19.5] w-full min-w-0 rounded-[25px] border-[3px] p-[3px] sm:rounded-[33px] sm:border-[4px]" />
                <PhoneFrame variant="home" className="aspect-[9/19.5] w-full min-w-0 rounded-[29px] border-[4px] p-[4px] sm:rounded-[39px] sm:border-[5px]" />
                <PhoneFrame variant="places" className="aspect-[9/19.5] w-full min-w-0 rounded-[25px] border-[3px] p-[3px] sm:rounded-[33px] sm:border-[4px]" />
              </div>
              <div className="relative mx-auto mt-5 w-fit max-w-full rounded-full border border-[#D8B67E]/35 bg-[#1D1510]/78 px-4 py-2 text-center font-mono text-[9px] tracking-[.09em] text-[#DDBF8D] backdrop-blur-md sm:text-[10px]">
                KONSEPT UYGULAMA ÖN İZLEMESİ
              </div>
            </div>
          </div>
          <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-[#C3A071]/20 bg-[#120E0B]/35 px-7 py-5 text-[11px] text-[#D6B98C] sm:px-10 lg:px-20">
            <span>LEBBEYK TURİZM · DİJİTAL YOLCULUK EKOSİSTEMİ</span>
            <span>iOS · Android · Huawei / YAKINDA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
