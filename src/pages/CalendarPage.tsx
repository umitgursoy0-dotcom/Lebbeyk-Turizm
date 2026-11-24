import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { CALENDAR_SLOTS } from '../data/programs';
import { PageMeta } from '../components/PageMeta';

export function CalendarPage() {
  const [selectedMonth, setSelectedMonth] = useState<string>('all');

  const visibleSlots =
    selectedMonth === 'all'
      ? CALENDAR_SLOTS
      : CALENDAR_SLOTS.filter((slot) => slot.monthKey === selectedMonth);

  return (
    <>
      <PageMeta
        title="Umre Takvimi"
        description="Aylara ve hicri dönemlere göre Lebbeyk Turizm umre planlama takvimi ve ön talep dönemleri."
      />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <p className="text-xs tracking-[0.2em] text-[#B8975A]">
            UMRE TAKVİMİ · DÖNEMSEL PLANLAMA
          </p>
          <h1 className="mt-3 font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
            Mevsimlere ve Hicri Aylara Göre Yolculuk Takvimi.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D7C5A5]/85 sm:text-base">
            Aşağıdaki dönemler sezon planlama çerçevesini gösterir. Kesin gidiş-dönüş uçuş
            tarihleri ve kontenjanlar doğrulandığında bu takvimde güncellenir; şimdiden tercih
            ettiğiniz ay için ön bildirim talebi bırakabilirsiniz.
          </p>

          {/* Interactive Month Filter Tabs */}
          <div
            role="tablist"
            aria-label="Dönem filtresi"
            className="mt-9 flex flex-wrap items-center gap-2 border border-[#D7C5A5]/15 bg-[#120E0B] p-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedMonth === 'all'}
              onClick={() => setSelectedMonth('all')}
              className={`px-4 py-2 text-xs transition-colors whitespace-nowrap ${
                selectedMonth === 'all'
                  ? 'bg-[#B8975A] font-medium text-[#0B0A09]'
                  : 'text-[#D7C5A5]/80 hover:text-[#F3ECE0]'
              }`}
            >
              Tüm Dönemler
            </button>
            {CALENDAR_SLOTS.map((slot) => (
              <button
                key={slot.monthKey}
                type="button"
                role="tab"
                aria-selected={selectedMonth === slot.monthKey}
                onClick={() => setSelectedMonth(slot.monthKey)}
                className={`px-4 py-2 text-xs transition-colors whitespace-nowrap ${
                  selectedMonth === slot.monthKey
                    ? 'bg-[#B8975A] font-medium text-[#0B0A09]'
                    : 'text-[#D7C5A5]/80 hover:text-[#F3ECE0]'
                }`}
              >
                {slot.monthLabel}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto max-w-[1380px] space-y-6 px-6 lg:px-10">
          {visibleSlots.map((slot) => (
            <article
              key={slot.id}
              className="grid grid-cols-1 items-center gap-6 border border-[#D7C5A5]/15 bg-[#120E0B] p-7 lg:grid-cols-12 lg:p-8"
            >
              <div className="lg:col-span-3 space-y-1.5 border-b border-[#D7C5A5]/12 pb-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                <div className="flex items-center gap-2 text-xs text-[#B8975A]">
                  <CalendarDays className="h-4 w-4" />
                  <span>Planlama Dönemi</span>
                </div>
                <h2 className="font-editorial text-3xl text-[#F3ECE0]">{slot.monthLabel}</h2>
                <p className="text-xs text-[#D7C5A5]/70">{slot.hijriSeasonNote}</p>
              </div>

              <div className="lg:col-span-6 space-y-2">
                <p className="text-xs text-[#D7C5A5]/65 tabular-nums">
                  Önerilen Kurgu · {slot.durationDays} Gün · Kesin tarih doğrulaması bekleniyor
                </p>
                <h3 className="font-editorial text-2xl text-[#F3ECE0]">
                  <Link
                    to={`/umre-programlari/${slot.relatedProgramSlug}`}
                    className="transition-colors hover:text-[#B8975A]"
                  >
                    {slot.programTitle}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-[#D7C5A5]/80">{slot.note}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-3 lg:justify-end">
                <Link
                  to={`/on-rezervasyon?program=${slot.relatedProgramSlug}&donem=${slot.monthKey}`}
                  className="inline-flex items-center gap-2 bg-[#B8975A] px-5 py-2.5 text-xs font-medium text-[#0B0A09] transition-colors hover:bg-[#D7C5A5] whitespace-nowrap"
                >
                  <span>Dönem İçin Talep Bırak</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
