import { ArrowUpRight, Lock } from "lucide-react";
import { resumeData } from "@/data/resume";
import { Reveal, TiltCard } from "./fx";
import SectionHead from "./SectionHead";

/** Tactile cover art per project, built from CSS (no stock images). */
function Cover({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="relative h-full bg-gradient-to-br from-[var(--a1)] to-[var(--a1-soft)]">
        <div className="clay absolute left-1/2 top-1/2 flex h-16 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-[3px] rounded-xl">
          {[30, 55, 80, 50, 95, 65, 40, 75, 55, 35, 60].map((h, k) => (
            <span key={k} className="clay-bar eq-bar w-1.5 rounded-sm" style={{ height: `${h * 0.7}%`, animationDelay: `${k * 0.08}s` }} />
          ))}
        </div>
      </div>
    );
  if (i === 1)
    return (
      <div className="band-dark relative h-full">
        <div className="halftone absolute inset-0 opacity-70" />
        {[0, 1, 2].map((k) => (
          <div
            key={k}
            className="absolute left-1/2 top-1/2 h-24 w-[4.5rem] rounded-md border border-white/20 bg-[var(--hero-fg)] shadow-2xl"
            style={{ transform: `translate(calc(-50% + ${(k - 1) * 34}px), calc(-50% + ${Math.abs(k - 1) * 10}px)) rotate(${(k - 1) * 9}deg)` }}
          >
            <div className="m-2.5 space-y-1">
              {[80, 60, 90, 45, 70].map((w, n) => <div key={n} className="h-1 rounded bg-[var(--hero)]/20" style={{ width: `${w}%` }} />)}
            </div>
          </div>
        ))}
      </div>
    );
  if (i === 2)
    return (
      <div className="relative h-full bg-gradient-to-br from-[#e9e3d6] to-[#cfc6b2]">
        <div className="absolute inset-0 grid grid-cols-8 place-items-center gap-1.5 p-5">
          {Array.from({ length: 32 }).map((_, k) => (
            <span key={k} className="eq-bar h-2 w-2 rounded-full bg-[var(--a1)]" style={{ opacity: 0.25 + ((k * 37) % 70) / 100, animationDelay: `${(k % 8) * 0.1}s` }} />
          ))}
        </div>
      </div>
    );
  return (
    <div className="band-dark relative h-full">
      <div className="halftone absolute inset-0 opacity-60" />
      <div className="metal absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-[spin_24s_linear_infinite] rounded-full" />
      <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-[var(--a2)]/40 blur-2xl" />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="wrap py-24 md:py-32">
      <SectionHead label="My projects" title="Things I've built." />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {resumeData.projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.07} className="h-full">
            <TiltCard className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="h-32 overflow-hidden" aria-hidden>
                <Cover i={i} />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 line-clamp-4 flex-1 text-[0.9rem] leading-relaxed text-muted">{p.description}</p>
                <p className="mono-label mt-4 text-[0.68rem] leading-relaxed text-fg/60">{p.stack.join(" / ")}</p>
                <div className="mt-4 flex flex-col gap-1.5 border-t border-line pt-4 text-[0.88rem]">
                  {p.links.length > 0 ? (
                    p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 font-medium text-[var(--a1)] dark:text-[var(--a1-soft)]">
                        {l.label}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                      </a>
                    ))
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-muted">
                      <Lock className="h-3.5 w-3.5" aria-hidden /> Client work, code is private
                    </span>
                  )}
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
