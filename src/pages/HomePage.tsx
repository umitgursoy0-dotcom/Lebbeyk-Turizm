import { lazy, Suspense, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { MADINAH_SCENE_CONFIG, MAKKAH_SCENE_CONFIG } from '../data/scenes3d';
import { MakkahToMadinahTransition } from '../components/home/MakkahToMadinahTransition';
import { EditorialProgramCollection } from '../components/home/EditorialProgramCollection';
import { EditorialClosingExperience } from '../components/home/EditorialClosingExperience';

gsap.registerPlugin(ScrollTrigger);

const HeroSanctuaryCanvas = lazy(() =>
  import('../components/three/HeroSanctuaryCanvas').then((m) => ({
    default: m.HeroSanctuaryCanvas,
  })),
);

const ArchitecturalExplorer3D = lazy(() =>
  import('../components/three/ArchitecturalExplorer3D').then((m) => ({
    default: m.ArchitecturalExplorer3D,
  })),
);

function FullscreenSceneFallback({ label, light = false }: { label: string; light?: boolean }) {
  return (
    <div
      className={`flex h-[100svh] min-h-[700px] w-full items-center justify-center text-xs tracking-[0.18em] uppercase ${
        light ? 'bg-[#E6DFD2] text-[#1C1410]/70' : 'bg-[#0C0A08] text-[#D7C5A5]/70'
      }`}
    >
      {label}
    </div>
  );
}

const CHAPTER_RAIL = [
  { id: 'bolum-niyet', number: '01', label: 'Niyet' },
  { id: 'bolum-mekke', number: '02', label: 'Mekke 3D' },
  { id: 'bolum-medine', number: '03', label: 'Medine 3D' },
  { id: 'bolum-yolculuk', number: '04', label: 'Umre Yolculuğu' },
  { id: 'bolum-deneyim', number: '05', label: 'Lebbeyk Deneyimi' },
];

export function HomePage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const makkahSectionRef = useRef<HTMLElement | null>(null);
  const madinahSectionRef = useRef<HTMLElement | null>(null);
  const makkahScrollRef = useRef<number>(0.35);
  const madinahScrollRef = useRef<number>(0.35);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Choreographed masked typography entrance for Chapter 01 — NİYET
      if (heroRef.current) {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.fromTo(
          '.hero-kicker',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, clearProps: 'transform,opacity' },
        )
          .fromTo(
            '.hero-line',
            { yPercent: 105, opacity: 0.01 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 1.05,
              stagger: 0.14,
              clearProps: 'transform,opacity',
            },
            '-=0.35',
          )
          .fromTo(
            '.hero-fade',
            { y: 16, opacity: 0.01 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.1,
              clearProps: 'transform,opacity',
            },
            '-=0.45',
          );
      }

      // Scroll-driven subtle architectural camera choreography for Makkah 3D
      if (makkahSectionRef.current) {
        ScrollTrigger.create({
          trigger: makkahSectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            makkahScrollRef.current = self.progress;
          },
        });
      }

      // Scroll-driven subtle architectural camera choreography for Madinah 3D
      if (madinahSectionRef.current) {
        ScrollTrigger.create({
          trigger: madinahSectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            madinahScrollRef.current = self.progress;
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <PageMeta
        title="Lebbeyk Turizm — Bir Niyetle Başlayan Yolculuk"
        description="Lebbeyk Turizm dijital umre deneyimi. Mekke ve Medine tam ekran 3D mimari keşfi, umre programları, hazırlık rehberi ve ön rezervasyon."
      />

      {/* =====================================================================
          CHAPTER 01 — NİYET (FULL-SCREEN 100svh ARCHITECTURAL FILM OPENING)
         ===================================================================== */}
      <section
        id="bolum-niyet"
        ref={heroRef}
        className="relative isolate flex h-[100svh] min-h-[700px] w-full flex-col justify-between overflow-hidden bg-[#070605]"
      >
        {/* Full-Screen 3D Chiaroscuro Architectural Light Hall */}
        <Suspense
          fallback={<div className="absolute inset-0 bg-[#070605]" aria-hidden="true" />}
        >
          <HeroSanctuaryCanvas />
        </Suspense>

        {/* Spacer for floating transparent header */}
        <div className="h-20 shrink-0" aria-hidden="true" />

        {/* Dominant Asymmetric Editorial Focal Typography */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-6 pb-12 lg:justify-center lg:px-12 lg:pb-16">
          <div className="max-w-4xl">
            <p className="hero-kicker micro-kicker text-[#B8975A]">
              BÖLÜM 01 · NİYET · YALNIZCA UMRE
            </p>

            <h1 className="mt-6 display-monumental text-[#F3ECE0]">
              <span className="reveal-mask">
                <span className="hero-line reveal-line">BİR NİYETLE</span>
              </span>
              <span className="reveal-mask mt-1">
                <span className="hero-line reveal-line text-[#E8DCC8]">BAŞLAYAN YOLCULUK.</span>
              </span>
            </h1>

            <p className="hero-fade mt-7 max-w-lg text-sm leading-relaxed text-[#D7C5A5]/84 sm:text-base">
              Kutsal topraklara uzanan yolculuğunuzda, her adımınızda yanınızdayız.
            </p>

            <div className="hero-fade mt-10 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToChapter('bolum-mekke')}
                className="inline-flex items-center gap-3.5 bg-[#B8975A] px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0A09] transition-colors duration-200 hover:bg-[#D7C5A5] whitespace-nowrap"
              >
                <span>Yolculuğu Keşfet</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <Link
                to="/umre-programlari"
                className="inline-flex items-center gap-3 border border-[#D7C5A5]/38 bg-[#0B0A09]/45 px-8 py-4 text-xs font-medium tracking-[0.16em] uppercase text-[#F3ECE0] transition-colors duration-200 hover:border-[#B8975A] hover:text-[#B8975A] whitespace-nowrap"
              >
                <span>Umre Programları</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Slender Architectural Chapter Index Strip at Viewport Base */}
        <div className="relative z-10 border-t border-[#D7C5A5]/14">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-4 lg:px-12">
            <div className="flex items-center gap-6 overflow-x-auto">
              {CHAPTER_RAIL.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToChapter(ch.id)}
                  className="inline-flex items-center gap-2 text-xs tracking-[0.06em] text-[#D7C5A5]/72 transition-colors hover:text-[#F3ECE0] whitespace-nowrap shrink-0"
                >
                  <span className="font-mono text-[11px] tabular-nums text-[#B8975A]">
                    {ch.number}
                  </span>
                  <span>{ch.label}</span>
                </button>
              ))}
            </div>

            <p className="hidden font-editorial text-sm italic tracking-[0.06em] text-[#D7C5A5]/70 md:block whitespace-nowrap">
              Hep Birlikte Lebbeyk Diyelim.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 02 — MEKKE 3D FULL-VIEWPORT ARCHITECTURAL EXHIBITION
         ===================================================================== */}
      <section
        id="bolum-mekke"
        ref={makkahSectionRef}
        aria-label="Mekke Mescid-i Haram 3D Mimari Keşif"
        className="relative w-full bg-[#0C0A08]"
      >
        <Suspense
          fallback={
            <FullscreenSceneFallback label="Mekke 3D mimari keşif sahnesi hazırlanıyor..." />
          }
        >
          <ArchitecturalExplorer3D
            config={MAKKAH_SCENE_CONFIG}
            cinemaMode
            scrollProgressRef={makkahScrollRef}
            returnTargetId="bolum-medine"
            returnLabel="Medine’ye Geçiş"
            dossierHref="/ziyaret-noktalari/mescid-i-haram-ve-kabe"
            dossierLabel="Tarihî Dosya"
          />
        </Suspense>
      </section>

      {/* =====================================================================
          CHOREOGRAPHED ATMOSPHERIC TRANSITION — MEKKE → MEDİNE
         ===================================================================== */}
      <MakkahToMadinahTransition />

      {/* =====================================================================
          CHAPTER 03 — MEDİNE 3D FULL-VIEWPORT LUMINOUS EXHIBITION
         ===================================================================== */}
      <section
        id="bolum-medine"
        ref={madinahSectionRef}
        aria-label="Medine Mescid-i Nebevî 3D Mimari Keşif"
        className="relative w-full bg-[#E6DFD2]"
      >
        <Suspense
          fallback={
            <FullscreenSceneFallback
              label="Medine 3D mimari keşif sahnesi hazırlanıyor..."
              light
            />
          }
        >
          <ArchitecturalExplorer3D
            config={MADINAH_SCENE_CONFIG}
            cinemaMode
            scrollProgressRef={madinahScrollRef}
            returnTargetId="bolum-yolculuk"
            returnLabel="Umre Yolculuğu"
            dossierHref="/ziyaret-noktalari/mescid-i-nebevi-ve-ravza-i-mutahhara"
            dossierLabel="Tarihî Dosya"
          />
        </Suspense>
      </section>

      {/* =====================================================================
          CHAPTER 04 — REIMAGINED EDITORIAL UMRAH COLLECTION
         ===================================================================== */}
      <EditorialProgramCollection />

      {/* =====================================================================
          CHAPTER 05 — DOCUMENTARY STORYTELLING & MONUMENTAL CLOSING
         ===================================================================== */}
      <EditorialClosingExperience />
    </>
  );
}
