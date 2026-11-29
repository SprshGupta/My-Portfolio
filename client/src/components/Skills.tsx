import { resumeData } from "@/data/resume";
import { Reveal } from "./fx";
import SectionHead from "./SectionHead";

export default function Skills() {
  return (
    <section id="skills" className="wrap pb-24 md:pb-32">
      <SectionHead label="My toolbox" title="What I work with." />
      <dl className="mt-12 divide-y divide-line border-y border-line">
        {resumeData.skills.map((s, i) => (
          <Reveal key={s.category} delay={i * 0.03} y={12}>
            <div className="group grid gap-3 py-5 transition-colors md:grid-cols-[18rem_1fr] md:gap-8">
              <dt className="font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-[var(--a1)] dark:group-hover:text-[var(--a1-soft)]">{s.category}</dt>
              <dd className="flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <span key={it} className="rounded-full border border-line px-3 py-1 text-[0.92rem] text-fg/80 transition-colors hover:border-fg/40 hover:text-fg">
                    {it}
                  </span>
                ))}
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
