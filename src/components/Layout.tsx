import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Scale, X } from 'lucide-react';
import { Header } from './Header';
import { MotionDirector } from './motion/MotionDirector';
import { SandAtmosphere } from './motion/SandAtmosphere';
import { SandCursor } from './motion/SandCursor';
import { SocialDock } from './SocialDock';
import { Footer } from './Footer';
import { useComparison } from '../context/ComparisonContext';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { selectedSlugs, clearComparison } = useComparison();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const showComparisonRibbon =
    selectedSlugs.length > 0 &&
    (pathname === '/umre-programlari' || pathname.startsWith('/umre-programlari/'));

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0A09] text-[#F3ECE0]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#B8975A] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#0B0A09]"
      >
        Ana içeriğe atla
      </a>

      <MotionDirector />
      <SandAtmosphere />
      <SandCursor />
      <Header />
      <SocialDock />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {showComparisonRibbon && (
        <div
          role="region"
          aria-label="Program karşılaştırma çubuğu"
          className="lbk-panel fixed bottom-4 right-6 z-30 flex items-center gap-4 border border-[#B8975A]/45 bg-[#16110E] px-5 py-3 shadow-2xl"
        >
          <div className="flex items-center gap-3 text-xs text-[#F3ECE0]">
            <Scale className="h-4 w-4 text-[#B8975A] shrink-0" />
            <span className="tabular-nums">
              Karşılaştırma listesinde <strong>{selectedSlugs.length}</strong> / 3 program kurgusu
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/program-karsilastir"
              className="lbk-control bg-[#B8975A] px-3.5 py-1.5 text-xs font-medium text-[#0B0A09] transition-colors hover:bg-[#D7C5A5] whitespace-nowrap"
            >
              Karşılaştır
            </Link>
            <button
              type="button"
              onClick={clearComparison}
              aria-label="Karşılaştırma listesini temizle"
              className="p-1.5 text-[#D7C5A5]/70 transition-colors hover:text-[#F3ECE0]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
