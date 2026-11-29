import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { resumeData } from "@/data/resume";
import { Magnetic } from "./fx";

const ease = [0.22, 1, 0.36, 1] as const;

function useParallax(depth: number) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * depth);
      my.set((e.clientY / window.innerHeight - 0.5) * depth);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [depth, mx, my, reduce]);
  return { x: useSpring(mx, { stiffness: 60, damping: 18 }), y: useSpring(my, { stiffness: 60, damping: 18 }) };
}

const NODES = [
  { x: 40, y: 70 }, { x: 110, y: 34 }, { x: 118, y: 104 }, { x: 190, y: 62 }, { x: 236, y: 112 }, { x: 246, y: 30 },
];
const EDGES = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [1, 5]];

/** Clay tile with an embossed agent graph (nodes + connections), sitting on an accent panel. */
function ClayGraph() {
  const p = useParallax(-28);
  const rot = useTransform(p.x, [-14, 14], [-4, 4]);
  return (
    <motion.div style={{ x: p.x, y: p.y }} className="absolute -left-10 bottom-0 hidden h-[15rem] w-[24rem] rounded-tr-2xl bg-gradient-to-br from-[var(--a1)] to-[var(--a1-soft)] md:block">
      <motion.div style={{ rotate: rot }} className="clay absolute left-12 top-10 h-36 w-72 rounded-[1.4rem]">
        <svg viewBox="0 0 288 144" className="h-full w-full" aria-hidden>
          <defs>
            <filter id="emboss" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="1.5" dy="2.5" stdDeviation="1.2" floodColor="#000" floodOpacity="0.4" />
            </filter>
          </defs>
          <g filter="url(#emboss)">
            {EDGES.map(([a, b], k) => (
              <motion.line
                key={k}
                x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y}
                stroke="color-mix(in srgb, var(--a2) 55%, white)" strokeWidth="5" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.8 + k * 0.12 }}
              />
            ))}
            {NODES.map((n, k) => (
              <motion.circle
                key={k} cx={n.x} cy={n.y} r={k === 3 ? 13 : 9}
                fill="color-mix(in srgb, var(--a2) 45%, white)"
                animate={{ r: k === 3 ? [13, 15, 13] : [9, 10, 9] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: k * 0.3 }}
              />
            ))}
          </g>
        </svg>
      </motion.div>
    </motion.div>
  );
}

/** Polished chrome orb, a calm "AI core" that floats. */
function ChromeOrb() {
  const p = useParallax(22);
  return (
    <motion.div style={{ x: p.x, y: p.y }} className="absolute -right-12 top-[18%] hidden h-[15rem] w-[15rem] rounded-l-2xl bg-gradient-to-b from-[var(--a1)] to-[var(--a1-soft)] lg:block">
      <motion.div
        className="orb absolute left-6 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full"
        animate={{ y: ["-50%", "-56%", "-50%"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

function GlowTile() {
  const p = useParallax(36);
  return (
    <motion.div
      style={{ x: p.x, y: p.y }}
      className="absolute left-[6%] top-[30%] hidden h-24 w-24 rounded-md bg-gradient-to-b from-[var(--a2-soft)] via-[var(--a2)] to-[var(--hero)] blur-[0.5px] md:block"
    />
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const { personal } = resumeData;
  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease, delay },
  });

  return (
    <section id="top" className="band-dark relative flex min-h-[100svh] items-center overflow-hidden pb-40 pt-32 md:pb-48">
      {/* texture + colour atmosphere */}
      <div className="halftone pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[36rem] w-[60rem] rounded-full bg-[var(--a1)]/25 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute -top-40 right-0 h-[30rem] w-[40rem] rounded-full bg-[var(--a2)]/15 blur-[120px]" aria-hidden />

      <GlowTile />
      <ChromeOrb />
      <ClayGraph />

      <div className="wrap relative text-center">
        <motion.p {...fadeUp(0.2)} className="mono-label inline-flex items-center gap-2.5 rounded-full border border-white/15 px-4 py-2 text-[var(--hero-fg)]/80">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--a2)] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--a2)]" />
          </span>
          Data Scientist · Generative AI<span className="hidden sm:inline"> · Agentic AI</span>
        </motion.p>

        <motion.p {...fadeUp(0.3)} className="mt-8 font-display text-[clamp(1.5rem,3vw,2.2rem)] font-medium text-[var(--hero-fg)]/70">
          Hi, I'm
        </motion.p>
        <motion.h1
          {...fadeUp(0.4)}
          className="mx-auto font-display text-[clamp(4rem,13vw,10.5rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-white"
        >
          Sparsh Gupta
        </motion.h1>

        <motion.p {...fadeUp(0.55)} className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-[var(--hero-fg)]/75 sm:text-xl">
          I'm a Data Scientist at Whilter.AI. I build AI that understands, reasons and responds: LLM agents, RAG
          systems, fine-tuned models and real-time voice AI, from the first prototype to production.
        </motion.p>

        <motion.div {...fadeUp(0.7)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <a href="#contact" className="mono-label inline-flex rounded-full bg-[var(--a1)] px-6 py-3.5 text-white transition-colors hover:brightness-110">
              Say hi
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#about" className="mono-label inline-flex rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-[var(--hero-fg)] backdrop-blur transition-colors hover:bg-white/10">
              About me
            </a>
          </Magnetic>
          {[
            { href: personal.social.github, label: "GitHub", Icon: Github },
            { href: personal.social.linkedin, label: "LinkedIn", Icon: Linkedin },
          ].map(({ href, label, Icon }) => (
            <Magnetic key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="mono-label inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-[var(--hero-fg)] backdrop-blur transition-colors hover:bg-white/10"
              >
                <Icon className="h-4 w-4" aria-hidden /> {label}
              </a>
            </Magnetic>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
