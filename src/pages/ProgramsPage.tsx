import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, Scale } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ProgramDiscovery } from '../components/ProgramDiscovery';
import { EditorialMasthead } from '../components/design/EditorialMasthead';

export function ProgramsPage() {
  return (
    <>
      <PageMeta
        title="Umre Programları"
        description="Lebbeyk Turizm umre program kurgularını süre, dönem ve oda tercihlerinize göre filtreleyin, karşılaştırın ve ön talep oluşturun."
      />

      <EditorialMasthead
        index="01"
        eyebrow="YOLCULUK KOLEKSİYONU · UMRE PROGRAMLARI"
        title="Her yolculuk bir niyetle başlar."
        description="Kutsal topraklara uzanan farklı yolculuk ritimlerini keşfedin. Programların süre, konaklama ve rehberlik ayrıntılarını karşılaştırın; kesin tarih ve fiyatlar yalnızca doğrulandığında yayınlanır."
        photo="makkah"
        tone="light"
      >
        <Link to="/umre-takvimi" className="lbk-action">
          Takvimi Keşfet <CalendarDays className="h-4 w-4" />
        </Link>
        <Link to="/program-karsilastir" className="lbk-action lbk-action--text">
          Programları Karşılaştır <Scale className="h-4 w-4" />
        </Link>
      </EditorialMasthead>

      <section className="lbk-section bg-[#0B0A09]">
        <div className="lbk-container">
          <div data-motion-reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="lbk-overline">KİŞİSEL YOLCULUĞUNUZU ŞEKİLLENDİRİN</p>
              <h2 className="lbk-section-title mt-4 max-w-[800px] text-[#F3ECE0]">
                Size uygun <span className="italic text-[#D7C5A5]">ritmi bulun.</span>
              </h2>
            </div>
            <Link to="/on-rezervasyon" className="lbk-action lbk-action--text">
              Birebir Danışmanlık <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <ProgramDiscovery />
        </div>
      </section>
    </>
  );
}
