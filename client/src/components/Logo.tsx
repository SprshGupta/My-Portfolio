/** Brand mark: "sg" monogram with a small AI spark, on a dark rounded tile (dark in both themes). */
export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <radialGradient id="logo-glow" cx="0.1" cy="1" r="0.95">
          <stop offset="0" stopColor="var(--a1)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--a1)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#131313" />
      <rect width="64" height="64" rx="16" fill="url(#logo-glow)" />
      <rect width="63" height="63" x="0.5" y="0.5" rx="15.5" fill="none" stroke="rgba(255,255,255,0.12)" />
      <text
        x="29"
        y="42"
        textAnchor="middle"
        fontFamily="Bricolage Grotesque, Instrument Sans, sans-serif"
        fontWeight="700"
        fontSize="31"
        letterSpacing="-1.6"
        fill="#f2efe8"
      >
        sg
      </text>
      {/* AI spark */}
      <path d="M50 9 C50.9 14.2 52.1 15.4 57.3 16.3 C52.1 17.2 50.9 18.4 50 23.6 C49.1 18.4 47.9 17.2 42.7 16.3 C47.9 15.4 49.1 14.2 50 9 Z" fill="var(--a2)" />
    </svg>
  );
}
