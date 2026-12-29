import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  life?: number;
}

/**
 * Lightweight ambient golden dust & subtle wand cursor trail rendered on an HTML5 canvas.
 * Automatically switches to a static nocturnal dust field under prefers-reduced-motion.
 */
export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');
    let rafId = 0;
    let resizeTimeout = 0;
    let particles: Particle[] = [];

    const seedParticles = (width: number, height: number) => {
      const baseCount = width < 640 ? 18 : 30;
      particles = Array.from({ length: baseCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.6,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -Math.random() * 0.3 - 0.08,
        alpha: Math.random() * 0.45 + 0.15,
      }));
    };

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(199, 166, 106, ${p.alpha})`;
        ctx.fill();
      }
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles(width, height);
      if (reducedMotionQuery.matches) {
        drawStaticFrame();
      }
    };

    const handleResize = () => {
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(resizeCanvas, 120);
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (reducedMotionQuery.matches || coarsePointerQuery.matches) return;
      if (particles.length < 56) {
        particles.push({
          x: event.clientX,
          y: event.clientY,
          r: 1.4,
          vx: (Math.random() - 0.5) * 0.55,
          vy: -0.5,
          alpha: 0.65,
          life: 36,
        });
      }
    };

    const animate = () => {
      if (reducedMotionQuery.matches) {
        drawStaticFrame();
        return;
      }

      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      particles = particles.filter((p) => p.life === undefined || p.life > 0);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.life !== undefined) {
          p.life -= 1;
          p.alpha *= 0.95;
        } else {
          if (p.y < -4) {
            p.y = height + 4;
            p.x = Math.random() * width;
          }
          if (p.x < -4) p.x = width + 4;
          if (p.x > width + 4) p.x = -4;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(199, 166, 106, ${p.alpha})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const handleMotionChange = () => {
      window.cancelAnimationFrame(rafId);
      if (reducedMotionQuery.matches) {
        drawStaticFrame();
      } else {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    resizeCanvas();
    if (!reducedMotionQuery.matches) {
      rafId = window.requestAnimationFrame(animate);
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40"
      aria-hidden="true"
    />
  );
}
