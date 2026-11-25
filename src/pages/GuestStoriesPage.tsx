import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Film, FileText } from 'lucide-react';
import { GUEST_STORIES } from '../data/editorialContent';
import { PageMeta } from '../components/PageMeta';
import { EditorialMasthead } from '../components/design/EditorialMasthead';

export function GuestStoriesPage() {
  const [format, setFormat] = useState<'all' | 'video-roportaj' | 'yazili-deneyim'>('all');
  const stories = format === 'all'
    ? GUEST_STORIES
    : GUEST_STORIES.filter((story) => story.format === format);

  return (
    <>
      <PageMeta
        title="Misafir Deneyimleri"
        description="Lebbeyk Turizm gerçek misafir video röportajları ve doğrulanmış deneyim arşivi yayın ilkeleri."
      />
      <EditorialMasthead
        index="06 / 20"
        eyebrow="MİSAFİR DENEYİMLERİ · BELGESEL ARŞİV"
        title="Bir yolculuk. Binlerce his."
        description="Bu bölümde hiçbir zaman kurgusal yorum veya stok portre kullanılmaz. Gerçek misafirlerimizin yazılı ve görüntülü izinleriyle kaydedilen röportajlar yayına hazırlandıkça arşivde yer alır."
        photo="madinah"
      />

      <section className="lbk-section bg-[#0B0A09]">
        <div className="lbk-container">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-9">
            <div>
              <p className="lbk-overline">KAYITLAR · YOLCULUK TANIKLIKLARI</p>
              <h2 className="lbk-section-title mt-4">Gerçek <span className="italic text-[#D9BA81]">sesler.</span></h2>
            </div>
            <div role="tablist" aria-label="Medya formatı" className="lbk-filter-rail">
              {[
                { key: 'all' as const, label: 'Tümü' },
                { key: 'video-roportaj' as const, label: 'Video Röportajlar' },
                { key: 'yazili-deneyim' as const, label: 'Yazılı Notlar' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={format === tab.key}
                  onClick={() => setFormat(tab.key)}
                  className="lbk-filter-tab"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#D7C5A5]/20">
            {stories.map((story, index) => (
              <article
                key={story.id}
                data-motion-reveal
                className="lbk-editorial-row grid gap-7 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
              >
                <div className="flex items-center gap-4 lg:col-span-2 lg:flex-col lg:items-start">
                  <span className="lbk-number">{String(index + 1).padStart(2, '0')}</span>
                  {story.format === 'video-roportaj'
                    ? <Film className="h-5 w-5 text-[#B8975A]/65" />
                    : <FileText className="h-5 w-5 text-[#B8975A]/65" />}
                </div>
                <div className="lg:col-span-6">
                  <p className="lbk-overline">{story.guestNameLabel}</p>
                  <h3 className="mt-4 font-editorial text-[clamp(2.7rem,4.6vw,5.8rem)] leading-[.99]">
                    {story.title}
                  </h3>
                  <p className="mt-5 max-w-[580px] text-sm leading-[1.9] text-[#D7C5A5]/72">
                    {story.summary}
                  </p>
                </div>
                <div className="flex items-end lg:col-span-4">
                  <p className="border-l border-[#B8975A]/38 pl-6 font-mono text-[11px] leading-[1.9] tracking-[.025em] text-[#D7C5A5]/65">
                    {story.journeyContext}
                    {story.videoDurationSlot ? ' · ' + story.videoDurationSlot : ''}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-24 flex flex-col items-start justify-between gap-8 bg-[#17120E] px-8 py-12 sm:px-12 lg:flex-row lg:items-end lg:py-16">
            <div className="max-w-[730px]">
              <p className="lbk-overline">YOLCULUĞUNUZU PAYLAŞIN</p>
              <h2 className="mt-5 font-editorial text-[clamp(2.45rem,4vw,5.3rem)]">
                Anlatacak bir <span className="italic text-[#D9BA81]">hikâyeniz mi var?</span>
              </h2>
              <p className="mt-5 text-sm leading-[1.9] text-[#D7C5A5]/72">
                Daha önce bizimle umreye gitmiş misafirlerimiz geri bildirimlerini iletişim formu üzerinden iletebilir.
              </p>
            </div>
            <Link to="/iletisim" className="lbk-action shrink-0">
              Deneyiminizi İletin <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
