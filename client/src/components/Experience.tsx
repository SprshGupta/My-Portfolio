import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { resumeData } from "@/data/resume";
import { Reveal } from "./fx";
import SectionHead from "./SectionHead";

export default function Experience() {
  const job = resumeData.experience[0];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <section id="work" className="band-dark relative overflow-hidden border-y border-transparent py-24 dark:border-[var(--hero-fg)]/[0.06] md:py-32">
      <div className="halftone pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="pointer-events-none absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full bg-[var(--a1)]/20 blur-[110px]" aria-hidden />
      <div className="wrap relative">
        <SectionHead label="Where I've worked" title="My journey so far." light />

        <div className="mt-14 grid gap-10 lg:grid-cols-[19rem_1fr]">
          <Reveal className="self-start lg:sticky lg:top-28">
            <div className="rounded-2xl border border-[var(--hero-fg)]/10 bg-[var(--hero-fg)]/[0.04] p-7">
              <p className="mono-label text-[var(--a2-soft)]">{job.period}</p>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[var(--hero-fg)]">{job.company}</h3>
              <p className="mt-1 text-lg text-[var(--hero-fg)]/85">{job.role}</p>
              <p className="mt-1 text-[var(--hero-fg)]/55">{job.location}</p>
            </div>
          </Reveal>

          <div ref={ref} className="relative pl-9">
            <div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-[var(--hero-fg)]/15" aria-hidden />
            <motion.div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-[var(--hero-fg)]" style={{ scaleY: fill }} aria-hidden />
            <ul className="space-y-8">
              {job.highlights.map((h, i) => (
                <li key={h} className="relative">
                  <span className="absolute -left-9 top-1.5 h-[15px] w-[15px] rounded-full border border-[var(--hero-fg)]/60 bg-[var(--hero)]" aria-hidden />
                  <Reveal delay={i * 0.04} y={16}>
                    <p className="max-w-2xl text-[1.08rem] leading-relaxed text-[var(--hero-fg)]/85">{h}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
