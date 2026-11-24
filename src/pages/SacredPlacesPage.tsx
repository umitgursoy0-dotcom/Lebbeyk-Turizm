import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SACRED_PLACES } from '../data/sacredPlaces';
import { PageMeta } from '../components/PageMeta';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';

export function SacredPlacesPage() {
  const [cityFilter, setCityFilter] = useState<'all' | 'Mekke' | 'Medine'>('all');

  const places =
    cityFilter === 'all'
      ? SACRED_PLACES
      : SACRED_PLACES.filter((place) => place.city === cityFilter);

  return (
    <>
      <PageMeta
        title="Ziyaret Noktaları"
        description="Mekke ve Medine’deki mukaddes ziyaret noktaları, doğrulanmış tarihî bilgiler, mimari bağlam ve ziyaret adabı arşivi."
      />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs tracking-[0.2em] text-[#B8975A]">
                ZİYARET NOKTALARI · TARİHÎ VE MİMARİ ARŞİV
              </p>
              <h1 className="font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
                Kutsal Mekânların Hafızası.
              </h1>
              <p className="text-sm leading-relaxed text-[#D7C5A5]/82 sm:text-base">
                Her durakta doğrulanmış tarihî gerçekler ile kaynak atfı gerektiren siyer rivayetleri
                açık biçimde ayrıştırılarak sunulur.
              </p>
            </div>

            <div role="tablist" aria-label="Şehir filtresi" className="flex border border-[#D7C5A5]/20 bg-[#120E0B] p-1 self-start">
              {(['all', 'Mekke', 'Medine'] as const).map((city) => (
                <button
                  key={city}
                  type="button"
                  role="tab"
                  aria-selected={cityFilter === city}
                  onClick={() => setCityFilter(city)}
                  className={`px-4 py-2 text-xs transition-colors whitespace-nowrap ${
                    cityFilter === city
                      ? 'bg-[#B8975A] font-medium text-[#0B0A09]'
                      : 'text-[#D7C5A5]/80 hover:text-[#F3ECE0]'
                  }`}
                >
                  {city === 'all' ? `Tümü (${SACRED_PLACES.length})` : city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-6 md:grid-cols-2 lg:px-10">
          {places.map((place, index) => (
            <article
              key={place.id}
              className="flex flex-col border border-[#D7C5A5]/15 bg-[#120E0B]"
            >
              <ArchitecturalPlate
                variant={place.visualPlate}
                verifiedImageUrl={place.verifiedImageUrl}
                alt={place.name}
                caption={`${place.city} · ${place.coordinatesLabel}`}
                className="aspect-[16/9] w-full"
              />
              <div className="flex flex-1 flex-col justify-between p-7 space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8975A]">
                    <span className="font-mono tabular-nums">0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{place.city}</span>
                    <span aria-hidden="true">·</span>
                    <span>{place.category}</span>
                  </div>
                  <h2 className="font-editorial text-3xl text-[#F3ECE0]">
                    <Link
                      to={`/ziyaret-noktalari/${place.slug}`}
                      className="transition-colors hover:text-[#B8975A]"
                    >
                      {place.name}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-[#D7C5A5]/82">
                    {place.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[#D7C5A5]/12 pt-4">
                  <span className="font-mono text-xs text-[#D7C5A5]/55 tabular-nums">
                    {place.coordinatesLabel}
                  </span>
                  <Link
                    to={`/ziyaret-noktalari/${place.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8975A] transition-colors hover:text-[#F3ECE0]"
                  >
                    <span>Tarihî Dosyayı Oku</span>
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
