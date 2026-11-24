import { Link } from 'react-router-dom';
import { ArrowRight, Plus, X } from 'lucide-react';
import { UMRAH_PROGRAMS } from '../data/programs';
import { formatOccupancyLabel } from '../lib/programFilters';
import { useComparison } from '../context/ComparisonContext';
import { PageMeta } from '../components/PageMeta';

export function CompareProgramsPage() {
  const { selectedSlugs, toggleSlug, clearComparison } = useComparison();
  const comparedPrograms = UMRAH_PROGRAMS.filter((p) => selectedSlugs.includes(p.slug));
  const unselectedPrograms = UMRAH_PROGRAMS.filter((p) => !selectedSlugs.includes(p.slug));

  return (
    <>
      <PageMeta
        title="Program Karşılaştırma"
        description="Lebbeyk Turizm umre program kurgularını süre, Mekke-Medine geceleme dağılımı ve oda seçenekleri açısından yan yana karşılaştırın."
      />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <p className="text-xs tracking-[0.2em] text-[#B8975A]">
                PROGRAM KARŞILAŞTIRMA · EN FAZLA 3 KURGU
              </p>
              <h1 className="font-editorial text-4xl text-[#F3ECE0] sm:text-5xl">
                Yolculuk Kurgularını Yan Yana İnceleyin.
              </h1>
            </div>

            {comparedPrograms.length > 0 && (
              <button
                type="button"
                onClick={clearComparison}
                className="self-start border border-[#D7C5A5]/25 px-4 py-2 text-xs text-[#D7C5A5] transition-colors hover:border-[#B8975A] hover:text-[#F3ECE0] lg:self-auto"
              >
                Seçimi Temizle
              </button>
            )}
          </div>

          {/* Quick Add Bar */}
          {unselectedPrograms.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <span className="text-xs text-[#D7C5A5]/70">Karşılaştırmaya ekle:</span>
              {unselectedPrograms.map((prog) => (
                <button
                  key={prog.slug}
                  type="button"
                  onClick={() => toggleSlug(prog.slug)}
                  className="inline-flex items-center gap-1.5 border border-[#D7C5A5]/22 bg-[#14100C] px-3 py-1.5 text-xs text-[#F3ECE0] transition-colors hover:border-[#B8975A]"
                >
                  <Plus className="h-3.5 w-3.5 text-[#B8975A]" />
                  <span>{prog.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          {comparedPrograms.length === 0 ? (
            <div className="border border-[#D7C5A5]/18 bg-[#120E0B] p-12 text-center">
              <h2 className="font-editorial text-3xl text-[#F3ECE0]">
                Karşılaştırma Listeniz Şu An Boş.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm text-[#D7C5A5]/80">
                Yukarıdaki düğmelerden veya Umre Programları sayfasından en fazla 3 program
                kurgusunu seçerek süre ve kapsam dağılımını yan yana görebilirsiniz.
              </p>
              <Link
                to="/umre-programlari"
                className="mt-7 inline-flex items-center gap-2 bg-[#B8975A] px-6 py-3 text-xs font-medium text-[#0B0A09]"
              >
                <span>Programlara Göz At</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto border border-[#D7C5A5]/15">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#D7C5A5]/15 bg-[#14100C]">
                    <th className="w-56 p-5 text-xs font-medium tracking-[0.12em] text-[#B8975A]">
                      KARŞILAŞTIRMA KRİTERİ
                    </th>
                    {comparedPrograms.map((prog) => (
                      <th key={prog.slug} className="border-l border-[#D7C5A5]/12 p-5 align-top">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-xs text-[#D7C5A5]/65">{prog.departureSeasonLabel}</p>
                            <Link
                              to={`/umre-programlari/${prog.slug}`}
                              className="mt-1 block font-editorial text-2xl font-normal text-[#F3ECE0] hover:text-[#B8975A]"
                            >
                              {prog.title}
                            </Link>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleSlug(prog.slug)}
                            aria-label={`${prog.title} programını karşılaştırmadan çıkar`}
                            className="p-1 text-[#D7C5A5]/60 hover:text-[#F3ECE0]"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D7C5A5]/12 bg-[#0F0C0A]">
                  <tr>
                    <th className="p-5 text-xs font-medium text-[#D7C5A5]/70">Toplam Süre</th>
                    {comparedPrograms.map((p) => (
                      <td key={p.slug} className="border-l border-[#D7C5A5]/12 p-5 font-mono tabular-nums text-[#F3ECE0]">
                        {p.durationDays} Gün
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="p-5 text-xs font-medium text-[#D7C5A5]/70">Mekke / Medine Gece</th>
                    {comparedPrograms.map((p) => (
                      <td key={p.slug} className="border-l border-[#D7C5A5]/12 p-5 font-mono tabular-nums text-[#F3ECE0]">
                        {p.makkahNights} Gece Mekke · {p.madinahNights} Gece Medine
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="p-5 text-xs font-medium text-[#D7C5A5]/70">Oda Düzenleri</th>
                    {comparedPrograms.map((p) => (
                      <td key={p.slug} className="border-l border-[#D7C5A5]/12 p-5 text-[#D7C5A5]/85">
                        {p.occupancyOptions.map(formatOccupancyLabel).join(', ')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="p-5 text-xs font-medium text-[#D7C5A5]/70">Tarih & Fiyat Statüsü</th>
                    {comparedPrograms.map((p) => (
                      <td key={p.slug} className="border-l border-[#D7C5A5]/12 p-5 text-xs text-[#D7C5A5]/80">
                        <p>{p.dateLabel}</p>
                        <p className="mt-1 text-[#B8975A]">{p.priceLabel}</p>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="p-5 text-xs font-medium text-[#D7C5A5]/70">Öne Çıkan Özellikler</th>
                    {comparedPrograms.map((p) => (
                      <td key={p.slug} className="border-l border-[#D7C5A5]/12 p-5 text-xs text-[#D7C5A5]/85">
                        <ul className="space-y-1.5">
                          {p.highlights.map((h) => (
                            <li key={h}>· {h}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="p-5 text-xs font-medium text-[#D7C5A5]/70">İşlem</th>
                    {comparedPrograms.map((p) => (
                      <td key={p.slug} className="border-l border-[#D7C5A5]/12 p-5">
                        <Link
                          to={`/on-rezervasyon?program=${p.slug}`}
                          className="inline-flex items-center gap-2 bg-[#B8975A] px-4 py-2.5 text-xs font-medium text-[#0B0A09] transition-colors hover:bg-[#D7C5A5] whitespace-nowrap"
                        >
                          <span>Ön Talep Oluştur</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
