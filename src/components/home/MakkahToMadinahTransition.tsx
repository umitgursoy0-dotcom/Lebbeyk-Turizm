import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function MakkahToMadinahTransition() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const meridianRef = useRef<HTMLDivElement | null>(null);
  const topPhraseRef = useRef<HTMLDivElement | null>(null);
  const bottomPhraseRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (meridianRef.current) {
        gsap.fromTo(
          meridianRef.current,
          { scaleY: 0.15, opacity: 0.35 },
          {
            scaleY: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'bottom 25%',
              scrub: 0.6,
            },
          },
        );
      }

      if (topPhraseRef.current) {
        gsap.fromTo(
          topPhraseRef.current,
          { y: 26, opacity: 0.4 },
          {
            y: -12,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'center center',
              scrub: 0.5,
            },
          },
        );
      }

      if (bottomPhraseRef.current) {
        gsap.fromTo(
          bottomPhraseRef.current,
          { y: 36, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: '30% 85%',
              end: 'bottom 55%',
              scrub: 0.5,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Mekke’den Medine’ye atmosfer geçişi"
      className="relative overflow-hidden py-28 sm:py-36 lg:py-48"
      style={{
        background:
          'linear-gradient(180deg, #0C0A08 0%, #19130E 24%, #4A3B2B 50%, #A99577 74%, #E6DFD2 100%)',
      }}
    >
      {/* Subtle architectural meridian axis drawing vertically between the two cities */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-12 left-1/2 hidden w-px -translate-x-1/2 lg:block"
      >
        <div
          ref={meridianRef}
          className="h-full w-full origin-top"
          style={{
            background:
              'linear-gradient(180deg, rgba(184,151,90,0.65) 0%, rgba(243,236,224,0.45) 52%, rgba(30,84,59,0.55) 100%)',
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-[1440px] flex-col justify-between gap-24 px-6 lg:gap-36 lg:px-12">
        {/* Upper-left dark poetic departure from Makkah */}
        <div ref={topPhraseRef} className="max-w-xl">
          <p className="micro-kicker text-[#B8975A]">
            21°25′K 39°49′D · MEKKE-İ MÜKERREME
          </p>
          <p className="mt-4 display-chapter text-[#F3ECE0]">
            Mekke’nin vakarından,
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#D7C5A5]/78">
            Siyah Kisve’nin ve gece ışığının derinliğinden ayrılarak kuzeye, Hicret yolunun dingin
            ufkuna doğru.
          </p>
        </div>

        {/* Center quiet meridian distance marker */}
        <div className="flex items-center gap-4 lg:justify-center">
          <span className="h-px w-10 bg-[#F3ECE0]/35" aria-hidden="true" />
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#F3ECE0]/85 tabular-nums">
            ~ 450 KM · HİCRET HATTI · IŞIĞIN DÖNÜŞÜMÜ
          </p>
          <span className="h-px w-10 bg-[#F3ECE0]/35" aria-hidden="true" />
        </div>

        {/* Lower-right luminous arrival into Madinah */}
        <div ref={bottomPhraseRef} className="max-w-xl lg:ml-auto lg:text-right">
          <p className="micro-kicker text-[#1E543B]">
            24°28′K 39°36′D · MEDİNE-İ MÜNEVVERE
          </p>
          <p className="mt-4 display-chapter text-[#1C1410]">
            Medine’nin aydınlık sükûnetine.
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#1C1410]/78 lg:ml-auto">
            Güneşin yumuşattığı fildişi avlular, Kubbe-i Hadra’nın gölgesi ve kalbi dinlendiren bir
            selamlama.
          </p>
        </div>
      </div>
    </section>
  );
}
