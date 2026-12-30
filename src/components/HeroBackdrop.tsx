import { useEffect, useRef } from 'react';

interface HeroBackdropProps {
  accentHex: string;
}

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return { r: 56, g: 189, b: 248 };
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function HeroBackdrop({ accentHex }: HeroBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetAccentRef = useRef<RGB>(hexToRgb(accentHex));

  useEffect(() => {
    targetAccentRef.current = hexToRgb(accentHex);
  }, [accentHex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const host = canvas.parentElement;
    if (!host) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let lastTime = performance.now();
    let elapsed = 0;

    const currentAccent: RGB = { ...targetAccentRef.current };
    const mouse = { x: -9999, y: -9999, active: false };
    const ripples: Ripple[] = [];
    let particles: Particle[] = [];

    const createParticles = (w: number, h: number): Particle[] => {
      const isMobile = w < 680;
      const count = isMobile ? 28 : Math.min(64, Math.max(40, Math.floor(w / 24)));
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.14 - Math.random() * 0.28,
        size: 1.1 + Math.random() * 1.9,
        alpha: 0.28 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawAurora = (t: number, acc: RGB) => {
      const ar = Math.round(acc.r);
      const ag = Math.round(acc.g);
      const ab = Math.round(acc.b);

      // Ribbon 1 — sweeping sky-blue glow (pure radial gradient, zero ctx.filter overhead)
      const g1x = width * (0.28 + Math.sin(t * 0.26) * 0.14);
      const g1y = height * (0.26 + Math.cos(t * 0.22) * 0.08);
      const grad1 = ctx.createRadialGradient(g1x, g1y, 0, g1x, g1y, Math.max(width, height) * 0.48);
      grad1.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
      grad1.addColorStop(0.45, 'rgba(37, 99, 235, 0.09)');
      grad1.addColorStop(1, 'rgba(5, 8, 17, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      // Ribbon 2 — app-reactive accent aura behind phone fan
      const g2x = width * (0.74 + Math.cos(t * 0.21) * 0.09);
      const g2y = height * (0.44 + Math.sin(t * 0.28) * 0.09);
      const grad2 = ctx.createRadialGradient(g2x, g2y, 0, g2x, g2y, Math.max(width, height) * 0.45);
      grad2.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0.26)`);
      grad2.addColorStop(0.48, `rgba(${ar}, ${ag}, ${ab}, 0.07)`);
      grad2.addColorStop(1, 'rgba(5, 8, 17, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Horizon atmospheric band right behind the 3D wave mesh
      const horizonY = height * 0.56;
      const bandGrad = ctx.createLinearGradient(0, horizonY - 110, 0, horizonY + 130);
      bandGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      bandGrad.addColorStop(0.5, `rgba(${ar}, ${ag}, ${ab}, 0.10)`);
      bandGrad.addColorStop(1, 'rgba(16, 244, 139, 0)');
      ctx.fillStyle = bandGrad;
      ctx.fillRect(0, horizonY - 110, width, 240);
    };

    const drawWaveMesh = (t: number, acc: RGB) => {
      const isMobile = width < 680;
      const cols = isMobile ? 22 : 36;
      const rows = isMobile ? 12 : 16;
      const horizonY = height * 0.48;
      const meshHeight = height * 0.58;
      const ar = Math.round(acc.r);
      const ag = Math.round(acc.g);
      const ab = Math.round(acc.b);

      const projected: Array<{ x: number; y: number; alpha: number; size: number; mix: number }> = [];

      for (let r = 0; r < rows; r++) {
        const depth = r / (rows - 1); // 0 = far horizon, 1 = foreground
        const perspective = Math.pow(depth, 1.55);
        const rowSpan = width * (0.68 + perspective * 0.92);
        const startX = (width - rowSpan) * 0.5;
        const baseY = horizonY + perspective * meshHeight;

        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1);
          const x = startX + u * rowSpan;

          const waveA = Math.sin(u * 7.2 + t * 1.05 + depth * 4.1) * (16 + perspective * 26);
          const waveB = Math.cos(u * 4.4 - t * 0.72 + depth * 5.6) * (9 + perspective * 14);
          const y = baseY + (waveA + waveB) * (0.45 + perspective * 0.65);

          // Cursor subtle elevation ripple on the mesh
          let boost = 0;
          if (mouse.active) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170) {
              boost = 1 - dist / 170;
            }
          }

          const edgeFade = Math.sin(u * Math.PI);
          const alpha = (0.12 + perspective * 0.52) * (0.3 + edgeFade * 0.7) + boost * 0.35;
          const size = 1.0 + perspective * 2.1 + boost * 1.4;
          const mix = Math.min(1, Math.max(0, 0.5 + 0.5 * Math.sin(u * 5.0 - t * 0.9 + depth * 2.5)));

          projected.push({ x, y: y - boost * 14, alpha: Math.min(0.92, alpha), size, mix });
        }
      }

      // Draw subtle horizontal wave contour lines for 3D depth feel
      ctx.lineWidth = 0.9;
      for (let r = 0; r < rows; r += 2) {
        const depth = r / (rows - 1);
        const lineAlpha = 0.065 + Math.pow(depth, 1.4) * 0.14;
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const p = projected[r * cols + c];
          if (c === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = `rgba(125, 211, 252, ${lineAlpha.toFixed(3)})`;
        ctx.stroke();
      }

      // Draw wave mesh glowing nodes
      for (const p of projected) {
        const rr = Math.round(lerp(56, ar, p.mix));
        const gg = Math.round(lerp(189, ag, p.mix));
        const bb = Math.round(lerp(248, ab, p.mix));
        ctx.fillStyle = `rgba(${rr}, ${gg}, ${bb}, ${p.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawConstellation = (t: number, dt: number, acc: RGB) => {
      const linkDist = width < 680 ? 96 : 138;
      const mouseDist = 175;
      const ar = Math.round(acc.r);
      const ag = Math.round(acc.g);
      const ab = Math.round(acc.b);

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx * dt * 60;
          p.y += p.vy * dt * 60;
        }
        if (p.y < -20) {
          p.y = height + 16;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 16;
        if (p.x > width + 20) p.x = -16;

        // Soft cursor repulsion for tactile feel
        if (mouse.active && !prefersReduced) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 130) {
            const push = (1 - dist / 130) * 0.45;
            p.x += (dx / dist) * push;
            p.y += (dy / dist) * push;
          }
        }
      }

      // Constellation links
      ctx.lineWidth = 0.85;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            const op = (1 - d / linkDist) * 0.22;
            ctx.strokeStyle = `rgba(125, 211, 252, ${op.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Cursor magnetic connection
        if (mouse.active) {
          const dx = a.x - mouse.x;
          const dy = a.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < mouseDist) {
            const op = (1 - d / mouseDist) * 0.42;
            ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${op.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Particles
      for (const p of particles) {
        const twinkle = 0.72 + 0.28 * Math.sin(t * 2.1 + p.phase);
        const alpha = p.alpha * twinkle;
        ctx.fillStyle = `rgba(224, 242, 254, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawRipples = (dt: number, acc: RGB) => {
      const ar = Math.round(acc.r);
      const ag = Math.round(acc.g);
      const ab = Math.round(acc.b);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += dt * 270;
        r.alpha = Math.max(0, 1 - r.radius / r.maxRadius);
        if (r.alpha <= 0.01) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${(r.alpha * 0.45).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!prefersReduced) {
        elapsed += dt;
      }

      // Smoothly ease accent color toward hovered app
      const target = targetAccentRef.current;
      currentAccent.r = lerp(currentAccent.r, target.r, dt * 3.5);
      currentAccent.g = lerp(currentAccent.g, target.g, dt * 3.5);
      currentAccent.b = lerp(currentAccent.b, target.b, dt * 3.5);

      ctx.clearRect(0, 0, width, height);
      drawAurora(elapsed, currentAccent);
      drawWaveMesh(elapsed, currentAccent);
      drawConstellation(elapsed, dt, currentAccent);
      drawRipples(dt, currentAccent);

      if (!prefersReduced && isVisible && isTabActive) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!prefersReduced && isVisible && isTabActive && rafId === 0) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x >= 0 && mouse.x <= rect.width && mouse.y >= 0 && mouse.y <= rect.height;
    };

    const onPointerLeave = () => {
      mouse.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      const rect = host.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        ripples.push({ x, y, radius: 8, maxRadius: 210, alpha: 1 });
        ensureLoop();
      }
    };

    const onVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isTabActive) ensureLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) ensureLoop();
      },
      { threshold: 0.02 }
    );

    resize();
    // Draw initial frame synchronously so landing page immediately shows animation
    renderFrame(performance.now());
    observer.observe(host);

    window.addEventListener('resize', resize);
    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave);
    host.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      host.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <div
      className="hero-backdrop-wrap"
      style={{ '--hero-accent': accentHex } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className="hero-aurora hero-aurora-1" />
      <div className="hero-aurora hero-aurora-2" />
      <div className="hero-aurora hero-aurora-3" />
      <canvas ref={canvasRef} className="hero-backdrop-canvas" />
      <div className="hero-readability-mask" />
    </div>
  );
}
