import { useEffect, useRef } from "react";

type Node = { x: number; y: number; act: number; layer: number };
type Wave = { p: number; edges: Set<string> };

const W = 400;
const H = 260;
const LAYERS = [3, 6, 6, 4, 2];
const XS = [78, 150, 222, 294, 344];
const IN = ["Speech", "Text", "Docs"];
const OUT = ["Answer", "Action"];

function css(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

// Point and tangent along a horizontal S-curve between two nodes.
function curve(a: Node, b: Node, t: number) {
  const mx = (a.x + b.x) / 2;
  const u = 1 - t;
  const x = u * u * u * a.x + 3 * u * u * t * mx + 3 * u * t * t * mx + t * t * t * b.x;
  const y = u * u * u * a.y + 3 * u * u * t * a.y + 3 * u * t * t * b.y + t * t * t * b.y;
  return { x, y };
}

/** A neural network with waves sweeping left to right, layer by layer, like a forward pass. */
export default function NeuralNet({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a1 = css("--a1", "#3a5bff");
    const a2 = css("--a2", "#4cc9ff");

    const layers: Node[][] = LAYERS.map((n, l) =>
      Array.from({ length: n }, (_, k) => ({ x: XS[l], y: 28 + ((k + 0.5) * (H - 56)) / n, act: 0, layer: l }))
    );
    const waves: Wave[] = [];
    const pointer = { x: -999, y: -999 };

    // Fit the 400×260 drawing into the canvas, centred, at device resolution.
    let scale = 1, ox = 0, oy = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(r.width * dpr));
      const h = Math.max(1, Math.round(r.height * dpr));
      if (w !== canvas.width || h !== canvas.height) {
        canvas.width = w;
        canvas.height = h;
      }
      scale = Math.min(r.width / W, r.height / H) * dpr;
      ox = (canvas.width - W * scale) / 2;
      oy = (canvas.height - H * scale) / 2;
    };
    resize();
    // Resize on the next frame: changing the canvas size inside the observer callback can loop.
    let pending = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(resize);
    });
    ro.observe(canvas.parentElement ?? canvas);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const dpr = canvas.width / r.width;
      pointer.x = ((e.clientX - r.left) * dpr - ox) / scale;
      pointer.y = ((e.clientY - r.top) * dpr - oy) / scale;
    };
    const onLeave = () => { pointer.x = pointer.y = -999; };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    // Each wave lights a random ~half of the connections, so passes vary but always flow one way.
    const key = (l: number, i: number, j: number) => `${l}-${i}-${j}`;
    const newWave = (): Wave => {
      const edges = new Set<string>();
      for (let l = 0; l < layers.length - 1; l++) {
        layers[l + 1].forEach((_, j) => {
          const from = Math.floor(Math.random() * layers[l].length);
          edges.add(key(l, from, j)); // every node gets at least one input
          layers[l].forEach((_, i) => { if (Math.random() < 0.3) edges.add(key(l, i, j)); });
        });
      }
      layers[0].forEach((n) => (n.act = 1));
      return { p: 0, edges };
    };
    const SPEED = 0.9;      // layers per second
    const EVERY = 2.6;      // seconds between waves

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(scale, 0, 0, scale, ox, oy);

      // Connections: a clear blue mesh...
      const edge = (a: Node, b: Node) => {
        const mx = (a.x + b.x) / 2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.bezierCurveTo(mx, a.y, mx, b.y, b.x, b.y);
        ctx.stroke();
      };
      ctx.lineWidth = 1;
      ctx.strokeStyle = a2;
      ctx.globalAlpha = 0.28;
      for (let l = 0; l < layers.length - 1; l++) {
        for (const a of layers[l]) for (const b of layers[l + 1]) edge(a, b);
      }
      // ...the connections each wave is crossing light up, with pulses moving in step.
      for (const w of waves) {
        const l = Math.floor(w.p);
        const t = w.p - l;
        if (l >= layers.length - 1) continue;
        const ease = t * t * (3 - 2 * t);
        layers[l].forEach((a, i) => layers[l + 1].forEach((b, j) => {
          if (!w.edges.has(key(l, i, j))) return;
          ctx.lineWidth = 1.5;
          ctx.globalAlpha = 0.48 * Math.sin(Math.PI * t) + 0.1;
          edge(a, b);
          for (let k = 5; k >= 0; k--) {
            const tt = ease - k * 0.03;
            if (tt < 0) continue;
            const q = curve(a, b, tt);
            ctx.globalAlpha = k === 0 ? 1 : (1 - k / 6) * 0.4;
            ctx.fillStyle = k === 0 ? "#e6f7ff" : a2;
            ctx.beginPath();
            ctx.arc(q.x, q.y, k === 0 ? 2.1 : 1.8 - k * 0.22, 0, Math.PI * 2);
            ctx.fill();
          }
        }));
      }
      ctx.globalAlpha = 1;

      // Nodes: glow while activated
      for (const layer of layers) for (const n of layer) {
        const edge = n.layer === 0 || n.layer === layers.length - 1;
        const r = edge ? 7 : 5;
        if (n.act > 0.02) {
          const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 3.4);
          g.addColorStop(0, a2);
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.globalAlpha = n.act * 0.38;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r * 3.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = "#131313";
        ctx.globalAlpha = 1;
        ctx.fill();
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = a2;
        ctx.globalAlpha = 0.95 + n.act * 0.05;
        ctx.stroke();
        ctx.globalAlpha = 1;
        if (n.act > 0.02) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, r * 0.45, 0, Math.PI * 2);
          ctx.fillStyle = a2;
          ctx.globalAlpha = n.act * 0.9;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      // Labels
      ctx.font = "500 12px 'Instrument Sans', system-ui, sans-serif";
      ctx.textBaseline = "middle";
      ctx.textAlign = "right";
      layers[0].forEach((n, k) => {
        ctx.fillStyle = `rgba(255,255,255,${0.55 + n.act * 0.45})`;
        ctx.fillText(IN[k], n.x - 15, n.y);
      });
      ctx.textAlign = "left";
      layers[layers.length - 1].forEach((n, k) => {
        ctx.fillStyle = n.act > 0.05 ? a2 : "rgba(255,255,255,0.6)";
        ctx.globalAlpha = n.act > 0.05 ? 0.6 + n.act * 0.4 : 1;
        ctx.fillText(OUT[k], n.x + 15, n.y);
        ctx.globalAlpha = 1;
      });
    };

    if (reduce) {
      layers.forEach((l, i) => l.forEach((n, k) => (n.act = (i + k) % 3 === 0 ? 0.8 : 0)));
      draw();
      return () => {
        ro.disconnect();
        canvas.removeEventListener("pointermove", onMove);
        canvas.removeEventListener("pointerleave", onLeave);
      };
    }

    let raf = 0;
    let last = performance.now();
    let spawn = 0.3;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      spawn -= dt;
      if (spawn <= 0) {
        waves.push(newWave());
        spawn = EVERY;
      }
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        const before = Math.floor(w.p);
        w.p += dt * SPEED;
        const after = Math.floor(w.p);
        // The wave front reaches the next layer: light up every node it feeds.
        if (after > before && after < layers.length) {
          const l = after - 1;
          layers[after].forEach((n, j) => {
            if (layers[l].some((_, i2) => w.edges.has(key(l, i2, j)))) n.act = 1;
          });
        }
        if (w.p >= layers.length - 1) waves.splice(i, 1);
      }
      for (const layer of layers) for (const n of layer) n.act = Math.max(0, n.act - dt * 1.1);
      draw();
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pending);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // The canvas is absolutely positioned so its pixel size never feeds back into layout.
  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={ref}
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="Signals flowing through a neural network from speech, text and documents to answers and actions"
      />
    </div>
  );
}
