import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Github, GraduationCap, Linkedin, Mail, MapPin, RotateCw, Sparkles } from "lucide-react";
import { resumeData } from "@/data/resume";
import { Reveal } from "./fx";
import SectionHead from "./SectionHead";
import NeuralNet from "./NeuralNet";

/** Flip card: the front shows /me.jpg (or the SG monogram); click or tap to see a short intro on the back. */
function Portrait() {
  const [hasPhoto, setHasPhoto] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  const { personal } = resumeData;
  const links = [
    { href: personal.resumeUrl, label: "Resume", Icon: Download, download: true },
    { href: `mailto:${personal.email}`, label: "Email", Icon: Mail },
    { href: personal.social.github, label: "GitHub", Icon: Github },
    { href: personal.social.linkedin, label: "LinkedIn", Icon: Linkedin },
  ];
  const face = "band-ink absolute inset-0 overflow-hidden rounded-[1.75rem] border border-line [backface-visibility:hidden]";

  return (
    <div className="relative h-full min-h-[37rem] w-full [perspective:1600px] sm:aspect-[4/5] sm:min-h-0">
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Front */}
        <button
          type="button"
          onClick={() => setFlipped(true)}
          aria-label="Flip the card to read a short intro"
          aria-hidden={flipped}
          tabIndex={flipped ? -1 : 0}
          className={`${face} group cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--a1)]`}
        >
          {hasPhoto ? (
            <img src="/me.jpg" alt="" className="h-full w-full object-cover" onError={() => setHasPhoto(false)} />
          ) : (
            <>
              <div className="halftone absolute inset-0 opacity-70" />
              <div className="absolute -bottom-16 -left-10 h-64 w-64 rounded-full bg-[var(--a1)]/50 blur-3xl" />
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[var(--a2)]/35 blur-3xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-[7rem] font-semibold leading-none tracking-[-0.06em] text-white transition-transform duration-500 group-hover:scale-105">SG</span>
              </div>
            </>
          )}
          <span className="absolute bottom-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-black/30 px-4 py-2 text-sm text-white/85 backdrop-blur transition-colors group-hover:bg-black/50">
            <RotateCw className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-180" aria-hidden /> Tap to flip
          </span>
        </button>

        {/* Back */}
        <div
          className={`${face} flex cursor-pointer flex-col p-6 [transform:rotateY(180deg)] sm:p-8`}
          aria-hidden={!flipped}
          onClick={() => setFlipped(false)}
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[var(--a1)]/35 blur-3xl" aria-hidden />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.03em] text-white">{personal.name}</p>
              <p className="mt-1 text-[0.95rem] text-white/65">Data Scientist at Whilter.AI, {personal.location}</p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFlipped(false);
              }}
              tabIndex={flipped ? 0 : -1}
              aria-label="Flip the card back"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10"
            >
              <RotateCw className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <div className="relative -mx-2 flex flex-1 items-center justify-center py-4">
            {flipped && <NeuralNet className="h-full min-h-[15rem] w-full" />}
          </div>

          <div className="relative flex flex-wrap gap-2">
            {links.map(({ href, label, Icon, download }) => (
              <a
                key={label}
                href={href}
                download={download || undefined}
                target={download || href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                tabIndex={flipped ? 0 : -1}
                onClick={(e) => e.stopPropagation()}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white transition-colors ${download ? "bg-[var(--a1)] hover:brightness-110" : "bg-white/10 hover:bg-white/20"}`}
              >
                <Icon className="h-4 w-4" aria-hidden /> {label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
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
