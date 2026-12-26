"use client";

import { motion } from "motion/react";
import { site } from "@/lib/site";
import { fadeUp, SectionTitle } from "./section-title";
import { ChessRatings } from "./chess-ratings";

export function LifePanel() {
  return (
    <article className="flex max-w-2xl flex-col gap-8">
      <div className="flex flex-col gap-5">
        <SectionTitle title="Life Outside School" />
        <motion.p {...fadeUp(0)} className="pt-2 text-xl leading-relaxed text-pretty">
          {site.life.intro}
        </motion.p>
      </div>

      <ul className="flex flex-col">
        {site.life.interests.map((interest, i) => (
          <motion.li
            key={interest.title}
            {...fadeUp(i + 1)}
            className="flex flex-col gap-1 border-b border-dashed border-ink/20 py-4 first:pt-0 last:border-b-0"
          >
            <h3 className="text-2xl font-bold">{interest.title}</h3>
            <p className="leading-relaxed text-pretty text-muted-foreground">{interest.detail}</p>
            {interest.title === "Chess" ? <ChessRatings /> : null}
          </motion.li>
        ))}
      </ul>
    </article>
  );
}
