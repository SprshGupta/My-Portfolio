import { useEffect, useState } from "react";
import { AnimatePresence, motion, animate } from "framer-motion";
import Logo from "./Logo";

/** Short intro: a 0 → 100 counter with a live waveform, then the curtain lifts. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const c = animate(0, 100, {
      duration: 1.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => window.setTimeout(() => setVisible(false), 250),
    });
    return () => c.stop();
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="preloader"
          className="band-dark fixed inset-0 z-[100] flex flex-col items-center justify-center"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="mb-6">
            <Logo className="h-16 w-16" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl"
          >
            Sparsh Gupta
          </motion.p>
          <p className="tabular mt-6 font-display text-sm font-semibold text-[var(--hero-fg)]/60">Loading… {count}%</p>
          <div className="mt-3 h-[3px] w-48 overflow-hidden rounded-full bg-[var(--hero-fg)]/15">
            <div className="h-full rounded-full bg-[var(--hero-fg)]" style={{ width: `${count}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
