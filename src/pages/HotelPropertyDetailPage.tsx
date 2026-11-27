import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, MapPin } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { publishedHotels } from '../data/trustContent';
import { SiteMedia } from '../components/media/SiteMedia';
import { BRAND_ASSETS } from '../data/brandAssets';

export function HotelPropertyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const hotel = publishedHotels().find((record) => record.slug === slug);

  if (!hotel) {
    return (
      <section className="min-h-[70vh] bg-[#F6F0E5] py-44 text-[#241A13]">
        <div className="lbk-container">
          <PageMeta title="Otel Kaydı Bulunamadı" description="Aradığınız doğrulanmış otel kaydı bulunamadı." />
          <p className="font-mono text-xs tracking-[.13em] text-[#785632]">KONAKLAMA / 404</p>
          <h1 className="mt-7 max-w-[850px] font-editorial text-[clamp(3.6rem,6.3vw,7rem)] leading-[1.03]">
            Doğrulanmış otel kaydı bulunamadı.
          </h1>
          <p className="mt-7 max-w-xl text-base leading-[1.8] text-[#655344]">
            Otel bilgileri yalnızca güncel kaynaklar doğrulandığında yayına alınır.
          </p>
          <Link to="/otellerimiz" className="mt-10 inline-flex items-center gap-3 border-b border-[#80582E] pb-2 text-sm font-semibold text-[#5C3C1B]">
            <ArrowLeft className="h-4 w-4"/> Otellerimiz ve Konaklama
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageMeta title={hotel.name + ' — Konaklama'} description={hotel.summary} />
      <section className="lbk-sand-field bg-[#F6F0E5] pb-20 pt-36 text-[#241A13] lg:pb-28 lg:pt-44">
        <div className="lbk-container">
          <Link to="/otellerimiz" className="inline-flex items-center gap-3 text-sm font-medium text-[#77542D]">
            <ArrowLeft className="h-4 w-4"/> Otellerimiz
          </Link>
          <p className="mt-12 font-mono text-xs tracking-[.13em] text-[#795A33]">{hotel.city}{hotel.district ? ' / ' + hotel.district : ''}</p>
          <div className="mt-4 grid gap-9 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-editorial text-[clamp(3.8rem,7.5vw,8.5rem)] leading-[1.02]">{hotel.name}</h1>
            </div>
            <p className="text-base leading-[1.9] text-[#5F4D3E] lg:col-span-4">{hotel.summary}</p>
          </div>
          <div className="mt-16 grid gap-4 md:grid-cols-12">
            {hotel.heroImageUrl ? (
              <SiteMedia src={hotel.heroImageUrl}
                fallback={hotel.city === 'Mekke' ? BRAND_ASSETS.makkahEditorialPhotoUrl : BRAND_ASSETS.madinahEditorialPhotoUrl}
                alt={hotel.name + ' · Lebbeyk tanıtım görseli'}
                className="max-h-[700px] w-full object-cover object-top md:col-span-12" />
            ) : (
              <div className="flex min-h-[320px] items-center justify-center bg-[#DDD0BC] text-sm text-[#745D47] md:col-span-12">
                Onaylı otel görseli bulunmuyor.
              </div>
            )}
            {hotel.galleryUrls.map((src,i)=>(
              <img data-image-reveal key={src} src={src} alt={hotel.name + ' galeri görseli ' + (i+1)}
                loading="lazy" className="aspect-[4/3] w-full object-cover md:col-span-4" />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#261B14] py-20 text-[#F6F0E5] lg:py-28">
        <div className="lbk-container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#D7BD88]">KONAKLAMA AYRINTILARI</p>
            <h2 className="mt-5 font-editorial text-[clamp(2.8rem,5.2vw,5.5rem)] leading-[1.04]">Her ayrıntıda <span className="italic text-[#D7BD88]">özen.</span></h2>
            <p className="mt-6 max-w-md text-base leading-[1.85] text-[#E7D9C6]/82">{hotel.accessNote ?? 'Güncel erişim koşulları danışmanlıkla teyit edilir.'}</p>
            {hotel.walkingDistanceMeters !== undefined && (
              <p className="mt-6 inline-flex items-center gap-3 text-sm text-[#E7D9C6]">
                <MapPin className="h-4 w-4 text-[#D7BD88]"/> Doğrulanmış yürüme mesafesi: {hotel.walkingDistanceMeters} m
              </p>
            )}
          </div>
          <div className="lbk-glass lbk-glass--obsidian space-y-12 p-7 lg:col-span-7">
            <div>
              <h3 className="font-editorial text-4xl">Oda & Olanaklar</h3>
              <ul className="mt-7 grid gap-5 sm:grid-cols-2">
                {[...hotel.roomTypes,...hotel.amenities].map((item)=>(
                  <li key={item} className="flex items-start gap-3 border-b border-[#E7D9C6]/20 pb-4 text-sm leading-[1.7] text-[#F3ECE0]/84">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#D7BD88]" />{item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-[#E7D9C6]/23 pt-7">
              <p className="font-mono text-xs text-[#D7BD88]">DOĞRULAMA & ŞEFFAFLIK</p>
              <p className="mt-4 text-sm leading-[1.85] text-[#E7D9C6]/78">
                Son doğrulama: {new Date(hotel.lastVerifiedAt + 'T00:00:00').toLocaleDateString('tr-TR')} · Kaynak: {hotel.sourceLicenseNote}.
              </p>
              <a href={hotel.sourceUrl} target="_blank" rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 border-b border-[#D7BD88]/70 pb-2 text-sm text-[#E7D9C6]">
                Otel Doğrulama Kaynağı <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <Link to="/on-rezervasyon" className="lbk-action">
              Konaklama Danışmanlığı <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
