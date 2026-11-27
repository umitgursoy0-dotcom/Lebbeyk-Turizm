import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CalendarDays, Check, Clock3, MapPin, Plane } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { BRAND_ASSETS } from '../data/brandAssets';
import { SiteMedia, alternatingTourCover } from '../components/media/SiteMedia';
import { TourBookingPanel, MobileTourBookingBar } from '../components/tours/TourBookingPanel';
import { JourneyTimeline } from '../components/tours/JourneyTimeline';
import {
  SOURCE_FLIGHTS, PERIOD_PRICES, MAKKAH_VISITS, MADINAH_VISITS, INCLUDED_SERVICES,
} from '../data/lebbeykTourInventory';

function turkishDate(date: string) {
  return new Intl.DateTimeFormat('tr-TR',{day:'numeric',month:'long',year:'numeric'}).format(new Date(date+'T12:00:00'));
}
function monthName(iso:string) {
  return new Intl.DateTimeFormat('tr-TR',{month:'long'}).format(new Date(iso+'T12:00:00'));
}
function fee(value: number | null):string {
  return value === null ? '—' : value.toLocaleString('tr-TR')+' $';
}

export function FlightJourneyDetailPage() {
  const { id }=useParams<{ id:string }>();
  const journey=SOURCE_FLIGHTS.find(x=>x.id===id);
  if(!journey){
    return (
      <section className="min-h-[80vh] bg-[#F6F0E5] px-6 py-44 text-[#291B14]">
        <div className="lbk-container">
          <PageMeta title="Uçuş Planı Bulunamadı" description="Bu kimlikte uçuş planı bulunamadı."/>
          <h1 className="font-editorial text-6xl">Bu yolculuk bulunamadı.</h1>
          <Link to="/umre-programlari" className="mt-10 inline-flex items-center gap-2 border-b border-[#9F773F] pb-2 text-sm">
            <ArrowLeft className="h-4 w-4"/> Tüm turlara dön
          </Link>
        </div>
      </section>
    );
  }

  const tariff=PERIOD_PRICES.find(x=>x.days===journey.days &&
    (x.period.toLocaleLowerCase('tr-TR')===monthName(journey.departureDate).toLocaleLowerCase('tr-TR') ||
    (x.period==='Mart (Şevval)' && journey.departureDate.slice(5,7)==='03')));


  return (
    <>
      <PageMeta title={turkishDate(journey.departureDate)+' · '+journey.days+' Gün Umre Uçuş Planı'}
        description={journey.days+' günlük Mekke–Medine umre uçuş planı. Uçuş, hizmet ve ziyaret detayları; kesin program koşulları teyide tabidir.'}
      />
      <section className="relative isolate min-h-[660px] overflow-hidden bg-[#19100A] text-[#F6F0E5]">
        <SiteMedia
          src={alternatingTourCover(Number(journey.id.split('-').at(-1)) - 1)}
          fallback={Number(journey.id.split('-').at(-1)) % 2 === 1 ? BRAND_ASSETS.makkahEditorialPhotoUrl : BRAND_ASSETS.madinahEditorialPhotoUrl}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center] opacity-70"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#140D08]/94 via-[#140D08]/68 to-[#140D08]/15" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-[#140D08] to-transparent"/>
        <div className="lbk-container grid min-h-[660px] items-center gap-12 pb-14 pt-32 lg:grid-cols-[minmax(0,1.22fr)_minmax(340px,.78fr)] lg:pb-20 lg:pt-36">
          <div className="min-w-0">
          <Link to="/umre-programlari" className="mb-8 inline-flex items-center gap-3 self-start border-b border-[#B8975A]/80 pb-2 text-sm text-[#E7D9C6]">
            <ArrowLeft className="h-4 w-4"/> Yolculuk atlasına dön
          </Link>
          <p className="font-mono text-[11px] tracking-[.14em] text-[#E0C58E]">LEBBEYK / {journey.id} · KAYNAK UÇUŞ PLANI</p>
          <h1 className="mt-6 max-w-[1120px] font-editorial text-[clamp(3.9rem,8.1vw,10rem)] font-medium leading-[1] tracking-[-.027em]">
            {turkishDate(journey.departureDate)}
            <span className="mt-2 block italic text-[#E0C58E]">{journey.days} Günlük Umre.</span>
          </h1>
          <p className="mt-7 max-w-[780px] text-base leading-[1.9] text-[#E7D9C6]/90">
            İki kutsal şehre uzanan yolculuk; gidiş–dönüş uçuşu, rehberlik,
            ziyaret ve konaklama ayrıntılarıyla bir bütün olarak planlanır.
          </p>
          <p className="mt-3 max-w-[840px] text-xs leading-[1.8] text-[#E0C58E]/80">
            Bu kayıttaki yıl sezon bağlamından çıkarılmıştır. Uçuş, otel, fiyat, kontenjan
            ve kesin program kapsamı yetkili onayını bekliyor.
          </p>
          </div>
          <div id="tur-fiyat-secimi" className="min-w-0 scroll-mt-28">
            <TourBookingPanel title={turkishDate(journey.departureDate)+' · '+journey.days+' Günlük Umre'} days={journey.days} departureDate={journey.departureDate} flightId={journey.id} tariff={tariff} />
          </div>
        </div>
      </section>

      <nav aria-label="Tur detayları hızlı erişim" className="sticky top-0 z-30 overflow-x-auto border-b border-[#AF906A]/25 bg-[#F7F0E6]/95 text-[#5B4028] shadow-sm backdrop-blur-lg lg:top-[70px]">
        <div className="lbk-container flex min-w-max items-center gap-6 py-3 text-xs font-semibold sm:gap-9">
          <a href="#tur-fiyat-secimi" className="hover:text-[#AB7944]">Fiyat & Oda</a>
          <a href="#tur-ucus" className="hover:text-[#AB7944]">Uçuş Bilgileri</a>
          <a href="#tur-zaman-cizelgesi" className="hover:text-[#AB7944]">Yolculuk Akışı</a>
          <a href="#tur-hizmetler" className="hover:text-[#AB7944]">Dahil Hizmetler</a>
          <a href="#tur-ziyaretler" className="hover:text-[#AB7944]">Ziyaretler</a>
          <a href="#tur-fiyat-detay" className="hover:text-[#AB7944]">Ücret Detayları</a>
        </div>
      </nav>

      <section id="tur-ucus" className="scroll-mt-28 bg-[#F6F0E5] py-20 text-[#2E1F15] lg:py-28">
        <div className="lbk-container">
          <p className="font-mono text-xs tracking-[.13em] text-[#865A29]">01 / UÇUŞ VE PROGRAM BİLGİLERİ</p>
          <div className="mt-7 grid gap-10 border-t border-[#8E6B42]/25 pt-10 lg:grid-cols-12">
            <h2 className="font-editorial text-[clamp(3.2rem,5.8vw,7rem)] font-medium leading-[1.03] lg:col-span-5">
              Yolculuğun <span className="italic text-[#8D6333]">çerçevesi.</span>
            </h2>
            <div className="grid gap-7 sm:grid-cols-2 lg:col-span-7">
              {[
                {icon:Plane,label:'GİDİŞ',value:turkishDate(journey.departureDate),note:journey.departureRoute+(journey.departureTime ? ' · '+journey.departureTime:' · Saat teyit edilecek')},
                {icon:Plane,label:'DÖNÜŞ',value:turkishDate(journey.returnDate),note:journey.returnRoute+(journey.returnTime ? ' · '+journey.returnTime:' · Saat teyit edilecek')},
                {icon:CalendarDays,label:'SÜRE',value:journey.nights+' gece · '+journey.days+' gün',note:'Kaynak uçuş listesindeki süre'},
                {icon:Clock3,label:'HAVAYOLU',value:journey.carrier || 'Teyit edilecek',note:'Sadece kaynakta belirtilen havayolu gösterilir'},
              ].map((item)=>(
                <div key={item.label} className="lbk-glass lbk-glass--ivory p-5">
                  <div className="mb-4 flex items-center gap-3 text-[#8E683D]">
                    <item.icon className="h-4 w-4" strokeWidth={1.5}/>
                    <span className="font-mono text-xs tracking-[.12em]">{item.label}</span>
                  </div>
                  <h3 className="font-editorial text-[clamp(1.85rem,2.35vw,3rem)] font-medium leading-[1.1]">{item.value}</h3>
                  <p className="mt-2 text-sm leading-[1.75] text-[#6B5949]">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
          {journey.reviewFlags.length>0&&(
            <div className="mt-12 lbk-glass lbk-glass--champagne border-l-2 border-[#B77247] px-6 py-6 text-sm leading-[1.85] text-[#734125]">
              <strong>Kaynak kontrol notu:</strong> {journey.reviewFlags.join('; ')}. Kesin program yayınından önce düzeltilmelidir.
            </div>
          )}
        </div>
      </section>

      <JourneyTimeline departureDate={journey.departureDate} returnDate={journey.returnDate} departureRoute={journey.departureRoute} returnRoute={journey.returnRoute} nights={journey.nights} days={journey.days} airline={journey.carrier} />

      <section id="tur-hizmetler" className="scroll-mt-28 bg-[#261910] py-20 text-[#F6F0E5] lg:py-28">
        <div className="lbk-container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[.12em] text-[#E0C58E]">02 / PAKETE DAHİL HİZMETLER</p>
            <h2 className="mt-5 max-w-[580px] font-editorial text-[clamp(3.1rem,5vw,6rem)] leading-[1.06]">
              Her adımda <span className="italic text-[#D9BA81]">özen.</span>
            </h2>
            <p className="mt-7 max-w-[530px] text-base leading-[1.9] text-[#E7D9C6]/83">
              Aşağıdaki hizmet kalemleri paylaşılan dahil hizmetler görselinden aktarılmıştır.
              Sefer ve sözleşme koşulları başvuru öncesinde yazılı teyit edilir.
            </p>
          </div>
          <div className="lg:col-span-7">
            {INCLUDED_SERVICES.map((service,index)=>(
              <div key={service.title} className="grid grid-cols-[24px_1fr] gap-5 border-b border-[#D7C5A5]/21 py-5">
                <span className="mt-1 font-mono text-xs text-[#D9BA81]">{String(index+1).padStart(2,'0')}</span>
                <div>
                  <p className="text-base font-semibold leading-[1.6] text-[#F6F0E5]">{service.title}</p>
                  {service.note&&<p className="mt-2 text-sm leading-[1.75] text-[#D7C5A5]/73">{service.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tur-ziyaretler" className="scroll-mt-28 bg-[#EFE5D6] py-20 text-[#2C1C13] lg:py-28">
        <div className="lbk-container">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-[.12em] text-[#865A29]">03 / İKİ ŞEHRİN MİRASINI TANIYIN</p>
              <h2 className="mt-5 font-editorial text-[clamp(3.2rem,5.7vw,7rem)] leading-[1.02]">
                Ziyaret <span className="italic text-[#966E42]">noktaları.</span>
              </h2>
              <p className="mt-6 max-w-[530px] text-base leading-[1.9] text-[#67513E]">
                Mekke ve Medine'deki tarihî ziyaret envanterini inceleyin.
                Bu liste tüm noktaların bu turda kesin ziyaret edileceği anlamına gelmez;
                turun fiili güzergâhı danışmanlıkta doğrulanır.
              </p>
            </div>
            <div className="space-y-5 lg:col-span-7">
              {[
                {city:'Mekke-i Mükerreme',visits:MAKKAH_VISITS},
                {city:'Medine-i Münevvere',visits:MADINAH_VISITS},
              ].map((group)=>(
                <details key={group.city} className="group border-y border-[#8B6C46]/32">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-7 font-editorial text-[clamp(2.2rem,3.3vw,4.4rem)] leading-[1.08]">
                    <span>{group.city}</span>
                    <span className="font-mono text-sm text-[#8F6B40]">{group.visits.length} DURAK +</span>
                  </summary>
                  <div className="grid gap-x-9 border-t border-[#8B6C46]/24 pb-9 pt-7 sm:grid-cols-2">
                    {group.visits.map((item,index)=>(
                      <p key={item} className="flex gap-3 border-b border-[#8B6C46]/16 py-3 text-sm leading-[1.7] text-[#514133]">
                        <span className="font-mono text-[11px] text-[#A37E50]">{String(index+1).padStart(2,'0')}</span>{item}
                      </p>
                    ))}
                  </div>
                </details>
              ))}
              <Link to="/ziyaret-noktalari" className="mt-5 inline-flex items-center gap-3 border-b border-[#8B6339] pb-2 text-sm font-semibold text-[#674423]">
                Ziyaret Noktaları Arşivi <ArrowUpRight className="h-4 w-4"/>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="tur-fiyat-detay" className="scroll-mt-28 bg-[#F6F0E5] py-20 text-[#2C1C13] lg:py-28">
        <div className="lbk-container grid gap-11 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[.12em] text-[#865A29]">04 / DÖNEMSEL ÜCRET REFERANSI</p>
            <h2 className="mt-5 font-editorial text-[clamp(3rem,5vw,6rem)] leading-[1.04]">Fiyatın <span className="italic text-[#966E42]">ayrıntısı.</span></h2>
            <p className="mt-6 max-w-[510px] text-base leading-[1.85] text-[#67513E]">
              Ücret görselindeki tarifeler yılları ve kişi başı/oda başı esası belirtilmeden paylaşılmıştır.
              Bu nedenle aşağıdaki değerler kesin teklif veya bu uçuşa atanmış fiyat değildir.
            </p>
          </div>
          <div className="lg:col-span-7">
            {tariff ? (
              <div className="border-t border-[#8E6B42]/30 pt-6">
                <p className="font-mono text-xs tracking-[.09em] text-[#865A29]">{tariff.days} GÜN · {tariff.period.toLocaleUpperCase('tr-TR')} · TEYİTSİZ KAYNAK REFERANSI</p>
                <div className="mt-7 grid gap-6 sm:grid-cols-2">
                  {[
                    ['Tek kişilik oda',tariff.single],['2 kişilik oda',tariff.double],
                    ['3 kişilik oda',tariff.triple],['4 kişilik oda',tariff.quadruple],
                  ].map(([name,value])=>(
                    <div key={name as string} className="border-b border-[#8E6B42]/23 pb-5">
                      <p className="text-sm text-[#735D47]">{name}</p>
                      <p className="mt-2 font-editorial text-4xl font-medium text-[#3E2B1F]">{fee(value as number | null)}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-7 text-sm leading-[1.8] text-[#7A4F2C]">Yıl, fiyatın kişi/oda esası ve güncelliği doğrulanmadan satın alma fiyatı olarak kullanılmaz.</p>
              </div>
            ):(
              <div className="border-y border-[#8E6B42]/30 py-12">
                <p className="font-editorial text-3xl">Bu süre için kaynakta ayrı fiyat tarifesi bulunmuyor.</p>
                <p className="mt-4 text-sm text-[#695542]">Güncel ücret, otel ve oda seçenekleri danışmanlıkta teyit edilir.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#21160E] py-24 text-[#F6F0E5] lg:py-32">
        <div className="lbk-container grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-[.12em] text-[#E0C58E]">HEP BİRLİKTE LEBBEYK DİYELİM</p>
            <h2 className="mt-6 font-editorial text-[clamp(3.4rem,6.5vw,8.3rem)] leading-[1.01]">
              Yolculuğunuzu <span className="italic text-[#E0C58E]">birlikte planlayalım.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
            <a href="#tur-fiyat-secimi" className="lbk-action">
              Oda Seçimi ve Fiyat Bilgisi <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link to="/on-rezervasyon" className="inline-flex items-center gap-3 border-b border-[#E0C58E]/50 pb-2 text-sm text-[#D7C5A5]">
              Genel Ön Rezervasyon <ArrowUpRight className="h-4 w-4"/>
            </Link>
          </div>
        </div>
      </section>
      <MobileTourBookingBar title={turkishDate(journey.departureDate)+' · '+journey.days+' Günlük Umre'} days={journey.days} departureDate={journey.departureDate} flightId={journey.id} />
    </>
  );
}
