"use client";

import { motion } from "motion/react";
import { site } from "@/lib/site";
import { fadeUp, SectionTitle } from "./section-title";

export function ProjectsPanel() {
  return (
    <article className="flex max-w-2xl flex-col gap-8">
      <div className="flex flex-col gap-5">
        <SectionTitle title="Projects" />
        <motion.p {...fadeUp(0)} className="pt-2 text-xl leading-relaxed text-pretty">
          A few things I&apos;ve built.
        </motion.p>
      </div>

      <ul className="flex flex-col">
        {site.projects.map((project, i) => (
          <motion.li
            key={project.title}
            {...fadeUp(i + 1)}
            className="flex flex-col gap-2 border-b border-dashed border-ink/20 py-5 first:pt-0 last:border-b-0"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-bold text-balance">{project.title}</h3>
              <span className="font-bold text-primary">{project.year}</span>
            </div>
            <p className="leading-relaxed text-pretty text-muted-foreground">{project.description}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-base">
              <span className="text-muted-foreground">{project.stack.join(" · ")}</span>
              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold underline decoration-pencil decoration-2 underline-offset-4 hover:text-primary"
                >
                  Code
                  <span className="sr-only">{` for ${project.title}`}</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  className="font-bold underline decoration-redline decoration-2 underline-offset-4 hover:text-primary"
                >
                  Demo
                  <span className="sr-only">{` for ${project.title}`}</span>
                </a>
              )}
            </div>
          </motion.li>
        ))}
      </ul>
    </article>
  );
}
