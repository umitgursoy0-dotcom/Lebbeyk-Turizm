import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HOTELS } from '../data/editorialContent';
import { PageMeta } from '../components/PageMeta';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';

export function AccommodationPage() {
  const [city, setCity] = useState<'all' | 'Mekke' | 'Medine'>('all');

  const items = city === 'all' ? HOTELS : HOTELS.filter((h) => h.city === city);

  return (
    <>
      <PageMeta
        title="Konaklama Standartları"
        description="Mekke ve Medine konaklama standartlarımız, yürüme erişimi kriterlerimiz ve şeffaf otel doğrulama ilkemiz."
      />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs tracking-[0.2em] text-[#B8975A]">
                KONAKLAMA · DOĞRULANMIŞ MESAFE VE HUZUR STANDARDI
              </p>
              <h1 className="font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
                İbadet Arasında Sakin Bir Dinlenme Alanı.
              </h1>
              <p className="text-sm leading-relaxed text-[#D7C5A5]/82 sm:text-base">
                Sözleşmesi henüz kesinleşmemiş otel isimlerini veya tahmini mesafe rakamlarını
                yayınlamıyoruz. Aşağıda Mekke ve Medine’de uyguladığımız konaklama sınıflarını
                inceleyebilir, döneminize göre doğrulanmış otel listesi talep edebilirsiniz.
              </p>
            </div>

            <div role="tablist" aria-label="Konaklama şehri" className="flex border border-[#D7C5A5]/20 bg-[#120E0B] p-1 self-start">
              {(['all', 'Mekke', 'Medine'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={city === option}
                  onClick={() => setCity(option)}
                  className={`px-4 py-2 text-xs transition-colors ${
                    city === option
                      ? 'bg-[#B8975A] font-medium text-[#0B0A09]'
                      : 'text-[#D7C5A5]/80 hover:text-[#F3ECE0]'
                  }`}
                >
                  {option === 'all' ? 'İki Şehir' : option}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto max-w-[1380px] space-y-8 px-6 lg:px-10">
          {items.map((hotel) => (
            <article
              key={hotel.id}
              className="grid grid-cols-1 items-stretch border border-[#D7C5A5]/15 bg-[#120E0B] lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <ArchitecturalPlate
                  variant={hotel.visualPlate}
                  verifiedImageUrl={hotel.verifiedImageUrl}
                  alt={hotel.name}
                  caption={`${hotel.city} · ${hotel.categoryLabel}`}
                  className="h-64 w-full lg:h-full"
                />
              </div>
              <div className="flex flex-col justify-between p-7 lg:col-span-7 lg:p-10 space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#B8975A]">
                    <span>{hotel.city}</span>
                    <span aria-hidden="true">·</span>
                    <span>{hotel.categoryLabel}</span>
                  </div>
                  <h2 className="font-editorial text-3xl text-[#F3ECE0]">
                    <Link
                      to={`/konaklama/${hotel.slug}`}
                      className="transition-colors hover:text-[#B8975A]"
                    >
                      {hotel.name}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-[#D7C5A5]/85">{hotel.summary}</p>
                  <p className="text-xs text-[#D7C5A5]/65">
                    Erişim Notu: {hotel.distanceContext} · {hotel.walkingAccessNote}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D7C5A5]/12 pt-5">
                  <p className="text-xs text-[#D7C5A5]/70">
                    {hotel.suitabilityTags.join(' · ')}
                  </p>
                  <Link
                    to={`/konaklama/${hotel.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#B8975A] hover:text-[#F3ECE0] whitespace-nowrap"
                  >
                    <span>Standart Detayını Gör</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
