import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Share2, X, ArrowUpRight } from 'lucide-react';
import { LEBBEYK_SOCIAL_LINKS, type LebbeykSocialPlatform } from '../data/socialLinks';

const socialIcons = {
  instagram: Instagram,
  youtube: Youtube,
  facebook: Facebook,
} satisfies Record<LebbeykSocialPlatform, typeof Instagram>;

/**
 * A persistent brand signature, not an obstructive floating widget.
 * - Desktop: vertical left-side rail, away from page CTAs.
 * - Mobile: a single expandable, dismissible button above the safe-area.
 * - Footer contains the same three links as a no-interaction fallback.
 */
export function SocialDock() {
  const { pathname } = useLocation();
  const isTourDetail = pathname.startsWith('/ucus-programlari/') || pathname.startsWith('/umre-programlari/');
  const [open, setOpen] = useState(false);
  const mobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (mobileRef.current && !mobileRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <>
      <aside
        aria-label="Lebbeyk sosyal medya hesapları"
        className="fixed left-[4px] top-1/2 z-[35] hidden -translate-y-1/2 flex-col items-center gap-1.5 border border-[#B8975A]/30 bg-[#1A120D]/93 px-0.5 py-3 shadow-[0_12px_40px_rgba(0,0,0,.18)] backdrop-blur-xl lg:flex"
      >
        <span
          className="mb-2 select-none font-mono text-[10px] tracking-[.18em] text-[#D9BA81]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          BİZİ TAKİP EDİN
        </span>
        <span aria-hidden="true" className="h-7 w-px bg-[#D7B77E]/45" />
        {LEBBEYK_SOCIAL_LINKS.map((link) => {
          const Icon = socialIcons[link.id];
          return (
            <a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={'Lebbeyk Turizm ' + link.label + ' hesabını yeni sekmede aç'}
              title={link.label + ' · ' + link.handle}
              className="group inline-flex h-8 w-8 items-center justify-center text-[#EAD9BB] transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#B8975A]/17 hover:text-[#F9E7C5] focus-visible:bg-[#B8975A]/20"
            >
              <Icon className="h-[19px] w-[19px]" aria-hidden="true" strokeWidth={1.65} />
            </a>
          );
        })}
      </aside>

      <div
        ref={mobileRef}
        className="fixed left-4 z-[35] lg:hidden"
        style={{ bottom: isTourDetail ? 'calc(94px + env(safe-area-inset-bottom, 0px))' : 'calc(18px + env(safe-area-inset-bottom, 0px))' }}
      >
        {open && (
          <nav
            id="lebbeyk-mobile-socials"
            aria-label="Lebbeyk sosyal medya bağlantıları"
            className="mb-3 w-[min(270px,calc(100vw-32px))] border border-[#B8975A]/34 bg-[#241910]/96 p-3 text-[#F6F0E5] shadow-[0_18px_48px_rgba(0,0,0,.32)] backdrop-blur-2xl"
          >
            <p className="px-3 pb-2 pt-1 font-mono text-[11px] tracking-[.1em] text-[#D9BA81]">
              LEBBEYK / SOSYAL
            </p>
            {LEBBEYK_SOCIAL_LINKS.map((link) => {
              const Icon = socialIcons[link.id];
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center gap-3 border-b border-[#D7C5A5]/17 px-3 py-2.5 text-sm text-[#F6F0E5] transition-colors hover:bg-[#B8975A]/12 last:border-0"
                  aria-label={'Lebbeyk Turizm ' + link.label + ' hesabını yeni sekmede aç'}
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#D9BA81]" aria-hidden="true" strokeWidth={1.6} />
                  <span className="flex-1">{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D9BA81]/80" aria-hidden="true" />
                </a>
              );
            })}
          </nav>
        )}

        <button
          type="button"
          aria-label={open ? 'Sosyal medya bağlantılarını kapat' : 'Lebbeyk sosyal medya bağlantılarını aç'}
          aria-expanded={open}
          aria-controls="lebbeyk-mobile-socials"
          onClick={() => setOpen((value) => !value)}
          className="flex h-[52px] items-center gap-2.5 border border-[#B8975A]/55 bg-[#241910]/94 px-4 text-[#F6F0E5] shadow-[0_8px_28px_rgba(0,0,0,.2)] backdrop-blur-xl transition-colors hover:bg-[#332316]"
        >
          {open ? <X className="h-[19px] w-[19px] text-[#D9BA81]" aria-hidden="true" /> : <Share2 className="h-[19px] w-[19px] text-[#D9BA81]" aria-hidden="true" />}
          <span className="text-[12px] font-semibold tracking-[.03em]">{open ? 'Kapat' : 'Bizi Takip Edin'}</span>
        </button>
      </div>
    </>
  );
}
