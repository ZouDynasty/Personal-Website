"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { site, type Project } from "@/lib/site";
import { fadeUp, SectionTitle } from "./section-title";
import { StickyNote } from "./sticky-note";

const noteColors = ["yellow", "peach", "rose"] as const;
const noteTilts = [-2.5, 2, -1.5, 2.5, -2];

export function ProjectsPanel() {
  return (
    <article className="flex max-w-3xl flex-col gap-8">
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
            className="flex flex-col gap-5 border-b border-dashed border-ink/20 py-8 first:pt-2 last:border-b-0 sm:flex-row sm:items-stretch sm:gap-8"
          >
            <ProjectPhoto project={project} index={i} />

            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <h3 className="text-3xl font-bold text-balance">
                <span className="highlighter">{project.title}</span>
              </h3>
              <p className="leading-relaxed text-pretty text-muted-foreground">{project.description}</p>

              <div className="mt-auto flex items-end justify-between gap-4 pt-2 text-base">
                <span className="text-muted-foreground">{project.stack.join(" · ")}</span>
                <div className="flex shrink-0 items-center gap-5">
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-14 text-right font-bold underline decoration-pencil decoration-2 underline-offset-4 hover:text-primary"
                  >
                    GitHub
                    <span className="sr-only">{` for ${project.title}`}</span>
                  </a>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 text-right font-bold underline decoration-redline decoration-2 underline-offset-4 hover:text-primary"
                  >
                    Demo
                    <span className="sr-only">{` for ${project.title}`}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </article>
  );
}

function ProjectPhoto({ project, index }: { project: Project; index: number }) {
  return (
    <StickyNote
      color={noteColors[index % noteColors.length]}
      rotate={noteTilts[index % noteTilts.length]}
      delay={0.15 + index * 0.08}
      className="aspect-square w-36 shrink-0 self-start p-3 sm:w-40"
    >
      <div className="relative flex size-full items-center justify-center border-2 border-dashed border-ink/25">
        {project.image ? (
          <Image src={project.image} alt={`Screenshot of ${project.title}`} fill sizes="160px" className="object-cover" />
        ) : (
          <span className="text-sm font-bold tracking-widest text-ink/40 uppercase">Photo</span>
        )}
      </div>
    </StickyNote>
  );
}
