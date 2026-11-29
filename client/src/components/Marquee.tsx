const items = [
  "PyTorch", "Hugging Face", "LangGraph", "LangChain", "vLLM", "Pinecone", "FAISS", "scikit-learn",
  "XGBoost", "PySpark", "MLflow", "FastAPI", "Docker", "AWS", "Azure AI Foundry", "ONNX Runtime", "LiveKit", "Whisper",
];

/** Grey "built with" strip, like a logo row. Hover pauses it. */
export default function Marquee() {
  const row = [...items, ...items];
  return (
    <section className="py-10" aria-label="Tools I ship with">
      <p className="mono-label wrap text-center text-muted">Shipping with</p>
      <div className="marquee relative mt-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-bg to-transparent" />
        <ul className="marquee-track flex w-max items-center gap-14">
          {row.map((t, i) => (
            <li key={i} aria-hidden={i >= items.length} className="whitespace-nowrap font-display text-2xl font-semibold tracking-tight text-fg/35 transition-colors hover:text-fg">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
