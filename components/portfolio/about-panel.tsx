"use client";

import { motion } from "motion/react";
import { site } from "@/lib/site";
import { SectionTitle } from "./section-title";

function InitialsFigure() {
  return (
    <figure className="flex shrink-0 flex-col items-center gap-2">
      <svg viewBox="0 0 160 160" className="w-36 sm:w-44" role="img" aria-label={`${site.name}'s initials inside a drawn circle`}>
        <motion.circle
          cx="80"
          cy="80"
          r="66"
          fill="none"
          stroke="var(--grid)"
          strokeWidth="2.5"
          initial={{ pathLength: 0, rotate: -90 }}
          animate={{ pathLength: 1, rotate: -90 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          style={{ originX: "80px", originY: "80px" }}
        />
        <line x1="80" y1="80" x2="146" y2="80" stroke="var(--redline)" strokeDasharray="4 4" strokeWidth="1.5" />
        <circle cx="80" cy="80" r="3" fill="var(--redline)" />
        <text x="113" y="74" textAnchor="middle" fontSize="11" fill="var(--redline)" className="font-mono">
          r
        </text>
        <text x="80" y="64" textAnchor="middle" fontSize="38" fontWeight="700" fill="var(--ink)" className="font-hand">
          {site.initials}
        </text>
      </svg>
      <figcaption className="font-hand text-lg text-muted-foreground">{"fig. 1 — the author"}</figcaption>
    </figure>
  );
}

export function AboutPanel() {
  return (
    <article className="flex flex-col gap-12">
      <div className="flex flex-col-reverse gap-8 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-2xl flex-col gap-5">
          <SectionTitle eyebrow="§1" title="About me" />
          <p className="pt-2 text-lg leading-relaxed text-pretty">
            <span className="font-bold text-primary">Definition. </span>
            {site.tagline}
          </p>
          {site.bio.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-pretty text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
        <InitialsFigure />
      </div>

      <section aria-labelledby="skills-heading" className="flex flex-col gap-4">
        <h3 id="skills-heading" className="font-bold">
          <span className="text-primary">Lemma. </span>
          {"Let S be the set of tools I reach for most."}
        </h3>
        <div className="flex flex-wrap items-center gap-2 font-mono">
          <span className="text-xl text-muted-foreground">{"S = {"}</span>
          <ul className="contents">
            {site.skills.map((skill, i) => (
              <motion.li
                key={skill}
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.05, type: "spring", stiffness: 260, damping: 18 }}
                whileHover={{ y: -3, rotate: -2 }}
                className="rounded-full border border-primary/40 bg-primary/5 px-3 py-1 text-sm"
              >
                {skill}
              </motion.li>
            ))}
          </ul>
          <span className="text-xl text-muted-foreground">{"}"}</span>
        </div>
        <p className="font-mono text-sm text-muted-foreground">{`|S| = ${site.skills.length}, and growing.`}</p>
      </section>

      <section aria-labelledby="timeline-heading" className="flex flex-col gap-5">
        <h3 id="timeline-heading" className="font-bold">
          <span className="text-primary">Proof </span>
          {"(by induction on years)."}
        </h3>
        <ol className="flex flex-col gap-6 border-l-2 border-dashed border-primary/50 pl-6">
          {site.timeline.map((item, i) => (
            <motion.li
              key={item.year + item.title}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.12 }}
              className="relative flex flex-col gap-1"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[2.0625rem] size-3.5 rounded-full border-2 border-primary bg-paper"
              />
              <span className="font-mono text-sm text-primary">{item.year}</span>
              <span className="font-bold">{item.title}</span>
              <span className="text-sm text-muted-foreground">{item.place}</span>
              <span className="text-sm leading-relaxed">{item.detail}</span>
            </motion.li>
          ))}
        </ol>
        <p className="flex items-center justify-between gap-4 text-muted-foreground">
          <span>{"Therefore, I'm open to new opportunities."}</span>
          <span aria-label="End of proof" className="text-xl text-ink">
            {"∎"}
          </span>
        </p>
      </section>
    </article>
  );
}
