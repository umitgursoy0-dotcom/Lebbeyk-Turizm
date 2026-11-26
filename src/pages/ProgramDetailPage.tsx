import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Scale } from 'lucide-react';
import { UMRAH_PROGRAMS } from '../data/programs';
import { formatOccupancyLabel } from '../lib/programFilters';
import { useComparison } from '../context/ComparisonContext';
import { PageMeta } from '../components/PageMeta';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';
import { TourBookingPanel, MobileTourBookingBar } from '../components/tours/TourBookingPanel';

export function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { isSelected, toggleSlug } = useComparison();
  const program = UMRAH_PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    return (
      <section className="mx-auto max-w-[960px] px-6 py-24 text-center">
        <PageMeta
          title="Program Bulunamadı"
          description="Aradığınız umre program kurgusu bulunamadı."
        />
        <p className="text-xs tracking-[0.2em] text-[#B8975A]">404 · PROGRAM KAYDI BULUNAMADI</p>
        <h1 className="mt-4 font-editorial text-4xl text-[#F3ECE0]">
          Aradığınız Program Kurgusu Mevcut Değil.
        </h1>
        <p className="mt-4 text-sm text-[#D7C5A5]/80">
          Tüm güncel planlama kurgularını incelemek için Umre Programları sayfasına dönebilirsiniz.
        </p>
        <Link
          to="/umre-programlari"
          className="mt-8 inline-flex items-center gap-2 bg-[#B8975A] px-6 py-3 text-xs font-medium text-[#0B0A09]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Umre Programlarına Dön</span>
        </Link>
      </section>
    );
  }

  const compared = isSelected(program.slug);

  return (
    <>
      <PageMeta title={program.title} description={program.summary} />

      {/* Hero Monograph Split */}
      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-12 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <Link
            to="/umre-programlari"
            className="inline-flex items-center gap-2 text-xs text-[#D7C5A5]/75 transition-colors hover:text-[#B8975A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Tüm Umre Programları</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7 space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#B8975A]">
                  <span>Planlama Kurgusu</span>
                  <span aria-hidden="true">·</span>
                  <span>{program.departureSeasonLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{program.durationDays} Gün</span>
                </div>

                <h1 className="font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
                  {program.title}
                </h1>
                <p className="text-base text-[#D7C5A5]/85">{program.subtitle}</p>
                <p className="max-w-2xl text-sm leading-relaxed text-[#F3ECE0]/80">
                  {program.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to={`/on-rezervasyon?program=${program.slug}`}
                  className="inline-flex items-center gap-2 bg-[#B8975A] px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#0B0A09] transition-colors hover:bg-[#D7C5A5]"
                >
                  <span>Bu Kurgu İçin Ön Talep Oluştur</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => toggleSlug(program.slug)}
                  aria-pressed={compared}
                  className={`inline-flex items-center gap-2 border px-5 py-3.5 text-xs transition-colors ${
                    compared
                      ? 'border-[#B8975A] bg-[#B8975A]/15 text-[#F3ECE0]'
                      : 'border-[#D7C5A5]/28 text-[#D7C5A5] hover:border-[#B8975A] hover:text-[#F3ECE0]'
                  }`}
                >
                  {compared ? <Check className="h-4 w-4 text-[#B8975A]" /> : <Scale className="h-4 w-4" />}
                  <span>{compared ? 'Karşılaştırmada' : 'Karşılaştırmaya Ekle'}</span>
                </button>
              </div>
            </div>

            <div id="tur-fiyat-secimi" className="min-w-0 scroll-mt-28 lg:col-span-5">
              <TourBookingPanel title={program.title} days={program.durationDays} programSlug={program.slug} />
            </div>
          </div>

          <div className="mt-9 overflow-hidden rounded-2xl">
            <ArchitecturalPlate
              variant={program.visualPlate}
              verifiedImageUrl={program.verifiedImageUrl}
              alt={program.title}
              caption={`${program.makkahNights} Gece Mekke · ${program.madinahNights} Gece Medine`}
              className="h-44 w-full sm:h-56"
            />
          </div>

          {/* Key Structural Facts Strip */}
          <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-[#D7C5A5]/15 pt-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs text-[#D7C5A5]/60">Geceleme Dağılımı</dt>
              <dd className="mt-1.5 font-mono tabular-nums text-[#F3ECE0]">
                {program.makkahNights} Gece Mekke / {program.madinahNights} Gece Medine
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#D7C5A5]/60">Tarih ve Kontenjan</dt>
              <dd className="mt-1.5 text-[#F3ECE0]">{program.dateLabel}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#D7C5A5]/60">Fiyat Şeffaflığı</dt>
              <dd className="mt-1.5 text-[#F3ECE0]">{program.priceLabel}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#D7C5A5]/60">Konaklama Ataması</dt>
              <dd className="mt-1.5 text-[#F3ECE0]">{program.hotelAllocationNote}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Itinerary & Included Services */}
      <section className="bg-[#0B0A09] py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:px-10">
          {/* Itinerary Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#B8975A]">ÖRNEK YOLCULUK AKIŞI</p>
              <h2 className="mt-2 font-editorial text-3xl text-[#F3ECE0] sm:text-4xl">
                Günlere Göre Planlama Çerçevesi
              </h2>
            </div>

            <ol className="space-y-6">
              {program.itineraryOutline.map((step) => (
                <li
                  key={step.phase}
                  className="border border-[#D7C5A5]/14 bg-[#120E0B] p-6 space-y-2"
                >
                  <div className="flex items-center gap-3 text-xs text-[#B8975A]">
                    <span className="font-mono tabular-nums">{step.phase}</span>
                    <span aria-hidden="true">·</span>
                    <span>{step.city}</span>
                  </div>
                  <h3 className="font-editorial text-2xl text-[#F3ECE0]">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-[#D7C5A5]/82">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Column: Room Options, Highlights & Services */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="border border-[#D7C5A5]/15 bg-[#120E0B] p-7 space-y-5">
              <h2 className="font-editorial text-2xl text-[#F3ECE0]">Planlanan Hizmet Başlıkları</h2>
              <ul className="space-y-3 text-sm text-[#D7C5A5]/85">
                {program.includedCategories.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 bg-[#B8975A] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#D7C5A5]/15 bg-[#120E0B] p-7 space-y-5">
              <h2 className="font-editorial text-2xl text-[#F3ECE0]">Oda Düzeni Seçenekleri</h2>
              <ul className="space-y-2.5 text-sm text-[#F3ECE0]/85">
                {program.occupancyOptions.map((opt) => (
                  <li
                    key={opt}
                    className="flex items-center justify-between border-b border-[#D7C5A5]/10 pb-2.5"
                  >
                    <span>{formatOccupancyLabel(opt)}</span>
                    <span className="text-xs text-[#B8975A]">Ön talepte seçilebilir</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs leading-relaxed text-[#D7C5A5]/65">
                Oda kontenjanı ve doğrulanmış otel bilgisi kesin program yayınıyla birlikte yazılı
                olarak onaylanır.
              </p>
              <Link
                to={`/on-rezervasyon?program=${program.slug}`}
                className="flex w-full items-center justify-center bg-[#B8975A] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#0B0A09] transition-colors hover:bg-[#D7C5A5]"
              >
                Danışmanlık ve Ön Kayıt Talebi
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <MobileTourBookingBar title={program.title} days={program.durationDays} programSlug={program.slug} />
    </>
  );
}
