import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Film, FileText, ArrowRight } from 'lucide-react';
import { GUEST_STORIES } from '../data/editorialContent';
import { PageMeta } from '../components/PageMeta';

export function GuestStoriesPage() {
  const [format, setFormat] = useState<'all' | 'video-roportaj' | 'yazili-deneyim'>('all');

  const stories =
    format === 'all' ? GUEST_STORIES : GUEST_STORIES.filter((s) => s.format === format);

  return (
    <>
      <PageMeta
        title="Misafir Deneyimleri"
        description="Lebbeyk Turizm gerçek misafir video röportajları ve doğrulanmış deneyim arşivi yayın ilkeleri."
      />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs tracking-[0.2em] text-[#B8975A]">
                MİSAFİR DENEYİMLERİ · BELGESEL ARŞİV
              </p>
              <h1 className="font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
                Yalnızca Gerçek Sesler ve Onaylı Tanıklıklar.
              </h1>
              <p className="text-sm leading-relaxed text-[#D7C5A5]/85 sm:text-base">
                Bu bölümde hiçbir zaman kurgusal yorum veya stok portre kullanılmaz. Gerçek
                misafirlerimizin yazılı ve görüntülü izinleriyle kaydedilen belgesel röportajları
                yayına hazırlandıkça aşağıdaki arşivde yer alır.
              </p>
            </div>

            <div role="tablist" aria-label="Medya formatı" className="flex border border-[#D7C5A5]/20 bg-[#120E0B] p-1 self-start">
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
                  className={`px-4 py-2 text-xs transition-colors whitespace-nowrap ${
                    format === tab.key
                      ? 'bg-[#B8975A] font-medium text-[#0B0A09]'
                      : 'text-[#D7C5A5]/80 hover:text-[#F3ECE0]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto max-w-[1380px] space-y-8 px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {stories.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between border border-[#D7C5A5]/15 bg-[#120E0B] p-8 space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs text-[#B8975A]">
                    {story.format === 'video-roportaj' ? (
                      <Film className="h-4 w-4" />
                    ) : (
                      <FileText className="h-4 w-4" />
                    )}
                    <span>{story.guestNameLabel}</span>
                  </div>
                  <h2 className="font-editorial text-3xl text-[#F3ECE0]">{story.title}</h2>
                  <p className="text-sm leading-relaxed text-[#D7C5A5]/82">{story.summary}</p>
                </div>

                <div className="border-t border-[#D7C5A5]/12 pt-4 text-xs text-[#D7C5A5]/60">
                  {story.journeyContext}
                  {story.videoDurationSlot ? ` · ${story.videoDurationSlot}` : ''}
                </div>
              </article>
            ))}
          </div>

          <div className="border border-[#D7C5A5]/15 bg-[#120E0B] p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-editorial text-2xl text-[#F3ECE0]">
                Lebbeyk Turizm ile Yolculuğunuzu Paylaşmak İster misiniz?
              </h2>
              <p className="mt-1 text-sm text-[#D7C5A5]/78">
                Daha önce bizimle umreye gitmiş misafirlerimiz geri bildirimlerini iletişim formu
                üzerinden iletebilirler.
              </p>
            </div>
            <Link
              to="/iletisim"
              className="inline-flex items-center gap-2 border border-[#B8975A] px-5 py-2.5 text-xs font-medium text-[#B8975A] hover:bg-[#B8975A] hover:text-[#0B0A09] whitespace-nowrap"
            >
              <span>Deneyimini İlet</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
