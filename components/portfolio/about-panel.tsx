"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { StickyNote } from "./sticky-note";
import { site } from "@/lib/site";
import { fadeUp, SectionTitle } from "./section-title";

export function AboutPanel() {
  return (
    <article className="flex max-w-2xl flex-col gap-10">
      <div className="flex flex-col gap-5">
        <SectionTitle title="About Me" />

        <div className="flex flex-col items-center gap-10 pt-6 pb-4 sm:flex-row sm:items-start sm:gap-8">
          <StickyNote color="yellow" rotate={-3} delay={0.15} className="w-56 shrink-0 pb-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={site.headshot}
                alt={`Headshot of ${site.name}`}
                fill
                sizes="224px"
                className="object-cover object-top"
                priority
              />
            </div>
            <p className="pt-2 text-center text-lg font-bold">{"hi, that's me!"}</p>
          </StickyNote>

          <div className="flex flex-row flex-wrap justify-center gap-8 sm:flex-col sm:pt-4">
            <StickyNote color="rose" rotate={2.5} delay={0.3} className="w-48">
              <p className="text-sm font-bold tracking-wide text-primary uppercase">Major</p>
              <p className="text-xl leading-snug font-bold">{site.major}</p>
            </StickyNote>
            <StickyNote color="peach" rotate={-1.5} delay={0.42} className="w-48 sm:ml-10">
              <p className="text-sm font-bold tracking-wide text-primary uppercase">School</p>
              <p className="text-xl leading-snug font-bold">{site.school}</p>
            </StickyNote>
          </div>
        </div>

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
