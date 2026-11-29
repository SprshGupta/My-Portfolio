import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Reveal } from "./fx";
import VoiceWaves from "./VoiceWaves";

const STAGES = [
  { name: "AI agents", note: "LLM agents that plan, call tools and APIs, and hand off between steps, built with LangGraph and function calling." },
  { name: "RAG & documents", note: "Multimodal RAG with Vision-Language Models and hybrid BM25 + vector search over complex documents." },
  { name: "Fine-tuning LLMs", note: "Adapting small language models to a domain with LoRA, QLoRA and PEFT, plus knowledge distillation from larger models." },
  { name: "Serving at scale", note: "High-throughput inference with vLLM, including a 70B open-source LLM on NVIDIA H200 GPUs." },
  { name: "Voice AI", note: "Real-time voice agents: streaming speech-to-text, an LLM with tools and natural text-to-speech, in about 600 ms." },
];
const STEP_MS = 3400;

function Visual({ i }: { i: number }) {
  if (i === 0) {
    const steps = ["Understand the request", "Plan: call search_docs()", "Call get_status() API", "Compose the answer"];
    return (
      <div className="space-y-2.5">
        {steps.map((st, k) => (
          <motion.div
            key={st}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: k * 0.35 }}
            className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-mono text-[0.88rem] text-[var(--hero-fg)]/90"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--a1)] text-[0.75rem] text-white">{k + 1}</span>
            {st}
          </motion.div>
        ))}
      </div>
    );
  }
  if (i === 1)
    return (
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="space-y-2">
          {["chunk 12 · 0.91", "chunk 47 · 0.88", "table 3 · 0.84"].map((c, k) => (
            <motion.div key={c} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.2 }} className="rounded-md bg-[var(--hero-fg)] px-3 py-2 font-mono text-[0.75rem] text-[var(--hero)]">
              {c}
            </motion.div>
          ))}
        </div>
        <span className="font-mono text-[var(--hero-fg)]/60">→</span>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="font-display text-lg leading-snug text-white">
          "The warranty covers parts for 24 months, see section 4.2."
        </motion.p>
      </div>
    );
  if (i === 2)
    return (
      <pre className="overflow-hidden rounded-xl border border-white/10 bg-black/30 p-5 font-mono text-[0.85rem] leading-relaxed text-[var(--hero-fg)]/90">
        <span className="text-[var(--a2-soft)]">peft_config</span>
        {` = LoraConfig(
  r=16, lora_alpha=32,
  target_modules=["q_proj", "v_proj"],
  lora_dropout=0.05,
)`}
      </pre>
    );
  if (i === 3)
    return (
      <div>
        <pre className="overflow-hidden rounded-xl border border-white/10 bg-black/30 p-4 font-mono text-[0.82rem] text-[var(--hero-fg)]/90">
          {`$ vllm serve llama-70b \
    --tensor-parallel-size 4`}
        </pre>
        <div className="mt-4 flex h-20 items-end gap-1.5">
          {[30, 45, 40, 60, 72, 68, 85, 92, 88, 100].map((h, k) => (
            <motion.span key={k} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: k * 0.06, duration: 0.5 }} className="flex-1 rounded-t bg-[var(--a1)]" />
          ))}
        </div>
        <p className="mono-label mt-2 text-[var(--hero-fg)]/50">Throughput climbing</p>
      </div>
    );
  return (
    <div>
      <VoiceWaves className="h-24 w-full" />
      <p className="mt-3 font-display text-xl text-white">"Hi, mujhe apna PNR status check karna hai." → answered in ~600 ms</p>
    </div>
  );
}

export default function Pipeline() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused || reduce) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % STAGES.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [active, inView, paused, reduce]);

  return (
    <section id="pipeline" className="wrap py-20 md:py-28">
      <div ref={ref} className="grid gap-10 rounded-[2rem] border border-line bg-surface p-6 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <Reveal>
            <p className="mono-label text-muted">What I work on</p>
          </Reveal>
          <ul className="mt-6 space-y-1">
            {STAGES.map((s, i) => (
              <li key={s.name}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`group block w-full text-left font-display text-[clamp(1.8rem,3.6vw,2.9rem)] font-semibold leading-[1.15] tracking-[-0.035em] transition-colors duration-300 ${
                    active === i ? "text-fg" : "text-fg/25 hover:text-fg/50"
                  }`}
                  aria-pressed={active === i}
                >
                  {s.name}
                </button>
                <AnimatePresence initial={false}>
                  {active === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-md pb-3 pt-1 leading-relaxed text-muted">{s.note}</p>
                      <div className="mb-3 h-[2px] w-full max-w-md overflow-hidden rounded-full bg-line">
                        <motion.div
                          key={`${i}-${paused}`}
                          className="h-full bg-[var(--a1)]"
                          initial={{ width: "0%" }}
                          animate={{ width: paused || reduce ? "100%" : "100%" }}
                          transition={{ duration: paused || reduce ? 0 : STEP_MS / 1000, ease: "linear" }}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
        </div>

        <div className="band-dark relative flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-[1.5rem] p-7 sm:p-9">
          <div className="halftone pointer-events-none absolute inset-0 opacity-70" aria-hidden />
          <div className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[var(--a1)]/40 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-[var(--a2)]/25 blur-3xl" aria-hidden />
          <p className="mono-label relative text-[var(--hero-fg)]/60">
            {String(active + 1).padStart(2, "0")} / {String(STAGES.length).padStart(2, "0")}: {STAGES[active].name}
          </p>
          <div className="relative my-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <Visual i={active} />
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mono-label relative text-[var(--hero-fg)]/60">From prototype to production</p>
        </div>
      </div>
    </section>
  );
}
