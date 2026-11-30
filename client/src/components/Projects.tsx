import { ArrowUpRight, Lock } from "lucide-react";
import { resumeData } from "@/data/resume";
import { Reveal, TiltCard } from "./fx";
import SectionHead from "./SectionHead";

export default function Projects() {
  return (
    <section id="projects" className="wrap py-24 md:py-32">
      <SectionHead label="My projects" title="Things I've built." />
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {resumeData.projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.07} className={`h-full ${i === 0 ? "md:col-span-2 lg:col-span-3" : ""}`}>
            <TiltCard className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-7 md:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[var(--a1)]/0 blur-3xl transition-colors duration-500 group-hover:bg-[var(--a1)]/20"
              />
              <h3 className={`font-display font-semibold leading-snug tracking-[-0.025em] ${i === 0 ? "text-[clamp(1.6rem,3vw,2.2rem)]" : "text-[1.45rem]"}`}>{p.title}</h3>
              <p className={`mt-3 flex-1 leading-relaxed text-muted ${i === 0 ? "max-w-3xl text-lg" : ""}`}>{p.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line px-3 py-1 text-[0.82rem] text-fg/75">{s}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-[0.92rem]">
                {p.links.length > 0 ? (
                  p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-[var(--a1)] dark:text-[var(--a1-soft)]">
                      {l.label}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </a>
                  ))
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <Lock className="h-3.5 w-3.5" aria-hidden /> Client work, code is private
                  </span>
                )}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
