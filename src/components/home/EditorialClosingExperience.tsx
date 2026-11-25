import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Film } from 'lucide-react';
import { GUEST_STORIES, SERVICES } from '../../data/editorialContent';
import { BRAND_ASSETS } from '../../data/brandAssets';
import { ArchitecturalPlate } from '../ArchitecturalPlate';

export function EditorialClosingExperience() {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const activeStory = GUEST_STORIES[activeReelIdx] ?? GUEST_STORIES[0];
  const verifiedVideoUrl = BRAND_ASSETS.guestInterviewVideos[activeStory.id];

  return (
    <section id="bolum-deneyim" className="relative bg-[#0B0A09] text-[#F3ECE0]">
      {/* =====================================================================
          ACT I — ASYMMETRIC SERVICE PHILOSOPHY LEDGER (ZERO BOXED CARDS)
         ===================================================================== */}
      <div className="border-t border-[#D7C5A5]/12 py-24 lg:py-36">
        <div data-motion-reveal
          className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-6">
              <p className="micro-kicker text-[#B8975A]">BÖLÜM 05 · LEBBEYK DENEYİMİ</p>
              <h2 className="display-chapter text-[#F3ECE0]">
                Rehberlik, İtina ve İnsana Dokunan Bir Yolculuk.
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#D7C5A5]/78">
                Lebbeyk Turizm’de umre, hızlı bir seyahat paketi değil; niyetten veda tavafına
                kadar vakarla ve bilgiyle emanet edilen bir yolculuktur.
              </p>
              <div className="pt-2">
                <Link
                  to="/hizmetler"
                  className="inline-flex items-center gap-2.5 border-b border-[#B8975A]/60 pb-1.5 text-xs tracking-[0.14em] uppercase text-[#B8975A] transition-colors hover:border-[#F3ECE0] hover:text-[#F3ECE0]"
                >
                  <span>Hizmet Felsefemiz</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#D7C5A5]/14 border-y border-[#D7C5A5]/14 lg:col-span-7">
            {SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="group grid grid-cols-1 gap-4 py-9 transition-colors sm:grid-cols-12 sm:items-baseline"
              >
                <div className="flex items-baseline gap-4 sm:col-span-3">
                  <span className="font-mono text-xs tabular-nums text-[#B8975A]">
                    {srv.number}
                  </span>
                  <span className="font-mono text-[12px] tracking-[0.09em] uppercase text-[#D7C5A5]/55">
                    {srv.stage}
                  </span>
                </div>
                <div className="space-y-2.5 sm:col-span-9">
                  <h3 className="font-editorial text-3xl text-[#F3ECE0] transition-colors group-hover:text-[#D7C5A5]">
                    {srv.title}
                  </h3>
                  <p className="max-w-xl text-sm leading-relaxed text-[#D7C5A5]/76">
                    {srv.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =====================================================================
          ACT II — WIDESCREEN DOCUMENTARY REEL STAGE (REAL GUEST VIDEO INTERVIEWS)
         ===================================================================== */}
      <div className="border-t border-[#D7C5A5]/12 bg-[#100C09] py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div data-motion-reveal
            className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="micro-kicker text-[#B8975A]">
                BELGESEL ANLATILAR · GERÇEK MİSAFİR RÖPORTAJLARI
              </p>
              <h3 className="mt-3 display-chapter text-[#F3ECE0]">
                Yolculuğu Yaşayanların Kendi Sesinden.
              </h3>
            </div>
            <Link
              to="/misafir-deneyimleri"
              className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#B8975A] transition-colors hover:text-[#F3ECE0] whitespace-nowrap"
            >
              <span>Misafir Deneyimleri Arşivi</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Widescreen 16:9 Cinema Frame */}
            <div className="relative overflow-hidden lg:col-span-8">
              {verifiedVideoUrl ? (
                <div className="relative aspect-[16/9] w-full bg-[#080706]">
                  <video
                    key={verifiedVideoUrl}
                    src={verifiedVideoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <ArchitecturalPlate
                    key={activeStory.id}
                    variant={
                      activeReelIdx === 0
                        ? 'makkah-dawn'
                        : activeReelIdx === 1
                          ? 'madinah-courtyard'
                          : 'journey-horizon'
                    }
                    alt={activeStory.title}
                    borderless
                    className="editorial-image-enter h-full w-full"
                  />

                  {/* Subtle Documentary Frame Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0B0A09]/92 via-[#0B0A09]/35 to-[#0B0A09]/45 p-6 sm:p-10">
                    <div className="flex items-center justify-between gap-4 text-[11px] font-mono tracking-[0.2em] uppercase text-[#D7C5A5]/75">
                      <span className="inline-flex items-center gap-2">
                        <Film className="h-3.5 w-3.5 text-[#B8975A]" />
                        {activeStory.format === 'video-roportaj'
                          ? 'BELGESEL VİDEO RÖPORTAJ ALANI'
                          : 'YAZILI DENEYİM ARŞİVİ'}
                      </span>
                      <span className="tabular-nums">0{activeReelIdx + 1} / 0{GUEST_STORIES.length}</span>
                    </div>

                    <div className="max-w-2xl space-y-3">
                      <p className="text-xs text-[#B8975A]">
                        {activeStory.guestNameLabel} · {activeStory.journeyContext}
                      </p>
                      <h4 className="font-editorial text-3xl text-[#F3ECE0] sm:text-4xl">
                        {activeStory.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-[#D7C5A5]/84">
                        {activeStory.summary}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Clean Editorial Reel Selector (Zero Card Boxes) */}
            <div className="flex flex-col justify-between lg:col-span-4">
              <div
                role="tablist"
                aria-label="Belgesel misafir röportaj kayıtları"
                className="divide-y divide-[#D7C5A5]/14 border-y border-[#D7C5A5]/14"
              >
                {GUEST_STORIES.map((story, idx) => {
                  const selected = idx === activeReelIdx;
                  return (
                    <button
                      key={story.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveReelIdx(idx)}
                      className={`group flex w-full flex-col gap-2 py-6 text-left transition-colors ${
                        selected ? 'text-[#F3ECE0]' : 'text-[#D7C5A5]/58 hover:text-[#D7C5A5]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 font-mono text-[12px] tracking-[0.09em] uppercase">
                        <span className={selected ? 'text-[#B8975A]' : 'text-[#D7C5A5]/45'}>
                          0{idx + 1} · {story.journeyContext}
                        </span>
                        {selected && <span className="text-[#B8975A]">Seçili</span>}
                      </div>
                      <span className="font-editorial text-2xl leading-snug">{story.title}</span>
                      <span className="text-xs text-[#D7C5A5]/55">
                        {story.guestNameLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 text-xs leading-relaxed text-[#D7C5A5]/60">
                Yayın İlkemiz: Gerçek Lebbeyk Turizm misafirlerinin yazılı ve görüntülü açık rızası
                olmadan hiçbir kurgusal yorum veya stok video bu alanda yayınlanmaz.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          ACT III — MONUMENTAL FINAL CURTAIN ("HEP BİRLİKTE LEBBEYK DİYELİM.")
         ===================================================================== */}
      <div className="relative isolate overflow-hidden border-t border-[#D7C5A5]/14 bg-[#080706] py-32 sm:py-40 lg:py-48">
        {/* Controlled architectural zenith illumination */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(58% 64% at 50% 18%, rgba(184, 151, 90, 0.2) 0%, rgba(28, 20, 16, 0.36) 46%, rgba(8, 7, 6, 1) 100%)',
          }}
        />

        {/* Delicate vertical architectural framing hairlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 opacity-20"
          style={{
            background:
              'linear-gradient(180deg, rgba(184,151,90,0.85) 0%, rgba(184,151,90,0) 32%, rgba(184,151,90,0) 76%, rgba(184,151,90,0.5) 100%)',
          }}
        />

        <div className="mx-auto max-w-[1380px] px-6 text-center lg:px-12">
          <p className="micro-kicker text-[#B8975A]">LEBBEYK TURİZM · UMRE DANIŞMANLIĞI</p>

          <h2 className="mx-auto mt-8 display-monumental text-[#F3ECE0]">
            <span className="block">HEP BİRLİKTE</span>
            <span className="mt-1 block text-[#D7C5A5]">LEBBEYK DİYELİM.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-[#D7C5A5]/80 sm:text-base">
            Dönem düşüncenizi, aile düzeninizi ve yolculuk beklentilerinizi paylaşın; umre
            hazırlığınızı şeffaf, sakin ve güven veren adımlarla birlikte planlayalım.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <Link
              to="/on-rezervasyon"
              className="inline-flex items-center gap-3 bg-[#B8975A] px-9 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0A09] transition-colors hover:bg-[#D7C5A5] whitespace-nowrap"
            >
              <span>Umre Yolculuğunuzu Planlayın.</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/iletisim"
              className="inline-flex items-center border border-[#D7C5A5]/35 px-8 py-4 text-xs tracking-[0.14em] uppercase text-[#F3ECE0] transition-colors hover:border-[#B8975A] hover:text-[#B8975A] whitespace-nowrap"
            >
              Danışmanla İletişime Geç
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
