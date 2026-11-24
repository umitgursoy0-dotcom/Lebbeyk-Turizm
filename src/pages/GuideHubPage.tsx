import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GUIDE_ARTICLES } from '../data/editorialContent';
import { PageMeta } from '../components/PageMeta';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';

const CATEGORIES = ['all', 'İbadet Rehberi', 'Manevi Hazırlık', 'Yolculuk Pratikleri'] as const;

export function GuideHubPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('all');
  const filtered =
    category === 'all'
      ? GUIDE_ARTICLES
      : GUIDE_ARTICLES.filter((a) => a.category === category);

  const [lead, ...rest] = filtered;

  return (
    <>
      <PageMeta
        title="Umre Rehberi — Hazırlık ve İbadet Yazıları"
        description="İhram, mikat, tavaf, sa’y, Medine ziyaret adabı ve sağlık hazırlığı üzerine kapsamlı Türkçe umre rehberi."
      />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs tracking-[0.2em] text-[#B8975A]">
                UMRE REHBERİ · EĞİTİM VE HAZIRLIK YAYINLARI
              </p>
              <h1 className="font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
                Bilinçli Bir Hazırlık, Huzurlu Bir İbadetin Temelidir.
              </h1>
            </div>

            <div role="tablist" aria-label="Rehber kategorileri" className="flex flex-wrap border border-[#D7C5A5]/20 bg-[#120E0B] p-1 self-start">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs transition-colors whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#B8975A] font-medium text-[#0B0A09]'
                      : 'text-[#D7C5A5]/80 hover:text-[#F3ECE0]'
                  }`}
                >
                  {cat === 'all' ? 'Tüm Yazılar' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto max-w-[1380px] space-y-12 px-6 lg:px-10">
          {/* Tier 1: Lead Essay */}
          {lead && (
            <article className="grid grid-cols-1 items-stretch border border-[#D7C5A5]/18 bg-[#120E0B] lg:grid-cols-12">
              <div className="lg:col-span-6">
                <ArchitecturalPlate
                  variant={lead.visualPlate}
                  alt={lead.title}
                  caption={`${lead.category} · ${lead.readTimeMinutes} dk okuma`}
                  className="h-72 w-full lg:h-full"
                />
              </div>
              <div className="flex flex-col justify-between p-8 lg:col-span-6 lg:p-12 space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#B8975A]">
                    <span>Öne Çıkan Rehber</span>
                    <span aria-hidden="true">·</span>
                    <span>{lead.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{lead.readTimeMinutes} dk okuma</span>
                  </div>
                  <h2 className="font-editorial text-4xl text-[#F3ECE0]">
                    <Link
                      to={`/umre-rehberi/${lead.slug}`}
                      className="transition-colors hover:text-[#B8975A]"
                    >
                      {lead.title}
                    </Link>
                  </h2>
                  <p className="text-base text-[#D7C5A5]/85">{lead.subtitle}</p>
                  <p className="text-sm leading-relaxed text-[#F3ECE0]/78">{lead.summary}</p>
                </div>

                <Link
                  to={`/umre-rehberi/${lead.slug}`}
                  className="inline-flex items-center gap-2 self-start bg-[#B8975A] px-6 py-3 text-xs font-semibold text-[#0B0A09] transition-colors hover:bg-[#D7C5A5]"
                >
                  <span>Yazıyı Oku</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          )}

          {/* Tier 2: Secondary Editorial Grid */}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {rest.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col border border-[#D7C5A5]/15 bg-[#120E0B]"
                >
                  <ArchitecturalPlate
                    variant={article.visualPlate}
                    alt={article.title}
                    className="aspect-[16/10] w-full"
                  />
                  <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs text-[#B8975A]">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{article.readTimeMinutes} dk</span>
                      </div>
                      <h3 className="font-editorial text-2xl text-[#F3ECE0]">
                        <Link
                          to={`/umre-rehberi/${article.slug}`}
                          className="transition-colors hover:text-[#B8975A]"
                        >
                          {article.title}
                        </Link>
                      </h3>
                      <p className="text-sm leading-relaxed text-[#D7C5A5]/80">
                        {article.summary}
                      </p>
                    </div>
                    <Link
                      to={`/umre-rehberi/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8975A] hover:text-[#F3ECE0]"
                    >
                      <span>Okumaya Devam Et</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
