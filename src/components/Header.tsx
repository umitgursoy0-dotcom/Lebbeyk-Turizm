import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/brandAssets';

const PRIMARY_NAV_ITEMS = [
  { to: '/umre-programlari', label: 'Umre Programları' },
  { to: '/mekke-medine', label: 'Mekke & Medine' },
  { to: '/umre-rehberi', label: 'Umre Rehberi' },
  { to: '/hizmetler', label: 'Hizmetlerimiz' },
  { to: '/hakkimizda', label: 'Kurumsal' },
];

const MOBILE_EXTRA_ITEMS = [
  { to: '/umre-takvimi', label: 'Umre Takvimi' },
  { to: '/ziyaret-noktalari', label: 'Ziyaret Noktaları' },
  { to: '/konaklama', label: 'Konaklama' },
  { to: '/rehberlerimiz', label: 'Rehberlerimiz' },
  { to: '/misafir-deneyimleri', label: 'Misafir Deneyimleri' },
  { to: '/program-karsilastir', label: 'Program Karşılaştırma' },
  { to: '/sss', label: 'Sıkça Sorulan Sorular' },
  { to: '/kurumsal-belgeler', label: 'Kurumsal Belgeler' },
  { to: '/iletisim', label: 'İletişim' },
];

export function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const headerPositionClass = isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0';
  const headerSurfaceClass =
    isHome && !scrolled && !mobileOpen
      ? 'border-b border-transparent bg-gradient-to-b from-[#0B0A09]/80 via-[#0B0A09]/35 to-transparent'
      : 'border-b border-[#D7C5A5]/14 bg-[#0B0A09]/94';

  return (
    <header
      className={`${headerPositionClass} z-40 transition-colors duration-500 ${headerSurfaceClass}`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:h-20 lg:px-12">
        {/* Zone 1: Authentic Lebbeyk Brand Mark (uses verified SVG logo when configured) */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-editorial text-lg tracking-[0.26em] text-[#F3ECE0] transition-colors hover:text-[#B8975A] whitespace-nowrap shrink-0 lg:text-[1.35rem]"
          aria-label="Lebbeyk Turizm Ana Sayfa"
        >
          {BRAND_ASSETS.officialLogoSvgUrl && !logoError ? (
            <img
              src={BRAND_ASSETS.officialLogoSvgUrl}
              alt="Lebbeyk Turizm"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-12 w-auto max-w-[130px] object-contain sm:h-14 lg:h-[66px] lg:max-w-[160px]"
            />
          ) : (
            'LEBBEYK TURİZM'
          )}
        </Link>

        {/* Zone 2: 5 concise single-line editorial navigation links */}
        <nav
          aria-label="Ana gezinme"
          className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.04em] text-[#D7C5A5]/82"
        >
          {PRIMARY_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F3ECE0] ${
                  isActive ? 'text-[#F3ECE0]' : ''
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#B8975A] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/on-rezervasyon"
            onClick={() => setMobileOpen(false)}
            className="hidden sm:inline-flex items-center justify-center border border-[#B8975A]/75 bg-transparent px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#F3ECE0] uppercase transition-colors duration-200 hover:bg-[#B8975A] hover:text-[#0B0A09] whitespace-nowrap shrink-0"
          >
            Ön Rezervasyon
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#D7C5A5]/25 text-[#F3ECE0] transition-colors hover:border-[#B8975A] hover:text-[#B8975A] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#D7C5A5]/15 bg-[#0B0A09] px-6 py-6 lg:hidden"
        >
          <nav aria-label="Mobil gezinme" className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {[...PRIMARY_NAV_ITEMS, ...MOBILE_EXTRA_ITEMS].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-2.5 text-sm border-b border-[#D7C5A5]/10 transition-colors ${
                    isActive ? 'text-[#B8975A] font-medium' : 'text-[#F3ECE0]/85 hover:text-[#B8975A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-5">
            <Link
              to="/on-rezervasyon"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center bg-[#B8975A] px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#0B0A09]"
            >
              Ön Rezervasyon Oluştur
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
