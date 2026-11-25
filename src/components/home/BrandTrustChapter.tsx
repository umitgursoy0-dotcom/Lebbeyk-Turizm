import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, Newspaper } from 'lucide-react';
import { SiteMedia, mediaPath } from '../media/SiteMedia';
import { BRAND_ASSETS } from '../../data/brandAssets';

/** Transitional paper chapter between catalog and documentary end sequence.
 * Not a fake review strip: only editorial facts and source-verified awards.
 */
export function BrandTrustChapter() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F5EEE3] text-[#2B1D13]">
      <div className="lbk-container grid gap-14 pb-24 pt-24 lg:grid-cols-12 lg:gap-20 lg:pb-36 lg:pt-36">
        <div data-motion-reveal className="lg:col-span-5">
          <p className="font-mono text-xs tracking-[.12em] text-[#885E30]">KUTSAL YOLCULUĞUN HER AŞAMASINDA</p>
          <h2 className="mt-7 font-editorial text-[clamp(3.4rem,6.2vw,7.8rem)] font-medium leading-[1.04] tracking-[-.022em]">
            Konaklamada <span className="italic text-[#90683F]">huzur.</span>
          </h2>
          <p className="mt-7 max-w-[520px] text-base leading-[1.9] text-[#67513F]">
            Mekke ve Medine için tanıtımını paylaştığımız altı konaklama seçeneğini,
            oda ve bölge bilgileriyle tanıyın. Kesin tesis ataması seçilen programda teyit edilir.
          </p>
          <Link to="/otellerimiz"
            className="mt-9 inline-flex items-center gap-3 border-b border-[#8D6333] pb-2 text-sm font-semibold text-[#5C3E22]">
            Otellerimizi Keşfedin <ArrowUpRight className="h-4 w-4"/>
          </Link>
        </div>
        <div data-motion-reveal className="relative min-h-[300px] overflow-hidden lg:col-span-7 lg:min-h-[500px]">
          <SiteMedia src={mediaPath('hospitality-atmosphere.webp')}
            fallback={BRAND_ASSETS.madinahEditorialPhotoUrl}
            alt="Mekke ve Medine konaklama atmosferini temsil eden sanatsal görsel"
            className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute bottom-5 left-5 bg-[#20160F]/84 px-4 py-2 font-mono text-[11px] text-[#F6E4C8]">
            MEKKE / MEDİNE · SANATSAL TEMSİL
          </span>
        </div>
      </div>
      <div className="border-y border-[#A18A70]/25 bg-[#E9DAC6]/60">
        <div className="lbk-container grid gap-8 py-10 md:grid-cols-2 lg:gap-14">
          <Link to="/odullerimiz" className="group flex items-start gap-5">
            <Award className="mt-1 h-7 w-7 shrink-0 text-[#8D6333]" strokeWidth={1.25} />
            <span className="flex-1">
              <span className="font-mono text-xs text-[#886032]">2026 · ELMAS ÖDÜLLERİ</span>
              <span className="mt-2 block font-editorial text-3xl leading-[1.06]">
                Yılın Güvenilir Umre Turizm Hizmetleri Markası
              </span>
              <span className="mt-3 inline-flex items-center gap-2 text-sm text-[#6D5236]">
                Ödülün hikâyesi <ArrowUpRight className="h-4 w-4"/>
              </span>
            </span>
          </Link>
          <Link to="/basinda-biz" className="group flex items-start gap-5">
            <Newspaper className="mt-1 h-7 w-7 shrink-0 text-[#8D6333]" strokeWidth={1.25} />
            <span className="flex-1">
              <span className="font-mono text-xs text-[#886032]">BASIN ARŞİVİ</span>
              <span className="mt-2 block font-editorial text-3xl leading-[1.06]">
                Ödül töreni ve Lebbeyk hakkında yayımlanan haberler
              </span>
              <span className="mt-3 inline-flex items-center gap-2 text-sm text-[#6D5236]">
                Yayınları inceleyin <ArrowUpRight className="h-4 w-4"/>
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}