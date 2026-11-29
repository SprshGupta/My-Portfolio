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
      <section id="contact" className="relative overflow-hidden bg-[var(--a1)] py-24 text-white md:py-32">
        <div className="halftone pointer-events-none absolute inset-0 opacity-50" aria-hidden />
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[var(--a2)]/45 blur-[90px]" aria-hidden />
        <div className="pointer-events-none absolute -bottom-32 left-10 h-96 w-96 rounded-full bg-[var(--hero)]/40 blur-[90px]" aria-hidden />
        <Reveal className="wrap relative text-center">
          <p className="mono-label text-white/70">Say hello</p>
          <h2 className="mx-auto mt-5 max-w-[14ch] font-display text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            Let's build something together.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
            AI agents, RAG, LLMs, voice AI or machine learning. I'm always happy to chat.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <a href={`mailto:${personal.email}`} className="mono-label inline-flex rounded-full bg-white px-6 py-3.5 text-[var(--hero)] transition-transform hover:scale-[1.03]">
                Email me
              </a>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={copy}
                aria-live="polite"
                className="mono-label inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-white transition-colors hover:bg-white/10"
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
                  className="mono-label inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-white transition-colors hover:bg-white/10"
                >
                  <Icon className="h-4 w-4" aria-hidden /> {label}
                </a>
              </Magnetic>
            ))}
          </div>
        </Reveal>
      </section>

      <footer className="band-dark relative overflow-hidden border-t border-transparent pt-16 dark:border-white/[0.06]">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <p className="mono-label text-[var(--hero-fg)]/55">© {new Date().getFullYear()} {personal.name} · {personal.location}</p>
          <div className="flex items-center gap-3">
            {[
              { href: personal.social.linkedin, label: "LinkedIn", Icon: Linkedin },
              { href: personal.social.github, label: "GitHub", Icon: Github },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[var(--hero-fg)] transition-colors hover:bg-white/10">
                <Icon className="h-[1.05rem] w-[1.05rem]" />
              </a>
            ))}
            <a href="#top" className="mono-label ml-2 text-[var(--hero-fg)]/70 hover:text-white">Back to top ↑</a>
          </div>
        </div>
        <p
          aria-hidden
          className="mt-10 select-none whitespace-nowrap text-center font-display text-[17.5vw] font-semibold leading-[0.9] pb-[1vw] tracking-[-0.06em] text-[var(--hero-fg)]"
        >
          Sparsh Gupta
        </p>
      </footer>
    </>
  );
}
