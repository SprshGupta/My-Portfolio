import { useState } from "react";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { resumeData } from "@/data/resume";
import { Reveal, TiltCard } from "./fx";
import SectionHead from "./SectionHead";

/** Shows /me.jpg if it exists in client/public, otherwise a styled monogram. */
function Portrait() {
  const [hasPhoto, setHasPhoto] = useState(true);
  return (
    <TiltCard className="band-ink h-full overflow-hidden rounded-[1.75rem] border border-line">
      <div className="relative aspect-[4/5] h-full w-full">
        {hasPhoto ? (
          <img src="/me.jpg" alt="Sparsh Gupta" className="h-full w-full object-cover" onError={() => setHasPhoto(false)} />
        ) : (
          <>
            <div className="halftone absolute inset-0 opacity-70" />
            <div className="absolute -bottom-16 -left-10 h-64 w-64 rounded-full bg-[var(--a1)]/50 blur-3xl" />
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[var(--a2)]/35 blur-3xl" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-[7rem] font-semibold leading-none tracking-[-0.06em] text-white">SG</span>
            </div>
          </>
        )}
      </div>
    </TiltCard>
  );
}

export default function About() {
  const { personal, education } = resumeData;
  const now = [
    "Building AI agents and RAG systems at Whilter.AI",
    "Fine-tuning and serving LLMs efficiently",
    "Exploring multimodal and agentic AI",
  ];

  return (
    <section id="about" className="wrap py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <Portrait />
        </Reveal>

        <div>
          <SectionHead label="About me" title="Hey, nice to meet you." />
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-fg/80">
            {personal.about.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25}>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="mono-label flex items-center gap-2 text-muted">
                  <Sparkles className="h-4 w-4" aria-hidden /> Right now
                </p>
                <ul className="mt-3 space-y-2 text-[0.98rem]">
                  {now.map((n) => (
                    <li key={n} className="flex gap-2">
                      <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--a2)]" aria-hidden />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl border border-line bg-surface p-5">
                  <p className="mono-label flex items-center gap-2 text-muted">
                    <GraduationCap className="h-4 w-4" aria-hidden /> Education
                  </p>
                  <p className="mt-2 font-medium">{education.institution}</p>
                  <p className="text-[0.95rem] text-muted">B.Tech CSE · {education.period} · {education.score}</p>
                </div>
                <div className="rounded-2xl border border-line bg-surface p-5">
                  <p className="mono-label flex items-center gap-2 text-muted">
                    <MapPin className="h-4 w-4" aria-hidden /> Based in
                  </p>
                  <p className="mt-2 font-medium">{personal.location}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
