const TICKS = Array.from({ length: 17 }, (_, i) => 20 + i * 10);

export function SetSquare({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 130 210" className={className}>
      <path
        d="M10 10 L10 200 L120 200 Z M30 82 L30 182 L88 182 Z"
        fillRule="evenodd"
        fill="var(--redline)"
        fillOpacity="0.4"
        stroke="var(--redline)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {TICKS.map((y, i) => (
        <line
          key={y}
          x1="10"
          y1={y}
          x2={i % 5 === 0 ? 22 : 16}
          y2={y}
          stroke="var(--paper)"
          strokeOpacity="0.8"
        />
      ))}
      <path d="M10 186 L24 186 L24 200" fill="none" stroke="var(--paper)" strokeOpacity="0.8" />
      <text x="100" y="194" fontSize="10" fill="var(--paper)" className="font-mono">
        {"60°"}
      </text>
    </svg>
  );
}
