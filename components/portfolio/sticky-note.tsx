"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type StickyNoteProps = {
  children: ReactNode;
  color: keyof typeof colorClass;
  rotate: number;
  delay: number;
  className?: string;
};

const colorClass = {
  yellow: "bg-note-yellow",
  peach: "bg-note-peach",
  rose: "bg-note-rose",
  "chess-green": "bg-chess-green",
  "chess-light": "bg-chess-light",
} as const;

export function StickyNote({ children, color, rotate, delay, className = "" }: StickyNoteProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -24, rotate: rotate * 3 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ delay, type: "spring", stiffness: 180, damping: 14 }}
      whileHover={{ rotate: 0, y: -4, scale: 1.02 }}
      className={`relative ${colorClass[color]} p-4 text-ink shadow-[0_10px_18px_-10px_rgba(0,0,0,0.45)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 -rotate-2 bg-paper/70 shadow-sm"
      />
      {children}
    </motion.div>
  );
}
