import { lazy, Suspense, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageMeta } from '../components/PageMeta';
import { MADINAH_SCENE_CONFIG, MAKKAH_SCENE_CONFIG } from '../data/scenes3d';
import { CinematicHero } from '../components/home/CinematicHero';
import { MakkahToMadinahTransition } from '../components/home/MakkahToMadinahTransition';
import { EditorialProgramCollection } from '../components/home/EditorialProgramCollection';
import { EditorialClosingExperience } from '../components/home/EditorialClosingExperience';
import { BrandTrustChapter } from '../components/home/BrandTrustChapter';
import { GuestGoogleReviews } from '../components/home/GuestGoogleReviews';
import { AppPromoSection } from '../components/home/AppPromoSection';
import {
  WhyLebbeykChapter, ServiceGalleryChapter, JourneyStepsChapter, GuestInterviewTeaser,
} from '../components/home/HomeEditorialEnhancements';

gsap.registerPlugin(ScrollTrigger);

const ArchitecturalExplorer3D = lazy(() =>
  import('../components/three/ArchitecturalExplorer3D').then((m) => ({
    default: m.ArchitecturalExplorer3D,
  })),
);

function FullscreenSceneFallback({ label, light = false }: { label: string; light?: boolean }) {
  return (
    <div
      className={'flex h-[100svh] min-h-[700px] w-full items-center justify-center text-xs tracking-[0.18em] uppercase ' +
        (light ? 'bg-[#E6DFD2] text-[#1C1410]/70' : 'bg-[#0C0A08] text-[#D7C5A5]/70')}
    >
      {label}
    </div>
  );
}

export function HomePage() {
  const makkahSectionRef = useRef<HTMLElement | null>(null);
  const madinahSectionRef = useRef<HTMLElement | null>(null);
  const makkahScrollRef = useRef<number>(0.35);
  const madinahScrollRef = useRef<number>(0.35);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Follow the actual page position rather than an artificial autonomous camera loop.
    const context = gsap.context(() => {
      if (makkahSectionRef.current) {
        ScrollTrigger.create({
          trigger: makkahSectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => { makkahScrollRef.current = self.progress; },
        });
      }
      if (madinahSectionRef.current) {
        ScrollTrigger.create({
          trigger: madinahSectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => { madinahScrollRef.current = self.progress; },
        });
      }
    });
    return () => context.revert();
  }, []);

  return (
    <>
      <PageMeta
        title="Lebbeyk Turizm — Bir Niyetle Başlayan Yolculuk"
        description="Lebbeyk Turizm dijital umre deneyimi. Mekke ve Medine tam ekran 3D mimari keşfi, umre programları, hazırlık rehberi ve ön rezervasyon."
      />

      {/* CHAPTER 01 — FULL-BLEED PHOTOGRAPHIC OVERTURE WITH CHOREOGRAPHED SCROLL */}
      <CinematicHero />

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

      {/* CHAPTER 04 — WHY LEBBEYK: BRAND & PREPARATION PHILOSOPHY */}
      <WhyLebbeykChapter />

      {/* =====================================================================
          CHAPTER 05 — REIMAGINED EDITORIAL UMRAH COLLECTION
         ===================================================================== */}
      <EditorialProgramCollection />

      {/* CHAPTER 06 — SERVICE ATLAS AND THE FIVE-STAGE UMRAH JOURNEY */}
      <ServiceGalleryChapter />
      <JourneyStepsChapter />

      {/* CHAPTER 07 — GOOGLE TESTIMONIALS; FILTERING AND SOURCE DISCLOSED */}
      <GuestGoogleReviews />

      {/* CHAPTER 08 — VIDEO INTERVIEW TEASER; REAL FOOTAGE ONLY WHEN VERIFIED */}
      <GuestInterviewTeaser />

      {/* CHAPTER 09 — HOTEL PORTFOLIO, VERIFIED AWARD AND PUBLISHED PRESS */}
      <BrandTrustChapter />

      {/* CHAPTER 10 — MOBILE APP PREVIEW: PENULTIMATE HOMEPAGE CHAPTER */}
      <AppPromoSection />

      {/* =====================================================================
          CHAPTER 11 — DOCUMENTARY STORYTELLING & MONUMENTAL CLOSING
         ===================================================================== */}
      <EditorialClosingExperience />
    </>
  );
}
