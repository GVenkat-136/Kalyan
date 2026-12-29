import { useEffect, useRef } from 'react';

export type CanvasMode = 'hero' | 'streams' | 'radar' | 'matrix' | 'waves' | 'sonar';

interface SectionCanvasProps {
  mode: CanvasMode;
  className?: string;
}

interface HeroNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

interface StreamItem {
  x: number;
  y: number;
  len: number;
  speed: number;
  color: string;
}

interface RadarCross {
  x: number;
  y: number;
  phase: number;
}

interface SonarDot {
  x: number;
  y: number;
  r: number;
  vy: number;
}

export function SectionCanvas({ mode, className = '' }: SectionCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let t = mode === 'hero' ? 0 : Math.random() * 10;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let isVisible = true;
    let rafId = 0;

    let heroNodes: HeroNode[] = [];
    let streams: StreamItem[] = [];
    let matrixCols: StreamItem[] = [];
    let radarCrosses: RadarCross[] = [];
    let sonarDots: SonarDot[] = [];

    const setup = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || (mode === 'hero' ? 620 : 520);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (mode === 'hero') {
        const count = Math.min(48, Math.max(24, Math.floor(width / 28)));
        const palette = [
          'rgba(139, 92, 246, 0.55)',
          'rgba(200, 255, 0, 0.45)',
          'rgba(255, 94, 126, 0.4)',
        ];
        heroNodes = Array.from({ length: count }, (_, i) => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.4 + Math.random() * 1.6,
          color: palette[i % palette.length],
        }));
      } else if (mode === 'streams') {
        streams = Array.from({ length: 18 }, (_, i) => ({
          x: Math.random() * width,
          y: (i + 0.5) * (height / 18),
          len: 60 + Math.random() * 140,
          speed: 0.55 + Math.random() * 0.9,
          color:
            i % 3 === 0
              ? 'rgba(255, 94, 126, 0.24)'
              : i % 2 === 0
                ? 'rgba(200, 255, 0, 0.20)'
                : 'rgba(139, 92, 246, 0.26)',
        }));
      } else if (mode === 'matrix') {
        const cols = Math.max(14, Math.floor(width / 64));
        matrixCols = Array.from({ length: cols }, (_, i) => ({
          x: (i + 0.5) * (width / cols),
          y: Math.random() * height,
          len: 40 + Math.random() * 80,
          speed: 0.45 + Math.random() * 0.75,
          color: i % 4 === 0 ? 'rgba(200, 255, 0, 0.20)' : 'rgba(139, 92, 246, 0.22)',
        }));
      } else if (mode === 'radar') {
        radarCrosses = Array.from({ length: 22 }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          phase: Math.random() * Math.PI * 2,
        }));
      } else if (mode === 'sonar') {
        sonarDots = Array.from({ length: 26 }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1 + Math.random() * 1.5,
          vy: -0.2 - Math.random() * 0.3,
        }));
      }
    };

    const drawFrame = (advance: boolean) => {
      if (advance) {
        t += mode === 'hero' ? 0.008 : 0.012;
      }

      ctx.clearRect(0, 0, width, height);

      if (mode === 'hero') {
        const cx = width * 0.5 + (mouseX - 0.5) * 32;
        const cy = height * 0.48 + (mouseY - 0.5) * 24;

        [150, 260, 380].forEach((radius, idx) => {
          ctx.beginPath();
          ctx.arc(cx, cy, radius + Math.sin(t + idx) * 6, 0, Math.PI * 2);
          ctx.strokeStyle =
            idx === 1 ? 'rgba(200, 255, 0, 0.07)' : 'rgba(139, 92, 246, 0.11)';
          ctx.lineWidth = 1;
          ctx.setLineDash(idx % 2 === 0 ? [4, 10] : []);
          ctx.stroke();
        });
        ctx.setLineDash([]);

        for (let i = 0; i < heroNodes.length; i++) {
          const a = heroNodes[i];
          if (advance) {
            a.x += a.vx;
            a.y += a.vy;
            if (a.x < 0 || a.x > width) a.vx *= -1;
            if (a.y < 0 || a.y > height) a.vy *= -1;
          }

          for (let j = i + 1; j < heroNodes.length; j++) {
            const b = heroNodes[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 145) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(167, 139, 250, ${(1 - dist / 145) * 0.16})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }

          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
          ctx.fillStyle = a.color;
          ctx.fill();
        }
      } else if (mode === 'streams') {
        streams.forEach((s) => {
          if (advance) {
            s.x += s.speed;
            if (s.x - s.len > width) s.x = -s.len;
          }
          const grad = ctx.createLinearGradient(s.x - s.len, s.y, s.x, s.y);
          grad.addColorStop(0, 'transparent');
          grad.addColorStop(1, s.color);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(s.x - s.len, s.y);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();

          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (mode === 'radar') {
        const cx = width * 0.72;
        const cy = height * 0.5;
        [120, 220, 320, 420].forEach((r, idx) => {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle =
            idx === 1 ? 'rgba(200, 255, 0, 0.09)' : 'rgba(139, 92, 246, 0.12)';
          ctx.lineWidth = 1;
          ctx.stroke();
        });
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, 420, t, t + 0.55);
        ctx.closePath();
        ctx.fillStyle = 'rgba(200, 255, 0, 0.045)';
        ctx.fill();

        radarCrosses.forEach((p) => {
          const alpha = 0.15 + 0.25 * Math.abs(Math.sin(t * 1.4 + p.phase));
          ctx.strokeStyle = `rgba(196, 181, 253, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x - 4, p.y);
          ctx.lineTo(p.x + 4, p.y);
          ctx.moveTo(p.x, p.y - 4);
          ctx.lineTo(p.x, p.y + 4);
          ctx.stroke();
        });
      } else if (mode === 'matrix') {
        matrixCols.forEach((col) => {
          if (advance) {
            col.y += col.speed;
            if (col.y - col.len > height) col.y = -col.len;
          }
          const grad = ctx.createLinearGradient(col.x, col.y - col.len, col.x, col.y);
          grad.addColorStop(0, 'transparent');
          grad.addColorStop(1, col.color);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(col.x, col.y - col.len);
          ctx.lineTo(col.x, col.y);
          ctx.stroke();

          ctx.fillStyle = col.color;
          ctx.fillRect(col.x - 1.5, col.y - 1.5, 3, 3);
        });
      } else if (mode === 'waves') {
        const colors = [
          'rgba(139, 92, 246, 0.20)',
          'rgba(200, 255, 0, 0.14)',
          'rgba(255, 94, 126, 0.15)',
        ];
        colors.forEach((col, idx) => {
          ctx.beginPath();
          for (let x = 0; x <= width; x += 24) {
            const y =
              height * (0.35 + idx * 0.15) +
              Math.sin(x * 0.0045 + t + idx * 1.4) * (28 + idx * 10);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        });
      } else if (mode === 'sonar') {
        const cx = width * 0.25;
        const cy = height * 0.52;
        for (let k = 0; k < 4; k++) {
          const progress = (t * 0.35 + k * 0.25) % 1;
          const radius = progress * 460;
          const alpha = (1 - progress) * 0.22;
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.strokeStyle =
            k % 2 === 0
              ? `rgba(255, 94, 126, ${alpha})`
              : `rgba(200, 255, 0, ${alpha})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
        sonarDots.forEach((dot) => {
          if (advance) {
            dot.y += dot.vy;
            if (dot.y < 0) dot.y = height;
          }
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(181, 174, 208, 0.28)';
          ctx.fill();
        });
      }
    };

    setup();
    drawFrame(false);

    const handleResize = () => {
      setup();
      drawFrame(false);
    };

    window.addEventListener('resize', handleResize);

    const sectionEl = canvas.closest('section');
    const handlePointerMove = (e: MouseEvent) => {
      if (!sectionEl) return;
      const rect = sectionEl.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / rect.width;
      mouseY = (e.clientY - rect.top) / rect.height;
    };

    if (mode === 'hero' && sectionEl) {
      sectionEl.addEventListener('mousemove', handlePointerMove, { passive: true });
    }

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { rootMargin: '120px' }
      );
      observer.observe(canvas);
    }

    if (!reducedMotion) {
      const loop = () => {
        if (isVisible) {
          drawFrame(true);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      observer?.disconnect();
      if (mode === 'hero' && sectionEl) {
        sectionEl.removeEventListener('mousemove', handlePointerMove);
      }
    };
  }, [mode]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
