import { motion, useReducedMotion } from "framer-motion";
import { Download } from "lucide-react";
import { resumeData } from "@/data/resume";
import { Magnetic } from "./fx";
import ParticleOrb from "./ParticleOrb";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease, delay },
  });
  // Each line of the name slides up out of a mask: the page's one orchestrated entrance.
  const line = (delay: number) => ({
    initial: reduce ? false : { y: "105%" },
    animate: { y: "0%" },
    transition: { duration: 1.1, ease, delay },
  });

  return (
    <section id="top" className="band-dark relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 lg:pt-24">
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[48rem] w-[48rem] -translate-y-1/2 rounded-full bg-[var(--a1)]/20 blur-[150px]" aria-hidden />

      <div className="wrap relative grid items-center gap-4 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease, delay: 0.1 }}
          className="relative order-1 mx-auto aspect-square w-full max-w-[20rem] sm:max-w-[26rem] lg:order-2 lg:max-w-none"
        >
          <ParticleOrb className="absolute -inset-[12%]" />
        </motion.div>

        <div className="relative z-10 order-2 lg:order-1">
          <motion.p {...fadeUp(0.2)} className="font-display text-[clamp(1.3rem,2.4vw,1.8rem)] font-medium text-[var(--hero-fg)]/65">
            Hi, I'm
          </motion.p>
          <h1 className="mt-1 font-display text-[clamp(4.2rem,10.5vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.05em] text-[var(--hero-fg)]">
            <span className="block overflow-hidden pb-[0.06em]"><motion.span {...line(0.3)} className="block">Sparsh</motion.span></span>
            <span className="block overflow-hidden pb-[0.06em]"><motion.span {...line(0.42)} className="block">Gupta</motion.span></span>
          </h1>

          <motion.p {...fadeUp(0.7)} className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--hero-fg)]/75 sm:text-xl">
            <span className="font-medium text-[var(--hero-fg)]">Data Scientist at Whilter.AI.</span> I architect scalable AI systems,
            build intelligent agents and real-time conversational platforms, fine-tune language and speech models, and
            optimize inference for production.
          </motion.p>

          <motion.div {...fadeUp(0.85)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#contact" className="mono-label inline-flex rounded-full bg-[var(--a1)] px-7 py-3.5 text-white transition-colors hover:brightness-110">
                Say hi
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#about" className="mono-label inline-flex rounded-full border border-[var(--hero-fg)]/20 bg-[var(--hero-fg)]/5 px-6 py-3.5 text-[var(--hero-fg)] backdrop-blur transition-colors hover:bg-[var(--hero-fg)]/10">
                About me
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={resumeData.personal.resumeUrl}
                download
                className="mono-label inline-flex items-center gap-2 rounded-full border border-[var(--hero-fg)]/20 bg-[var(--hero-fg)]/5 px-6 py-3.5 text-[var(--hero-fg)] backdrop-blur transition-colors hover:bg-[var(--hero-fg)]/10"
              >
                <Download className="h-4 w-4" aria-hidden /> Resume
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
