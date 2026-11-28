import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { MotionDirector } from './motion/MotionDirector';
import { SandAtmosphere } from './motion/SandAtmosphere';
import { SandCursor } from './motion/SandCursor';
import { SocialDock } from './SocialDock';
import { Footer } from './Footer';
import { PrivacyPreferences } from './privacy/PrivacyPreferences';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const anchor = decodeURIComponent(hash.slice(1));
      const handle = window.requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'auto' }));
      return () => window.cancelAnimationFrame(handle);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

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

      <PrivacyPreferences />
      <Footer />
    </div>
  );
}
