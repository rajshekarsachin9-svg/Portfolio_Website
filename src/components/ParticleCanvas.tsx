import { useEffect, useRef } from 'react';
import type { ColorWorld } from '../utils/themeEngine';
import type { WasmExports } from '../utils/wasm';

interface ParticleCanvasProps {
  wasm: WasmExports | null;
  activeWorld: ColorWorld;
}

export function ParticleCanvas({ wasm, activeWorld }: ParticleCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const worldRef = useRef<ColorWorld>(activeWorld);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    worldRef.current = activeWorld;
  }, [activeWorld]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !wasm) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const pts = Array.from({ length: 42 }, (_, i) => ({
      x: (wasm.hash2(i, i * 7 + 1) / 360 - 0.5) * width * 1.15,
      y: (wasm.hash2(i * 3 + 2, i) / 360 - 0.5) * height * 1.15,
      z: 0.25 + (wasm.hash2(i * 11, i * 17) % 100) / 100,
      vx: (wasm.hash2(i, 99) / 360 - 0.5) * 0.45,
      vy: (wasm.hash2(99, i) / 360 - 0.5) * 0.45,
      vz: ((wasm.hash2(i, 41) % 20) - 10) * 0.0004,
      mix: (wasm.hash2(i * 5, i * 11) % 100) / 100,
      r: 1.4 + (wasm.hash2(i * 2, i * 3) % 22) / 10,
    }));

    const pointerRaw = { x: -9999, y: -9999 };
    let orbitAngle = 0;

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };

    const handlePointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerRaw.x = e.clientX;
      pointerRaw.y = e.clientY;
      pointerRef.current.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 68;
      pointerRef.current.y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 52;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointer, { passive: true });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const w = worldRef.current;
      const cx = width / 2;
      const cy = height / 2;
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      if (!reduced) {
        orbitAngle += 0.0014;
      }
      const cosA = Math.cos(orbitAngle);
      const sinA = Math.sin(orbitAngle);

      const projected = pts.map((p) => {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;
          if (p.x < -width * 0.6 || p.x > width * 0.6) p.vx *= -1;
          if (p.y < -height * 0.6 || p.y > height * 0.6) p.vy *= -1;
          if (p.z < 0.25 || p.z > 1.25) p.vz *= -1;
        }
        const rx = p.x * cosA - p.y * 0.12 * sinA;
        const depth = 1 / (0.62 + p.z * 0.68);
        let sx = cx + (rx - px * p.z) * depth;
        let sy = cy + (p.y - py * p.z) * depth;

        const mdx = sx - pointerRaw.x;
        const mdy = sy - pointerRaw.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        const nearCursor = mDist < 170 ? 1 - mDist / 170 : 0;
        if (nearCursor > 0 && mDist > 1) {
          sx += (mdx / mDist) * nearCursor * 10;
          sy += (mdy / mDist) * nearCursor * 10;
        }

        const hue = Math.round(w.huePrimary * (1 - p.mix) + w.hueSecondary * p.mix);
        return {
          sx,
          sy,
          depth,
          hue,
          r: p.r * depth * (1 + nearCursor * 0.45),
          alpha: Math.min(0.92, 0.24 + depth * 0.36 + nearCursor * 0.32),
        };
      });

      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        ctx.beginPath();
        ctx.arc(a.sx, a.sy, a.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${a.hue}, 90%, 68%, ${a.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 125) {
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = `hsla(${a.hue}, 86%, 65%, ${0.22 * (1 - dist / 125)})`;
            ctx.lineWidth = 0.78;
            ctx.stroke();
          }
        }
      }

      if (!reduced) {
        raf = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointer);
    };
  }, [wasm]);

  return <canvas ref={ref} className="portfolio-canvas" aria-hidden="true" />;
}
