import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BRAND_ASSETS } from '../../data/brandAssets';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { id: 'bolum-niyet', number: '01', label: 'Niyet' },
  { id: 'bolum-mekke', number: '02', label: 'Mekke' },
  { id: 'bolum-medine', number: '03', label: 'Medine' },
  { id: 'bolum-yolculuk', number: '04', label: 'Programlar' },
  { id: 'bolum-deneyim', number: '05', label: 'Deneyim' },
];

/**
 * A photographic overture to the live 3D chapters, not an extra 3D canvas.
 * The atmospheric photographic-looking image is AI-generated illustration.
 * Architectural exploration remains interactive in the following sections.
 */
export function CinematicHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const fadeRef = useRef<HTMLDivElement | null>(null);
  const dimRef = useRef<HTMLDivElement | null>(null);
  const markerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const context = gsap.context(() => {
      const opening = gsap.timeline({ defaults: { ease: 'power3.out' } });
      opening
        .fromTo(
          imageRef.current,
          { scale: 1.09, opacity: 0.52 },
          { scale: 1, opacity: 1, duration: 1.85, ease: 'power2.out' },
        )
        .fromTo(
          '.lbk-hero-kicker',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.72 },
          0.18,
        )
        .fromTo(
          '.lbk-hero-line',
          { yPercent: 110, opacity: 0.5 },
          { yPercent: 0, opacity: 1, duration: 0.98, stagger: 0.12 },
          0.2,
        )
        .fromTo(
          '.lbk-hero-sub',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.66, stagger: 0.1 },
          0.55,
        );

      // A single scroll clock for the hero's image, typography, light and exit.
      // This creates a visible moving composition rather than disconnected fades.
      const passage = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=95%',
          scrub: 0.9,
          pin: stage,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      passage
        .fromTo(
          frameRef.current,
          { scale: 1, yPercent: 0 },
          { scale: 1.14, yPercent: -4, ease: 'none', duration: 1 },
          0,
        )
        .fromTo(
          titleRef.current,
          { yPercent: 0, opacity: 1 },
          { yPercent: -25, opacity: 0, duration: 0.69, ease: 'none' },
          0.23,
        )
        .fromTo(
          fadeRef.current,
          { opacity: 1 },
          { opacity: 0, duration: 0.42, ease: 'none' },
          0.19,
        )
        .fromTo(
          dimRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.46, ease: 'none' },
          0.54,
        )
        .fromTo(
          markerRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: 'none' },
          0,
        );
    }, section);

    return () => context.revert();
  }, []);

  const scrollToChapter = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="bolum-niyet"
      ref={sectionRef}
      aria-label="Lebbeyk Turizm sinematik açılış"
      className="relative isolate w-full bg-[#070605]"
    >
      <div
        ref={stageRef}
        className="relative flex h-[100svh] min-h-[680px] w-full flex-col overflow-hidden bg-[#070605] text-[#F3ECE0]"
      >
        {/* The visual subject occupies the entire viewport; no framed card or container. */}
        <div
          ref={frameRef}
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            ref={imageRef}
            src={BRAND_ASSETS.heroAtmospherePhotoUrl ?? BRAND_ASSETS.makkahEditorialPhotoUrl}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[65%_center] sm:object-center"
          />
          {/* Controlled cinematic grade: copy is legible without dulling the Kaaba. */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070605]/92 via-[#070605]/63 to-[#070605]/8" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070605]/88 via-transparent to-[#070605]/52" />
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(ellipse 44% 46% at 75% 69%, rgba(200,152,71,0.13), transparent 75%)',
            }}
          />
        </div>

        {/* Progressive dark-to-dark handoff into the interactive 3D Makkah chapter. */}
        <div
          ref={dimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-[#070605] opacity-0"
        />

        <div className="relative z-10 h-20 shrink-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 items-center px-6 pb-12 pt-7 sm:px-10 lg:px-16">
          <div ref={titleRef} className="w-full max-w-[1050px]">
            <div className="lbk-hero-kicker mb-7 flex items-center gap-4">
              <span className="h-px w-9 bg-[#B8975A]" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#D9BB7C] sm:text-xs">
                LEBBEYK TURİZM / KUTSAL YOLCULUK
              </p>
            </div>

            <h1 className="font-editorial text-[clamp(3.8rem,8.8vw,10.5rem)] font-normal leading-[0.82] tracking-[-0.045em] text-[#F3ECE0]">
              <span className="block overflow-hidden pb-[0.15em]">
                <span className="lbk-hero-line block">Bir niyetle</span>
              </span>
              <span className="block overflow-hidden pb-[0.15em]">
                <span className="lbk-hero-line block italic text-[#D5B478]">başlar</span>
              </span>
              <span className="block overflow-hidden pb-[0.15em]">
                <span className="lbk-hero-line block">yolculuk.</span>
              </span>
            </h1>

            <div ref={fadeRef}>
              <p className="lbk-hero-sub mt-6 max-w-[460px] text-sm leading-relaxed text-[#F3ECE0]/82 sm:mt-8 sm:text-base">
                Mekke’nin vakarından Medine’nin huzuruna. Yolculuğun her anında,
                niyetinize eşlik eden bir rehberlik.
              </p>

              <div className="lbk-hero-sub mt-8 flex flex-wrap items-center gap-5 sm:mt-10">
                <button
                  type="button"
                  onClick={() => scrollToChapter('bolum-mekke')}
                  className="group inline-flex items-center gap-5 bg-[#B8975A] px-6 py-4 text-[11px] font-semibold tracking-[0.14em] text-[#110D0A] uppercase transition-colors hover:bg-[#E1C994] focus-visible:outline-offset-4 sm:px-8"
                >
                  <span>Yolculuğu Keşfet</span>
                  <ArrowDown className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-1" />
                </button>
                <Link
                  to="/umre-programlari"
                  className="group inline-flex items-center gap-3 border-b border-[#F3ECE0]/50 pb-1.5 text-[11px] tracking-[0.13em] text-[#F3ECE0] uppercase transition-colors hover:border-[#D5B478] hover:text-[#D5B478]"
                >
                  Umre Programları
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* One small visual provenance note; the artwork is not documentary. */}
        <div className="pointer-events-none absolute bottom-24 right-6 z-10 hidden text-right lg:block lg:right-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F3ECE0]/55">
            Mekke atmosferi · Sanatsal tasvir
          </p>
        </div>

        {/* Low-contrast navigational filmstrip is part of the film frame, not a card. */}
        <div className="relative z-10 border-t border-[#F3ECE0]/18 bg-[#0B0908]/35 backdrop-blur-[3px]">
          <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-8 px-6 py-4 sm:px-10 lg:px-16">
            <div className="flex items-center gap-5 overflow-x-auto sm:gap-8">
              {CHAPTERS.map((chapter) => (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => scrollToChapter(chapter.id)}
                  className="inline-flex shrink-0 items-baseline gap-2 text-[11px] tracking-[0.08em] text-[#F3ECE0]/68 transition-colors hover:text-[#F3ECE0]"
                >
                  <span className="font-mono text-[10px] text-[#B8975A]">{chapter.number}</span>
                  <span>{chapter.label}</span>
                </button>
              ))}
            </div>
            <p className="hidden shrink-0 font-editorial text-sm italic text-[#D7C5A5]/80 md:block">
              Hep Birlikte Lebbeyk Diyelim.
            </p>
          </div>
          <div className="h-px bg-[#B8975A]/16">
            <div ref={markerRef} className="h-px w-full origin-left scale-x-0 bg-[#D5B478]" />
          </div>
        </div>
      </div>
    </section>
  );
}
