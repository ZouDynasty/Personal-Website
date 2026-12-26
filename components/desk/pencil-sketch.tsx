const SINE_PATH = Array.from({ length: 61 }, (_, i) => {
  const x = 10 + i * 3;
  const y = 50 - 18 * Math.sin((i / 60) * Math.PI * 3);
  return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(" ");

export function PencilSketch() {
  return (
    <div aria-hidden="true" className="flex w-full flex-col items-center gap-1">
      <svg viewBox="0 0 200 110" className="w-full overflow-visible">
        <line x1="10" y1="50" x2="192" y2="50" stroke="var(--paper)" strokeOpacity="0.3" />
        <line x1="10" y1="20" x2="10" y2="80" stroke="var(--paper)" strokeOpacity="0.3" />
        <path
          d={SINE_PATH}
          pathLength={1}
          fill="none"
          stroke="var(--pencil)"
          strokeWidth="2"
          strokeLinecap="round"
          className="draw-loop"
        />
        <g className="animate-scribble" style={{ transformBox: "view-box", transformOrigin: "150px 60px" }}>
          <g transform="translate(150 62) rotate(-40)">
            <polygon points="0,0 -20,7 0,14" fill="var(--paper)" />
            <polygon points="-13,4.5 -20,7 -13,9.5" fill="var(--ink)" stroke="var(--paper)" strokeWidth="0.5" />
            <rect x="0" y="0" width="110" height="14" fill="var(--pencil)" />
            <line x1="0" y1="4.7" x2="110" y2="4.7" stroke="var(--ink)" strokeOpacity="0.25" />
            <line x1="0" y1="9.3" x2="110" y2="9.3" stroke="var(--ink)" strokeOpacity="0.25" />
            <rect x="110" y="-0.5" width="12" height="15" fill="var(--paper)" fillOpacity="0.75" />
            <rect x="122" y="0" width="14" height="14" rx="3" fill="var(--redline)" />
          </g>
        </g>
      </svg>
      <p className="font-mono text-sm text-muted-foreground">{"y = sin(x)"}</p>
    </div>
  );
}
