import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Star } from 'lucide-react';

type Review = {
  id: string; author: string; authorUrl?: string; authorPhoto?: string;
  text: string; rating: number; publishedAt?: string; relativeDate?: string; reviewUrl?: string;
};
type Feed = {
  status: 'ready' | 'unconfigured' | 'error';
  source: 'business-profile' | 'places' | null;
  placeName: string; overallRating?: number; totalReviewCount?: number;
  googleMapsUrl?: string; reviews: Review[]; filterDescription: string; fetchedAt?: string;
};

const mapsSearch = 'https://www.google.com/maps/search/?api=1&query=Lebbeyk%20Turizm%20Fatih%20Istanbul';
function dateLabel(review: Review) {
  if (review.relativeDate) return review.relativeDate;
  if (review.publishedAt) {
    const date = new Date(review.publishedAt);
    if (!Number.isNaN(date.getTime())) return new Intl.DateTimeFormat('tr-TR', { month: 'long', year: 'numeric' }).format(date);
  }
  return 'Google değerlendirmesi';
}
function Stars() {
  return <div className="flex gap-1" aria-label="5 yıldız üzerinden 5 yıldız">
    {Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-4 w-4 fill-[#E4BB76] text-[#E4BB76]" aria-hidden="true" />)}
  </div>;
}

export function GuestGoogleReviews() {
  const [feed, setFeed] = useState<Feed | null>(null);
  const [loading, setLoading] = useState(true);
  const rail = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let mounted = true;
    let controller: AbortController | null = null;
    const load = async () => {
      controller?.abort();
      controller = new AbortController();
      try {
        const response = await fetch('/api/google-reviews', { signal: controller.signal, cache: 'no-store' });
        if (!response.ok) throw new Error('Google review feed unavailable');
        const payload = await response.json() as Feed;
        if (mounted) setFeed(payload);
      } catch (error) {
        if (mounted && !(error instanceof Error && error.name === 'AbortError')) setFeed(null);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    void load();
    const refresh = () => { if (!document.hidden) void load(); };
    const interval = window.setInterval(refresh, 15 * 60 * 1000);
    const onVisibility = () => { if (!document.hidden) refresh(); };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      mounted = false;
      controller?.abort();
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const reviews = feed?.reviews ?? [];
  const mapsUrl = feed?.googleMapsUrl || mapsSearch;
  const slide = (direction: number) => {
    const element = rail.current;
    if (!element) return;
    const card = element.querySelector<HTMLElement>('[data-review-card]');
    element.scrollBy({ left: direction * ((card?.offsetWidth || 320) + 20), behavior: 'smooth' });
  };

  return (
    <section id="misafirlerimizin-yorumlari" aria-labelledby="lbk-google-reviews-title" className="relative isolate overflow-hidden bg-[#221810] py-20 text-[#F6EDE1] lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{
        background: 'radial-gradient(ellipse 65% 80% at 87% 10%,rgba(168,117,62,.20),transparent 73%),radial-gradient(ellipse 60% 70% at 0% 90%,rgba(97,65,37,.19),transparent 72%)',
      }} />
      <div className="lbk-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[840px]">
            <p className="font-mono text-[11px] tracking-[.18em] text-[#DAB57A]">LEBBEYK TURİZM / GERÇEK MİSAFİR DENEYİMLERİ</p>
            <h2 id="lbk-google-reviews-title" className="mt-5 font-editorial text-[clamp(3.6rem,6vw,7.6rem)] font-medium leading-[1.01] tracking-[-.027em]">
              Yolculuğun en güzel <span className="italic text-[#DDBA80]">izleri.</span>
            </h2>
            <p className="mt-6 max-w-[710px] text-base leading-[1.85] text-[#DDCCB5]">
              Kutsal topraklara uzanan yolculuğumuz hakkında misafirlerimizin Google üzerinde paylaştığı değerlendirmeler.
            </p>
          </div>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-3 self-start border-b border-[#CBA66F]/65 pb-3 text-sm font-semibold text-[#E9C891] transition-colors hover:text-white lg:self-end">
            Tüm değerlendirmeler Google Maps'te <ArrowUpRight className="h-4 w-4"/>
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-y border-[#D2B585]/20 py-5">
          <div className="flex flex-wrap items-center gap-4">
            <span translate="no" className="font-sans text-[14px] font-normal text-white">Google Maps</span>
            <span className="h-6 w-px bg-[#D2B585]/25" aria-hidden="true"/>
            <span className="font-mono text-[11px] uppercase tracking-[.12em] text-[#E4C494]">Seçili 5 yıldızlı yorumlar</span>
          </div>
          {feed?.overallRating !== undefined && feed?.totalReviewCount !== undefined && (
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-editorial text-3xl text-[#F5E8D7]">{feed.overallRating.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} / 5</span>
              <span className="text-xs text-[#D5BE9F]">Tüm {feed.totalReviewCount.toLocaleString('tr-TR')} Google değerlendirmesinin ortalaması</span>
            </div>
          )}
        </div>

        {loading ? (
          <div className="mt-9 grid gap-5 md:grid-cols-3" aria-live="polite">
            {[0, 1, 2].map(i => <div key={i} className="h-[290px] animate-pulse rounded-[26px] border border-[#D3B386]/15 bg-[#55402D]/32" />)}
          </div>
        ) : reviews.length > 0 ? (
          <>
            <div className="mt-9 flex items-center justify-end gap-3">
              <button type="button" onClick={() => slide(-1)} aria-label="Önceki yorumlar" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B181]/40 text-[#EAD0A6] transition-colors hover:bg-[#D4B181]/15"><ArrowLeft className="h-4 w-4" /></button>
              <button type="button" onClick={() => slide(1)} aria-label="Sonraki yorumlar" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B181]/40 text-[#EAD0A6] transition-colors hover:bg-[#D4B181]/15"><ArrowRight className="h-4 w-4" /></button>
            </div>
            <div ref={rail} role="region" aria-label="Google yorumları kaydırma alanı" className="mt-4 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 [scrollbar-width:thin] [scrollbar-color:#A68455_transparent]">
              {reviews.map(review => (
                <article key={review.id} data-review-card className="lbk-glass lbk-glass--obsidian flex min-h-[330px] w-[min(88vw,385px)] shrink-0 snap-start flex-col justify-between rounded-[26px] border-[#BCA074]/30 p-6 sm:p-8">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <Stars />
                      <Quote className="h-7 w-7 text-[#D1B081]/35" aria-hidden="true"/>
                    </div>
                    <p className="mt-7 line-clamp-6 text-[15px] leading-[1.9] text-[#F0E5D5]">“{review.text}”</p>
                    {review.text.length > 240 && review.reviewUrl && (
                      <a className="mt-3 inline-flex text-xs text-[#E4BF88] underline underline-offset-4" href={review.reviewUrl} target="_blank" rel="noopener noreferrer">Yorumun tamamını oku</a>
                    )}
                  </div>
                  <div className="mt-8 border-t border-[#DFC08D]/20 pt-5">
                    <div className="flex items-center gap-3">
                      {review.authorPhoto ? (
                        <img src={review.authorPhoto} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-10 w-10 shrink-0 rounded-full border border-[#D0B58D]/25 object-cover" />
                      ) : <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DDBA80]/16 font-editorial text-lg text-[#F2D6A8]" aria-hidden="true">{review.author.charAt(0)}</span>}
                      <div className="min-w-0 flex-1">
                        {review.authorUrl ? (
                          <a href={review.authorUrl} target="_blank" rel="noopener noreferrer" className="block truncate text-sm font-semibold text-[#F6ECE0] hover:text-[#F2D0A0]">{review.author}</a>
                        ) : <span className="block truncate text-sm font-semibold text-[#F6ECE0]">{review.author}</span>}
                        <p className="mt-1 text-xs text-[#D4B997]">{dateLabel(review)}</p>
                      </div>
                    </div>
                    <a href={review.reviewUrl || mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs text-[#DBB984] hover:text-white">
                      Google Maps'te görüntüle <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="lbk-glass lbk-glass--obsidian mt-9 flex flex-col gap-4 rounded-[26px] px-6 py-12 sm:px-10">
            <h3 className="font-editorial text-3xl text-[#F7EBDD]">Misafirlerimizin değerlendirmelerini Google'da keşfedin.</h3>
            <p className="max-w-2xl text-sm leading-[1.85] text-[#D8C6AD]">
              {feed?.status === 'unconfigured'
                ? 'Google yorum entegrasyonumuz hazırlanıyor. Güncel değerlendirmeleri Google Maps üzerinden inceleyebilirsiniz.'
                : feed?.status === 'ready'
                  ? 'Şu anda aktarılan yorumlar arasında metinli 5 yıldızlı değerlendirme bulunamadı. Tüm yorumlara Google Maps üzerinden ulaşabilirsiniz.'
                  : 'Google değerlendirmeleri şu anda yüklenemiyor. Güncel yorumlara Google Maps üzerinden ulaşabilirsiniz.'}
            </p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex w-fit items-center gap-2 border-b border-[#DDBA80] pb-2 text-sm font-semibold text-[#E5BF86]">Google Maps'te inceleyin <ArrowUpRight className="h-4 w-4"/></a>
          </div>
        )}

        <div className="mt-7 flex flex-col gap-2 text-[11px] leading-[1.8] text-[#CBB79C]">
          <p>{feed?.filterDescription || 'Bu alanda yalnızca Google üzerinden doğrulanabilen, metin içeren 5 yıldızlı yorumlar seçilerek gösterilir. Tüm yorumları temsil etmez.'}</p>
          <p>Google yorumları ilgili kullanıcılar tarafından paylaşılmıştır; Google bunları tek tek doğrulamaz. Değerlendirmelerin tamamı ve bildirim seçenekleri için Google Maps'i ziyaret edin.</p>
        </div>
      </div>
    </section>
  );
}
