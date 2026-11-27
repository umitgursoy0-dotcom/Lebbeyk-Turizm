import { ArrowUpRight, BookOpen, Camera, Download, FileText, MapPinned, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Source PDFs supplied by Lebbeyk:
 * 1. Lebbeyk-Bilgilendirme-PDF.pdf, 11 pages (2026–2027)
 * 2. Foto-Galeri_compressed.pdf, 16 pages (photographic travel archive)
 *
 * URLs must point to real, publicly hosted PDFs. Do not render broken links.
 * Local production targets once originals are uploaded to public/assets/lebbeyk/guides:
 * /assets/lebbeyk/guides/lebbeyk-bilgilendirme-2026-2027.pdf
 * /assets/lebbeyk/guides/lebbeyk-fotograf-galerisi.pdf
 */
const documents = [
  {
    id: 'info',
    number: '01',
    title: '2026–2027 Umre Bilgilendirme Sunumu',
    eyebrow: 'UMRE HAZIRLIĞI · RESMÎ MARKA DOKÜMANI',
    summary: 'Tur tarihleri, dahil hizmetler, Mekke–Medine ziyaretleri, pasaport ve kayıt koşulları, uçuş/bagaj, konaklama ve dönemsel ücret tabloları.',
    pages: 11,
    caption: '2026–2027 sezon bilgilendirmesi',
    url: import.meta.env.VITE_LEBBEYK_INFO_PDF_URL as string | undefined,
    Icon: BookOpen,
    to: '/yolculuk-merkezi?bolum=hazirlik',
    supplementalLink: 'Hazırlık rehberini inceleyin',
    disclaimer: 'Tarih, ücret ve şartlar bu belgenin hazırlanma dönemine aittir. Başvuru öncesi güncel koşulları mutlaka teyit edin.',
  },
  {
    id: 'photos',
    number: '02',
    title: 'Lebbeyk Umre Fotoğraf Galerisi',
    eyebrow: 'YOLCULUKTAN KARELER · FOTOĞRAF ARŞİVİ',
    summary: 'Kâbe ve Mescid-i Nebevî ziyaretlerinden Arafat, Hira, Kuba, Kıbleteyn, Ci'râne, Hudeybiye ve diğer ziyaret alanlarına uzanan 16 sayfalık görsel arşiv.',
    pages: 16,
    caption: 'Ziyaret fotoğrafları',
    url: import.meta.env.VITE_LEBBEYK_GALLERY_PDF_URL as string | undefined,
    Icon: Camera,
    to: '/ziyaret-noktalari',
    supplementalLink: 'Ziyaret noktalarını keşfedin',
    disclaimer: 'Fotoğraflar geçmiş ziyaretleri belgeler; bu noktaların her tur programında ziyaret edileceği anlamına gelmez.',
  },
] as const;

export function GuideDocumentLibrary({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const light = variant === 'light';
  return (
    <section id="lebbeyk-pdf-arsivi" aria-labelledby="lebbeyk-document-title" className={'scroll-mt-28 py-20 lg:py-28 ' + (light ? 'bg-[#F2E8D9] text-[#302319]' : 'bg-[#1A120D] text-[#F6EDE0]')}>
      <div className="lbk-container">
        <div className="mb-10 grid gap-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className={'font-mono text-[11px] tracking-[.16em] ' + (light ? 'text-[#875E37]' : 'text-[#DAB781]')}>LEBBEYK KÜTÜPHANESİ / MARKA YAYINLARI</p>
            <h2 id="lebbeyk-document-title" className="mt-5 font-editorial text-[clamp(3rem,5vw,6.4rem)] leading-[1.03]">
              Yolculuğunuza <span className={'italic ' + (light ? 'text-[#946A3E]' : 'text-[#DFBD87]')}>eşlik eden yayınlar.</span>
            </h2>
          </div>
          <p className={'text-sm leading-[1.9] lg:col-span-4 ' + (light ? 'text-[#735E4B]' : 'text-[#CFBEA7]')}>
            Umre öncesinde hazırlanırken faydalanabileceğiniz iki özgün Lebbeyk belgesi: bilgilendirme sunumu ve gerçek ziyaretlerden fotoğraf arşivi.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {documents.map(doc => {
            const Icon = doc.Icon;
            const href = typeof doc.url === 'string' && /^https?:\/\/|^\/assets\//.test(doc.url.trim()) ? doc.url.trim() : null;
            return (
              <article key={doc.id} className={'group relative flex min-h-[365px] flex-col justify-between overflow-hidden rounded-[26px] border p-6 shadow-[0_16px_55px_rgba(22,15,9,.08)] sm:p-9 ' + (light ? 'border-[#AF9167]/35 bg-[#FDF8F0]' : 'border-[#D3B17E]/26 bg-[#2C1E14]')}>
                <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-10 font-editorial text-[210px] leading-none text-[#B8975A]/[.08]">{doc.number}</span>
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className={'flex h-14 w-14 items-center justify-center rounded-2xl border ' + (light ? 'border-[#B99A6D]/35 bg-[#EFE1C9] text-[#916B41]' : 'border-[#C8A775]/35 bg-[#422D1C] text-[#E2C18F]')}>
                      <Icon className="h-7 w-7" strokeWidth={1.35} />
                    </div>
                    <span className={'font-mono text-[11px] ' + (light ? 'text-[#84613E]' : 'text-[#D7B782]')}>{doc.pages} SAYFA · PDF</span>
                  </div>
                  <p className={'mt-9 font-mono text-[10px] tracking-[.13em] ' + (light ? 'text-[#9A744B]' : 'text-[#D3B381]')}>{doc.eyebrow}</p>
                  <h3 className="mt-4 max-w-[540px] font-editorial text-[clamp(2rem,3.1vw,3.7rem)] leading-[1.05]">{doc.title}</h3>
                  <p className={'mt-5 max-w-[580px] text-sm leading-[1.85] ' + (light ? 'text-[#6C5644]' : 'text-[#DDCBB3]')}>{doc.summary}</p>
                </div>
                <div className="relative mt-10">
                  <div className="flex flex-wrap items-center gap-4">
                    {href ? (
                      <>
                        <a href={href} target="_blank" rel="noopener noreferrer" className={'inline-flex min-h-12 items-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold ' + (light ? 'bg-[#83603A] text-[#FFF9F0]' : 'bg-[#D8B47B] text-[#25170E]')}>
                          PDF'yi Aç <ArrowUpRight className="h-4 w-4"/>
                        </a>
                        <a href={href} download className={'inline-flex min-h-12 items-center gap-2 text-xs font-semibold underline underline-offset-4 ' + (light ? 'text-[#765332]' : 'text-[#EBC892]')}>
                          İndir <Download className="h-4 w-4"/>
                        </a>
                      </>
                    ) : (
                      <span className={'inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-xs ' + (light ? 'border-[#B99A6D]/40 bg-[#F1E4D2] text-[#785C3D]' : 'border-[#C9A777]/35 bg-[#47301F] text-[#E5C79B]')}>
                        <FileText className="h-4 w-4"/> PDF dosyası yayın bağlantısı bekliyor
                      </span>
                    )}
                    <Link to={doc.to} className={'inline-flex items-center gap-2 text-xs font-semibold ' + (light ? 'text-[#73512F]' : 'text-[#E2C08C]')}>
                      {doc.supplementalLink} <ArrowUpRight className="h-4 w-4"/>
                    </Link>
                  </div>
                  <p className={'mt-6 flex items-start gap-2 border-t pt-5 text-[11px] leading-[1.75] ' + (light ? 'border-[#987B59]/20 text-[#795F46]' : 'border-[#DDBD8A]/20 text-[#CCB99D]')}>
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> {doc.disclaimer}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
        <p className={'mt-6 flex items-start gap-2 text-xs leading-[1.8] ' + (light ? 'text-[#7B644B]' : 'text-[#CCB79B]')}>
          <MapPinned className="mt-0.5 h-4 w-4 shrink-0" /> Bu yayınlar arşiv ve bilgilendirme amaçlıdır; güncel tur sözleşmesi, kesin uçuş/otel veya resmî seyahat koşullarının yerine geçmez.
        </p>
      </div>
    </section>
  );
}
