import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, RotateCcw, Scale, Search, SlidersHorizontal } from 'lucide-react';
import { PREFERRED_MONTH_OPTIONS, UMRAH_PROGRAMS } from '../data/programs';
import {
  DEFAULT_PROGRAM_FILTERS,
  filterAndSortPrograms,
  formatOccupancyLabel,
} from '../lib/programFilters';
import type { ProgramFilterState, RoomOccupancyOption } from '../types/models';
import { useComparison } from '../context/ComparisonContext';
import { ArchitecturalPlate } from './ArchitecturalPlate';

interface ProgramDiscoveryProps {
  compact?: boolean;
}

export function ProgramDiscovery({ compact = false }: ProgramDiscoveryProps) {
  const [filters, setFilters] = useState<ProgramFilterState>(DEFAULT_PROGRAM_FILTERS);
  const { isSelected, toggleSlug, selectedSlugs } = useComparison();

  const visiblePrograms = useMemo(
    () => filterAndSortPrograms(UMRAH_PROGRAMS, filters),
    [filters],
  );

  const resetFilters = () => setFilters(DEFAULT_PROGRAM_FILTERS);

  return (
    <div className="space-y-10">
      {/* Functional Multi-Control Discovery Bar */}
      <div className="border border-[#D7C5A5]/18 bg-[#120E0B] p-6 lg:p-8">
        <div className="flex flex-col gap-4 border-b border-[#D7C5A5]/12 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3 text-sm text-[#D7C5A5]">
            <SlidersHorizontal className="h-4 w-4 text-[#B8975A] shrink-0" />
            <span>Tercihlerinize göre umre planlama kurgularını daraltın</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-[#D7C5A5]/85">
              <input
                type="checkbox"
                checked={filters.verifiedOnly}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, verifiedOnly: e.target.checked }))
                }
                className="h-4 w-4 accent-[#B8975A]"
              />
              <span>Yalnızca kesin tarihli yayındaki programları göster</span>
            </label>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 border border-[#D7C5A5]/20 px-3 py-1.5 text-xs text-[#D7C5A5] transition-colors hover:border-[#B8975A] hover:text-[#F3ECE0] whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Sıfırla
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {/* Search */}
          <div className="lg:col-span-3">
            <label
              htmlFor="prog-search"
              className="block text-xs text-[#D7C5A5]/75 mb-2"
            >
              Anahtar Kelime
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B8975A]/80" />
              <input
                id="prog-search"
                type="search"
                value={filters.search}
                onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                placeholder="Örn. Ramazan, aile, 10 gün..."
                className="h-11 w-full border border-[#D7C5A5]/20 bg-[#0B0A09] pl-10 pr-3 text-sm text-[#F3ECE0] placeholder:text-[#D7C5A5]/40 focus:border-[#B8975A] focus:outline-none"
              />
            </div>
          </div>

          {/* Preferred Departure Month */}
          <div className="lg:col-span-2">
            <label
              htmlFor="prog-month"
              className="block text-xs text-[#D7C5A5]/75 mb-2"
            >
              Tercih Edilen Dönem
            </label>
            <select
              id="prog-month"
              value={filters.preferredMonth}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, preferredMonth: e.target.value }))
              }
              className="h-11 w-full border border-[#D7C5A5]/20 bg-[#0B0A09] px-3 text-sm text-[#F3ECE0] focus:border-[#B8975A] focus:outline-none"
            >
              {PREFERRED_MONTH_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Program Duration */}
          <div className="lg:col-span-2">
            <label
              htmlFor="prog-duration"
              className="block text-xs text-[#D7C5A5]/75 mb-2"
            >
              Program Süresi
            </label>
            <select
              id="prog-duration"
              value={filters.durationRange}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  durationRange: e.target.value as ProgramFilterState['durationRange'],
                }))
              }
              className="h-11 w-full border border-[#D7C5A5]/20 bg-[#0B0A09] px-3 text-sm text-[#F3ECE0] focus:border-[#B8975A] focus:outline-none"
            >
              <option value="all">Tüm Süreler</option>
              <option value="short">Kısa (7–8 Gün)</option>
              <option value="medium">Dengeli (9–12 Gün)</option>
              <option value="long">Derinlik (13+ Gün)</option>
            </select>
          </div>

          {/* Room Occupancy */}
          <div className="lg:col-span-2">
            <label
              htmlFor="prog-occupancy"
              className="block text-xs text-[#D7C5A5]/75 mb-2"
            >
              Oda Düzeni
            </label>
            <select
              id="prog-occupancy"
              value={filters.roomOccupancy}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  roomOccupancy: e.target.value as 'all' | RoomOccupancyOption,
                }))
              }
              className="h-11 w-full border border-[#D7C5A5]/20 bg-[#0B0A09] px-3 text-sm text-[#F3ECE0] focus:border-[#B8975A] focus:outline-none"
            >
              <option value="all">Tüm Oda Tipleri</option>
              <option value="2-kisilik">2 Kişilik Oda</option>
              <option value="3-kisilik">3 Kişilik Oda</option>
              <option value="4-kisilik">4 Kişilik Oda</option>
              <option value="aile-odasi">Aile Odası</option>
            </select>
          </div>

          {/* Traveler Count */}
          <div className="lg:col-span-1">
            <label
              htmlFor="prog-travelers"
              className="block text-xs text-[#D7C5A5]/75 mb-2"
            >
              Yolcu
            </label>
            <input
              id="prog-travelers"
              type="number"
              min={1}
              max={30}
              value={filters.travelerCount}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  travelerCount: Math.max(1, Math.min(30, Number(e.target.value) || 1)),
                }))
              }
              className="h-11 w-full border border-[#D7C5A5]/20 bg-[#0B0A09] px-3 text-sm tabular-nums text-[#F3ECE0] focus:border-[#B8975A] focus:outline-none"
            />
          </div>

          {/* Sort */}
          <div className="lg:col-span-2">
            <label
              htmlFor="prog-sort"
              className="block text-xs text-[#D7C5A5]/75 mb-2"
            >
              Sıralama
            </label>
            <select
              id="prog-sort"
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  sortBy: e.target.value as ProgramFilterState['sortBy'],
                }))
              }
              className="h-11 w-full border border-[#D7C5A5]/20 bg-[#0B0A09] px-3 text-sm text-[#F3ECE0] focus:border-[#B8975A] focus:outline-none"
            >
              <option value="recommended">Önerilen</option>
              <option value="duration-asc">Süre: Kısa → Uzun</option>
              <option value="duration-desc">Süre: Uzun → Kısa</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Header & Transparency Note */}
      <div className="flex flex-col gap-3 border-b border-[#D7C5A5]/14 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#D7C5A5]/85 tabular-nums">
          {visiblePrograms.length > 0 ? (
            <>
              <strong className="text-[#F3ECE0]">{visiblePrograms.length}</strong> planlama kurgusu
              listeleniyor · {filters.travelerCount} yolcu tercihi
            </>
          ) : (
            'Seçili ölçütlere uyan doğrulanmış program bulunamadı'
          )}
        </p>

        <div className="flex items-center gap-4 text-xs text-[#D7C5A5]/70">
          <span>Kesin fiyat ve tarihler yalnızca doğrulanmış sezon yayınıyla ilan edilir.</span>
          {selectedSlugs.length > 0 && (
            <Link
              to="/program-karsilastir"
              className="text-[#B8975A] underline underline-offset-4 hover:text-[#F3ECE0] whitespace-nowrap"
            >
              Karşılaştır ({selectedSlugs.length})
            </Link>
          )}
        </div>
      </div>

      {/* Honest Empty State vs Editorial Program List */}
      {visiblePrograms.length === 0 ? (
        <div className="border border-[#B8975A]/30 bg-[#14100D] px-8 py-14 text-center">
          <p className="text-xs tracking-[0.16em] text-[#B8975A]">
            ŞEFFAF BİLGİLENDİRME · DOĞRULANMIŞ TAKVİM BEKLENİYOR
          </p>
          <h3 className="mt-3 font-editorial text-3xl text-[#F3ECE0] sm:text-4xl">
            {filters.verifiedOnly
              ? 'Kesin Tarihli Sezon Programları Henüz Yayınlanmadı.'
              : 'Bu Kriterlere Uyan Planlama Kurgusu Bulunamadı.'}
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#D7C5A5]/80">
            Lebbeyk Turizm olarak doğrulanmamış uçuş tarihlerini, otel sözleşmelerini veya tahmini
            fiyatları kesinmiş gibi yayınlamıyoruz. Tercih ettiğiniz dönem ve yolcu sayısını ön
            rezervasyon formundan ilettiğinizde, güncel sezon programları onaylanır onaylanmaz
            öncelikli bilgilendirme sağlıyoruz.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={`/on-rezervasyon?yolcu=${filters.travelerCount}&donem=${encodeURIComponent(
                filters.preferredMonth,
              )}`}
              className="bg-[#B8975A] px-6 py-3 text-xs font-medium tracking-[0.12em] text-[#0B0A09] transition-colors hover:bg-[#D7C5A5]"
            >
              Özel Dönem Ön Talebi Oluştur
            </Link>
            <button
              type="button"
              onClick={resetFilters}
              className="border border-[#D7C5A5]/30 px-6 py-3 text-xs font-medium tracking-[0.1em] text-[#F3ECE0] transition-colors hover:border-[#B8975A]"
            >
              Planlama Kurgularını Görüntüle
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          {(compact ? visiblePrograms.slice(0, 3) : visiblePrograms).map((program, idx) => {
            const compared = isSelected(program.slug);
            return (
              <article
                key={program.id}
                className="grid grid-cols-1 items-stretch border border-[#D7C5A5]/15 bg-[#110E0B] lg:grid-cols-12"
              >
                {/* Asymmetric Editorial Plate */}
                <div
                  className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <ArchitecturalPlate
                    variant={program.visualPlate}
                    verifiedImageUrl={program.verifiedImageUrl}
                    alt={program.title}
                    caption={`${program.durationDays} Gün · ${program.makkahNights} Gece Mekke / ${program.madinahNights} Gece Medine`}
                    className="h-64 w-full lg:h-full"
                  />
                </div>

                {/* Editorial Content Column */}
                <div className="flex flex-col justify-between p-7 lg:col-span-7 lg:p-10">
                  <div>
                    {/* Clean Unboxed Metadata (Zero Pill Discipline) */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#B8975A]">
                      <span className="font-mono tabular-nums">0{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>Planlama Kurgusu</span>
                      <span aria-hidden="true">·</span>
                      <span>{program.departureSeasonLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{program.durationDays} Gün</span>
                    </div>

                    <h3 className="mt-3 font-editorial text-3xl text-[#F3ECE0] sm:text-4xl">
                      <Link
                        to={`/umre-programlari/${program.slug}`}
                        className="transition-colors hover:text-[#B8975A]"
                      >
                        {program.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-[#D7C5A5]/80">{program.subtitle}</p>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F3ECE0]/80">
                      {program.summary}
                    </p>

                    {/* Structured Fact Grid (Honest Verification State) */}
                    <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#D7C5A5]/12 py-4 text-xs sm:grid-cols-3">
                      <div>
                        <dt className="text-[#D7C5A5]/60">Tarih Durumu</dt>
                        <dd className="mt-1 text-[#F3ECE0]">{program.dateLabel}</dd>
                      </div>
                      <div>
                        <dt className="text-[#D7C5A5]/60">Fiyatlandırma</dt>
                        <dd className="mt-1 text-[#F3ECE0]">{program.priceLabel}</dd>
                      </div>
                      <div>
                        <dt className="text-[#D7C5A5]/60">Oda Seçenekleri</dt>
                        <dd className="mt-1 text-[#F3ECE0]">
                          {program.occupancyOptions.map(formatOccupancyLabel).join(' · ')}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to={`/umre-programlari/${program.slug}`}
                        className="inline-flex items-center gap-2 bg-[#B8975A] px-5 py-2.5 text-xs font-medium tracking-[0.1em] text-[#0B0A09] transition-colors hover:bg-[#D7C5A5] whitespace-nowrap"
                      >
                        <span>Program Detayını İncele</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>

                      <Link
                        to={`/on-rezervasyon?program=${program.slug}&yolcu=${filters.travelerCount}`}
                        className="inline-flex items-center border border-[#D7C5A5]/28 px-4 py-2.5 text-xs text-[#F3ECE0] transition-colors hover:border-[#B8975A] hover:text-[#B8975A] whitespace-nowrap"
                      >
                        Ön Talep Bırak
                      </Link>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSlug(program.slug)}
                      aria-pressed={compared}
                      className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs transition-colors whitespace-nowrap ${
                        compared
                          ? 'border-[#B8975A] bg-[#B8975A]/15 text-[#F3ECE0]'
                          : 'border-[#D7C5A5]/20 text-[#D7C5A5]/80 hover:border-[#B8975A] hover:text-[#F3ECE0]'
                      }`}
                    >
                      {compared ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#B8975A]" />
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
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
