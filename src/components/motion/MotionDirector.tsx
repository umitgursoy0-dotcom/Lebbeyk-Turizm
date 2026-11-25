import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * One global motion language for all 20 route types.
 *
 * - A quiet cinematic curtain unveils each route; it never intercepts input.
 * - A fine gold reading-progress line follows actual document scroll.
 * - Editorial blocks explicitly marked data-motion-reveal enter once.
 * - No blanket animation of forms, labels, 3D canvases or focused controls.
 * - Reduced motion disables all decorative transitions.
 */
export function MotionDirector() {
  const { pathname } = useLocation();
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const hasNavigatedRef = useRef(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const curtain = curtainRef.current;
    if (!curtain) return;
    // Never curtain-off the first frame of the site: the opening hero must be
    // visible immediately. The cinematic hand-off is reserved for route changes.
    if (!hasNavigatedRef.current) {
      hasNavigatedRef.current = true;
      gsap.set(curtain, { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 });
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(curtain, { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 });
      return;
    }

    // A reveal, not a blocking page loader: page is already mounted underneath.
    const timeline = gsap.timeline();
    timeline
      .set(curtain, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 })
      .to(curtain, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.9,
        ease: 'power4.inOut',
      })
      .set(curtain, { opacity: 0 });

    return () => {
      timeline.kill();
      gsap.set(curtain, { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 });
    };
  }, [pathname]);

  useEffect(() => {
    const progressEl = progressRef.current;
    if (!progressEl) return;

    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const available = document.documentElement.scrollHeight - window.innerHeight;
      const progress = available > 0 ? Math.max(0, Math.min(1, window.scrollY / available)) : 0;
      progressEl.style.transform = 'scaleX(' + progress + ')';
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-motion-reveal]'));
    if (reduced || targets.length === 0) return;

    const triggers: ScrollTrigger[] = [];
    const tweens: gsap.core.Tween[] = [];

    for (const el of targets) {
      // If already visible in the viewport, enter promptly rather than flashing invisible.
      const tween = gsap.fromTo(
        el,
        { y: 34, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          paused: true,
          clearProps: 'opacity,transform',
        },
      );
      tweens.push(tween);
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top 91%',
        once: true,
        onEnter: () => tween.play(),
      });
      triggers.push(trigger);
    }

    window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      for (const trigger of triggers) trigger.kill();
      for (const tween of tweens) tween.kill();
      for (const el of targets) gsap.set(el, { clearProps: 'opacity,transform' });
    };
  }, [pathname]);

  return (
    <>
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] bg-[#0E0B09]"
        style={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }}
      >
        <div
          className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#B8975A]/55 to-transparent"
          aria-hidden="true"
        />
      </div>
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-[#B8975A]"
        style={{ transform: 'scaleX(0)' }}
      />
    </>
  );
}
