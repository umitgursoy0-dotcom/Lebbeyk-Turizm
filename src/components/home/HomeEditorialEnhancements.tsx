import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BookOpenText, Check, ChevronRight, ClipboardCheck,
  Film, HandHeart, Headphones, MapPinned, Plane, ShieldCheck, Sparkles, Suitcase,
  Users, Waves, type LucideIcon,
} from 'lucide-react';
import { INCLUDED_SERVICES } from '../../data/lebbeykTourInventory';
import { BRAND_ASSETS } from '../../data/brandAssets';
import { GUEST_STORIES } from '../../data/editorialContent';
import { SiteMedia, mediaPath } from '../media/SiteMedia';

const reasons: { number: string; title: string; summary: string; Icon: LucideIcon }[] = [
  {
    number: '01',
    title: 'Niyetinize eşlik eden rehberlik',
    summary: 'İbadet hazırlığı, ziyaret adabı ve kutsal mekânların tarihî bağlamı için anlaşılır içerikler.',
    Icon: BookOpenText,
  },
  {
    number: '02',
    title: 'Ayrıntıları görünür bir planlama',
    summary: 'Uçuş, konaklama ve programa dahil hizmetleri başvuru öncesinde birlikte değerlendirme yaklaşımı.',
    Icon: ClipboardCheck,
  },
  {
    number: '03',
    title: 'Yolculuğunuz için dijital refakat',
    summary: 'Hazırlık listeleri, rehber arşivi ve ziyaret atlası tek bir dijital yolculuk merkezinde.',
    Icon: HandHeart,
  },
];

export function WhyLebbeykChapter() {
  return (
    <section id="neden-lebbeyk" aria-labelledby="neden-lebbeyk-title" className="lbk-sand-field relative overflow-hidden bg-[#EDE2D1] py-20 text-[#2E2117] lg:py-32">
      <div className="lbk-container">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,.91fr)_minmax(0,1.09fr)] lg:gap-20">
          <div data-motion-reveal className="min-w-0">
            <p className="font-mono text-[11px] tracking-[.17em] text-[#926A3B]">01 / LEBBEYK YAKLAŞIMI</p>
            <h2 id="neden-lebbeyk-title" className="mt-6 max-w-[670px] font-editorial text-[clamp(3.5rem,6.5vw,8rem)] leading-[.99] tracking-[-.032em]">
              Her şey <span className="italic text-[#99703F]">bir niyetle.</span>
            </h2>
            <p className="mt-7 max-w-[520px] text-base leading-[1.9] text-[#65513E]">
              Lebbeyk’te yolculuğun değerini yalnızca gidilen yer değil, o yolculuğa nasıl hazırlandığınız belirler. Amacımız, karar anından dönüşe kadar anlaşılır bir rehberlik deneyimi sunmak.
            </p>
            <Link to="/hakkimizda" className="mt-9 inline-flex items-center gap-3 border-b border-[#8B6335] pb-2 text-sm font-semibold text-[#604120] transition-colors hover:text-[#9C7040]">
              Lebbeyk’i yakından tanıyın <ArrowUpRight className="h-4 w-4" />
            </Link>
            <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-[26px] bg-[#D6C3A7] shadow-[0_24px_60px_rgba(60,43,23,.14)]">
              <SiteMedia src={mediaPath('hospitality-atmosphere.webp')} fallback={BRAND_ASSETS.madinahEditorialPhotoUrl} alt="Mekke ve Medine konaklama atmosferini anlatan temsili görsel" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#21170E]/75 via-transparent to-transparent" aria-hidden="true" />
              <span className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-[#291D14]/75 px-4 py-2 font-mono text-[10px] tracking-[.1em] text-[#F8EBD6] backdrop-blur-md">ATMOSFERİK TEMSİL · GERÇEK OTEL FOTOĞRAFI DEĞİLDİR</span>
            </div>
          </div>
          <div className="lg:pt-20">
            <p className="mb-7 font-mono text-[11px] uppercase tracking-[.17em] text-[#916B43]">NEDEN LEBBEYK?</p>
            <div className="border-t border-[#977A55]/25">
              {reasons.map(({number, title, summary, Icon}) => (
                <article key={number} className="group grid grid-cols-[42px_1fr] gap-4 border-b border-[#977A55]/25 py-7 sm:grid-cols-[64px_1fr] sm:gap-6 sm:py-9">
                  <span className="font-mono text-xs text-[#A07849]">{number}</span>
                  <div>
                    <div className="flex items-start justify-between gap-5">
                      <h3 className="max-w-[530px] font-editorial text-[clamp(2rem,3.1vw,3.8rem)] leading-[1.06] transition-colors group-hover:text-[#946737]">{title}</h3>
                      <Icon className="mt-2 h-6 w-6 shrink-0 text-[#A68152]" strokeWidth={1.25} aria-hidden="true"/>
                    </div>
                    <p className="mt-4 max-w-[540px] text-sm leading-[1.85] text-[#685442]">{summary}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-9 flex items-center gap-4 rounded-2xl border border-[#AC916D]/30 bg-white/45 px-5 py-5">
              <ShieldCheck className="h-6 w-6 shrink-0 text-[#97703D]" strokeWidth={1.4}/>
              <p className="text-xs leading-[1.75] text-[#66513B]">Kesin hizmet kapsamı, fiyat, uçuş ve konaklama bilgileri her program için yazılı olarak teyit edilir.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const serviceIcons: LucideIcon[] = [
  Plane, Waves, Users, Suitcase, MapPinned, ShieldCheck, BookOpenText, Headphones, HandHeart,
];
const preferred = [
  'Gidiş-dönüş uçak bileti',
  'Mekke ve Medine konaklamaları',
  'Rehberlik ve irşad hizmetleri',
  'Havalimanı ve şehirler arası transferler',
  'Ziyaret turları',
  'Vize işlemleri',
];
const services = preferred.map(title => INCLUDED_SERVICES.find(item => item.title === title)).filter((item): item is (typeof INCLUDED_SERVICES)[number] => Boolean(item));

export function ServiceGalleryChapter() {
  return (
    <section id="lebbeyk-hizmet-kapsami" aria-labelledby="lebbeyk-hizmet-title" className="relative overflow-hidden bg-[#F7F0E5] py-20 text-[#302318] lg:py-28">
      <div className="lbk-container">
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div data-motion-reveal className="max-w-[820px]">
            <p className="font-mono text-[11px] tracking-[.17em] text-[#8C6237]">LEBBEYK / YOLCULUK BÜTÜNLÜĞÜ</p>
            <h2 id="lebbeyk-hizmet-title" className="mt-5 font-editorial text-[clamp(3.3rem,5.7vw,7rem)] leading-[1.03] tracking-[-.025em]">
              Ayrıntılarda <span className="italic text-[#976C3B]">özen var.</span>
            </h2>
            <p className="mt-5 max-w-[670px] text-sm leading-[1.9] text-[#665442]">Umreyi yalnızca bir uçuş olarak değil, ulaşım, konaklama, hazırlık ve ziyaretlerle bütünleşen bir deneyim olarak ele alıyoruz.</p>
          </div>
          <Link to="/hizmetler" className="inline-flex shrink-0 items-center gap-3 self-start border-b border-[#91673B] pb-2 text-sm font-semibold text-[#654524] lg:self-end">Tüm hizmetleri inceleyin <ArrowUpRight className="h-4 w-4"/></Link>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[index] || HandHeart;
            return (
              <article key={service.title} className="group relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[23px] border border-[#AA8B64]/25 bg-[#EEE3D2]/75 p-6 transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-[#BA9056]/65 hover:shadow-[0_22px_45px_rgba(69,48,29,.10)] sm:p-8">
                <div className="flex items-start justify-between">
                  <Icon className="h-7 w-7 text-[#9D7747]" strokeWidth={1.3} aria-hidden="true"/>
                  <span className="font-mono text-[11px] text-[#9D805C]">{String(index + 1).padStart(2,'0')}</span>
                </div>
                <div>
                  <h3 className="max-w-[330px] font-editorial text-[clamp(1.7rem,2.5vw,3rem)] leading-[1.08]">{service.title}</h3>
                  <p className="mt-3 text-xs leading-[1.8] text-[#76604A]">{service.note || 'Kapsam ve koşullar program detaylarında yazılı olarak teyit edilir.'}</p>
                </div>
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-14 -right-14 h-40 w-40 rounded-full border border-[#B8975A]/15 transition-transform duration-700 group-hover:scale-125"/>
              </article>
            );
          })}
        </div>
        <div className="mt-8 flex flex-col justify-between gap-5 border-t border-[#967850]/25 pt-7 sm:flex-row sm:items-center">
          <p className="max-w-[720px] text-xs leading-[1.8] text-[#74604C]">Gösterilen hizmetler kaynak program listesinden derlenmiştir. Her turun dahil hizmetleri ve istisnaları rezervasyon öncesi yazılı olarak doğrulanmalıdır.</p>
          <Link to="/umre-programlari" className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#76512D]">Umre programlarını görün <ArrowRight className="h-4 w-4"/></Link>
        </div>
      </div>
    </section>
  );
}

const stages: { title: string; text: string; Icon: LucideIcon }[] = [
  { title: 'Niyet & ön görüşme', text: 'İhtiyaçlarınızı, tarih ve süre tercihlerinizi paylaşın.', Icon: Users },
  { title: 'Programınızı seçin', text: 'Uçuş, oda ve hizmet ayrıntılarını birlikte değerlendirin.', Icon: ClipboardCheck },
  { title: 'Hazırlığınızı tamamlayın', text: 'Belgeler ve ibadet hazırlığı için dijital rehberden yararlanın.', Icon: Suitcase },
  { title: 'Mekke & Medine', text: 'Ziyaret noktalarını ve yolculuk rehberini keşfedin.', Icon: MapPinned },
  { title: 'Dönüş & hatıralar', text: 'Dönüş sürecini tamamlayın; deneyiminizi paylaşın.', Icon: HandHeart },
];

export function JourneyStepsChapter() {
  return (
    <section id="umre-yolculuk-adimlari" aria-labelledby="lebbeyk-journey-steps-title" className="lbk-sand-field relative overflow-hidden bg-[#E9DCCB] py-20 text-[#2F2115] lg:py-28">
      <div className="lbk-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] lg:gap-20">
          <div data-motion-reveal>
            <p className="font-mono text-[11px] tracking-[.17em] text-[#926B3D]">UMRE YOLCULUĞUNUN HARİTASI</p>
            <h2 id="lebbeyk-journey-steps-title" className="mt-5 font-editorial text-[clamp(3.3rem,5.6vw,6.6rem)] leading-[1.01]">
              İlk niyetten <span className="italic text-[#947045]">dönüşe.</span>
            </h2>
            <p className="mt-6 max-w-[520px] text-sm leading-[1.9] text-[#66503D]">Bir umre yolculuğunun temel aşamalarını tek bakışta görün. Ayrıntılı hazırlık listelerine Yolculuk Merkezi'nden ulaşın.</p>
            <Link to="/yolculuk-merkezi" className="mt-8 inline-flex items-center gap-3 border-b border-[#97703F] pb-2 text-sm font-semibold text-[#644320]">Yolculuk Merkezi'ni açın <ArrowUpRight className="h-4 w-4"/></Link>
            <div className="relative mt-10 hidden aspect-[5/4] overflow-hidden rounded-[26px] lg:block">
              <SiteMedia src={mediaPath('tour-madinah.webp')} fallback={BRAND_ASSETS.madinahEditorialPhotoUrl} alt="Medine atmosferini yansıtan temsili gezi görseli" className="absolute inset-0 h-full w-full object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-[#20170F]/65 to-transparent" aria-hidden="true"/>
              <span className="absolute bottom-5 left-5 font-mono text-[10px] text-[#FFF3E0]">MEDİNE · TEMSİLİ GÖRSEL</span>
            </div>
          </div>
          <ol className="relative border-l border-[#AA8257]/35 pl-7 sm:pl-12">
            {stages.map(({title,text,Icon},index)=>(
              <li key={title} className="relative border-b border-[#9F7B55]/20 py-6 first:pt-0 last:border-b-0 last:pb-0 sm:py-8">
                <span aria-hidden="true" className="absolute -left-[38px] top-7 flex h-5 w-5 items-center justify-center rounded-full border border-[#9E7542] bg-[#E9DCCB] sm:-left-[58px] sm:top-9"><span className="h-1.5 w-1.5 rounded-full bg-[#9E7542]" /></span>
                <div className="flex items-start gap-5">
                  <span className="mt-1 font-mono text-xs text-[#9B7244]">{String(index+1).padStart(2,'0')}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-editorial text-[clamp(1.9rem,3vw,3.1rem)] leading-[1.08]">{title}</h3>
                    <p className="mt-3 max-w-[540px] text-sm leading-[1.85] text-[#6B5947]">{text}</p>
                  </div>
                  <Icon className="mt-2 h-6 w-6 shrink-0 text-[#A47C47]" strokeWidth={1.35} aria-hidden="true"/>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-8 border-t border-[#9F7B55]/20 pt-5 text-xs text-[#76624D]">Bu akış genel bilgilendirmedir. Resmî seyahat şartları, uçuş ve ziyaret programları dönemine göre değişebilir.</p>
      </div>
    </section>
  );
}

export function GuestInterviewTeaser() {
  // Never fabricate guest identities, testimonials, or claimed footage.
  const stories = GUEST_STORIES.filter(item => item.format === 'video-roportaj').slice(0,2);
  const ready = stories.find(item => Boolean(BRAND_ASSETS.guestInterviewVideos[item.id]));
  const videoUrl = ready ? BRAND_ASSETS.guestInterviewVideos[ready.id] : undefined;
  return (
    <section id="lebbeyk-misafir-anlatilari" aria-labelledby="lbk-guest-teaser-title" className="relative overflow-hidden bg-[#1A120D] py-20 text-[#F6EBDD] lg:py-28">
      <div className="lbk-container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div data-motion-reveal className="lg:col-span-5">
          <p className="font-mono text-[11px] tracking-[.17em] text-[#D6B27A]">LEBBEYK / BELGESEL ANLATILAR</p>
          <h2 id="lbk-guest-teaser-title" className="mt-6 font-editorial text-[clamp(3.4rem,5.4vw,6.7rem)] leading-[1.02]">
            Her yolculuğun <span className="italic text-[#DBB785]">bir hikâyesi var.</span>
          </h2>
          <p className="mt-6 max-w-[500px] text-sm leading-[1.9] text-[#D7C5B0]">
            Gerçek misafirlerin kendi sözleri ve görüntüleriyle anlattığı deneyimlere yer açıyoruz. Yalnızca yayın izni alınmış kayıtlar burada paylaşılacak.
          </p>
          <Link to="/misafir-deneyimleri" className="mt-9 inline-flex items-center gap-3 border-b border-[#D5B075] pb-2 text-sm font-semibold text-[#E5C38D]">Misafir deneyimleri arşivi <ArrowUpRight className="h-4 w-4"/></Link>
        </div>
        <div className="relative min-h-[320px] overflow-hidden rounded-[28px] border border-[#D8B17A]/24 bg-[#322116] sm:min-h-[430px] lg:col-span-7 lg:min-h-[510px]">
          {videoUrl ? (
            <video controls preload="none" playsInline poster={BRAND_ASSETS.madinahEditorialPhotoUrl} className="absolute inset-0 h-full w-full object-cover" src={videoUrl} aria-label={ready?.title || 'Lebbeyk misafir röportajı'} />
          ) : (
            <>
              <SiteMedia src={mediaPath('tour-makkah.webp')} fallback={BRAND_ASSETS.makkahEditorialPhotoUrl} alt="Kâbe çevresinin atmosferini anlatan temsili görsel; misafir röportajı değildir" className="absolute inset-0 h-full w-full object-cover opacity-85"/>
              <div className="absolute inset-0 bg-gradient-to-t from-[#190F09]/95 via-[#1D120C]/15 to-[#1B100A]/10" aria-hidden="true"/>
              <div className="absolute bottom-7 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#E0C08E]/65 bg-[#1F150E]/65 backdrop-blur-sm"><Film className="h-6 w-6 text-[#EBCF9C]" strokeWidth={1.35} aria-hidden="true"/></div>
                <p className="font-mono text-[10px] tracking-[.16em] text-[#E0C08E]">RÖPORTAJ ARŞİVİ · YAYINA HAZIRLIK</p>
                <h3 className="mt-3 max-w-[580px] font-editorial text-[clamp(2rem,3.3vw,4.1rem)] leading-[1.08]">Misafirlerimizin gerçek seslerine ayrılmış bir alan.</h3>
                <p className="mt-3 text-xs leading-[1.8] text-[#D6C4AB]">Görsel temsildir. Henüz onaylanmış bir video röportajı yüklenmedi.</p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
