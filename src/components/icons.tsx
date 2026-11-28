type P = { className?: string };

export function Arrow({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <path d="M4 42 18 6h6l14 36h-7.5l-3-8.5H14.4L11.5 42Zm12.6-15h8.8L21 14.2Z" fill="#fff" />
      <path d="M36 6h7v36h-7z" fill="url(#logo-g)" />
    </svg>
  );
}

export function Laurel({ className, flip }: P & { flip?: boolean }) {
  return (
    <svg viewBox="0 0 40 90" className={className} style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden="true">
      <defs>
        <linearGradient id="laurel-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6d8bff" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <path d="M30 86C14 74 8 52 14 30 17 19 22 10 28 4" fill="none" stroke="url(#laurel-g)" strokeWidth="2.2" strokeLinecap="round" />
      {[10, 22, 34, 46, 58, 70].map((y, i) => (
        <g key={y} fill="url(#laurel-g)">
          <ellipse cx={14 + i * 0.6} cy={y + 2} rx="3.4" ry="8" transform={`rotate(-38 ${14 + i * 0.6} ${y + 2})`} />
          <ellipse cx={22 + (i > 2 ? -2 : 2)} cy={y + 8} rx="3" ry="7" transform={`rotate(48 ${22 + (i > 2 ? -2 : 2)} ${y + 8})`} />
        </g>
      ))}
    </svg>
  );
}
