import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS } from '../data/editorialContent';
import { filterFaqItems } from '../lib/programFilters';
import { PageMeta } from '../components/PageMeta';

const FAQ_CATEGORIES = [
  'all',
  'Hazırlık & Vize',
  'Program & Konaklama',
  'İbadet & Rehberlik',
  'Sağlık & Ulaşım',
] as const;

export function FaqPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof FAQ_CATEGORIES)[number]>('all');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleItems = useMemo(
    () => filterFaqItems(FAQ_ITEMS, query, category),
    [query, category],
  );

  return (
    <>
      <PageMeta
        title="Sıkça Sorulan Sorular"
        description="Umre hazırlığı, pasaport ve vize, konaklama doğrulaması, Ravza randevusu ve 3D dijital keşif hakkında sıkça sorulan sorular."
      />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-16 lg:py-24">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-10 space-y-8">
          <div className="space-y-3">
            <p className="text-xs tracking-[0.2em] text-[#B8975A]">SIKÇA SORULAN SORULAR</p>
            <h1 className="font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
              Yolculuk Öncesi Aklınızdaki Tüm Sorular.
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[#D7C5A5]/82 sm:text-base">
              Anahtar kelime ile arama yapabilir veya konu başlıklarına göre filtreleyebilirsiniz.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <label htmlFor="faq-search" className="sr-only">
                Sorularda ara
              </label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B8975A]" />
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Örn. pasaport, Ravza, fiyat, ihram..."
                className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] pl-10 pr-4 text-sm text-[#F3ECE0] placeholder:text-[#D7C5A5]/40 focus:border-[#B8975A] focus:outline-none"
              />
            </div>

            <div
              role="tablist"
              aria-label="Soru kategorileri"
              className="flex flex-wrap items-center gap-1.5 border border-[#D7C5A5]/15 bg-[#120E0B] p-1 md:col-span-7"
            >
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#B8975A] font-medium text-[#0B0A09]'
                      : 'text-[#D7C5A5]/80 hover:text-[#F3ECE0]'
                  }`}
                >
                  {cat === 'all' ? 'Tümü' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
          {visibleItems.length === 0 ? (
            <div className="border border-[#D7C5A5]/15 bg-[#120E0B] p-10 text-center space-y-4">
              <p className="font-editorial text-2xl text-[#F3ECE0]">
                Aramanızla eşleşen bir soru bulunamadı.
              </p>
              <p className="text-sm text-[#D7C5A5]/78">
                Sorunuzu doğrudan danışman ekibimize iletmek için iletişim sayfasını kullanabilirsiniz.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('all');
                  }}
                  className="border border-[#D7C5A5]/30 px-5 py-2.5 text-xs text-[#F3ECE0]"
                >
                  Aramayı Temizle
                </button>
                <Link
                  to="/iletisim"
                  className="bg-[#B8975A] px-5 py-2.5 text-xs font-medium text-[#0B0A09]"
                >
                  Sorunuzu İletin
                </Link>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#D7C5A5]/15 border-y border-[#D7C5A5]/15">
              {visibleItems.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-6 text-left"
                    >
                      <div className="space-y-1">
                        <span className="block text-xs text-[#B8975A]">{item.category}</span>
                        <span className="block font-editorial text-2xl text-[#F3ECE0]">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`mt-2 h-5 w-5 shrink-0 text-[#B8975A] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#D7C5A5]/85">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
