import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  RotateCcw,
  Scale,
} from 'lucide-react';
import { PREFERRED_MONTH_OPTIONS, UMRAH_PROGRAMS } from '../../data/programs';
import { BRAND_ASSETS } from '../../data/brandAssets';
import {
  DEFAULT_PROGRAM_FILTERS,
  filterAndSortPrograms,
  formatOccupancyLabel,
} from '../../lib/programFilters';
import type { ProgramFilterState, RoomOccupancyOption } from '../../types/models';
import { useComparison } from '../../context/ComparisonContext';
import { ArchitecturalPlate } from '../ArchitecturalPlate';

export function EditorialProgramCollection() {
  const [filters, setFilters] = useState<ProgramFilterState>(DEFAULT_PROGRAM_FILTERS);
  const [activeIndex, setActiveIndex] = useState(0);
  const { selectedSlugs, toggleSlug, isSelected } = useComparison();

  const filteredPrograms = useMemo(
    () => filterAndSortPrograms(UMRAH_PROGRAMS, filters),
    [filters],
  );

  useEffect(() => {
    if (activeIndex >= filteredPrograms.length) {
      setActiveIndex(0);
    }
  }, [filteredPrograms.length, activeIndex]);

  const activeProgram = filteredPrograms[activeIndex] ?? null;

  const hasActiveFilters =
    filters.preferredMonth !== 'all' ||
    filters.durationRange !== 'all' ||
    filters.roomOccupancy !== 'all' ||
    filters.verifiedOnly ||
    filters.travelerCount !== 2;

  const goPrev = () => {
    if (filteredPrograms.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + filteredPrograms.length) % filteredPrograms.length);
  };

  const goNext = () => {
    if (filteredPrograms.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % filteredPrograms.length);
  };

  return (
    <section
      id="bolum-yolculuk"
      className="relative bg-[#F6F0E5] py-24 text-[#342719] lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Asymmetric Editorial Chapter Header */}
        <div data-motion-reveal
          className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12 lg:pb-16">
          <div className="lg:col-span-7">
            <p className="micro-kicker text-[#875E31]">
              BÖLÜM 04 · UMRE YOLCULUĞU KOLEKSİYONU
            </p>
            <h2 className="mt-4 display-chapter text-[#342719]">
              Yolculuğunuzun Ritmini Birlikte Kuralım.
            </h2>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-md text-sm leading-relaxed text-[#65513E]/78">
              Her kurgu, Mekke ve Medine arasındaki dingin dengeyi göstermek için hazırlanmış
              şeffaf bir planlama taslağıdır. Kesin tarih ve fiyatlar yalnızca doğrulanmış sezon
              yayınıyla ilan edilir.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-xs tracking-[0.1em] uppercase">
              <Link
                to="/umre-programlari"
                className="inline-flex items-center gap-1.5 text-[#875E31] transition-colors hover:text-[#342719] whitespace-nowrap"
              >
                <span>Detaylı Arama Sayfası</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/umre-takvimi"
                className="text-[#65513E]/72 transition-colors hover:text-[#342719] whitespace-nowrap"
              >
                Umre Takvimi
              </Link>
              {selectedSlugs.length > 0 && (
                <Link
                  to="/program-karsilastir"
                  className="inline-flex items-center gap-1.5 text-[#342719] underline underline-offset-4 hover:text-[#875E31] whitespace-nowrap tabular-nums"
                >
                  <Scale className="h-3.5 w-3.5 text-[#875E31]" />
                  <span>Karşılaştır ({selectedSlugs.length})</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Compact Refined Hairline Filter Strip (Zero dashboard boxes) */}
        <div className="border-y border-[#8B7252]/14 py-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-3">
              <label
                htmlFor="home-filter-month"
                className="block font-mono text-[12px] tracking-[0.1em] uppercase text-[#65513E]/60"
              >
                Tercih Edilen Dönem
              </label>
              <select
                id="home-filter-month"
                value={filters.preferredMonth}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, preferredMonth: e.target.value }))
                }
                className="mt-1.5 w-full border-b border-[#8B7252]/25 bg-transparent py-2 text-sm text-[#342719] focus:border-[#B8975A] focus:outline-none"
              >
                {PREFERRED_MONTH_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-[#F6F0E5] text-[#342719]">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="home-filter-duration"
                className="block font-mono text-[12px] tracking-[0.1em] uppercase text-[#65513E]/60"
              >
                Program Süresi
              </label>
              <select
                id="home-filter-duration"
                value={filters.durationRange}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    durationRange: e.target.value as ProgramFilterState['durationRange'],
                  }))
                }
                className="mt-1.5 w-full border-b border-[#8B7252]/25 bg-transparent py-2 text-sm text-[#342719] focus:border-[#B8975A] focus:outline-none"
              >
                <option value="all" className="bg-[#F6F0E5]">Tüm Süreler</option>
                <option value="short" className="bg-[#F6F0E5]">Kısa (7–8 Gün)</option>
                <option value="medium" className="bg-[#F6F0E5]">Dengeli (9–12 Gün)</option>
                <option value="long" className="bg-[#F6F0E5]">Derinlik (13+ Gün)</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="home-filter-occupancy"
                className="block font-mono text-[12px] tracking-[0.1em] uppercase text-[#65513E]/60"
              >
                Oda Düzeni
              </label>
              <select
                id="home-filter-occupancy"
                value={filters.roomOccupancy}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    roomOccupancy: e.target.value as RoomOccupancyOption | 'all',
                  }))
                }
                className="mt-1.5 w-full border-b border-[#8B7252]/25 bg-transparent py-2 text-sm text-[#342719] focus:border-[#B8975A] focus:outline-none"
              >
                <option value="all" className="bg-[#F6F0E5]">Tüm Oda Tipleri</option>
                <option value="2-kisilik" className="bg-[#F6F0E5]">2 Kişilik Oda</option>
                <option value="3-kisilik" className="bg-[#F6F0E5]">3 Kişilik Oda</option>
                <option value="4-kisilik" className="bg-[#F6F0E5]">4 Kişilik Oda</option>
                <option value="aile-odasi" className="bg-[#F6F0E5]">Aile Odası</option>
              </select>
            </div>

            <div className="lg:col-span-1">
              <label
                htmlFor="home-filter-travelers"
                className="block font-mono text-[12px] tracking-[0.1em] uppercase text-[#65513E]/60"
              >
                Yolcu
              </label>
              <input
                id="home-filter-travelers"
                type="number"
                min={1}
                max={20}
                value={filters.travelerCount}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    travelerCount: Math.max(1, Math.min(20, Number(e.target.value) || 1)),
                  }))
                }
                className="mt-1.5 w-full border-b border-[#8B7252]/25 bg-transparent py-2 text-sm text-[#342719] tabular-nums focus:border-[#B8975A] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-4 lg:justify-end">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-[#65513E]/82">
                <input
                  type="checkbox"
                  checked={filters.verifiedOnly}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, verifiedOnly: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[#B8975A]"
                />
                <span>Yalnızca kesin tarihli programlar</span>
              </label>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_PROGRAM_FILTERS)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#875E31] hover:text-[#342719] whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Sıfırla</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Monumental Editorial Stage OR Honest Empty State */}
        {activeProgram ? (
          <div data-motion-reveal
            className="mt-12 lg:mt-16">
            <div
              key={activeProgram.id}
              className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14"
            >
              {/* Dominant 7-Column Full-Bleed Architectural Plate */}
              <div className="lbk-card relative lg:col-span-7">
                <div className="editorial-image-enter h-[360px] w-full sm:h-[460px] lg:h-[600px]">
                  <ArchitecturalPlate
                    variant={activeProgram.visualPlate}
                    verifiedImageUrl={BRAND_ASSETS.programPhotos[activeProgram.slug]}
                    alt={activeProgram.title}
                    borderless
                    assetSlotLabel={
                      BRAND_ASSETS.programPhotos[activeProgram.slug]
                        ? undefined
                        : 'KURUMSAL FOTOĞRAF SLOTU'
                    }
                    className="h-full w-full"
                  />
                </div>

                {/* Quiet overlapping editorial coordinates */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-[#0B0A09]/92 via-[#0B0A09]/45 to-transparent p-6 lg:p-8">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#E0C58E] tabular-nums">
                      0{activeIndex + 1} / 0{filteredPrograms.length} · {activeProgram.durationDays}{' '}
                      GÜN
                    </p>
                    <p className="mt-1.5 font-editorial text-xl text-[#F3ECE0] sm:text-2xl">
                      {activeProgram.makkahNights} Gece Mekke · {activeProgram.madinahNights} Gece
                      Medine
                    </p>
                  </div>
                  <p className="hidden text-xs text-[#E8DAC5]/90 sm:block">
                    {activeProgram.departureSeasonLabel}
                  </p>
                </div>
              </div>

              {/* 5-Column Asymmetric Editorial Narrative */}
              <div className="flex flex-col justify-between py-2 lg:col-span-5">
                <div className="space-y-6">
                  <div className="flex items-center gap-3 text-xs text-[#875E31]">
                    <span className="font-mono tracking-[0.2em] uppercase">
                      {activeProgram.status === 'verified'
                        ? 'Doğrulanmış Sezon'
                        : 'Planlama Kurgusu'}
                    </span>
                    <span aria-hidden="true" className="text-[#65513E]/35">
                      ·
                    </span>
                    <span className="text-[#65513E]/70 tabular-nums">
                      {filters.travelerCount} Yolcu Tercihi
                    </span>
                  </div>

                  <h3 className="font-editorial text-4xl leading-[1.06] text-[#342719] sm:text-5xl">
                    {activeProgram.title}
                  </h3>

                  <p className="text-base leading-relaxed text-[#65513E]/84">
                    {activeProgram.summary}
                  </p>

                  {/* Hairline Architectural Specifications (zero boxes) */}
                  <dl className="divide-y divide-[#8B7252]/12 border-y border-[#8B7252]/12 text-xs">
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="font-mono uppercase tracking-[0.16em] text-[#65513E]/55">
                        Tarih Durumu
                      </dt>
                      <dd className="text-right text-[#342719]/90">{activeProgram.dateLabel}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="font-mono uppercase tracking-[0.16em] text-[#65513E]/55">
                        Tarife
                      </dt>
                      <dd className="text-right text-[#342719]/90">{activeProgram.priceLabel}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="font-mono uppercase tracking-[0.16em] text-[#65513E]/55">
                        Oda Düzeni
                      </dt>
                      <dd className="text-right text-[#342719]/90">
                        {activeProgram.occupancyOptions.map(formatOccupancyLabel).join(' · ')}
                      </dd>
                    </div>
                  </dl>

                  {/* Highlights as refined quiet lines */}
                  <ul className="space-y-2 text-sm text-[#65513E]/78">
                    {activeProgram.highlights.slice(0, 2).map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-2 h-px w-4 shrink-0 bg-[#B8975A]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary & Secondary Editorial Actions */}
                <div className="mt-10 flex flex-wrap items-center gap-4 pt-6 border-t border-[#8B7252]/12">
                  <Link
                    to={`/umre-programlari/${activeProgram.slug}`}
                    className="lbk-action inline-flex items-center gap-3 bg-[#B8975A] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0A09] transition-colors hover:bg-[#E0C58E] whitespace-nowrap"
                  >
                    <span>Kurgusu ve Akışı İncele</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    to={`/on-rezervasyon?program=${activeProgram.slug}&yolcu=${filters.travelerCount}`}
                    className="lbk-control inline-flex items-center gap-2 border border-[#8B7252]/35 px-5 py-3.5 text-xs tracking-[0.14em] uppercase text-[#342719] transition-colors hover:border-[#B8975A] hover:text-[#875E31] whitespace-nowrap"
                  >
                    Ön Talep Bırak
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleSlug(activeProgram.slug)}
                    aria-pressed={isSelected(activeProgram.slug)}
                    className={`inline-flex items-center gap-2 py-2 text-xs transition-colors whitespace-nowrap ${
                      isSelected(activeProgram.slug)
                        ? 'text-[#875E31]'
                        : 'text-[#65513E]/68 hover:text-[#342719]'
                    }`}
                  >
                    {isSelected(activeProgram.slug) ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Karşılaştırmada</span>
                      </>
                    ) : (
                      <>
                        <Scale className="h-3.5 w-3.5" />
                        <span>Karşılaştır</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Horizontal Filmstrip Navigation Rail */}
            <div className="mt-12 border-t border-[#8B7252]/14 pt-6">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div
                  role="tablist"
                  aria-label="Umre program kurguları"
                  className="flex items-stretch gap-6 overflow-x-auto pb-2 lg:pb-0"
                >
                  {filteredPrograms.map((prog, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={prog.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveIndex(idx)}
                        className={`group relative flex min-w-[200px] flex-col items-start gap-1 pb-3 text-left transition-colors ${
                          selected ? 'text-[#342719]' : 'text-[#65513E]/50 hover:text-[#65513E]'
                        }`}
                      >
                        <span className="font-mono text-[12px] tracking-[0.1em] tabular-nums text-[#875E31]">
                          0{idx + 1} · {prog.durationDays} GÜN
                        </span>
                        <span className="font-editorial text-lg leading-snug whitespace-nowrap">
                          {prog.title.replace(' Kurgusu', '').replace(' Kurgu', '')}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 bottom-0 h-px transition-all duration-300 ${
                            selected ? 'bg-[#B8975A]' : 'bg-transparent group-hover:bg-[#E0C58E]/30'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Prev / Next Horizontal Folio Controls */}
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Önceki program kurgusu"
                    className="lbk-control inline-flex h-11 w-11 items-center justify-center border border-[#8B7252]/25 text-[#342719] transition-colors hover:border-[#B8975A] hover:text-[#875E31]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Sonraki program kurgusu"
                    className="lbk-control inline-flex h-11 w-11 items-center justify-center border border-[#8B7252]/25 text-[#342719] transition-colors hover:border-[#B8975A] hover:text-[#875E31]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Honest Enquiry-Focused Empty State (Zero fabricated dates or pricing) */
          <div className="mt-16 grid grid-cols-1 gap-10 border-b border-[#8B7252]/14 pb-16 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="micro-kicker text-[#875E31]">DOĞRULANMIŞ SEZON BİLGİLENDİRMESİ</p>
              <h3 className="mt-4 font-editorial text-3xl text-[#342719] sm:text-5xl">
                {filters.verifiedOnly
                  ? 'Kesin Tarihli Sezon Yayını Hazırlık Aşamasında.'
                  : 'Seçtiğiniz Ölçütlere Uyan Kurgu Bulunamadı.'}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#65513E]/82">
                {filters.verifiedOnly
                  ? 'Lebbeyk Turizm, doğrulanmamış uçuş saatleri, sözleşmesiz otel vaatleri veya tahmini fiyatlar yayınlamaz. Ön talebinizi bıraktığınızda sezon takvimi kesinleştiği anda öncelikli olarak bilgilendirilirsiniz.'
                  : 'Filtrelerinizi genişletebilir veya istediğiniz dönem ve aile düzeni için doğrudan kişisel danışmanlık talep edebilirsiniz.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
              <Link
                to={`/on-rezervasyon?yolcu=${filters.travelerCount}`}
                className="lbk-action inline-flex items-center gap-3 bg-[#B8975A] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0B0A09] transition-colors hover:bg-[#E0C58E] whitespace-nowrap"
              >
                <span>Ön Talep Oluştur</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setFilters(DEFAULT_PROGRAM_FILTERS)}
                className="lbk-control border border-[#8B7252]/30 px-5 py-3.5 text-xs tracking-[0.12em] uppercase text-[#342719] hover:border-[#B8975A] whitespace-nowrap"
              >
                Planlama Kurgularını Göster
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
