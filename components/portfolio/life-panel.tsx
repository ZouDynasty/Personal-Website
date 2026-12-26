"use client";

import { motion } from "motion/react";
import { site } from "@/lib/site";
import { fadeUp, SectionTitle } from "./section-title";
import { ChessRatings } from "./chess-ratings";
import { MusicPlayer } from "./music-player";
import { TiktokNote } from "./tiktok-note";

export function LifePanel() {
  return (
    <article className="flex flex-col gap-8">
      <div className="flex flex-col gap-5">
        <SectionTitle title="Outside School" />
        <motion.p {...fadeUp(0)} className="pt-2 text-xl leading-relaxed text-balance">
          {site.life.intro}
        </motion.p>
      </div>

      <ul className="flex flex-col">
        {site.life.interests.map((interest, i) => (
          <motion.li
            key={interest.title}
            {...fadeUp(i + 1)}
            className="flex flex-col border-b border-dashed border-ink/20 py-6 first:pt-0 last:border-b-0 md:flex-row md:items-center md:gap-10"
          >
            <div className="flex flex-col gap-2 md:min-w-0 md:flex-1">
              <h3 className="text-3xl font-bold sm:text-4xl">
                <span className="highlighter">{interest.title}</span>
              </h3>
              <p className="text-lg leading-relaxed text-balance text-muted-foreground">{interest.detail}</p>
            </div>
            {interest.title === "DJing" ? <TiktokNote /> : null}
            {interest.title === "Chess" ? <ChessRatings /> : null}
            {interest.title === "Music Production" ? <MusicPlayer /> : null}
          </motion.li>
        ))}
      </ul>
    </article>
  );
}
