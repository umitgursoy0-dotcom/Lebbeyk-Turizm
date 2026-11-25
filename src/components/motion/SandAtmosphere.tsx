import { useEffect, useRef } from 'react';

/**
 * Global low-cost atmospheric dust overlay. Deliberately separate from the
 * existing hero WebGL and scroll animations: no input interception or DOM changes.
 */
export function SandAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let width = 0;
    let height = 0;
    let visible = !document.hidden;
    let previous = 0;
    type Grain = { x: number; y: number; radius: number; speed: number; drift: number; alpha: number; gold: boolean; phase: number };
    let grains: Grain[] = [];

    const populate = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Bound both density and draw calls for mobile and battery life.
      const count = Math.min(width < 720 ? 60 : 175, Math.ceil(width * height / (width < 720 ? 9500 : 9500)));
      grains = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: index % 11 === 0 ? 1.85 : 0.55 + Math.random() * 0.8,
        speed: 0.014 + Math.random() * 0.042,
        drift: (Math.random() - 0.5) * 0.035,
        alpha: 0.27 + Math.random() * 0.29,
        gold: index % 4 !== 0,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const paint = (delta = 0) => {
      context.clearRect(0, 0, width, height);
      for (const grain of grains) {
        if (delta) {
          grain.y -= grain.speed * delta;
          grain.x += grain.drift * delta;
          if (grain.y < -4) grain.y = height + 4;
          if (grain.x < -4) grain.x = width + 4;
          if (grain.x > width + 4) grain.x = -4;
          grain.phase += delta * 0.00025;
        }
        const shimmer = 0.84 + Math.sin(grain.phase) * 0.16;
        context.beginPath();
        context.fillStyle = grain.gold
          ? 'rgba(165,112,40,' + (grain.alpha * shimmer) + ')'
          : 'rgba(103,71,40,' + (grain.alpha * shimmer * 0.84) + ')';
        context.arc(grain.x, grain.y, grain.radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const animate = (timestamp: number) => {
      if (!visible || reducedMotion.matches) return;
      const delta = previous ? Math.min(timestamp - previous, 40) : 16;
      previous = timestamp;
      paint(delta);
      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      previous = 0;
      if (visible && !reducedMotion.matches) {
        frame = window.requestAnimationFrame(animate);
      } else {
        paint();
      }
    };

    const onVisibility = () => {
      visible = !document.hidden;
      start();
    };
    const onResize = () => {
      populate();
      start();
    };

    populate();
    start();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize, { passive: true });
    reducedMotion.addEventListener('change', start);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      reducedMotion.removeEventListener('change', start);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="lbk-sand-atmosphere" />;
}
