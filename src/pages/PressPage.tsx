import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Newspaper } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { publishedPress } from '../data/trustContent';
import { USER_SUBMITTED_PRESS_LINKS } from '../data/pressArchiveLinks';
import { SiteMedia, mediaPath } from '../components/media/SiteMedia';
import { BRAND_ASSETS } from '../data/brandAssets';

const mentions = publishedPress();

export function PressPage() {
  return (
    <>
      <PageMeta
        title="Basında Biz — Lebbeyk Turizm"
        description="Lebbeyk Turizm hakkında kaynağı doğrulanmış haber, röportaj ve yayınların editoryal arşivi."
      />
      <section className="relative isolate overflow-hidden bg-[#F6F0E5] text-[#241A13]">
        <SiteMedia src={mediaPath('press-atmosphere.webp')}
          fallback={BRAND_ASSETS.madinahEditorialPhotoUrl}
          alt="" className="pointer-events-none absolute inset-y-0 right-0 h-full w-[70%] object-cover opacity-30" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[60%] opacity-70"
          style={{
            background:
              'radial-gradient(ellipse 55% 60% at 80% 40%,rgba(184,151,90,.22),transparent 80%),repeating-linear-gradient(115deg,transparent 0,transparent 95px,rgba(103,77,47,.055) 96px,transparent 97px)',
          }}
        />
        <div className="lbk-container relative grid min-h-[580px] items-end gap-12 pb-20 pt-36 lg:min-h-[690px] lg:grid-cols-12 lg:pb-28">
          <div className="lg:col-span-9">
            <div className="mb-9 flex items-center gap-4">
              <span className="font-mono text-xs tracking-[.13em] text-[#79562B]">LEBBEYK / 01</span>
              <span className="h-px w-14 bg-[#98733D]" />
              <span className="text-xs tracking-[.11em] text-[#664C32]">KURUMSAL ARŞİV</span>
            </div>
            <h1 className="max-w-[1050px] font-editorial text-[clamp(4.3rem,9.5vw,11rem)] font-medium leading-[.95] tracking-[-.024em]">
              Basında <span className="italic text-[#866137]">Biz.</span>
            </h1>
            <p className="mt-9 max-w-[670px] text-base leading-[1.9] text-[#514133] sm:text-lg">
              Lebbeyk Turizm'in yer aldığı doğrulanmış haberler, advertorial yayınlar ve paylaştığınız medya bağlantılarından oluşan şeffaf bir yayın arşivi.
            </p>
          </div>
          <div className="hidden items-end justify-end lg:col-span-3 lg:flex">
            <Newspaper className="h-24 w-24 text-[#95764C]/35" strokeWidth={.65} aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="bg-[#ECE2D2] py-20 text-[#241A13] lg:py-28">
        <div className="lbk-container">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs tracking-[.12em] text-[#77552F]">KAYNAĞI DOĞRULANMIŞ YAYINLAR</p>
              <h2 className="mt-5 font-editorial text-[clamp(2.8rem,5.4vw,6rem)] leading-[1.04]">
                Medyada <span className="italic text-[#866137]">Lebbeyk.</span>
              </h2>
            </div>
            <span className="font-mono text-xs text-[#75624F]">
              {String(mentions.length).padStart(2, '0')} KAYIT
            </span>
          </div>

          {mentions.length === 0 ? (
            <div className="grid gap-9 border-y border-[#7B6347]/25 py-16 lg:grid-cols-12 lg:items-center">
              <p className="font-mono text-xs tracking-[.11em] text-[#83643B] lg:col-span-2">
                ARŞİV / 00
              </p>
              <div className="lg:col-span-7">
                <h3 className="font-editorial text-[clamp(2.4rem,4.5vw,5.4rem)] leading-[1.08]">
                  Yayınlar doğrulandıkça burada yer alacak.
                </h3>
                <p className="mt-5 max-w-[620px] text-base leading-[1.85] text-[#645444]">
                  Henüz onaylı basın bağlantısı bulunmuyor. Bir haberi,
                  röportajı veya yayını gerçek kaynağı doğrulanmadan yayımlamıyoruz.
                </p>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <Link
                  to="/iletisim"
                  className="inline-flex items-center gap-3 border-b border-[#7C5B31] pb-2 text-sm font-semibold text-[#573C22] transition-colors hover:text-[#21160F]"
                >
                  Basın İletişimi <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="border-t border-[#7B6347]/25">
              {mentions.map((mention, index) => (
                <article key={mention.id} data-motion-reveal className="group grid gap-6 border-b border-[#7B6347]/25 py-10 lg:grid-cols-12 lg:items-center">
                  <span className="font-mono text-xs text-[#83643B] lg:col-span-1">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="lg:col-span-3">
                    <p className="text-sm font-semibold text-[#422F20]">{mention.publisher}</p>
                    <p className="mt-2 font-mono text-xs text-[#7B6755]">
                      {new Date(mention.publishedAt + 'T00:00:00').toLocaleDateString('tr-TR')}
                    </p>
                  </div>
                  <div className="lg:col-span-6">
                    <p className="font-mono text-xs tracking-[.1em] text-[#75552D]">{mention.category.toLocaleUpperCase('tr-TR')}</p>
                    <h3 className="mt-3 font-editorial text-[clamp(2.2rem,3vw,3.9rem)] leading-[1.08]">
                      {mention.headline}
                    </h3>
                    <p className="mt-3 max-w-[650px] text-sm leading-[1.85] text-[#645444]">{mention.summary}</p>
                  </div>
                  <a href={mention.articleUrl} target="_blank" rel="noopener noreferrer"
                    aria-label={mention.headline + ' — kaynak yayını aç'}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#8D6C3D]/50 text-[#553818] transition-colors hover:bg-[#DCC8AA] lg:col-span-2 lg:justify-self-end">
                    <ArrowUpRight className="h-5 w-5" />
                  </a>
                </article>
              ))}
            </div>
          )}
          <section aria-labelledby="user-submitted-press" className="mt-24 border-t border-[#7B6347]/25 pt-14">
            <p className="font-mono text-xs tracking-[.12em] text-[#8F6432]">MEDYA YAYIN DİZİNİ</p>
            <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
              <h3 id="user-submitted-press" className="font-editorial text-[clamp(2.8rem,4.7vw,5.7rem)] leading-[1.04] lg:col-span-7">
                Basında yer alan <span className="italic text-[#8B6338]">diğer bağlantılar.</span>
              </h3>
              <p className="max-w-[510px] text-sm leading-[1.85] text-[#6F5B47] lg:col-span-5">
                Aşağıdaki adresler Lebbeyk tarafından iletilen 6. Uluslararası Elmas Ödülleri haber bağlantılarıdır.
                Bütün bağlantıların erişilebilirliği ve içerikleri ayrı ayrı doğrulanmış değildir;
                aynı törenin yeniden yayımlanan haberleri bağımsız ödüller olarak sunulmaz.
              </p>
            </div>
            <div className="mt-12 grid gap-x-10 md:grid-cols-2">
              {USER_SUBMITTED_PRESS_LINKS.map(([publisher,href], index) => (
                <a href={href} key={href} target="_blank" rel="noopener noreferrer"
                  className="group flex items-center gap-5 border-b border-[#7B6347]/24 py-5 text-[#38271D] transition-colors hover:text-[#99642E]">
                  <span className="w-8 shrink-0 font-mono text-[11px] text-[#AB8962]">{String(index+3).padStart(2,'0')}</span>
                  <span className="flex-1">
                    <span className="block text-sm font-semibold">{publisher}</span>
                    <span className="mt-1 block text-xs text-[#816C57]">Elmas Ödülleri haberi · Kaynak bağlantısı</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true"/>
                </a>
              ))}
            </div>
          </section>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-[650px] text-sm leading-[1.8] text-[#756453]">
              Kaynak, yayın tarihi ve kullanım izinleri teyit edilen içerikler bu arşive eklenir.
            </p>
            <Link to="/odullerimiz" className="inline-flex items-center gap-3 text-sm font-semibold text-[#51351C]">
              Ödüllerimiz <ArrowRight className="h-4 w-4"/>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
