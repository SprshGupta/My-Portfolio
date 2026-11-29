import { useState } from "react";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Pipeline from "@/components/Pipeline";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

// Play the intro once per visit, and never for people who prefer reduced motion.
const shouldIntro = () => {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (sessionStorage.getItem("intro-seen")) return false;
    sessionStorage.setItem("intro-seen", "1");
  } catch {}
  return true;
};

export default function Home() {
  const [intro] = useState(shouldIntro);
  const [ready, setReady] = useState(!intro);

  return (
    <div className="relative min-h-screen bg-bg text-fg">
      <a
        href="#pipeline"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-bg focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      {intro && <Preloader onDone={() => setReady(true)} />}
      <div className="grain" aria-hidden />
      <Cursor />
      <ScrollProgress />
      {ready && (
        <>
          <Navbar />
          <main className="relative">
            <Hero />
            <About />
            <Marquee />
            <Pipeline />
            <Experience />
            <Projects />
            <Skills />
          </main>
          <Contact />
        </>
      )}
    </div>
  );
}
