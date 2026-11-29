import { useEffect, useRef } from "react";

/** Siri-style flowing voice waves on a canvas. Mouse speed makes them "talk" louder. */
export default function VoiceWaves({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, raf = 0, t = 0, energy = 0.35, visible = true;
    let lastX = 0, lastY = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);

    const onMove = (e: PointerEvent) => {
      const d = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX; lastY = e.clientY;
      energy = Math.min(1, energy + d / 900);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const css = getComputedStyle(document.documentElement);
    const colors = () => [css.getPropertyValue("--p-violet").trim(), css.getPropertyValue("--p-cyan").trim(), css.getPropertyValue("--p-pink").trim()];

    const waves = [
      { f: 1.6, s: 1.0, a: 1.0, o: 0 },
      { f: 2.2, s: 1.4, a: 0.75, o: 1.7 },
      { f: 1.2, s: 0.8, a: 0.6, o: 3.1 },
      { f: 2.8, s: 1.8, a: 0.45, o: 4.4 },
    ];

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      t += reduce ? 0 : 0.012;
      energy += (0.35 - energy) * 0.02;
      ctx.clearRect(0, 0, w, h);
      const cols = colors();
      const mid = h / 2;
      waves.forEach((wv, i) => {
        const amp = (h * 0.42) * wv.a * (0.45 + energy);
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.2, cols[i % 3]);
        grad.addColorStop(0.8, cols[(i + 1) % 3]);
        grad.addColorStop(1, "transparent");
        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const k = x / w;
          const env = Math.sin(Math.PI * k) ** 2; // taper at both ends
          const y = mid + Math.sin(k * Math.PI * 2 * wv.f + t * wv.s * 3 + wv.o) * amp * env * Math.sin(t * 0.7 + wv.o);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2 - i * 0.35;
        ctx.globalAlpha = 0.85 - i * 0.15;
        ctx.shadowColor = cols[i % 3];
        ctx.shadowBlur = 14;
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvas} className={className} aria-hidden />;
}
