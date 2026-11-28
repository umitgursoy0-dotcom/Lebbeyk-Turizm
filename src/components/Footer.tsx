import { Link } from 'react-router-dom';
import { ArrowUpRight, Facebook, Instagram, Youtube } from 'lucide-react';
import { LEBBEYK_SOCIAL_LINKS, type LebbeykSocialPlatform } from '../data/socialLinks';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { BRAND_ASSETS } from '../data/brandAssets';
import { AppStoreBadges } from './app/AppStoreBadges';
import { openPrivacyPreferences } from './privacy/PrivacyPreferences';

const FOOTER_COLUMNS = [
  {
    title: 'Yolculuk',
    links: [
      { to: '/umre-programlari', label: 'Umre Programları' },
      { to: '/umre-takvimi', label: 'Umre Takvimi' },
      { to: '/program-karsilastir', label: 'Program Karşılaştırma' },
      { to: '/on-rezervasyon', label: 'Ön Rezervasyon' },
    ],
  },
  {
    title: 'Mekân',
    links: [
      { to: '/mekke-medine', label: 'Mekke & Medine' },
      { to: '/ziyaret-noktalari', label: 'Ziyaret Noktaları' },
      { to: '/otellerimiz', label: 'Otellerimiz & Konaklama' },
      { to: '/hizmetler', label: 'Hizmetlerimiz' },
    ],
  },
  {
    title: 'Rehberlik',
    links: [
      { to: '/umre-rehberi', label: 'Umre Rehberi' },
      { to: '/yolculuk-galerisi', label: 'Journey Gallery · Fotoğraflar' },
      { to: '/yolculuk-merkezi', label: 'Yolculuk Merkezi' },
      { to: '/rehberlerimiz', label: 'Rehberlerimiz' },
      { to: '/misafir-deneyimleri', label: 'Misafir Deneyimleri' },
      { to: '/sss', label: 'Sıkça Sorulan Sorular' },
    ],
  },
  {
    title: 'Kurumsal',
    links: [
      { to: '/hakkimizda', label: 'Hakkımızda' },
      { to: '/basinda-biz', label: 'Basında Biz' },
      { to: '/odullerimiz', label: 'Ödüllerimiz' },
      { to: '/kurumsal-belgeler', label: 'Kurumsal Belgeler' },
      { to: '/iletisim', label: 'İletişim' },
    ],
  },
];

const SOCIAL_ICONS = { instagram: Instagram, facebook: Facebook, youtube: Youtube } satisfies Record<LebbeykSocialPlatform, typeof Instagram>;

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-[#B8975A]/18 bg-[#080706] text-[#F6F0E5]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 56% 80% at 85% 0%,rgba(184,151,90,.11),transparent 76%)',
        }}
      />

      <div className="lbk-container pb-9 pt-20 lg:pt-28">
        <div className="flex flex-col items-start justify-between gap-10 border-b border-[#D7C5A5]/18 pb-20 lg:flex-row lg:items-end">
          <div>
            <p className="lbk-overline">LEBBEYK TURİZM · BİR NİYETLE BAŞLAYAN YOLCULUK</p>
            <h2 className="mt-5 max-w-[1080px] font-editorial text-[clamp(3.9rem,9vw,10rem)] leading-[1.01] tracking-[-.026em]">
              Hep birlikte <span className="block italic text-[#D9BA81]">Lebbeyk diyelim.</span>
            </h2>
          </div>
          <Link
            to="/on-rezervasyon"
            className="lbk-action shrink-0"
          >
            Bir Yolculuk Planlayın
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-14 border-b border-[#D7C5A5]/14 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="space-y-5 lg:col-span-4">
            <Link to="/" aria-label="Lebbeyk Turizm ana sayfa" className="inline-flex items-center">
              {BRAND_ASSETS.officialLogoSvgUrl ? (
                <img
                  src={BRAND_ASSETS.officialLogoSvgUrl}
                  alt="Lebbeyk Turizm"
                  className="h-[86px] w-auto max-w-[180px] object-contain"
                  loading="lazy"
                />
              ) : (
                <span className="font-editorial text-3xl text-[#D9BA81]">Lebbeyk Turizm</span>
              )}
            </Link>
            <p className="max-w-[355px] text-sm leading-[1.95] text-[#D7C5A5]/70">
              Kutsal topraklara uzanan yolculuğu bilgi, vakar ve özenle ele alan
              umre odaklı rehberlik deneyimi.
            </p>
            <div className="space-y-1.5 pt-4 text-xs leading-relaxed text-[#D7C5A5]/75">
              <p>{COMPANY_CONFIG.phone ?? 'Telefon: Doğrulama bekleniyor'}</p>
              <p>{COMPANY_CONFIG.email ?? 'E-posta: Doğrulama bekleniyor'}</p>
              <p>
                {COMPANY_CONFIG.tursabBelgeNo
                  ? 'TÜRSAB Belge No: ' + COMPANY_CONFIG.tursabBelgeNo
                  : 'TÜRSAB belge bilgisi doğrulama bekliyor'}
              </p>
            </div>
            <nav aria-label="Lebbeyk sosyal medya bağlantıları" className="border-t border-[#D7C5A5]/16 pt-6">
              <p className="mb-4 font-mono text-[11px] tracking-[.1em] text-[#D9BA81]">SOSYAL MEDYADA LEBBEYK</p>
              <div className="flex items-center gap-2.5">
                {LEBBEYK_SOCIAL_LINKS.map((link) => {
                  const Icon = SOCIAL_ICONS[link.id];
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={link.label}
                      aria-label={'Lebbeyk Turizm ' + link.label + ' hesabını yeni sekmede aç'}
                      className="flex h-11 w-11 items-center justify-center border border-[#B8975A]/32 text-[#E7D9C6] transition-[background-color,color] duration-300 hover:bg-[#B8975A]/15 hover:text-[#F9E7C5]"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" strokeWidth={1.65} />
                    </a>
                  );
                })}
              </div>
            </nav>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="space-y-6">
                <h3 className="lbk-overline !text-[12px]">{column.title}</h3>
                <ul className="space-y-4">
                  {column.links.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="text-[13px] leading-relaxed text-[#F3ECE0]/66 transition-colors duration-300 hover:text-[#E0C58E]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8 border-b border-[#D7C5A5]/14 py-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[500px]">
            <p className="font-mono text-[11px] uppercase tracking-[.16em] text-[#E0C58E]">LEBBEYK MOBİL UYGULAMASI · YAKINDA</p>
            <h3 className="mt-3 font-editorial text-3xl text-[#F6F0E5] sm:text-4xl">Yolculuğunuz artık <span className="italic text-[#D9BA81]">cebinizde.</span></h3>
            <p className="mt-2 text-xs leading-[1.8] text-[#D7C5A5]/70">Uygulama henüz mağazalarda yayımlanmadı. Mağazanızı seçerek iletişim sayfamızdan bilgi isteyebilirsiniz.</p>
            <a href="/#lebbeyk-mobil-uygulama" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E0C58E]">Uygulama ön izlemesi <ArrowUpRight className="h-3.5 w-3.5" /></a>
          </div>
          <AppStoreBadges compact className="lg:max-w-[500px] lg:justify-end" />
        </div>

        <nav aria-label="Hukuki bilgilendirmeler" className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#D7C5A5]/15 py-7">
          {[
            {to:"/kvkk-aydinlatma",label:"KVKK Aydınlatma"},
            {to:"/gizlilik-politikasi",label:"Gizlilik Politikası"},
            {to:"/cerez-politikasi",label:"Çerez Politikası"},
            {to:"/veri-sahibi-basvurusu",label:"Veri Sahibi Başvurusu"},
            {to:"/on-rezervasyon-kosullari",label:"Ön Rezervasyon Koşulları"},
          ].map(link=><Link key={link.to} to={link.to} className="text-[11px] text-[#D7C5A5]/70 transition-colors hover:text-[#D8B780]">{link.label}</Link>)}
          <button type="button" onClick={openPrivacyPreferences} className="inline-flex items-center gap-2 text-[11px] text-[#D8B780] underline underline-offset-4">Gizlilik Tercihleri</button>
        </nav>
        <div className="flex flex-col gap-4 pt-8 font-mono text-[11px] leading-[1.7] tracking-[.07em] text-[#D7C5A5]/45 sm:flex-row sm:items-start sm:justify-between">
          <p>© {new Date().getFullYear()} LEBBEYK TURİZM · TÜM HAKLARI SAKLIDIR.</p>
          <a
            href="https://www.gaseagency.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Designed by GASE Agency — ajansın web sitesini yeni sekmede aç"
            className="group inline-flex min-h-11 items-center gap-3 self-start rounded-lg border border-transparent px-1 py-2 text-[#D7C5A5]/65 transition-colors hover:text-[#F3ECE0] focus-visible:border-[#B8975A] sm:self-auto"
          >
            <span className="whitespace-nowrap text-[10px] tracking-[.13em]">DESIGNED BY</span>
            <img
              src="/assets/lebbeyk/gase-agency-logo.svg"
              alt="GASE Agency"
              className="h-[15px] w-auto max-w-[150px] object-contain opacity-80 transition-opacity group-hover:opacity-100"
              loading="lazy"
              width="146"
              height="15"
            />
            <ArrowUpRight className="h-3.5 w-3.5 text-[#B8975A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
