export default function NexaMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="nexaCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="45%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nexaRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4C1D95" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
      </defs>
      <g>
        <ellipse cx="32" cy="32" rx="27" ry="11" stroke="url(#nexaRing)" strokeWidth="1.6" opacity="0.85" />
        <ellipse cx="32" cy="32" rx="27" ry="11" stroke="url(#nexaRing)" strokeWidth="1.6" opacity="0.85" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="27" ry="11" stroke="url(#nexaRing)" strokeWidth="1.6" opacity="0.85" transform="rotate(120 32 32)" />
      </g>
      <circle cx="32" cy="32" r="10" fill="url(#nexaCore)" />
      <circle cx="32" cy="32" r="3.4" fill="#F5F3FF" />
      <circle cx="55.5" cy="26" r="2.1" fill="#C084FC" />
      <circle cx="10" cy="40" r="1.8" fill="#A855F7" />
      <circle cx="40.5" cy="9.5" r="1.6" fill="#F5F3FF" />
    </svg>
  );
}

export function NexaLockup({ size = 30, tone = "light" }: { size?: number; tone?: "light" | "dim" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <NexaMark size={size} />
      <span
        style={{
          fontSize: size * 0.62,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: tone === "light" ? "#F5F3FF" : "#A79BC9",
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        NEXA<span style={{ color: "#A855F7" }}>·</span>WEB
      </span>
    </div>
  );
}
