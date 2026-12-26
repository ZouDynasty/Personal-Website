"use client";

import { useEffect, useRef } from "react";

const CX = 110;
const CY = 110;
const R = 100;

const polar = (radius: number, degrees: number) => {
  const theta = (degrees * Math.PI) / 180;
  return { x: CX + radius * Math.cos(theta), y: CY - radius * Math.sin(theta) };
};

const TICKS = Array.from({ length: 37 }, (_, i) => i * 5);

export function Protractor() {
  const svgRef = useRef<SVGSVGElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    let pointer = { x: 0, y: 0 };

    const paint = () => {
      frame = 0;
      const svg = svgRef.current;
      if (!svg || !needleRef.current || !readoutRef.current) return;
      const rect = svg.getBoundingClientRect();
      const originX = rect.left + (CX / 220) * rect.width;
      const originY = rect.top + (CY / 120) * rect.height;
      let degrees = (Math.atan2(originY - pointer.y, pointer.x - originX) * 180) / Math.PI;
      if (degrees < 0) degrees = degrees < -90 ? 180 : 0;
      needleRef.current.setAttribute("transform", `rotate(${-degrees} ${CX} ${CY})`);
      readoutRef.current.textContent = `${Math.round(degrees)}°`;
    };

    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(paint);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="flex w-full flex-col items-center gap-2">
      <svg ref={svgRef} viewBox="0 0 220 120" className="w-full overflow-visible">
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY} Z`}
          fill="var(--grid)"
          fillOpacity="0.45"
          stroke="var(--paper)"
          strokeOpacity="0.8"
          strokeWidth="1.5"
        />
        <path
          d={`M ${CX - 38} ${CY} A 38 38 0 0 1 ${CX + 38} ${CY}`}
          fill="none"
          stroke="var(--paper)"
          strokeOpacity="0.5"
        />
        {TICKS.map((deg) => {
          const length = deg % 30 === 0 ? 14 : deg % 10 === 0 ? 9 : 5;
          const outer = polar(R, deg);
          const inner = polar(R - length, deg);
          return (
            <line
              key={deg}
              x1={outer.x}
              y1={outer.y}
              x2={inner.x}
              y2={inner.y}
              stroke="var(--paper)"
              strokeOpacity="0.85"
            />
          );
        })}
        {TICKS.filter((deg) => deg % 30 === 0).map((deg) => {
          const label = polar(R - 24, deg);
          return (
            <text
              key={deg}
              x={label.x}
              y={label.y + 3}
              textAnchor="middle"
              fontSize="9"
              fill="var(--paper)"
              className="font-mono"
            >
              {deg}
            </text>
          );
        })}
        <g ref={needleRef} transform={`rotate(-60 ${CX} ${CY})`}>
          <line x1={CX} y1={CY} x2={CX + R - 4} y2={CY} stroke="var(--pencil)" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <circle cx={CX} cy={CY} r="4" fill="var(--pencil)" />
      </svg>
      <p className="font-mono text-sm text-muted-foreground">
        {"θ = "}
        <span ref={readoutRef} className="text-pencil">
          {"60°"}
        </span>
      </p>
    </div>
  );
}
