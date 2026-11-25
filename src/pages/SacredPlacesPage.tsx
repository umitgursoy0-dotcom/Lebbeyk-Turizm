import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SACRED_PLACES } from '../data/sacredPlaces';
import { PageMeta } from '../components/PageMeta';
import { EditorialMasthead } from '../components/design/EditorialMasthead';

export function SacredPlacesPage() {
  const [cityFilter, setCityFilter] = useState<'all' | 'Mekke' | 'Medine'>('all');
  const places = cityFilter === 'all'
    ? SACRED_PLACES
    : SACRED_PLACES.filter((place) => place.city === cityFilter);

  return (
    <>
      <PageMeta
        title="Ziyaret Noktaları"
        description="Mekke ve Medine’deki mukaddes ziyaret noktaları, doğrulanmış tarihî bilgiler, mimari bağlam ve ziyaret adabı arşivi."
      />
      <EditorialMasthead
        index="02"
        eyebrow="ZİYARET NOKTALARI · TARİHÎ VE MİMARİ ARŞİV"
        title="Mekânların hafızası."
        description="Her durakta doğrulanmış tarihî gerçekler ile kaynak atfı gerektiren siyer rivayetleri açık biçimde ayrıştırılarak sunulur."
        photo="makkah"
        tone="light"
      >
        <Link to="/mekke-medine" className="lbk-action lbk-action--text">
          Mekke & Medine'yi Keşfet <ArrowUpRight className="h-4 w-4" />
        </Link>
      </EditorialMasthead>

      <section className="lbk-section bg-[#0B0A09]">
        <div className="lbk-container">
          <div className="mb-12 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="lbk-overline">MİMARİ · TARİH · İNANÇ</p>
              <h2 className="lbk-section-title mt-4">
                Kutsal mekânları <span className="italic text-[#D9BA81]">tanıyın.</span>
              </h2>
            </div>
            <div role="tablist" aria-label="Şehir filtresi" className="lbk-filter-rail shrink-0">
              {(['all', 'Mekke', 'Medine'] as const).map((city) => (
                <button
                  key={city}
                  type="button"
                  role="tab"
                  aria-selected={cityFilter === city}
                  onClick={() => setCityFilter(city)}
                  className="lbk-filter-tab"
                >
                  {city === 'all' ? 'Tümü (' + SACRED_PLACES.length + ')' : city}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#D7C5A5]/18">
            {places.map((place, index) => (
              <article
                key={place.id}
                data-motion-reveal
                className="lbk-editorial-row group grid grid-cols-1 items-center gap-5 py-8 sm:py-10 lg:grid-cols-12 lg:gap-8 lg:py-12"
              >
                <div className="lg:col-span-1">
                  <p className="lbk-number">{String(index + 1).padStart(2, '0')}</p>
                </div>
                <div className="lg:col-span-5">
                  <p className="lbk-overline mb-3 !text-[#D7C5A5]/65">
                    {place.city} · {place.category}
                  </p>
                  <h3 className="font-editorial text-[clamp(2.4rem,4.25vw,5.4rem)] leading-[.99] text-[#F3ECE0] transition-colors duration-500 group-hover:text-[#D9BA81]">
                    <Link to={'/ziyaret-noktalari/' + place.slug}>{place.name}</Link>
                  </h3>
                </div>
                <p className="max-w-[540px] text-sm leading-[1.95] text-[#D7C5A5]/72 lg:col-span-4">
                  {place.shortDescription}
                </p>
                <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:justify-end">
                  <p className="hidden font-mono text-[10px] leading-[1.6] text-[#D7C5A5]/50 lg:block">
                    {place.coordinatesLabel}
                  </p>
                  <Link
                    to={'/ziyaret-noktalari/' + place.slug}
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#B8975A]/40 text-[#D9BA81] transition-[transform,background] duration-500 hover:translate-x-1 hover:bg-[#B8975A]/10"
                    aria-label={place.name + ' tarihî dosyasını oku'}
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
