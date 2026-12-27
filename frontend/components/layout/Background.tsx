'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

type Star = {
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
};

function mulberry32(seed: number) {
  return function random() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const random = mulberry32(20241215);

const STARS: Star[] = Array.from({ length: 56 }, () => ({
  left: random() * 100,
  top: random() * 100,
  size: random() * 2 + 1,
  delay: random() * 8,
  duration: 4 + random() * 6,
  opacity: 0.2 + random() * 0.6,
}));

const SHOOTING_STARS = [
  { top: '10%', left: '76%', duration: 9, delay: 2 },
  { top: '32%', left: '94%', duration: 12, delay: 8 },
  { top: '4%', left: '58%', duration: 10, delay: 15 },
];

type Particle = { x: number; y: number; vx: number; vy: number; r: number };

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const LINK_DIST = 120;
    const LINK_DIST_SQ = LINK_DIST * LINK_DIST;
    const POINTER_RADIUS = 140;
    const FRAME_MS = 1000 / 30;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let lastTime = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const build = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(38, Math.max(16, Math.floor((width * height) / 42000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.5 + 0.6,
      }));
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]!;

        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x <= 0 || p.x >= width) p.vx *= -1;
          if (p.y <= 0 || p.y >= height) p.vy *= -1;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 0.01 && distSq < POINTER_RADIUS * POINTER_RADIUS) {
              const dist = Math.sqrt(distSq);
              const force = ((POINTER_RADIUS - dist) / POINTER_RADIUS) * 0.5;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]!;
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < LINK_DIST_SQ) {
            const alpha = (1 - Math.sqrt(distSq) / LINK_DIST) * 0.16;
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.beginPath();
        ctx.fillStyle = 'rgba(165, 243, 252, 0.55)';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      if (time - lastTime < FRAME_MS) return;
      lastTime = time;
      render();
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !prefersReduced) {
        lastTime = 0;
        frame = requestAnimationFrame(loop);
      }
    };

    build();
    if (prefersReduced) {
      render();
    } else {
      frame = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', build);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', build);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas absolute inset-0 h-full w-full opacity-60"
      aria-hidden
    />
  );
}

function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let scheduled = false;
    let x = 0;
    let y = 0;

    const apply = () => {
      scheduled = false;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      el.style.opacity = '1';
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(apply);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return <div ref={ref} className="bg-spotlight" aria-hidden />;
}

export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      {/* Drifting aurora mesh (soft radial gradients — no blur filter) */}
      <div className="aurora aurora-violet aurora-drift-a absolute -left-[15%] -top-[22%] h-[46rem] w-[46rem]" />
      <div className="aurora aurora-cyan aurora-drift-b absolute -right-[12%] top-[6%] h-[42rem] w-[42rem]" />
      <div className="aurora aurora-fuchsia aurora-drift-c absolute -bottom-[20%] left-[16%] h-[46rem] w-[46rem]" />
      <div className="aurora aurora-blue aurora-drift-d absolute -bottom-[6%] right-[2%] h-[36rem] w-[36rem]" />

      {/* Static, edge-faded grid */}
      <div className="grid-pattern grid-fade absolute inset-0 opacity-40" />

      {/* Twinkling star field */}
      <div className="absolute inset-0">
        {STARS.map((star, index) => (
          <span
            key={index}
            className="bg-star"
            style={
              {
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                '--dur': `${star.duration}s`,
                '--delay': `${star.delay}s`,
                '--op': star.opacity,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Shooting stars */}
      {SHOOTING_STARS.map((star, index) => (
        <span
          key={`shoot-${index}`}
          className="shooting-star"
          style={
            {
              top: star.top,
              left: star.left,
              '--dur': `${star.duration}s`,
              '--delay': `${star.delay}s`,
            } as CSSProperties
          }
        />
      ))}

      {/* Interactive particle constellation (throttled) */}
      <ParticleField />

      {/* Cursor spotlight (GPU transform, idles when not moving) */}
      <Spotlight />

      {/* Film grain */}
      <div className="bg-noise absolute inset-0" />
    </div>
  );
}
