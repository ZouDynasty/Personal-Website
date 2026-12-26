const PIVOT = { x: 120, y: 120 };
const RADIUS = 46;
const HINGE = { x: 142, y: 22 };
const PENCIL_TIP = { x: PIVOT.x + RADIUS, y: PIVOT.y };

const toward = (from: { x: number; y: number }, to: { x: number; y: number }, t: number) => ({
  x: from.x + (to.x - from.x) * t,
  y: from.y + (to.y - from.y) * t,
});

export function Compass({ className = "" }: { className?: string }) {
  const leadStart = toward(PENCIL_TIP, HINGE, 0.14);

  return (
    <svg aria-hidden="true" viewBox="0 0 240 240" className={className}>
      <circle
        cx={PIVOT.x}
        cy={PIVOT.y}
        r={RADIUS}
        fill="none"
        stroke="var(--paper)"
        strokeOpacity="0.15"
        strokeDasharray="3 5"
      />
      <circle
        cx={PIVOT.x}
        cy={PIVOT.y}
        r={RADIUS}
        pathLength={1}
        fill="none"
        stroke="var(--pencil)"
        strokeWidth="2"
        strokeLinecap="round"
        className="compass-trace"
      />

      <g className="compass-arm">
        <line
          x1={HINGE.x}
          y1={HINGE.y}
          x2={PIVOT.x}
          y2={PIVOT.y}
          stroke="var(--paper)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <line
          x1={HINGE.x}
          y1={HINGE.y}
          x2={leadStart.x}
          y2={leadStart.y}
          stroke="var(--paper)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <line
          x1={leadStart.x}
          y1={leadStart.y}
          x2={PENCIL_TIP.x}
          y2={PENCIL_TIP.y}
          stroke="var(--pencil)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <line
          x1={HINGE.x}
          y1={HINGE.y}
          x2={HINGE.x + 3}
          y2={HINGE.y - 16}
          stroke="var(--paper)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx={HINGE.x} cy={HINGE.y} r="8" fill="var(--redline)" stroke="var(--paper)" strokeWidth="2" />
      </g>

      <circle cx={PIVOT.x} cy={PIVOT.y} r="3.5" fill="var(--redline)" />
    </svg>
  );
}
