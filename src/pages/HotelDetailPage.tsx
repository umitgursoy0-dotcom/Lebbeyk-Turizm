import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HOTELS } from '../data/editorialContent';
import { UMRAH_PROGRAMS } from '../data/programs';
import { PageMeta } from '../components/PageMeta';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';

export function HotelDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const hotel = HOTELS.find((h) => h.slug === slug);

  if (!hotel) {
    return (
      <section className="mx-auto max-w-[960px] px-6 py-24 text-center">
        <PageMeta title="Konaklama Kaydı Bulunamadı" description="Aradığınız konaklama kaydı bulunamadı." />
        <h1 className="font-editorial text-4xl text-[#F3ECE0]">Konaklama Kaydı Bulunamadı.</h1>
        <Link
          to="/konaklama"
          className="mt-8 inline-flex items-center gap-2 bg-[#B8975A] px-6 py-3 text-xs font-medium text-[#0B0A09]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Konaklama Sayfasına Dön</span>
        </Link>
      </section>
    );
  }

  const relatedPrograms = UMRAH_PROGRAMS.filter((p) =>
    hotel.relatedProgramSlugs.includes(p.slug),
  );

  return (
    <>
      <PageMeta title={hotel.name} description={hotel.summary} />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-12 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Link
            to="/konaklama"
            className="inline-flex items-center gap-2 text-xs text-[#D7C5A5]/75 hover:text-[#B8975A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Konaklama Standartları</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs tracking-[0.18em] text-[#B8975A]">
                {hotel.city} · {hotel.categoryLabel}
              </p>
              <h1 className="font-editorial text-4xl text-[#F3ECE0] sm:text-5xl">{hotel.name}</h1>
              <p className="text-base leading-relaxed text-[#D7C5A5]/85">{hotel.summary}</p>
              <div className="border border-[#B8975A]/30 bg-[#14100C] p-5 text-sm text-[#D7C5A5]/85">
                <p className="text-xs font-medium tracking-[0.12em] text-[#B8975A] mb-1.5">
                  DOĞRULANMIŞ VERİ İLKESİ
                </p>
                <p>{hotel.verifiedFactsNote}</p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ArchitecturalPlate
                variant={hotel.visualPlate}
                verifiedImageUrl={hotel.verifiedImageUrl}
                alt={hotel.name}
                caption={hotel.distanceContext}
                className="h-72 w-full lg:h-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-editorial text-3xl text-[#F3ECE0]">Öncelikli Uygunluk Kriterleri</h2>
            <ul className="space-y-3 text-sm text-[#D7C5A5]/85">
              {hotel.suitabilityTags.map((tag) => (
                <li key={tag} className="border-b border-[#D7C5A5]/12 pb-3">
                  {tag}
                </li>
              ))}
              <li className="border-b border-[#D7C5A5]/12 pb-3">{hotel.walkingAccessNote}</li>
              <li>{hotel.distanceContext}</li>
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-editorial text-3xl text-[#F3ECE0]">İlişkili Umre Program Kurguları</h2>
            <div className="space-y-4">
              {relatedPrograms.map((prog) => (
                <Link
                  key={prog.slug}
                  to={`/umre-programlari/${prog.slug}`}
                  className="flex items-center justify-between border border-[#D7C5A5]/15 bg-[#120E0B] p-5 transition-colors hover:border-[#B8975A]"
                >
                  <div>
                    <p className="text-xs text-[#B8975A] tabular-nums">{prog.durationDays} Gün</p>
                    <p className="mt-1 font-editorial text-2xl text-[#F3ECE0]">{prog.title}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#B8975A] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
