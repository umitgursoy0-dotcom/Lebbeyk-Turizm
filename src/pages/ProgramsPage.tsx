import { Link } from 'react-router-dom';
import { Calendar, Scale } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ProgramDiscovery } from '../components/ProgramDiscovery';

export function ProgramsPage() {
  return (
    <>
      <PageMeta
        title="Umre Programları"
        description="Lebbeyk Turizm umre program kurgularını süre, dönem ve oda tercihlerinize göre filtreleyin, karşılaştırın ve ön talep oluşturun."
      />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs tracking-[0.2em] text-[#B8975A]">
                UMRE PROGRAMLARI · ŞEFFAF PLANLAMA
              </p>
              <h1 className="font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
                İbadet Ritminize Uygun Umre Kurguları.
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#D7C5A5]/85 sm:text-base">
                Her bir program kurgusu, Mekke ve Medine arasındaki dengeyi, dinlenme sürelerini ve
                rehberlik akışını şeffaf biçimde incelemeniz için hazırlanmıştır. Kesin uçuş
                tarihleri ve otel fiyatları yalnızca doğrulanmış sezon yayınıyla kesinleştirilir.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <Link
                to="/umre-takvimi"
                className="inline-flex items-center gap-2 border border-[#D7C5A5]/28 px-4 py-2.5 text-xs text-[#F3ECE0] transition-colors hover:border-[#B8975A] hover:text-[#B8975A] whitespace-nowrap"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Umre Takvimi</span>
              </Link>
              <Link
                to="/program-karsilastir"
                className="inline-flex items-center gap-2 border border-[#D7C5A5]/28 px-4 py-2.5 text-xs text-[#F3ECE0] transition-colors hover:border-[#B8975A] hover:text-[#B8975A] whitespace-nowrap"
              >
                <Scale className="h-3.5 w-3.5" />
                <span>Karşılaştır</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <ProgramDiscovery />
        </div>
      </section>
    </>
  );
}
