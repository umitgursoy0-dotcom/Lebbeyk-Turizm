import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { HOTELS } from '../data/editorialContent';
import { UMRAH_PROGRAMS } from '../data/programs';
import { PageMeta } from '../components/PageMeta';

export function HotelDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const standard = HOTELS.find((record) => record.slug === slug);

  if (!standard) {
    return (
      <section className="min-h-[70vh] bg-[#F6F0E5] py-44 text-[#241A13]">
        <div className="lbk-container">
          <PageMeta title="Konaklama Kaydı Bulunamadı" description="Aradığınız konaklama kaydı bulunamadı." />
          <h1 className="font-editorial text-[clamp(3.4rem,6vw,7rem)] leading-[1.02]">
            Konaklama kaydı bulunamadı.
          </h1>
          <Link to="/otellerimiz" className="mt-9 inline-flex items-center gap-3 border-b border-[#78552D] pb-2 text-sm font-semibold text-[#5C3C1B]">
            <ArrowLeft className="h-4 w-4" /> Otellerimiz ve Konaklama
          </Link>
        </div>
      </section>
    );
  }

  const relatedPrograms = UMRAH_PROGRAMS.filter((program) =>
    standard.relatedProgramSlugs.includes(program.slug),
  );

  return (
    <>
      <PageMeta title={standard.name} description={standard.summary} />
      <section className="relative isolate overflow-hidden bg-[#F6F0E5] pb-20 pt-36 text-[#241A13] lg:pb-28 lg:pt-44">
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-[48%] opacity-60"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse at 80% 42%,rgba(195,156,95,.24),transparent 78%)' }}
        />
        <div className="lbk-container relative">
          <Link to="/otellerimiz" className="inline-flex items-center gap-3 text-sm font-medium text-[#74532D]">
            <ArrowLeft className="h-4 w-4" /> Otellerimiz ve Konaklama
          </Link>
          <p className="mt-12 font-mono text-xs tracking-[.13em] text-[#79582C]">
            {standard.city.toLocaleUpperCase('tr-TR')} / KONAKLAMA KRİTERİ
          </p>
          <h1 className="mt-6 max-w-[1190px] font-editorial text-[clamp(3.3rem,7vw,8.6rem)] leading-[1.035] tracking-[-.022em]">
            {standard.name}
          </h1>
          <p className="mt-9 max-w-[730px] text-lg leading-[1.85] text-[#574537]">
            {standard.summary}
          </p>
          <div className="mt-14 grid gap-8 border-t border-[#8B7252]/25 pt-7 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="font-mono text-xs text-[#77542D]">ŞEHİR</p>
              <p className="mt-3 font-editorial text-3xl">{standard.city}</p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#77542D]">ERİŞİM</p>
              <p className="mt-3 text-base leading-[1.7]">{standard.walkingAccessNote}</p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#77542D]">DOĞRULAMA DURUMU</p>
              <p className="mt-3 text-base leading-[1.7]">Otel adı ve kesin mesafe teyidi bekleniyor</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#261B14] py-20 text-[#F6F0E5] lg:py-28">
        <div className="lbk-container grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[.12em] text-[#D7BD88]">KONAKLAMA DEĞERLENDİRMESİ</p>
            <h2 className="mt-6 max-w-[520px] font-editorial text-[clamp(3rem,5vw,6rem)] leading-[1.03]">
              Her ayrıntı <span className="italic text-[#D7BD88]">önemlidir.</span>
            </h2>
            <p className="mt-7 max-w-[550px] text-base leading-[1.9] text-[#E7D9C6]/78">
              {standard.verifiedFactsNote}
            </p>
          </div>
          <div className="space-y-12 lg:col-span-7">
            <div>
              <h3 className="font-editorial text-4xl">Öncelikli kriterler</h3>
              <ul className="mt-8 space-y-5">
                {standard.suitabilityTags.map((tag) => (
                  <li key={tag} className="flex gap-4 border-b border-[#E7D9C6]/17 pb-5 text-base text-[#E7D9C6]/86">
                    <Check className="h-5 w-5 shrink-0 text-[#D7BD88]" /> {tag}
                  </li>
                ))}
              </ul>
              <p className="mt-9 text-sm leading-[1.9] text-[#E7D9C6]/65">{standard.distanceContext}</p>
            </div>
            <div className="border-t border-[#E7D9C6]/17 pt-10">
              <h3 className="font-editorial text-4xl">İlgili yolculuk planlamaları</h3>
              <div className="mt-7 border-t border-[#E7D9C6]/17">
                {relatedPrograms.map((program) => (
                  <Link
                    key={program.slug}
                    to={'/umre-programlari/' + program.slug}
                    className="group flex items-center justify-between gap-7 border-b border-[#E7D9C6]/17 py-5"
                  >
                    <span>
                      <span className="block font-mono text-xs text-[#D7BD88]">{program.durationDays} GÜN · PLANLAMA KURGUSU</span>
                      <span className="mt-2 block font-editorial text-2xl leading-[1.1] text-[#F6F0E5] transition-colors group-hover:text-[#D7BD88]">
                        {program.title}
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#D7BD88]" />
                  </Link>
                ))}
              </div>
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
