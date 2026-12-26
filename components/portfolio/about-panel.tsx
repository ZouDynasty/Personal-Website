"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { StickyNote } from "./sticky-note";
import { site } from "@/lib/site";
import { fadeUp, SectionTitle } from "./section-title";

export function AboutPanel() {
  return (
    <article className="flex max-w-3xl flex-col gap-10">
      <div className="flex flex-col gap-5">
        <SectionTitle title="About Me" />

        <div className="flex flex-col-reverse items-center gap-8 pt-4 md:flex-row md:items-start md:gap-10">
          <div className="flex flex-1 flex-col gap-5">
            <motion.p {...fadeUp(0)} className="text-xl leading-relaxed text-pretty">
              {site.tagline}
            </motion.p>
            {site.bio.map((paragraph, i) => (
              <motion.p key={paragraph} {...fadeUp(i + 1)} className="leading-relaxed text-pretty text-muted-foreground">
                {paragraph}
              </motion.p>
            ))}
          </div>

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
      </div>

      <section aria-labelledby="timeline-heading" className="flex flex-col gap-4">
        <h3 id="timeline-heading" className="text-xl font-bold text-primary">
          Experiences
        </h3>
        <ol className="flex flex-col gap-5">
          {site.timeline.map((item, i) => (
            <motion.li
              key={item.year + item.title}
              {...fadeUp(i + 3)}
              className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline"
            >
              <span className="w-14 shrink-0 font-bold text-primary">{item.year}</span>
              <div className="flex flex-col gap-1">
                <p className="font-bold">
                  {item.title}
                  <span className="font-normal text-muted-foreground">{` — ${item.place}`}</span>
                </p>
                <p className="leading-relaxed text-pretty text-muted-foreground">{item.detail}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </section>
    </article>
  );
}
