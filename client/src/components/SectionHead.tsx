import { Reveal, Scramble } from "./fx";

export default function SectionHead({ label, title, light }: { label: string; title: string; light?: boolean }) {
  return (
    <Reveal>
      <p className={`mono-label ${light ? "text-[var(--hero-fg)]/60" : "text-muted"}`}>
        <Scramble text={label} />
      </p>
      <h2 className={`mt-4 max-w-[18ch] font-display text-[clamp(2.4rem,5.5vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.045em] ${light ? "text-white" : ""}`}>
        {title}
      </h2>
    </Reveal>
  );
}
