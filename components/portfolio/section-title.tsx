"use client";

import { motion } from "motion/react";

export function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="relative w-fit text-4xl leading-tight font-bold text-balance sm:text-5xl">
      {title}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className="absolute -bottom-1 left-0 h-3 w-full overflow-visible"
      >
        <motion.path
          d="M2 8 Q 50 2, 100 7 T 198 5"
          fill="none"
          stroke="var(--pencil)"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        />
      </svg>
    </h2>
  );
}

export const fadeUp = (index: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.2 + index * 0.07, duration: 0.35, ease: "easeOut" as const },
});
