"use client";

import { motion } from "motion/react";
import { site } from "@/lib/site";
import { fadeUp, SectionTitle } from "./section-title";

export function AboutPanel() {
  return (
    <article className="flex max-w-2xl flex-col gap-10">
      <div className="flex flex-col gap-5">
        <SectionTitle title="About Me" />
        <motion.p {...fadeUp(0)} className="pt-2 text-xl leading-relaxed text-pretty">
          {site.tagline}
        </motion.p>
        {site.bio.map((paragraph, i) => (
          <motion.p key={paragraph} {...fadeUp(i + 1)} className="leading-relaxed text-pretty text-muted-foreground">
            {paragraph}
          </motion.p>
        ))}
      </div>

      <section aria-labelledby="skills-heading" className="flex flex-col gap-3">
        <h3 id="skills-heading" className="text-xl font-bold text-primary">
          Tools I use
        </h3>
        <ul className="flex flex-wrap gap-2">
          {site.skills.map((skill, i) => (
            <motion.li
              key={skill}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35 + i * 0.04, type: "spring", stiffness: 300, damping: 18 }}
              whileHover={{ y: -2, rotate: -2 }}
              className="rounded-full border border-ink/25 bg-paper px-3 py-0.5 text-base"
            >
              {skill}
            </motion.li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="timeline-heading" className="flex flex-col gap-4">
        <h3 id="timeline-heading" className="text-xl font-bold text-primary">
          So far
        </h3>
        <ol className="flex flex-col gap-3">
          {site.timeline.map((item, i) => (
            <motion.li
              key={item.year + item.title}
              {...fadeUp(i + 4)}
              className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline"
            >
              <span className="w-14 shrink-0 font-bold text-primary">{item.year}</span>
              <span>
                {item.title}
                <span className="text-muted-foreground">{` — ${item.place}`}</span>
              </span>
            </motion.li>
          ))}
        </ol>
      </section>
    </article>
  );
}
