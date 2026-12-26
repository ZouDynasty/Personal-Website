"use client";

import { motion } from "motion/react";

export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="font-mono text-sm text-primary">{eyebrow}</p>
      <h2 className="relative w-fit font-hand text-5xl leading-none font-bold sm:text-6xl">
        {title}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 12"
          preserveAspectRatio="none"
          className="absolute -bottom-2 left-0 h-3 w-full overflow-visible"
        >
          <motion.path
            d="M2 8 Q 50 2, 100 7 T 198 5"
            fill="none"
            stroke="var(--pencil)"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          />
        </svg>
      </h2>
    </div>
  );
}
