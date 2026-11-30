import { useState } from "react";
import { Check, Copy, Github, Linkedin } from "lucide-react";
import { resumeData } from "@/data/resume";
import { Magnetic, Reveal } from "./fx";

export default function Contact() {
  const { personal } = resumeData;
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = personal.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      <section id="contact" className="band-dark relative overflow-hidden py-24 text-[var(--hero-fg)] md:py-32">
        <div className="halftone pointer-events-none absolute inset-0 opacity-25" aria-hidden />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--a1)]/30 blur-[120px]" aria-hidden />
        <Reveal className="wrap relative text-center">
          <h2 className="mx-auto max-w-[14ch] font-display text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            Let's build something together.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-[var(--hero-fg)]/80">
            AI agents, RAG, LLMs, voice AI or machine learning. I'm always happy to chat.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <a href={`mailto:${personal.email}`} className="mono-label inline-flex rounded-full bg-[var(--a1)] px-7 py-3.5 text-white transition-transform hover:scale-[1.03] hover:brightness-110">
                Email me
              </a>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={copy}
                aria-live="polite"
                className="mono-label inline-flex items-center gap-2 rounded-full border border-[var(--hero-fg)]/20 bg-[var(--hero-fg)]/5 px-6 py-3.5 text-[var(--hero-fg)] transition-colors hover:bg-[var(--hero-fg)]/10"
              >
                {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                {copied ? "Copied" : personal.email}
              </button>
            </Magnetic>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {[
              { href: personal.social.github, label: "GitHub", Icon: Github },
              { href: personal.social.linkedin, label: "LinkedIn", Icon: Linkedin },
            ].map(({ href, label, Icon }) => (
              <Magnetic key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="mono-label inline-flex items-center gap-2 rounded-full border border-[var(--hero-fg)]/20 bg-[var(--hero-fg)]/5 px-6 py-3.5 text-[var(--hero-fg)] transition-colors hover:bg-[var(--hero-fg)]/10"
                >
                  <Icon className="h-4 w-4" aria-hidden /> {label}
                </a>
              </Magnetic>
            ))}
          </div>
        </Reveal>
      </section>

      <footer className="band-dark relative overflow-hidden border-t border-transparent pt-16 dark:border-[var(--hero-fg)]/[0.06]">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <p className="mono-label text-[var(--hero-fg)]/55">© {new Date().getFullYear()} {personal.name} · {personal.location}</p>
          <div className="flex items-center gap-3">
            {[
              { href: personal.social.linkedin, label: "LinkedIn", Icon: Linkedin },
              { href: personal.social.github, label: "GitHub", Icon: Github },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hero-fg)]/15 text-[var(--hero-fg)] transition-colors hover:bg-[var(--hero-fg)]/10">
                <Icon className="h-[1.05rem] w-[1.05rem]" />
              </a>
            ))}
            <a href="#top" className="mono-label ml-2 text-[var(--hero-fg)]/70 hover:text-[var(--hero-fg)]">Back to top ↑</a>
          </div>
        </div>
        <p
          aria-hidden
          className="mt-12 select-none whitespace-nowrap bg-gradient-to-b from-[var(--hero-fg)] via-[var(--hero-fg)]/60 to-[var(--hero-fg)]/0 bg-clip-text px-[2vw] pb-[5vw] text-center font-display text-[16vw] font-semibold leading-[1.05] tracking-[-0.055em] text-transparent"
        >
          Sparsh Gupta
        </p>
      </footer>
    </>
  );
}
