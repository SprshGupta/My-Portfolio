import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Github, Linkedin } from "lucide-react";
import { resumeData } from "@/data/resume";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";

const links = [
  { name: "About", id: "about" },
  { name: "Work", id: "work" },
  { name: "Projects", id: "projects" },
  { name: "Skills", id: "skills" },
];

export default function Navbar() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={reduce ? false : { y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "border-b border-[var(--hero-fg)]/10 bg-[var(--hero)]/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="wrap flex h-[4.5rem] items-center justify-between text-[var(--hero-fg)]">
        <a href="#top" className="group flex items-center gap-2.5 whitespace-nowrap font-display text-[1.3rem] font-bold tracking-[-0.03em] sm:text-[1.45rem]" aria-label="Sparsh Gupta, back to top">
          <Logo className="h-8 w-8 transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105" />
          Sparsh Gupta
        </a>
        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="mono-label text-[var(--hero-fg)]/80 transition-colors hover:text-[var(--hero-fg)]">
                {l.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {[
            { href: resumeData.personal.social.github, label: "GitHub", Icon: Github },
            { href: resumeData.personal.social.linkedin, label: "LinkedIn", Icon: Linkedin },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--hero-fg)]/15 text-[var(--hero-fg)] transition-colors hover:bg-[var(--hero-fg)]/10 sm:flex"
            >
              <Icon className="h-[1.05rem] w-[1.05rem]" />
            </a>
          ))}
          <a
            href={resumeData.personal.resumeUrl}
            download
            aria-label="Download resume (PDF)"
            title="Download resume (PDF)"
            className="mono-label hidden h-10 items-center gap-2 rounded-full border border-[var(--hero-fg)]/15 px-4 text-[var(--hero-fg)] transition-colors hover:bg-[var(--hero-fg)]/10 sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden />
            Resume
          </a>
          <a
            href="#contact"
            className="mono-label rounded-full bg-[var(--hero-fg)] px-4 py-2.5 text-[var(--hero)] transition-transform hover:scale-[1.03] active:scale-95"
          >
            Contact
          </a>
          <div className="text-[var(--hero-fg)] [&_button]:text-[var(--hero-fg)]/80 [&_button:hover]:bg-[var(--hero-fg)]/10 [&_button:hover]:text-[var(--hero-fg)]">
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
