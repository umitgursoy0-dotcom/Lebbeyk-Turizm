import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ClipboardCheck } from 'lucide-react';
import { GUIDE_ARTICLES } from '../data/editorialContent';
import { PageMeta } from '../components/PageMeta';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';
import { EditorialMasthead } from '../components/design/EditorialMasthead';
import { GuideDocumentLibrary } from '../components/guides/GuideDocumentLibrary';

const CATEGORIES = ['all', 'İbadet Rehberi', 'Manevi Hazırlık', 'Yolculuk Pratikleri'] as const;

export function GuideHubPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('all');
  const filtered = category === 'all'
    ? GUIDE_ARTICLES
    : GUIDE_ARTICLES.filter((article) => article.category === category);
  const [lead, ...rest] = filtered;

  return (
    <>
      <PageMeta
        title="Umre Rehberi — Hazırlık ve İbadet Yazıları"
        description="İhram, mikat, tavaf, sa’y, Medine ziyaret adabı ve sağlık hazırlığı üzerine kapsamlı Türkçe umre rehberi."
      />
      <EditorialMasthead
        index="03"
        eyebrow="UMRE REHBERİ · İLİM VE HAZIRLIK"
        title="Bilgiyle başlayan huzur."
        description="İhramdan tavafa, yolculuk hazırlığından Medine ziyaret adabına uzanan rehberlik arşivi. Her bilgi özenle, kaynağıyla ve anlaşılır bir dille aktarılmalı."
        photo="madinah"
        tone="light"
      >
        <Link to="/yolculuk-merkezi" className="lbk-action">
          Kişisel Yolculuk Merkezi <ClipboardCheck className="h-4 w-4" />
        </Link>
        <Link to="/ziyaret-noktalari" className="lbk-action lbk-action--text">
          Ziyaret Noktaları <ArrowUpRight className="h-4 w-4" />
        </Link>
      </EditorialMasthead>

      <GuideDocumentLibrary />
      <section className="bg-[#20160F] pb-20 text-[#F3E8D8]"><div className="lbk-container flex flex-wrap items-center justify-between gap-7 border-t border-[#C5A06E]/30 pt-10"><div><p className="font-mono text-xs tracking-[.15em] text-[#DCBA87]">LEBBEYK / GERÇEK YOLCULUK KARELERİ</p><h2 className="mt-3 font-editorial text-4xl">Yolculuk Galerisi</h2><p className="mt-3 max-w-lg text-sm text-[#D8C6AE]">16 sayfalık özgün fotoğraf arşivimizi mekânlara göre keşfedin.</p></div><Link className="lbk-action" to="/yolculuk-galerisi">Fotoğraf Galerisini Keşfet <ArrowUpRight className="h-4 w-4"/></Link></div></section>

      <section className="lbk-section bg-[#0B0A09]">
        <div className="lbk-container">
          <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="lbk-overline">YOLCULUK NOTLARI · REHBER İÇERİKLERİ</p>
              <h2 className="lbk-section-title mt-4">
                Bilinçli <span className="italic text-[#D9BA81]">hazırlık.</span>
              </h2>
            </div>
            <div role="tablist" aria-label="Rehber kategorileri" className="lbk-filter-rail">
              {CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={category === item}
                  onClick={() => setCategory(item)}
                  className="lbk-filter-tab"
                >
                  {item === 'all' ? 'Tüm Yazılar' : item}
                </button>
              ))}
            </div>
          </div>

          {lead && (
            <article data-motion-reveal className="grid overflow-hidden bg-[#17120E] lg:grid-cols-12">
              <div className="min-h-[330px] lg:col-span-6 lg:min-h-[570px]">
                <ArchitecturalPlate
                  variant={lead.visualPlate}
                  alt={lead.title}
                  caption={lead.category + ' · ' + lead.readTimeMinutes + ' dk okuma'}
                  borderless
                  className="h-full w-full"
                />
              </div>
              <div className="flex flex-col justify-between gap-12 p-8 sm:p-12 lg:col-span-6 lg:p-16">
                <div>
                  <p className="lbk-overline">ÖNE ÇIKAN YAZI · {lead.category}</p>
                  <h3 className="mt-6 font-editorial text-[clamp(2.65rem,4.4vw,5.4rem)] leading-[1.01]">
                    {lead.title}
                  </h3>
                  <p className="mt-5 text-base leading-[1.8] text-[#D7C5A5]/85">{lead.subtitle}</p>
                  <p className="mt-7 text-sm leading-[1.9] text-[#D7C5A5]/70">{lead.summary}</p>
                </div>
                <Link to={'/umre-rehberi/' + lead.slug} className="lbk-action self-start">
                  Yazıyı Keşfet <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          )}

          <div className="mt-24 border-t border-[#D7C5A5]/18">
            {rest.map((article, index) => (
              <article
                data-motion-reveal
                key={article.id}
                className="lbk-editorial-row group grid grid-cols-1 items-center gap-6 py-9 lg:grid-cols-12 lg:gap-10 lg:py-12"
              >
                <p className="lbk-number lg:col-span-1">{String(index + 2).padStart(2, '0')}</p>
                <div className="lg:col-span-6">
                  <p className="lbk-overline mb-3 !text-[#D7C5A5]/60">
                    {article.category} · {article.readTimeMinutes} DK OKUMA
                  </p>
                  <h3 className="font-editorial text-[clamp(2.2rem,3.5vw,4.8rem)] leading-[1.04] transition-colors group-hover:text-[#D9BA81]">
                    <Link to={'/umre-rehberi/' + article.slug}>{article.title}</Link>
                  </h3>
                </div>
                <p className="text-sm leading-[1.9] text-[#D7C5A5]/72 lg:col-span-4">
                  {article.summary}
                </p>
                <Link
                  to={'/umre-rehberi/' + article.slug}
                  aria-label={article.title + ' yazısını oku'}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#B8975A]/40 text-[#D9BA81] transition-transform hover:translate-x-1 lg:col-span-1"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
