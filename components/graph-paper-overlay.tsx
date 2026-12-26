"use client";

import { useEffect, useRef, useState } from "react";

const GRID = 24;
const CIRCLE_LIFETIME_MS = 2400;

type DrawnCircle = { id: number; x: number; y: number; r: number };

export function GraphPaperOverlay() {
  const [circles, setCircles] = useState<DrawnCircle[]>([]);
  const readoutRef = useRef<HTMLSpanElement>(null);
  const nextId = useRef(0);

  useEffect(() => {
    let frame = 0;
    let pointer = { x: 0, y: 0 };
    const timers = new Set<number>();

    const paintReadout = () => {
      frame = 0;
      if (!readoutRef.current) return;
      const x = (pointer.x / GRID).toFixed(1);
      const y = (pointer.y / GRID).toFixed(1);
      readoutRef.current.textContent = `(${x}, ${y})`;
    };

    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(paintReadout);
    };

    const onDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, select, [data-no-compass]")) return;

      const id = nextId.current++;
      const r = GRID * (2 + Math.floor(Math.random() * 4));
      setCircles((current) => [...current.slice(-6), { id, x: event.clientX, y: event.clientY, r }]);

      const timer = window.setTimeout(() => {
        setCircles((current) => current.filter((circle) => circle.id !== id));
        timers.delete(timer);
      }, CIRCLE_LIFETIME_MS);
      timers.add(timer);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      cancelAnimationFrame(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <>
      <svg aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 h-full w-full">
        {circles.map((circle) => (
          <g key={circle.id} className="fade-away">
            <circle
              cx={circle.x}
              cy={circle.y}
              r={circle.r}
              pathLength={1}
              fill="none"
              stroke="var(--redline)"
              strokeWidth="2"
              className="click-circle"
            />
            <line
              x1={circle.x}
              y1={circle.y}
              x2={circle.x + circle.r}
              y2={circle.y}
              stroke="var(--grid)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle cx={circle.x} cy={circle.y} r="3" fill="var(--ink)" />
            <text
              x={circle.x + circle.r / 2}
              y={circle.y - 8}
              textAnchor="middle"
              className="font-mono"
              fontSize="12"
              fill="var(--grid)"
            >
              {`r = ${circle.r / GRID}`}
            </text>
          </g>
        ))}
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-4 bottom-4 z-30 hidden rounded-md border border-border bg-paper/90 px-3 py-1.5 font-mono text-xs text-muted-foreground shadow-sm backdrop-blur md:block"
      >
        {"(x, y) = "}
        <span ref={readoutRef} className="text-ink">
          {"(0.0, 0.0)"}
        </span>
      </div>
    </>
  );
}
