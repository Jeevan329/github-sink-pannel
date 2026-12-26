import { useEffect, useRef } from 'react';

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  opacity: number;
}

interface MistPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

export function HeroBackgroundAnimation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let lastTime = performance.now();
    let elapsed = 0;

    // Normalized anchor matching the milk splash crown inside the crystal carafe
    const getSplashOrigin = () => {
      const isNarrow = width < 768;
      return {
        x: width * (isNarrow ? 0.62 : 0.68),
        y: height * (isNarrow ? 0.61 : 0.635),
      };
    };

    const droplets: Droplet[] = [];
    const mistPuffs: MistPuff[] = [];
    const motes: Mote[] = [];

    const seedParticles = () => {
      mistPuffs.length = 0;
      motes.length = 0;
      droplets.length = 0;

      const mistCount = width < 640 ? 12 : 20;
      for (let i = 0; i < mistCount; i++) {
        mistPuffs.push({
          x: Math.random() * width,
          y: height * (0.45 + Math.random() * 0.5),
          vx: (Math.random() - 0.35) * 14,
          vy: -(6 + Math.random() * 10),
          radius: 90 + Math.random() * 160,
          alpha: 0.025 + Math.random() * 0.045,
          phase: Math.random() * Math.PI * 2,
        });
      }

      const moteCount = width < 640 ? 24 : 46;
      for (let i = 0; i < moteCount; i++) {
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 10,
          vy: -(4 + Math.random() * 12),
          size: 0.9 + Math.random() * 2.1,
          alpha: 0.16 + Math.random() * 0.42,
          twinkleSpeed: 0.8 + Math.random() * 1.8,
          twinkleOffset: Math.random() * Math.PI * 2,
        });
      }
    };

    const spawnDroplet = (originX: number, originY: number) => {
      const side = Math.random() < 0.5 ? -1 : 1;
      const spreadSpeed = (22 + Math.random() * 58) * side;
      droplets.push({
        x: originX + (Math.random() - 0.5) * 28,
        y: originY + (Math.random() - 0.5) * 10,
        vx: spreadSpeed,
        vy: -(52 + Math.random() * 92),
        radius: 1.4 + Math.random() * 2.4,
        life: 0,
        maxLife: 0.85 + Math.random() * 0.75,
        opacity: 0.45 + Math.random() * 0.45,
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    let dropletTimer = 0;

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      const origin = getSplashOrigin();

      // 1. Soft drifting chilled dairy mist across the dark studio backdrop
      for (const puff of mistPuffs) {
        puff.x += puff.vx * dt + Math.sin(elapsed * 0.4 + puff.phase) * 6 * dt;
        puff.y += puff.vy * dt;

        if (puff.y + puff.radius < height * 0.15) {
          puff.y = height + puff.radius * 0.6;
          puff.x = Math.random() * width;
        }
        if (puff.x - puff.radius > width) puff.x = -puff.radius;
        if (puff.x + puff.radius < 0) puff.x = width + puff.radius;

        const breathingAlpha =
          puff.alpha * (0.78 + 0.22 * Math.sin(elapsed * 0.9 + puff.phase));

        const grad = ctx.createRadialGradient(
          puff.x,
          puff.y,
          puff.radius * 0.05,
          puff.x,
          puff.y,
          puff.radius
        );
        grad.addColorStop(0, `rgba(186, 214, 250, ${breathingAlpha})`);
        grad.addColorStop(0.5, `rgba(59, 130, 246, ${breathingAlpha * 0.35})`);
        grad.addColorStop(1, 'rgba(5, 8, 15, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(puff.x, puff.y, puff.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Subtle volumetric rim-light sheen sweeping slowly over the milk stream & carafe
      const streamSweepY = height * (0.28 + ((elapsed * 0.14) % 0.42));
      const streamGlow = ctx.createRadialGradient(
        origin.x + 12,
        streamSweepY,
        4,
        origin.x + 12,
        streamSweepY,
        Math.max(85, width * 0.1)
      );
      streamGlow.addColorStop(0, 'rgba(255, 255, 255, 0.2)');
      streamGlow.addColorStop(0.45, 'rgba(147, 197, 253, 0.11)');
      streamGlow.addColorStop(1, 'rgba(147, 197, 253, 0)');
      ctx.fillStyle = streamGlow;
      ctx.beginPath();
      ctx.arc(origin.x + 12, streamSweepY, Math.max(85, width * 0.1), 0, Math.PI * 2);
      ctx.fill();

      // 3. Gentle expanding surface ripple glow around the carafe splash crown
      for (let r = 0; r < 2; r++) {
        const cycle = (elapsed * 0.45 + r * 0.5) % 1;
        const rx = 20 + cycle * 95;
        const ry = rx * 0.28;
        const rippleAlpha = (1 - cycle) * 0.24;

        ctx.save();
        ctx.strokeStyle = `rgba(226, 238, 255, ${rippleAlpha})`;
        ctx.lineWidth = 1.4 - cycle * 0.6;
        ctx.beginPath();
        ctx.ellipse(origin.x, origin.y + 4, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 4. Realistic micro milk droplets arcing out of the splash crown
      dropletTimer += dt;
      if (dropletTimer >= 0.16 && droplets.length < 28) {
        dropletTimer = 0;
        spawnDroplet(origin.x, origin.y);
        if (Math.random() > 0.55) {
          spawnDroplet(origin.x, origin.y);
        }
      }

      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.life += dt;
        if (d.life >= d.maxLife) {
          droplets.splice(i, 1);
          continue;
        }
        d.vy += 210 * dt; // natural gravity pull
        d.x += d.vx * dt;
        d.y += d.vy * dt;

        const progress = d.life / d.maxLife;
        const alpha = d.opacity * (1 - progress * progress);

        const dropGrad = ctx.createRadialGradient(
          d.x - d.radius * 0.3,
          d.y - d.radius * 0.3,
          0.2,
          d.x,
          d.y,
          d.radius * 1.3
        );
        dropGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        dropGrad.addColorStop(0.6, `rgba(219, 234, 254, ${alpha * 0.72})`);
        dropGrad.addColorStop(1, 'rgba(147, 197, 253, 0)');

        ctx.fillStyle = dropGrad;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Fine floating studio dust motes illuminated by cool midnight-blue rim light
      for (const m of motes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;

        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        const twinkle = 0.5 + 0.5 * Math.sin(elapsed * m.twinkleSpeed + m.twinkleOffset);
        const alpha = m.alpha * twinkle;

        ctx.fillStyle = `rgba(219, 234, 254, ${alpha})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
