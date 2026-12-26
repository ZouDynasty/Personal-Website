"use client";

import { motion } from "motion/react";
import type { PlotKind } from "@/lib/site";

const W = 200;
const H = 100;

const sample = (fn: (t: number) => number, steps = 60) =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const x = 12 + t * (W - 24);
    const y = fn(t);
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

const CURVES: Partial<Record<PlotKind, string>> = {
  sine: sample((t) => 50 - 30 * Math.sin(t * Math.PI * 4)),
  decay: sample((t) => 84 - 66 * Math.exp(-t * 5) + 4 * Math.sin(t * 40) * (1 - t)),
  parabola: sample((t) => 84 - 70 * t ** 2.4),
  step: (() => {
    const levels = [84, 84, 66, 66, 52, 40, 40, 28, 18, 18];
    const width = (W - 24) / levels.length;
    return levels
      .map((y, i) => `${i === 0 ? "M" : "L"}${12 + i * width} ${y} L${12 + (i + 1) * width} ${y}`)
      .join(" ");
  })(),
};

type Node = { x: number; y: number };

const TREE_NODES: Node[] = [
  { x: 100, y: 16 },
  { x: 58, y: 48 },
  { x: 142, y: 48 },
  { x: 34, y: 82 },
  { x: 80, y: 82 },
  { x: 124, y: 82 },
  { x: 166, y: 82 },
];
const TREE_EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 5],
  [2, 6],
];

const GRAPH_NODES: Node[] = [
  { x: 20, y: 70 },
  { x: 60, y: 24 },
  { x: 80, y: 78 },
  { x: 120, y: 40 },
  { x: 150, y: 84 },
  { x: 182, y: 28 },
];
const GRAPH_EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [3, 5],
  [4, 5],
  [1, 2],
];
const GRAPH_PATH = new Set(["0-2", "2-3", "3-5"]);

function NodePlot({ nodes, edges, highlight }: { nodes: Node[]; edges: Array<[number, number]>; highlight?: Set<string> }) {
  return (
    <>
      {edges.map(([a, b], i) => {
        const hot = highlight?.has(`${a}-${b}`);
        return (
          <motion.line
            key={`${a}-${b}`}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke={hot ? "var(--redline)" : "var(--ink)"}
            strokeOpacity={hot ? 1 : 0.45}
            strokeWidth={hot ? 2.5 : 1.5}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
          />
        );
      })}
      {nodes.map((node, i) => (
        <motion.circle
          key={`${node.x}-${node.y}`}
          cx={node.x}
          cy={node.y}
          r="6"
          fill="var(--paper)"
          stroke="var(--grid)"
          strokeWidth="2"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 + i * 0.06 }}
          style={{ originX: `${node.x}px`, originY: `${node.y}px` }}
        />
      ))}
    </>
  );
}

export function ProjectPlot({ kind }: { kind: PlotKind }) {
  const curve = CURVES[kind];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="h-full w-full overflow-visible">
      <line x1="12" y1={H - 8} x2={W - 6} y2={H - 8} stroke="var(--ink)" strokeOpacity="0.5" />
      <line x1="12" y1="6" x2="12" y2={H - 8} stroke="var(--ink)" strokeOpacity="0.5" />
      {curve && (
        <motion.path
          d={curve}
          fill="none"
          stroke="var(--grid)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      )}
      {kind === "tree" && <NodePlot nodes={TREE_NODES} edges={TREE_EDGES} />}
      {kind === "graph" && <NodePlot nodes={GRAPH_NODES} edges={GRAPH_EDGES} highlight={GRAPH_PATH} />}
    </svg>
  );
}
