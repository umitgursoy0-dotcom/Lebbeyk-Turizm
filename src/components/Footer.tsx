import { Link } from 'react-router-dom';
import { COMPANY_CONFIG } from '../data/companyConfig';

const FOOTER_COLUMNS = [
  {
    title: 'Umre Yolculuğu',
    links: [
      { to: '/umre-programlari', label: 'Umre Programları' },
      { to: '/umre-takvimi', label: 'Umre Takvimi' },
      { to: '/program-karsilastir', label: 'Program Karşılaştırma' },
      { to: '/on-rezervasyon', label: 'Ön Rezervasyon' },
    ],
  },
  {
    title: 'Kutsal Topraklar',
    links: [
      { to: '/mekke-medine', label: 'Mekke & Medine' },
      { to: '/ziyaret-noktalari', label: 'Ziyaret Noktaları' },
      { to: '/konaklama', label: 'Konaklama Standartları' },
      { to: '/hizmetler', label: 'Hizmetlerimiz' },
    ],
  },
  {
    title: 'Rehberlik & Kültür',
    links: [
      { to: '/umre-rehberi', label: 'Umre Rehberi' },
      { to: '/rehberlerimiz', label: 'Rehberlerimiz' },
      { to: '/misafir-deneyimleri', label: 'Misafir Deneyimleri' },
      { to: '/sss', label: 'Sıkça Sorulan Sorular' },
    ],
  },
  {
    title: 'Kurumsal',
    links: [
      { to: '/hakkimizda', label: 'Hakkımızda' },
      { to: '/kurumsal-belgeler', label: 'Kurumsal Belgeler' },
      { to: '/iletisim', label: 'İletişim' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[#D7C5A5]/15 bg-[#0B0A09] text-[#D7C5A5]">
      <div className="mx-auto max-w-[1380px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-block font-editorial text-2xl tracking-[0.22em] text-[#F3ECE0]"
            >
              {COMPANY_CONFIG.brandName}
            </Link>
            <p className="font-editorial text-xl italic text-[#B8975A]">
              {COMPANY_CONFIG.slogan}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#D7C5A5]/75">
              Yalnızca umre yolculuğuna odaklanan, bilgiye, mimari hafızaya ve misafir vakarina
              dayalı dijital rehberlik ve planlama platformu.
            </p>

            <div className="pt-2 space-y-1.5 text-xs text-[#D7C5A5]/65">
              <p>
                Telefon:{' '}
                <span className="text-[#F3ECE0]/85">
                  {COMPANY_CONFIG.phone ?? 'Doğrulanmış telefon numarası yapılandırılacak'}
                </span>
              </p>
              <p>
                E-posta:{' '}
                <span className="text-[#F3ECE0]/85">
                  {COMPANY_CONFIG.email ?? 'Doğrulanmış e-posta adresi yapılandırılacak'}
                </span>
              </p>
              <p>
                TÜRSAB Belge No:{' '}
                <span className="text-[#F3ECE0]/85">
                  {COMPANY_CONFIG.tursabBelgeNo ?? 'Doğrulama sonrası yayınlanacak'}
                </span>
              </p>
            </div>
          </div>

          {/* 4 Directory Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="font-sans text-xs font-medium tracking-[0.14em] text-[#B8975A]">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-[#D7C5A5]/80 transition-colors hover:text-[#F3ECE0]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#D7C5A5]/12 pt-8 text-xs text-[#D7C5A5]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Lebbeyk Turizm. Tüm hakları saklıdır.</p>
          <p>
            Dijital 3D sahneler yalnızca hazırlık ve eğitim amaçlıdır; ibadet yerine geçmez.
          </p>
        </div>
      </div>
    </footer>
  );
}
