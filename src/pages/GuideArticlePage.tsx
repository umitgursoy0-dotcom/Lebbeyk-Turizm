import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GUIDE_ARTICLES } from '../data/editorialContent';
import { PageMeta } from '../components/PageMeta';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';

export function GuideArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = GUIDE_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <section className="mx-auto max-w-[960px] px-6 py-24 text-center">
        <PageMeta title="Rehber Yazısı Bulunamadı" description="Aradığınız rehber yazısı bulunamadı." />
        <h1 className="font-editorial text-4xl text-[#F3ECE0]">Rehber Yazısı Bulunamadı.</h1>
        <Link
          to="/umre-rehberi"
          className="mt-8 inline-flex items-center gap-2 bg-[#B8975A] px-6 py-3 text-xs font-medium text-[#0B0A09]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Umre Rehberine Dön</span>
        </Link>
      </section>
    );
  }

  const others = GUIDE_ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <>
      <PageMeta title={article.title} description={article.summary} />

      <article className="bg-[#F3ECE0] text-[#1C1410]">
        {/* Editorial Monograph Header on Archival Warm Paper */}
        <header className="border-b border-[#1C1410]/14 py-14 lg:py-20">
          <div className="mx-auto max-w-[960px] px-6 lg:px-10 space-y-6">
            <Link
              to="/umre-rehberi"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#6A5533] hover:text-[#1C1410]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Umre Rehberi Arşivi</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#6A5533]">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.readTimeMinutes} dakika okuma</span>
              <span aria-hidden="true">·</span>
              <span>{article.authorNote}</span>
            </div>

            <h1 className="font-editorial text-4xl leading-tight text-[#1C1410] sm:text-5xl lg:text-6xl">
              {article.title}
            </h1>
            <p className="font-editorial text-2xl italic text-[#1C1410]/75">
              {article.subtitle}
            </p>
          </div>
        </header>

        {/* Visual Plate */}
        <div className="mx-auto max-w-[1040px] px-6 pt-10 lg:px-10">
          <ArchitecturalPlate
            variant={article.visualPlate}
            alt={article.title}
            caption={`${article.title} · Lebbeyk Eğitim & Hazırlık Serisi`}
            className="aspect-[16/8] w-full"
          />
        </div>

        {/* Long-Form Reading Body (65-75ch Optimal Measure) */}
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 py-14 lg:grid-cols-12 lg:px-10 lg:py-20">
          <div className="lg:col-span-8 max-w-prose space-y-10">
            {article.sections.map((section, sIdx) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-editorial text-3xl text-[#1C1410]">{section.heading}</h2>
                {section.body.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-base leading-[1.82] text-[#1C1410]/88 ${
                      sIdx === 0 && pIdx === 0
                        ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-editorial first-letter:text-5xl first-letter:leading-none first-letter:text-[#6A5533]'
                        : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
                {section.callout && (
                  <blockquote className="my-6 border-y border-[#1C1410]/18 py-5 font-editorial text-2xl italic leading-relaxed text-[#1C1410]">
                    “{section.callout}”
                  </blockquote>
                )}
              </section>
            ))}

            <footer className="border-t border-[#1C1410]/15 pt-6 text-xs leading-relaxed text-[#1C1410]/65">
              {article.sourceNote}
            </footer>
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <div className="border border-[#1C1410]/15 bg-[#EAE2D4] p-6 space-y-4">
              <p className="text-xs font-medium tracking-[0.14em] text-[#6A5533]">
                REHBERLİK DESTEĞİ
              </p>
              <h3 className="font-editorial text-2xl text-[#1C1410]">
                Hazırlık Sürecinde Sorularınız mı Var?
              </h3>
              <p className="text-sm leading-relaxed text-[#1C1410]/78">
                İbadet adımları, dönem seçimi veya aile hazırlığı hakkında danışmanlarımızla
                görüşebilirsiniz.
              </p>
              <Link
                to="/iletisim"
                className="inline-flex items-center gap-2 bg-[#1C1410] px-5 py-2.5 text-xs font-medium text-[#F3ECE0] hover:bg-[#6A5533]"
              >
                <span>Danışmana Sor</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="border border-[#1C1410]/15 p-6 space-y-4">
              <h3 className="font-editorial text-2xl text-[#1C1410]">Diğer Rehber Yazıları</h3>
              <ul className="space-y-3 text-sm">
                {others.map((o) => (
                  <li key={o.slug} className="border-b border-[#1C1410]/10 pb-3 last:border-b-0 last:pb-0">
                    <Link
                      to={`/umre-rehberi/${o.slug}`}
                      className="text-[#1C1410]/85 transition-colors hover:text-[#6A5533]"
                    >
                      {o.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
