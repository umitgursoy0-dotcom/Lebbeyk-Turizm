import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin, Building2 } from 'lucide-react';
import { HOTELS } from '../data/editorialContent';
import { publishedHotels } from '../data/trustContent';
import { PageMeta } from '../components/PageMeta';
import { SiteMedia, mediaPath } from '../components/media/SiteMedia';
import { BRAND_ASSETS } from '../data/brandAssets';

const portfolio = publishedHotels();
const options = [
  { value: 'all', label: 'İki Şehir' },
  { value: 'Mekke', label: 'Mekke' },
  { value: 'Medine', label: 'Medine' },
] as const;

export function AccommodationPage() {
  const [city, setCity] = useState<(typeof options)[number]['value']>('all');
  const hotels = city === 'all' ? portfolio : portfolio.filter((hotel) => hotel.city === city);
  const standards = city === 'all' ? HOTELS : HOTELS.filter((hotel) => hotel.city === city);

  return (
    <>
      <PageMeta
        title="Otellerimiz & Konaklama — Lebbeyk Turizm"
        description="Mekke ve Medine otelleri, konaklama yaklaşımımız, doğrulanmış otel kayıtları ve şehir bazında konaklama standartları."
      />

      {/* Calm spatial editorial hero: hotel-like atmosphere, NOT a false hotel photograph. */}
      <section className="relative isolate min-h-[600px] overflow-hidden bg-[#E9DDCA] text-[#241A13] lg:min-h-[730px]">
        <SiteMedia
          src={mediaPath('hospitality-atmosphere.webp')}
          fallback={BRAND_ASSETS.madinahEditorialPhotoUrl}
          alt=""
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-[72%] object-cover opacity-35"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-[68%] opacity-90"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 47% 50% at 80% 50%,rgba(221,185,123,.7),transparent 80%),linear-gradient(118deg,transparent 10%,rgba(172,126,65,.13) 67%,rgba(83,56,30,.27) 100%)',
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-[-14%] hidden w-[58%] items-end justify-center lg:flex">
          <div className="absolute bottom-[-120px] h-[92%] w-[83%] rounded-t-[45%] border-[42px] border-[#B89C73]/17 bg-gradient-to-t from-[#B08C5A]/20 to-[#F6F0E5]/10 shadow-[0_0_130px_rgba(136,95,45,.07)]" />
          <div className="absolute bottom-[-120px] h-[76%] w-[59%] rounded-t-[46%] border-[20px] border-[#896642]/12" />
        </div>
        <div className="lbk-container relative z-10 flex min-h-[600px] flex-col justify-end pb-24 pt-36 lg:min-h-[730px] lg:pb-28">
          <p className="font-mono text-xs tracking-[.13em] text-[#77542D]">
            LEBBEYK / MEKKE & MEDİNE KONAKLAMA
          </p>
          <h1 className="mt-7 max-w-[990px] font-editorial text-[clamp(4.4rem,9.3vw,10rem)] leading-[.97] tracking-[-.025em]">
            Otellerimiz <span className="block italic text-[#84603A]">& Konaklama.</span>
          </h1>
          <p className="mt-8 max-w-[680px] text-base leading-[1.9] text-[#514133] sm:text-lg">
            Kutsal şehirlerde rahat bir dinlenme, ibadete ayrılan zamanı da güzelleştirir.
            Konaklama yaklaşımımızı ve teyit edilen otel seçeneklerimizi keşfedin.
          </p>
          <div className="mt-10 flex flex-wrap gap-7 text-xs font-medium tracking-[.04em] text-[#715A43]">
            <span>MEKKE</span><span className="text-[#987E5B]">/</span><span>MEDİNE</span><span className="text-[#987E5B]">/</span><span>ŞEFFAF BİLGİ</span>
          </div>
        </div>
      </section>

      <section className="lbk-sand-field bg-[#F6F0E5] py-20 text-[#241A13] lg:py-28">
        <div className="lbk-container">
          <div className="flex flex-wrap items-end justify-between gap-9 border-b border-[#8B7252]/25 pb-9">
            <div>
              <p className="font-mono text-xs tracking-[.1em] text-[#77542D]">KONAKLAMA ATLASI</p>
              <h2 className="mt-4 font-editorial text-[clamp(3rem,5.4vw,6rem)] leading-[1.02]">
                Size uygun <span className="italic text-[#8A6234]">mekânı keşfedin.</span>
              </h2>
            </div>
            <div role="group" aria-label="Konaklama şehri filtresi" className="lbk-glass lbk-glass--ivory lbk-glass--compact flex flex-wrap gap-x-5 gap-y-2 p-2">
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={city === option.value}
                  onClick={() => setCity(option.value)}
                  className={
                    'border-b-2 px-1 py-3 text-sm font-semibold transition-colors duration-300 ' +
                    (city === option.value
                      ? 'border-[#825C2E] text-[#241A13]'
                      : 'border-transparent text-[#866F58] hover:border-[#B8975A] hover:text-[#38271B]')
                  }
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-end justify-between gap-7">
            <div>
              <p className="font-mono text-xs tracking-[.12em] text-[#75522D]">DOĞRULANMIŞ OTEL PORTFÖYÜ</p>
              <h3 className="mt-3 font-editorial text-[clamp(2.3rem,4.1vw,4.9rem)] leading-[1.07]">
                Konaklama <span className="italic">portföyümüz.</span>
              </h3>
            </div>
            <span className="font-mono text-xs text-[#776351]">
              {String(hotels.length).padStart(2, '0')} TANITILAN OTEL
            </span>
          </div>

          {hotels.length === 0 ? (
            <div className="mt-9 grid gap-8 border-y border-[#8B7252]/22 py-12 lg:grid-cols-12 lg:items-center">
              <Building2 className="h-12 w-12 text-[#927247]/55 lg:col-span-2" strokeWidth={.9} aria-hidden="true" />
              <div className="lg:col-span-7">
                <h4 className="font-editorial text-3xl leading-[1.15] sm:text-4xl">Otel kayıtları doğrulanıyor.</h4>
                <p className="mt-4 max-w-[650px] text-base leading-[1.85] text-[#65513E]">
                  Şu anda teyit edilmiş otel portföyü yayımlanmıyor. Kesin otel adı, görsel,
                  erişim mesafesi ve hizmet koşulları onaylanınca burada şehir bazında listelenecek.
                  Aşağıda konaklama kriterlerimizi inceleyebilirsiniz.
                </p>
              </div>
              <Link to="/iletisim" className="inline-flex items-center gap-3 border-b border-[#75512D] pb-2 text-sm font-semibold text-[#593A1D] lg:col-span-3 lg:justify-self-end">
                Otel Bilgisi İsteyin <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="mt-12 space-y-10 lg:space-y-16">
              {hotels.map((hotel, index) => (
                <article key={hotel.id} data-motion-reveal className={'group grid overflow-hidden rounded-[30px] border border-[#AC8A62]/28 bg-[#FAF4EB] shadow-[0_22px_75px_rgba(74,43,20,.07)] lg:min-h-[490px] lg:grid-cols-12'}>
                  <div data-image-reveal className={'relative min-h-[300px] overflow-hidden bg-[#DBCCB4] sm:min-h-[410px] lg:col-span-7 ' + (index % 2 === 1 ? 'lg:order-2' : '')}>
                    {hotel.heroImageUrl ? (
                      <SiteMedia
                        src={hotel.heroImageUrl}
                        fallback={hotel.city === 'Mekke' ? BRAND_ASSETS.makkahEditorialPhotoUrl : BRAND_ASSETS.madinahEditorialPhotoUrl}
                        alt={hotel.name + ' – Lebbeyk tarafından sağlanan otel tanıtım görseli'}
                        className="h-full w-full object-cover object-top transition-transform duration-[1100ms] ease-out motion-reduce:transition-none group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#E7D8C1] to-[#B99A72] text-[#715235]/45"><Building2 className="h-24 w-24" strokeWidth={.8}/></div>
                    )}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140F0C]/30 to-transparent"/>
                    <span className="absolute bottom-5 left-6 font-mono text-[10px] tracking-[.16em] text-[#FFF7E7]">LEBBEYK / {hotel.city.toLocaleUpperCase('tr-TR')} KONAKLAMA</span>
                  </div>
                  <div className="flex flex-col justify-between gap-10 p-7 sm:p-12 lg:col-span-5 lg:p-14">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#99764E]/25 pb-5">
                        <p className="font-mono text-[11px] tracking-[.15em] text-[#9B7649]">OTEL PORTFÖYÜ / {String(index+1).padStart(2,'0')}</p>
                        <span className="font-mono text-[10px] text-[#8C704F]">{hotel.city}</span>
                      </div>
                      <p className="mt-8 font-mono text-[11px] tracking-[.12em] text-[#89653B]">{hotel.city}{hotel.district ? ' / ' + hotel.district : ''}</p>
                      <h4 className="mt-4 font-editorial text-[clamp(2.55rem,4.1vw,5.3rem)] leading-[1.03] text-[#35261A]">{hotel.name}</h4>
                      <p className="mt-6 text-sm leading-[1.9] text-[#655341]">{hotel.summary}</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-5 border-t border-[#9B7853]/20 pt-6">
                      <span className="inline-flex items-center gap-2 text-xs text-[#7A6044]"><MapPin className="h-4 w-4"/>{hotel.city}</span>
                      <Link to={'/otellerimiz/' + hotel.slug} className="inline-flex items-center gap-2 border-b border-[#9A754A] pb-2 text-sm font-semibold text-[#6B4824]">Otel Detayını Keşfet <ArrowUpRight className="h-4 w-4"/></Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-24 flex flex-wrap items-end justify-between gap-7">
            <div>
              <p className="font-mono text-xs tracking-[.12em] text-[#75522D]">KONAKLAMA ANLAYIŞIMIZ</p>
              <h3 className="mt-4 font-editorial text-[clamp(2.9rem,5vw,5.9rem)] leading-[1.05]">
                İki şehir. <span className="italic text-[#8A6234]">Özenli bir yaklaşım.</span>
              </h3>
            </div>
            <p className="max-w-[380px] text-sm leading-[1.9] text-[#665343]">
              Aşağıdaki kayıtlar belirli bir otele ait değildir;
              planlama sırasında değerlendirdiğimiz konaklama kriterlerini açıklar.
            </p>
          </div>

          <div className="mt-12 border-t border-[#886A4A]/25">
            {standards.map((standard, index) => (
              <article key={standard.id} data-motion-reveal className="group grid gap-6 border-b border-[#886A4A]/25 py-11 lg:grid-cols-12 lg:items-start lg:gap-10 lg:py-14">
                <div className="lg:col-span-1">
                  <p className="font-mono text-xs text-[#825C2E]">{String(index + 1).padStart(2,'0')}</p>
                </div>
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs tracking-[.09em] text-[#8C663A]">{standard.city} / KONAKLAMA KRİTERİ</p>
                  <h4 className="mt-5 max-w-[600px] font-editorial text-[clamp(2.45rem,4.1vw,5rem)] leading-[1.045] transition-colors duration-500 group-hover:text-[#946C3C]">
                    {standard.name}
                  </h4>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-base leading-[1.9] text-[#594737]">{standard.summary}</p>
                  <p className="mt-5 font-mono text-xs leading-[1.8] text-[#826A53]">{standard.distanceContext}</p>
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                    {standard.suitabilityTags.map((tag) => <span key={tag} className="text-xs text-[#7A624A]">{tag}</span>)}
                  </div>
                </div>
                <Link
                  to={'/konaklama/' + standard.slug}
                  aria-label={standard.name + ' kriterlerini incele'}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#8C6B45]/50 text-[#63401F] transition-transform hover:translate-x-1 lg:col-span-1 lg:justify-self-end"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </article>
            ))}
          </div>
          <div className="lbk-glass lbk-glass--obsidian mt-16 flex flex-wrap items-center justify-between gap-6 px-8 py-10 text-[#F6F0E5] sm:px-12">
            <div>
              <p className="font-mono text-xs text-[#D7BD88]">KONAKLAMA DANIŞMANLIĞI</p>
              <h3 className="mt-3 font-editorial text-4xl">Size uygun seçenekleri birlikte değerlendirelim.</h3>
            </div>
            <Link to="/on-rezervasyon" className="lbk-action">
              Yolculuğu Planlayın <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
