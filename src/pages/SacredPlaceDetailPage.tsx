import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';
import { SACRED_PLACES } from '../data/sacredPlaces';
import { PageMeta } from '../components/PageMeta';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';

export function SacredPlaceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const place = SACRED_PLACES.find((p) => p.slug === slug);

  if (!place) {
    return (
      <section className="mx-auto max-w-[960px] px-6 py-24 text-center">
        <PageMeta
          title="Ziyaret Noktası Bulunamadı"
          description="Aradığınız ziyaret noktası kaydı bulunamadı."
        />
        <h1 className="font-editorial text-4xl text-[#F3ECE0]">Ziyaret Noktası Bulunamadı.</h1>
        <Link
          to="/ziyaret-noktalari"
          className="mt-8 inline-flex items-center gap-2 bg-[#B8975A] px-6 py-3 text-xs font-medium text-[#0B0A09]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Ziyaret Noktalarına Dön</span>
        </Link>
      </section>
    );
  }

  const siblings = SACRED_PLACES.filter((p) => p.city === place.city && p.slug !== place.slug);

  return (
    <>
      <PageMeta title={`${place.name} (${place.city})`} description={place.shortDescription} />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-12 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Link
            to="/ziyaret-noktalari"
            className="inline-flex items-center gap-2 text-xs text-[#D7C5A5]/75 hover:text-[#B8975A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Tüm Ziyaret Noktaları</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#B8975A]">
                <span>{place.city}</span>
                <span aria-hidden="true">·</span>
                <span>{place.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{place.coordinatesLabel}</span>
              </div>
              <h1 className="font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
                {place.name}
              </h1>
              <p className="font-editorial text-xl text-[#D7C5A5]/75" dir="rtl" lang="ar">
                {place.arabicName}
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-[#D7C5A5]/85">
                {place.shortDescription}
              </p>
            </div>

            <div className="lg:col-span-5">
              <ArchitecturalPlate
                variant={place.visualPlate}
                verifiedImageUrl={place.verifiedImageUrl}
                alt={place.name}
                caption={`${place.name} · Mimari ve Coğrafi Kesit`}
                className="aspect-[16/10] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-10">
          {/* Editorial Reading Column */}
          <div className="lg:col-span-8 space-y-10 max-w-prose">
            <div className="space-y-3">
              <h2 className="font-editorial text-3xl text-[#F3ECE0]">Doğrulanmış Tarihî Bağlam</h2>
              <p className="text-base leading-relaxed text-[#F3ECE0]/85">{place.verifiedHistory}</p>
            </div>

            <div className="border-y border-[#D7C5A5]/15 py-6 space-y-2.5">
              <h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#B8975A]">
                KAYNAK VE RİVAYET AYRIMI NOTU
              </h2>
              <p className="text-sm leading-relaxed text-[#D7C5A5]/85">
                {place.traditionAndAttributionNote}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-editorial text-3xl text-[#F3ECE0]">Mimari ve Mekânsal Karakter</h2>
              <p className="text-base leading-relaxed text-[#F3ECE0]/85">
                {place.architecturalContext}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-editorial text-3xl text-[#F3ECE0]">Ziyaret Adabı</h2>
              <ul className="space-y-3 text-sm text-[#D7C5A5]/85">
                {place.visitingEtiquette.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 bg-[#B8975A] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Archival Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="border border-[#D7C5A5]/15 bg-[#120E0B] p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#B8975A]">
                <MapPin className="h-4 w-4" />
                <span>Coğrafi Konum Referansı</span>
              </div>
              <p className="font-mono text-sm tabular-nums text-[#F3ECE0]">
                {place.coordinatesLabel}
              </p>
              <p className="text-xs leading-relaxed text-[#D7C5A5]/70">
                Konum bilgisi bilgilendirme amaçlıdır. Grup ziyaretleri sırasında saha rehberlerimiz
                trafik ve vakit düzenine göre en uygun erişim saatlerini planlar.
              </p>
            </div>

            <div className="border border-[#D7C5A5]/15 bg-[#120E0B] p-6 space-y-4">
              <h3 className="font-editorial text-2xl text-[#F3ECE0]">
                {place.city}’deki Diğer Duraklar
              </h3>
              <ul className="space-y-3 text-sm">
                {siblings.map((sib) => (
                  <li key={sib.slug} className="border-b border-[#D7C5A5]/10 pb-3 last:border-b-0 last:pb-0">
                    <Link
                      to={`/ziyaret-noktalari/${sib.slug}`}
                      className="text-[#D7C5A5] transition-colors hover:text-[#B8975A]"
                    >
                      {sib.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
