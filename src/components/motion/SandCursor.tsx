import { useEffect, useRef } from 'react';

/**
 * Lebbeyk dual-ring cursor and sand trail.
 * A single transparent canvas follows the pointer; it never intercepts input.
 */
export function SandCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) return;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let enabled = false;
    let active = false;
    let frame = 0;
    let last = 0;
    let width = 0;
    let height = 0;
    let pointerX = -100;
    let pointerY = -100;
    let outerX = -100;
    let outerY = -100;
    let previousX = -100;
    let previousY = -100;
    let pressed = false;
    let interactive = false;
    let nativeZone = false;
    let ringSize = 18;

    type Grain = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; gold: boolean };
    const grains: Grain[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (x: number, y: number, dx: number, dy: number, count: number) => {
      for (let i = 0; i < count && grains.length < 250; i++) {
        const angle = Math.random() * Math.PI * 2;
        const velocity = 0.2 + Math.random() * 1.35;
        const max = 450 + Math.random() * 720;
        grains.push({
          x: x + (Math.random() - 0.5) * 9,
          y: y + (Math.random() - 0.5) * 9,
          vx: -dx * 0.015 + Math.cos(angle) * velocity,
          vy: -dy * 0.015 + Math.sin(angle) * velocity - 0.15,
          life: max,
          max,
          size: 0.55 + Math.random() * 1.6,
          gold: Math.random() > 0.28,
        });
      }
    };

    const evaluateTarget = (target: EventTarget | null) => {
      const element = target instanceof Element ? target : null;
      nativeZone = !!element?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), iframe, canvas:not(.lbk-sand-cursor), [data-native-cursor]');
      interactive = !nativeZone && !!element?.closest('a, button, summary, label, [role="button"], [role="link"], [role="tab"], [role="slider"], .lbk-action, .lbk-nav-link');
    };

    const onMove = (event: PointerEvent) => {
      if (!enabled || event.pointerType === 'touch') return;
      evaluateTarget(event.target);
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!active) {
        active = true;
        outerX = pointerX;
        outerY = pointerY;
      }
      const dx = pointerX - previousX;
      const dy = pointerY - previousY;
      const distance = Math.hypot(dx, dy);
      if (!nativeZone) {
        if (previousX >= 0 && distance < 350) {
          const steps = Math.min(9, Math.ceil(distance / 9));
          for (let i = 1; i <= steps; i++) {
            spawn(previousX + dx * i / steps, previousY + dy * i / steps, dx, dy, pressed ? 5 : 3);
          }
        } else {
          spawn(pointerX, pointerY, 0, 0, 6);
        }
      }
      previousX = pointerX;
      previousY = pointerY;
    };

    const draw = (now: number) => {
      if (!enabled || document.hidden) return;
      const delta = Math.min(last ? now - last : 16, 40);
      last = now;
      const t = delta / 16.67;
      context.clearRect(0, 0, width, height);

      for (let i = grains.length - 1; i >= 0; i--) {
        const grain = grains[i];
        grain.life -= delta;
        if (grain.life <= 0) {
          grains.splice(i, 1);
          continue;
        }
        grain.x += grain.vx * t;
        grain.y += grain.vy * t;
        grain.vx *= Math.pow(0.985, t);
        grain.vy = grain.vy * Math.pow(0.985, t) + 0.009 * t;
        const alpha = Math.min(1, (grain.max - grain.life) / 85) * Math.min(1, grain.life / 350) * 0.8;
        context.beginPath();
        context.fillStyle = grain.gold ? 'rgba(190,143,71,' + alpha + ')' : 'rgba(109,73,37,' + alpha * 0.77 + ')';
        context.arc(grain.x, grain.y, grain.size, 0, Math.PI * 2);
        context.fill();
      }

      if (active && !nativeZone) {
        const easing = 1 - Math.pow(0.77, t);
        outerX += (pointerX - outerX) * easing;
        outerY += (pointerY - outerY) * easing;
        const targetSize = pressed ? 14 : interactive ? 26 : 18;
        ringSize += (targetSize - ringSize) * (1 - Math.pow(0.80, t));

        // Warm gold with a thin dark edge remains legible on ivory and dark imagery.
        context.beginPath();
        context.arc(outerX, outerY, ringSize, 0, Math.PI * 2);
        context.strokeStyle = 'rgba(48,33,21,0.48)';
        context.lineWidth = 3.3;
        context.stroke();
        context.strokeStyle = interactive ? 'rgba(238,198,121,0.98)' : 'rgba(205,164,96,0.97)';
        context.lineWidth = interactive ? 1.8 : 1.45;
        context.stroke();

        context.beginPath();
        context.arc(pointerX, pointerY, pressed ? 3.2 : interactive ? 4.8 : 3.9, 0, Math.PI * 2);
        context.fillStyle = 'rgba(61,41,22,0.72)';
        context.fill();
        context.beginPath();
        context.arc(pointerX, pointerY, pressed ? 2.2 : interactive ? 3.7 : 2.8, 0, Math.PI * 2);
        context.fillStyle = '#E6BD75';
        context.fill();
      }
      frame = window.requestAnimationFrame(draw);
    };

    const pause = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };
    const start = () => {
      pause();
      if (enabled && !document.hidden) frame = window.requestAnimationFrame(draw);
    };
    const refresh = () => {
      enabled = fine.matches && !reduced.matches;
      document.documentElement.classList.toggle('lbk-custom-cursor', enabled);
      if (!enabled) {
        active = false;
        grains.length = 0;
        context.clearRect(0, 0, width, height);
      }
      start();
    };
    const onLeave = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        active = false;
        previousX = -100;
        previousY = -100;
      }
    };
    const onDown = (event: PointerEvent) => {
      pressed = true;
      evaluateTarget(event.target);
      if (!nativeZone && active) spawn(pointerX, pointerY, 0, 0, 15);
    };
    const onUp = () => { pressed = false; };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('blur', onUp);
    document.addEventListener('mouseout', onLeave);
    document.addEventListener('visibilitychange', start);
    fine.addEventListener('change', refresh);
    reduced.addEventListener('change', refresh);
    refresh();

    return () => {
      pause();
      document.documentElement.classList.remove('lbk-custom-cursor');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('blur', onUp);
      document.removeEventListener('mouseout', onLeave);
      document.removeEventListener('visibilitychange', start);
      fine.removeEventListener('change', refresh);
      reduced.removeEventListener('change', refresh);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="lbk-sand-cursor" />;
}
