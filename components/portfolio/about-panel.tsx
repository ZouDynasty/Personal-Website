"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { StickyNote } from "./sticky-note";
import { site } from "@/lib/site";
import { fadeUp, SectionTitle } from "./section-title";

const facts = [
  { label: "Major", value: site.major, color: "rose", rotate: -1.5 },
  { label: "School", value: site.school, color: "peach", rotate: 1.2 },
  { label: "Year", value: site.year, color: "yellow", rotate: -0.8 },
] as const;

export function AboutPanel() {
  return (
    <article className="flex max-w-3xl flex-col gap-10">
      <div className="flex flex-col gap-5">
        <SectionTitle title="About Me" />

        <div className="flex flex-col-reverse items-center gap-10 pt-6 pb-4 md:flex-row md:gap-8">
          <ul className="flex w-full flex-1 flex-wrap justify-center gap-5 md:flex-nowrap">
            {facts.map((fact, i) => (
              <li key={fact.label} className="w-36 md:w-auto md:min-w-0 md:flex-1">
                <StickyNote
                  color={fact.color}
                  rotate={fact.rotate}
                  delay={0.3 + i * 0.12}
                  className="flex aspect-square w-full flex-col items-center justify-center gap-1 px-3 py-4 text-center"
                >
                  <p className="text-sm font-bold tracking-wide text-primary uppercase">{fact.label}</p>
                  <p className="text-lg leading-snug font-bold text-balance">{fact.value}</p>
                </StickyNote>
              </li>
            ))}
          </ul>

          <StickyNote color="yellow" rotate={3} delay={0.15} className="w-52 shrink-0 p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={site.headshot}
                alt={`Headshot of ${site.name}`}
                fill
                sizes="208px"
                className="object-cover object-top"
                priority
              />
            </div>
          </StickyNote>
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
          Experiences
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
