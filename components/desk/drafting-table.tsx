"use client";

import { MotionConfig, motion } from "motion/react";
import { PortfolioTabs } from "@/components/portfolio/portfolio-tabs";
import { Compass } from "./compass";
import { PencilSketch } from "./pencil-sketch";
import { Protractor } from "./protractor";
import { SetSquare } from "./set-square";

const drop = (delay: number, rotate = 0) => ({
  initial: { opacity: 0, y: -28, rotate: rotate - 8 },
  animate: { opacity: 1, y: 0, rotate },
  transition: { type: "spring" as const, stiffness: 120, damping: 14, delay },
});

export function DraftingTable() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        aria-label="Drafting table"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="drafting-sheet relative mx-auto w-full max-w-6xl rounded-3xl p-4 pt-10 shadow-[0_24px_50px_-24px_rgb(35_38_34/0.35)] ring-1 ring-ink/30 sm:p-8 sm:pt-12"
      >
        <div className="flex flex-col gap-10">
          <div className="grid gap-6 lg:grid-cols-[10rem_minmax(0,1fr)_10rem]">
            <aside className="hidden flex-col items-center gap-14 pt-20 lg:flex">
              <motion.div className="w-full" {...drop(0.55, 0)}>
                <Protractor />
              </motion.div>
              <motion.div className="w-full" {...drop(0.75, 0)}>
                <PencilSketch />
              </motion.div>
            </aside>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <PortfolioTabs />
            </motion.div>

            <aside className="hidden flex-col items-center gap-12 pt-16 lg:flex">
              <motion.div {...drop(0.65, 0)}>
                <Compass className="w-40" />
              </motion.div>
              <motion.div {...drop(0.85, 6)}>
                <div className="animate-float">
                  <SetSquare className="w-24" />
                </div>
              </motion.div>
            </aside>
          </div>

          <div className="flex items-end justify-around lg:hidden">
            <Compass className="w-24" />
            <div className="animate-float">
              <SetSquare className="w-14" />
            </div>
          </div>
        </div>
      </motion.section>
    </MotionConfig>
  );
}
