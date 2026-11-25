import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MADINAH_SCENE_CONFIG, MAKKAH_SCENE_CONFIG } from '../data/scenes3d';
import { SACRED_PLACES } from '../data/sacredPlaces';
import { PageMeta } from '../components/PageMeta';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';

const ArchitecturalExplorer3D = lazy(() =>
  import('../components/three/ArchitecturalExplorer3D').then((m) => ({
    default: m.ArchitecturalExplorer3D,
  })),
);

export function MakkahMadinahPage() {
  const [activeCityScene, setActiveCityScene] = useState<'makkah' | 'madinah'>('makkah');

  return (
    <>
      <PageMeta
        title="Mekke & Medine — İki Şehir Mimarisi ve Atmosferi"
        description="Mekke-i Mükerreme’nin vakarı ve Medine-i Münevvere’nin sükûneti. İki kutsal şehrin mimari dili, 3D keşfi ve ziyaret durakları."
      />

      {/* Editorial Two-City Opening */}
      <section className="border-b border-[#D7C5A5]/15 bg-[#0B0A09] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <p className="text-xs tracking-[0.22em] text-[#B8975A]">
            İKİ ŞEHİR · MİMARİ VE MANEVİ DİYALOG
          </p>
          <h1 className="mt-3 max-w-4xl font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
            Mekke’nin Heybetinden Medine’nin Sükûnetine.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#D7C5A5]/85 sm:text-base">
            Umre yolculuğu iki farklı mimari ve ruhsal iklim arasında kurulan bir köprüdür. Mekke’de
            Kâbe ekseninde yoğunlaşan vakar; Medine’de Mescid-i Nebevî’nin avlularında yumuşayan
            aydınlık bir huzura dönüşür.
          </p>

          {/* Diptych Comparison */}
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Makkah Column (Obsidian & Gold) */}
            <article className="border border-[#D7C5A5]/18 bg-[#120E0B]">
              <ArchitecturalPlate
                variant="kaaba-axis"
                alt="Mekke-i Mükerreme Kâbe ekseni mimari çizimi"
                caption="Mekke-i Mükerreme · 21°25′K · Kıble Ekseni"
                className="aspect-[16/10] w-full"
              />
              <div className="p-8 space-y-4">
                <p className="text-xs tracking-[0.16em] text-[#B8975A]">01 · MEKKE-İ MÜKERREME</p>
                <h2 className="font-editorial text-3xl text-[#F3ECE0]">
                  Merkez, Yöneliş ve Tavafın Ritmi
                </h2>
                <p className="text-sm leading-relaxed text-[#D7C5A5]/85">
                  Sarp Hicaz dağlarının çevrelediği vadide yükselen Mescid-i Haram, yeryüzündeki tüm
                  müminlerin yöneldiği ortak eksendir. Gece ve gündüzün hiç durmayan tavaf akışı,
                  insana zamanın ötesinde bir dinginlik hissettirir.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  {SACRED_PLACES.filter((p) => p.city === 'Mekke').map((place) => (
                    <Link
                      key={place.slug}
                      to={`/ziyaret-noktalari/${place.slug}`}
                      className="text-xs text-[#B8975A] underline underline-offset-4 hover:text-[#F3ECE0]"
                    >
                      {place.name}
                    </Link>
                  ))}
                </div>
              </div>
            </article>

            {/* Madinah Column (Warm Ivory & Emerald) */}
            <article className="border border-[#1C1410]/15 bg-[#F3ECE0] text-[#1C1410]">
              <ArchitecturalPlate
                variant="nabawi-dome"
                alt="Medine-i Münevvere Kubbe-i Hadra mimari çizimi"
                caption="Medine-i Münevvere · 24°28′K · Mescid-i Nebevî"
                className="aspect-[16/10] w-full"
              />
              <div className="p-8 space-y-4">
                <p className="text-xs tracking-[0.16em] text-[#1E543B]">02 · MEDİNE-İ MÜNEVVERE</p>
                <h2 className="font-editorial text-3xl text-[#1C1410]">
                  Işık, Nezaket ve Ravza Sükûneti
                </h2>
                <p className="text-sm leading-relaxed text-[#1C1410]/80">
                  Mescid-i Nebevî’nin geniş mermer avluları, gölgelik şemsiyeleri ve Kubbe-i
                  Hadra’nın zarafetiyle Medine, ziyaretçisini alçak sesli bir tefekkür ve derin bir
                  vefa duygusuyla karşılar.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  {SACRED_PLACES.filter((p) => p.city === 'Medine').map((place) => (
                    <Link
                      key={place.slug}
                      to={`/ziyaret-noktalari/${place.slug}`}
                      className="text-xs font-medium text-[#1E543B] underline underline-offset-4 hover:text-[#1C1410]"
                    >
                      {place.name}
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Switchable Interactive 3D Exhibition */}
      <section className="bg-[#120E0B] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10 space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#B8975A]">ETKİLEŞİMLİ 3D KEŞİF</p>
              <h2 className="mt-2 font-editorial text-3xl text-[#F3ECE0] sm:text-4xl">
                İki Kutsal Mescidi 3D Ortamda Karşılaştırın
              </h2>
            </div>
            <div role="tablist" aria-label="3D şehir seçimi" className="lbk-glass lbk-glass--obsidian lbk-glass--compact flex gap-1 p-1">
              <button
                type="button"
                role="tab"
                aria-selected={activeCityScene === 'makkah'}
                onClick={() => setActiveCityScene('makkah')}
                className={`px-5 py-2 text-xs font-medium transition-colors ${
                  activeCityScene === 'makkah'
                    ? 'bg-[#B8975A] text-[#0B0A09]'
                    : 'text-[#D7C5A5] hover:text-[#F3ECE0]'
                }`}
              >
                Mekke · Mescid-i Haram
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCityScene === 'madinah'}
                onClick={() => setActiveCityScene('madinah')}
                className={`px-5 py-2 text-xs font-medium transition-colors ${
                  activeCityScene === 'madinah'
                    ? 'bg-[#F3ECE0] text-[#1C1410]'
                    : 'text-[#D7C5A5] hover:text-[#F3ECE0]'
                }`}
              >
                Medine · Mescid-i Nebevî
              </button>
            </div>
          </div>

          <Suspense
            fallback={
              <div className="flex h-[560px] items-center justify-center border border-[#D7C5A5]/15 text-sm text-[#D7C5A5]">
                3D mimari sahne yükleniyor...
              </div>
            }
          >
            <ArchitecturalExplorer3D
              key={activeCityScene}
              config={activeCityScene === 'makkah' ? MAKKAH_SCENE_CONFIG : MADINAH_SCENE_CONFIG}
            />
          </Suspense>

          <div className="flex justify-end pt-4">
            <Link
              to="/ziyaret-noktalari"
              className="inline-flex items-center gap-2 text-xs text-[#B8975A] hover:text-[#F3ECE0]"
            >
              <span>Tüm Ziyaret Noktaları İndeksini Görüntüle</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
