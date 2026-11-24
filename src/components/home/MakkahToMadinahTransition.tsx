import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_ASSETS } from '../../data/brandAssets';

gsap.registerPlugin(ScrollTrigger);

/**
 * A scroll-directed cinematic passage between two genuine homepage 3D chapters.
 *
 * The verified photography slots are optional. Without licensed imagery, the
 * background remains an intentionally abstract architectural composition;
 * nothing is presented as a photographic or measured reconstruction.
 *
 * The pinned timeline is scoped and reverted on unmount. Reduced-motion users
 * receive an immediately readable, unpinned editorial transition.
 */
export function MakkahToMadinahTransition() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const makkahRef = useRef<HTMLDivElement | null>(null);
  const madinahRef = useRef<HTMLDivElement | null>(null);
  const departureRef = useRef<HTMLDivElement | null>(null);
  const arrivalRef = useRef<HTMLDivElement | null>(null);
  const horizonRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const horizonMarkerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const section = sectionRef.current;
    if (!stage || !section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(makkahRef.current, { opacity: 0 });
      gsap.set(madinahRef.current, { opacity: 1, scale: 1 });
      gsap.set(departureRef.current, { opacity: 0 });
      gsap.set(arrivalRef.current, { opacity: 1, y: 0 });
      gsap.set(stage, { backgroundColor: '#E6DFD2' });
      return;
    }

    const context = gsap.context(() => {
      // The entire passage has a single scroll clock: image, light, type and
      // route marker all respond to the same normalized progress.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=185%',
          scrub: 1.1,
          pin: stage,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        makkahRef.current,
        { opacity: 1, scale: 1 },
        { opacity: 0, scale: 1.13, duration: 0.55, ease: 'none' },
        0.15,
      )
        .fromTo(
          madinahRef.current,
          { opacity: 0, scale: 1.16 },
          { opacity: 1, scale: 1, duration: 0.65, ease: 'none' },
          0.28,
        )
        .to(
          stage,
          { backgroundColor: '#E6DFD2', duration: 0.57, ease: 'none' },
          0.3,
        )
        .fromTo(
          departureRef.current,
          { opacity: 1, y: 0 },
          { opacity: 0, y: -90, duration: 0.28, ease: 'none' },
          0.18,
        )
        .fromTo(
          arrivalRef.current,
          { opacity: 0, y: 90 },
          { opacity: 1, y: 0, duration: 0.36, ease: 'none' },
          0.61,
        )
        .fromTo(
          horizonRef.current,
          { scaleX: 0.02, opacity: 0.15 },
          { scaleX: 1, opacity: 0.85, duration: 0.54, ease: 'none' },
          0.2,
        )
        .fromTo(
          horizonMarkerRef.current,
          { left: '0%', xPercent: -50 },
          { left: '100%', xPercent: -50, duration: 0.78, ease: 'none' },
          0.19,
        )
        .fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: 'none' },
          0,
        );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      id="mekke-medine-gecis"
      ref={sectionRef}
      aria-label="Mekke'den Medine'ye sinematik geçiş"
      className="relative w-full bg-[#0C0A08]"
    >
      <div
        ref={stageRef}
        className="relative isolate flex h-[100svh] min-h-[620px] w-full items-center overflow-hidden bg-[#0C0A08]"
      >
        {/* Two full-bleed art-directed worlds, not framed image cards. */}
        <div
          ref={makkahRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse 64% 52% at 62% 62%, rgba(141,105,64,.39) 0%, transparent 73%), linear-gradient(110deg,#050403 0%,#15100C 52%,#282018 100%)',
          }}
        >
          {BRAND_ASSETS.makkahEditorialPhotoUrl ? (
            <img
              src={BRAND_ASSETS.makkahEditorialPhotoUrl}
              alt=""
              onError={(event) => { event.currentTarget.style.display = 'none'; }}
              loading="lazy"
              className="h-full w-full object-cover opacity-80"
            />
          ) : (
            <svg
              viewBox="0 0 1600 900"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full opacity-40"
              focusable="false"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="lbk-dark-arch" x1="0" x2="0.9" y1="0" y2="1">
                  <stop offset="0" stopColor="#A17E50" stopOpacity=".15" />
                  <stop offset="1" stopColor="#080605" stopOpacity=".94" />
                </linearGradient>
              </defs>
              <path
                d="M960 900V230Q960 90 1110 90Q1260 90 1260 230V900M1300 900V315Q1300 210 1410 210Q1520 210 1520 315V900"
                fill="none"
                stroke="#D5B786"
                strokeOpacity=".24"
                strokeWidth="8"
              />
              <path d="M940 900V230Q940 70 1110 70Q1280 70 1280 230V900Z" fill="url(#lbk-dark-arch)" />
              <path d="M1278 900V315Q1278 190 1410 190Q1542 190 1542 315V900Z" fill="url(#lbk-dark-arch)" />
              <path d="M0 790Q480 695 820 750Q1200 680 1600 740V900H0Z" fill="#0B0806" />
            </svg>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050403]/90 via-[#0B0907]/32 to-[#0B0907]/20" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B0A09] to-transparent" />
        </div>

        <div
          ref={madinahRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 65% at 72% 32%, rgba(250,231,188,.84) 0%, rgba(239,227,205,.18) 74%, transparent 100%), linear-gradient(110deg,#E9DFCD 0%,#C9BA9E 56%,#7C917D 100%)',
          }}
        >
          {BRAND_ASSETS.madinahEditorialPhotoUrl ? (
            <img
              src={BRAND_ASSETS.madinahEditorialPhotoUrl}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-85"
            />
          ) : (
            <svg
              viewBox="0 0 1600 900"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full opacity-60"
              focusable="false"
              aria-hidden="true"
            >
              <path d="M0 900V390Q0 300 140 300Q280 300 280 390V900" fill="#C3B192" />
              <path d="M320 900V280Q320 150 500 150Q680 150 680 280V900" fill="#E5D9C2" />
              <path d="M715 900V350Q715 250 850 250Q985 250 985 350V900" fill="#B9C2AC" />
              <path d="M1020 900V230Q1020 105 1170 105Q1320 105 1320 230V900" fill="#D3C9B4" />
              <path d="M1360 900V340Q1360 260 1480 260Q1600 260 1600 340V900" fill="#E6D7B9" />
              <path d="M0 750Q380 710 690 760Q1100 720 1600 755V900H0Z" fill="#E5D9C6" />
            </svg>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#E6DFD2]/87 via-[#E6DFD2]/25 to-transparent" />
        </div>

        {/* Small shared orientation metadata never obscures the subject. */}
        <div className="pointer-events-none absolute left-6 top-28 z-10 lg:left-12 lg:top-32">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#B8975A]">
            LEBBEYK · BİR YOLCULUK / İKİ ŞEHİR
          </p>
        </div>

        <div
          ref={departureRef}
          className="pointer-events-none absolute inset-x-6 top-[35%] z-20 max-w-[1100px] -translate-y-1/4 lg:left-12 lg:top-[32%]"
        >
          <p className="mb-6 font-mono text-xs tracking-[0.25em] text-[#B8975A]">
            01 / MEKKE-İ MÜKERREME
          </p>
          <h2 className="font-editorial text-[clamp(4rem,10vw,10rem)] leading-[0.84] tracking-[-0.035em] text-[#F3ECE0]">
            Mekke’den<span className="block italic text-[#D7C5A5]">Medine’ye.</span>
          </h2>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-[#F3ECE0]/78 sm:text-base">
            Bir şehrin vakarından diğerinin huzuruna uzanan yolculuk.
          </p>
        </div>

        <div
          ref={arrivalRef}
          className="pointer-events-none absolute inset-x-6 top-[35%] z-20 max-w-[1100px] -translate-y-1/4 opacity-0 lg:left-12 lg:top-[32%]"
        >
          <p className="mb-6 font-mono text-xs tracking-[0.25em] text-[#256047]">
            02 / MEDİNE-İ MÜNEVVERE
          </p>
          <h2 className="font-editorial text-[clamp(4rem,10vw,10rem)] leading-[0.84] tracking-[-0.035em] text-[#1C1410]">
            Huzura<span className="block italic text-[#256047]">Doğru.</span>
          </h2>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-[#1C1410]/78 sm:text-base">
            Mescid-i Nebevî’nin mimarisine ve tarihî mirasına doğru keşif devam ediyor.
          </p>
        </div>

        {/* One carefully timed line acts as the shared spatial axis. */}
        <div className="pointer-events-none absolute inset-x-6 bottom-[18%] z-20 lg:inset-x-12">
          <div
            ref={horizonRef}
            className="relative h-px origin-left bg-gradient-to-r from-[#B8975A]/25 via-[#B8975A]/90 to-[#E6DFD2]/35"
          />
          <div
            ref={horizonMarkerRef}
            aria-hidden="true"
            className="absolute top-[-4px] left-0 h-[9px] w-[9px] rounded-full border border-[#B8975A] bg-[#B8975A]/20"
          />
        </div>

        {/* Real timeline progress, rather than an endlessly looping decorative animation. */}
        <div className="pointer-events-none absolute inset-x-6 bottom-10 z-20 flex items-center gap-5 lg:inset-x-12">
          <span className="font-mono text-[10px] tracking-[0.17em] text-[#B8975A]">
            01 — 02
          </span>
          <div className="h-px flex-1 bg-[#B8975A]/20">
            <div ref={progressRef} className="h-full origin-left scale-x-0 bg-[#B8975A]" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.17em] text-[#B8975A]">
            TEMSİLÎ GÖRSEL · KAYDIRARAK KEŞFET
          </span>
        </div>
      </div>
    </section>
  );
}
