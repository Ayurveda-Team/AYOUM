import { useEffect, useRef, type MutableRefObject } from 'react';

interface SwirlVortexCanvasProps {
  progressRef: MutableRefObject<number>;
}

interface Droplet {
  angle: number;
  dir: 1 | -1;
  dist: number;
  speed: number;
  size: number;
  kind: 'gold' | 'dew' | 'emerald';
  yOffset: number;
  freqX: number;
  freqY: number;
  driftAmpX: number;
  driftAmpY: number;
  phaseX: number;
  phaseY: number;
}

export function SwirlVortexCanvas({ progressRef }: SwirlVortexCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = canvas.offsetWidth || window.innerWidth;
    let height = canvas.offsetHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: width * 0.5, y: height * 0.5, active: false };

    const resize = () => {
      width = canvas.offsetWidth || window.innerWidth;
      height = canvas.offsetHeight || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    window.addEventListener('mousemove', onMove, { passive: true });

    const droplets: Droplet[] = Array.from({ length: 110 }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      dir: i % 2 === 0 ? 1 : -1,
      dist: 40 + Math.random() * 220,
      speed: 0.18 + Math.random() * 0.38,
      size: i % 4 === 0 ? 1.1 + Math.random() * 1.4 : 1.5 + Math.random() * 2.8,
      kind: i % 3 === 0 ? 'dew' : i % 3 === 1 ? 'gold' : 'emerald',
      yOffset: (Math.random() - 0.5) * 130,
      freqX: 0.4 + Math.random() * 0.9,
      freqY: 0.5 + Math.random() * 1.1,
      driftAmpX: 10 + Math.random() * 22,
      driftAmpY: 8 + Math.random() * 18,
      phaseX: Math.random() * Math.PI * 2,
      phaseY: Math.random() * Math.PI * 2,
    }));

    const render = (now: number) => {
      const t = now * 0.001;
      const p = progressRef.current; // 0.0 -> 1.0 cinematic progress
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 + (pointer.active ? (pointer.x - width * 0.5) * 0.03 : 0);
      const cy = height * 0.47 + (pointer.active ? (pointer.y - height * 0.5) * 0.03 : 0);

      // Swirl intensity peaks in Act 2 & Act 3, then smoothly fades out after elements enter the mortar (p >= 0.72 -> 0.88)
      const exitFade = p <= 0.72 ? 1 : Math.max(0, 1 - (p - 0.72) / 0.16);
      if (exitFade <= 0.005) {
        rafId = window.requestAnimationFrame(render);
        return;
      }

      const swirlIntensity = Math.max(0.22, Math.sin(Math.min(1, p * 1.15) * Math.PI)) * exitFade;
      const vortexTighten = Math.max(0, Math.min(1, (p - 0.45) / 0.42));
      const baseRadiusX = (210 - vortexTighten * 130) * (width < 640 ? 0.68 : 1);
      const baseRadiusY = (112 - vortexTighten * 72) * (width < 640 ? 0.68 : 1);

      // 1. Draw 3 independent glowing energy ribbons on distinct tilted planes
      const ribbonConfigs = [
        { tilt: -0.26, dir: 1, speed: 0.62, scale: 0.84 },
        { tilt: 0.14, dir: -1, speed: 0.76, scale: 0.98 },
        { tilt: 0.34, dir: 1, speed: 0.48, scale: 1.12 },
      ];
      for (let r = 0; r < ribbonConfigs.length; r++) {
        const cfg = ribbonConfigs[r];
        const phaseOffset = (r * Math.PI * 2) / ribbonConfigs.length;
        const arcStart = t * cfg.speed * cfg.dir + phaseOffset;
        const driftCx = cx + Math.sin(t * 0.55 + r * 2.1) * 14 * (1 - vortexTighten);
        const driftCy = cy + Math.cos(t * 0.45 + r * 1.7) * 10 * (1 - vortexTighten);
        const cosT = Math.cos(cfg.tilt);
        const sinT = Math.sin(cfg.tilt);
        const segments = 36;

        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= segments; i++) {
          const frac = i / segments;
          const a = arcStart + frac * Math.PI * 1.12 * cfg.dir;
          const rx = baseRadiusX * cfg.scale * (1 - frac * 0.14 * vortexTighten);
          const ry = baseRadiusY * cfg.scale * (1 - frac * 0.14 * vortexTighten);
          const lx = Math.cos(a) * rx;
          const ly = Math.sin(a) * ry * 0.58;
          const px = driftCx + lx * cosT - ly * sinT;
          const py = driftCy + lx * sinT + ly * cosT + (r - 1) * 22 * (1 - vortexTighten);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }

        const ribbonGrad = ctx.createLinearGradient(
          driftCx - baseRadiusX,
          driftCy,
          driftCx + baseRadiusX,
          driftCy,
        );
        ribbonGrad.addColorStop(0, `rgba(245, 208, 97, 0)`);
        ribbonGrad.addColorStop(0.5, `rgba(245, 208, 97, ${0.55 * swirlIntensity})`);
        ribbonGrad.addColorStop(0.85, `rgba(52, 211, 153, ${0.42 * swirlIntensity})`);
        ribbonGrad.addColorStop(1, `rgba(245, 208, 97, 0)`);

        ctx.strokeStyle = ribbonGrad;
        ctx.lineWidth = 2.1 - r * 0.32;
        ctx.shadowColor = '#F5D061';
        ctx.shadowBlur = 16;
        ctx.stroke();
        ctx.restore();
      }

      // 2. Independently drifting dew droplets & golden-emerald Ojas particles
      for (const d of droplets) {
        const a = d.angle + t * d.speed * d.dir;
        const radiusScale = 1 - vortexTighten * 0.68;
        const spread = 1 - vortexTighten * 0.8;
        const px =
          cx +
          Math.cos(a) * d.dist * radiusScale * (width < 640 ? 0.65 : 1) +
          Math.sin(t * d.freqX + d.phaseX) * d.driftAmpX * spread;
        const py =
          cy +
          Math.sin(a) * d.dist * 0.45 * radiusScale +
          d.yOffset * spread +
          Math.cos(t * d.freqY + d.phaseY) * d.driftAmpY * spread;

        ctx.beginPath();
        ctx.arc(px, py, d.size, 0, Math.PI * 2);
        if (d.kind === 'dew') {
          ctx.fillStyle = `rgba(226, 245, 236, ${0.55 * swirlIntensity})`;
        } else if (d.kind === 'gold') {
          ctx.fillStyle = `rgba(245, 208, 97, ${0.72 * swirlIntensity})`;
        } else {
          ctx.fillStyle = `rgba(52, 211, 153, ${0.55 * swirlIntensity})`;
        }
        ctx.fill();
      }

      // 3. Central Altar Convergence Halo in Act 3, fading cleanly out after elements enter mortar
      if (p > 0.55 && exitFade > 0) {
        const altarGlowAlpha = Math.min(1, (p - 0.55) / 0.22) * 0.45 * exitFade;
        const halo = ctx.createRadialGradient(cx, cy + 30, 10, cx, cy + 30, 220);
        halo.addColorStop(0, `rgba(245, 208, 97, ${altarGlowAlpha})`);
        halo.addColorStop(0.5, `rgba(52, 211, 153, ${altarGlowAlpha * 0.5})`);
        halo.addColorStop(1, 'rgba(4, 10, 7, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy + 30, 220, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [progressRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-25 h-full w-full"
    />
  );
}
