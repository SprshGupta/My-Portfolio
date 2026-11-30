import { Reveal } from "./fx";

export default function SectionHead({ label, title, light }: { label: string; title: string; light?: boolean }) {
  return (
    <Reveal>
      <h2 className={`max-w-[18ch] font-display text-[clamp(2.4rem,5.5vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.045em] ${light ? "text-[var(--hero-fg)]" : ""}`}>
        {title}
      </h2>
    </Reveal>
  );
}
