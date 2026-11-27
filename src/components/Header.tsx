import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/brandAssets';

const PRIMARY_NAV_ITEMS = [
  { to: '/umre-programlari', label: 'Umre Programları' },
  { to: '/mekke-medine', label: 'Mekke & Medine' },
  { to: '/otellerimiz', label: 'Otellerimiz' },
  { to: '/yolculuk-merkezi', label: 'Yolculuk Merkezi' },
  { to: '/hizmetler', label: 'Hizmetlerimiz' },
  { to: '/hakkimizda', label: 'Kurumsal' },
];

const SECONDARY_ITEMS = [
  { to: '/umre-rehberi', label: 'Umre Rehberi Arşivi' },
  { to: '/yolculuk-merkezi?bolum=hazirlik', label: 'Hazırlık Merkezi' },
  { to: '/yolculuk-merkezi?bolum=ibadet', label: 'İbadet Rehberi' },
  { to: '/yolculuk-merkezi?bolum=kutuphane', label: 'PDF Kütüphanesi' },
  { to: '/yolculuk-merkezi?bolum=atlas', label: 'Mekân Atlası' },
  { to: '/yolculuk-merkezi?bolum=plan', label: 'Yolculuğum' },
  { to: '/umre-takvimi', label: 'Umre Takvimi' },
  { to: '/ziyaret-noktalari', label: 'Ziyaret Noktaları' },
  { to: '/rehberlerimiz', label: 'Rehberlerimiz' },
  { to: '/misafir-deneyimleri', label: 'Misafir Deneyimleri' },
  { to: '/yolculuk-galerisi', label: 'Yolculuk Galerisi' },
  { to: '/program-karsilastir', label: 'Program Karşılaştırma' },
  { to: '/sss', label: 'Sıkça Sorulan Sorular' },
  { to: '/kurumsal-belgeler', label: 'Kurumsal Belgeler' },
  { to: '/basinda-biz', label: 'Basında Biz' },
  { to: '/odullerimiz', label: 'Ödüllerimiz' },
  { to: '/iletisim', label: 'İletişim' },
];

export function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const isHome = pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 38);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const oldOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const backgroundClass = mobileOpen || scrolled || !isHome
    ? 'lbk-glass--header'
    : 'border-b border-transparent bg-gradient-to-b from-[#080706]/82 via-[#080706]/36 to-transparent';

  return (
    <header className={'z-50 ' + (isHome ? 'fixed inset-x-0 top-0 ' : 'sticky top-0 ')}>
      {/* One ornamental stroke; never an enclosing gold rectangular frame. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(224,197,142,.65),transparent)' }}
        aria-hidden="true"
      />

      <div className={'relative z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ' + backgroundClass}>
        <div className="lbk-container flex h-[82px] items-center justify-between gap-6 lg:h-[92px]">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            aria-label="Lebbeyk Turizm ana sayfa"
            className="relative z-10 flex shrink-0 items-center gap-4"
          >
            {BRAND_ASSETS.officialLogoSvgUrl && !logoError ? (
              <img
                src={BRAND_ASSETS.officialLogoSvgUrl}
                alt="Lebbeyk Turizm"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-[60px] w-auto max-w-[155px] object-contain lg:h-[72px] lg:max-w-[175px]"
              />
            ) : (
              <span className="font-editorial text-2xl text-[#D9BA81]">Lebbeyk Turizm</span>
            )}
            <span
              className="hidden border-l border-[#B8975A]/35 pl-4 font-mono text-[11px] leading-[1.8] tracking-[0.16em] text-[#D7C5A5]/55 2xl:block"
              aria-hidden="true"
            >
              KUTSAL TOPRAKLARA
              <br />
              ÖZENLİ BİR YOLCULUK
            </span>
          </Link>

          <nav aria-label="Ana menü" className="hidden items-center gap-[clamp(12px,1.5vw,28px)] xl:flex">
            {PRIMARY_NAV_ITEMS.map((item) =>
              item.to === '/umre-programlari' ? (
                <div key={item.to} className="group relative">
                  <NavLink to={item.to} data-active={pathname.startsWith(item.to) || pathname.startsWith('/ucus-programlari/') ? 'true' : 'false'} className="lbk-nav-link whitespace-nowrap">{item.label}</NavLink>
                  <div className="lbk-glass lbk-glass--obsidian invisible absolute left-[-62px] top-full z-[70] w-[min(720px,85vw)] translate-y-2 overflow-hidden border border-[#BD985F]/25 opacity-0 shadow-[0_26px_90px_rgba(0,0,0,.25)] transition-[opacity,transform,visibility] duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="grid grid-cols-2 text-[#F8EADB]">
                      <div className="border-r border-[#D9BB89]/15 p-8">
                        <p className="font-mono text-[10px] tracking-[.15em] text-[#DABA84]">LEBBEYK / TUR KOLEKSİYONU</p>
                        <h3 className="mt-4 font-editorial text-4xl leading-[1.04]">Yolculuğunuz<br/><span className="italic text-[#DCBA87]">burada başlar.</span></h3>
                        <p className="mt-4 text-xs leading-[1.8] text-[#E0D0B9]/75">Dönem, süre ve kalkış tercihinize göre ön uçuş planlarını keşfedin.</p>
                        <Link to="/umre-programlari" className="mt-6 inline-flex items-center gap-2 border-b border-[#DABA84]/60 pb-2 text-xs font-semibold text-[#E5C28B]">Tüm Umre Programları <ArrowUpRight className="h-4 w-4"/></Link>
                      </div>
                      <nav aria-label="Tur menüsü" className="p-6">
                        {[
                          {to:'/umre-programlari',title:'Yolculuk Atlası',subtitle:'Tarih ve süre filtreleri'},
                          {to:'/umre-takvimi',title:'Umre Takvimi',subtitle:'Dönemleri karşılaştırın'},
                          {to:'/program-karsilastir',title:'Program Karşılaştırma',subtitle:'Tercihleri yan yana görün'},
                          {to:'/yolculuk-galerisi',title:'Journey Gallery',subtitle:'Gerçek ziyaret fotoğrafları'},
                          {to:'/umre-rehberi',title:'Umre Rehberleri',subtitle:'Hazırlık ve yayınlar'},
                        ].map((link,i)=><Link key={link.to} to={link.to} className="group/link flex items-center gap-4 border-b border-[#D9BB89]/15 px-2 py-3 last:border-0 hover:bg-[#C6A06E]/10">
                          <span className="font-mono text-[10px] text-[#DABA84]">{String(i+1).padStart(2,'0')}</span>
                          <span className="flex-1"><span className="block font-editorial text-xl">{link.title}</span><span className="mt-1 block text-[10px] text-[#CFBDA4]">{link.subtitle}</span></span>
                          <ArrowUpRight className="h-4 w-4 text-[#DABA84] transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"/>
                        </Link>)}
                      </nav>
                    </div>
                  </div>
                </div>
              ) : item.to === '/hakkimizda' ? (
                <div key={item.to} className="group relative">
                  <NavLink
                    to={item.to}
                    data-active={['/hakkimizda','/basinda-biz','/odullerimiz','/kurumsal-belgeler'].includes(pathname) ? 'true' : 'false'}
                    className="lbk-nav-link whitespace-nowrap"
                  >
                    {item.label}
                  </NavLink>
                  <div className="lbk-glass lbk-glass--obsidian invisible absolute left-[-24px] top-full z-[70] min-w-[220px] translate-y-2 px-6 py-5 opacity-0 transition-[opacity,transform,visibility] duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    {[
                      { to: '/hakkimizda', label: 'Hakkımızda' },
                      { to: '/basinda-biz', label: 'Basında Biz' },
                      { to: '/odullerimiz', label: 'Ödüllerimiz' },
                      { to: '/kurumsal-belgeler', label: 'Kurumsal Belgeler' },
                    ].map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="block border-b border-[#E7D9C6]/12 py-3 text-[13px] text-[#F3ECE0]/80 transition-colors hover:text-[#E0C58E] last:border-0"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  data-active={pathname === item.to || pathname.startsWith(item.to + '/') ? 'true' : 'false'}
                  className="lbk-nav-link whitespace-nowrap"
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-5">
            <Link
              to="/on-rezervasyon"
              className="group hidden items-center gap-3.5 border-b border-[#B8975A]/70 pb-2 pt-2 font-mono text-[12px] uppercase tracking-[.07em] text-[#E0C58E] transition-colors hover:border-[#F6F0E5] hover:text-[#F6F0E5] sm:inline-flex"
            >
              Ön Rezervasyon
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={mobileOpen}
              aria-controls="lebbeyk-navigation-panel"
              onClick={() => setMobileOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center border-l border-[#B8975A]/24 pl-3 text-[#F6F0E5] transition-colors hover:text-[#E0C58E] xl:hidden"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation is a full-screen editorial index rather than a vertical button grid. */}
      {mobileOpen && (
        <div
          id="lebbeyk-navigation-panel"
          className="lbk-glass--obsidian fixed inset-0 z-40 overflow-y-auto text-[#F6F0E5] xl:hidden"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            aria-hidden="true"
            style={{
              background: 'radial-gradient(ellipse 55% 70% at 95% 65%,rgba(184,151,90,.16),transparent 70%)',
            }}
          />
          <div className="lbk-container relative flex min-h-screen flex-col pb-12 pt-[130px]">
            <p className="lbk-overline">LEBBEYK / KEŞİF DİZİNİ</p>
            <nav aria-label="Mobil ana menü" className="mt-7 flex flex-col">
              {PRIMARY_NAV_ITEMS.map((item, index) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="group flex items-center justify-between gap-8 border-t border-[#E7D9C6]/18 py-3.5"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="lbk-number">0{index + 1}</span>
                    <span className="font-editorial text-[clamp(2.2rem,7.4vw,4.8rem)] leading-[1.05] tracking-[-.024em] transition-colors group-hover:text-[#E0C58E]">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#B8975A]" />
                </NavLink>
              ))}
            </nav>
            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E7D9C6]/16 pt-8 sm:grid-cols-3">
              {SECONDARY_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="text-xs leading-relaxed text-[#D7C5A5]/75 transition-colors hover:text-[#E0C58E]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              to="/on-rezervasyon"
              onClick={() => setMobileOpen(false)}
              className="lbk-action mt-10 self-start"
            >
              Yolculuğunuzu Planlayın <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
