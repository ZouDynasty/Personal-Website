"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { site, type Project } from "@/lib/site";
import { ProjectPlot } from "./project-plot";
import { SectionTitle } from "./section-title";

const ALL = "all";
const CATEGORIES = [ALL, ...Array.from(new Set(site.projects.map((project) => project.category)))];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 20, rotate: index % 2 === 0 ? -1 : 1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ type: "spring", stiffness: 200, damping: 22, delay: index * 0.05 }}
      whileHover={{ y: -4, rotate: index % 2 === 0 ? -0.6 : 0.6 }}
      className="flex flex-col gap-4 rounded-lg border border-ink bg-paper p-5 shadow-[4px_4px_0_0_var(--ink)]"
    >
      <figure className="flex flex-col gap-2">
        <div className="plot-grid h-28 rounded-md border border-border p-2">
          <ProjectPlot kind={project.plot} />
        </div>
        <figcaption className="font-mono text-xs text-muted-foreground">
          {`Fig. 2.${index + 1} — ${project.caption}`}
        </figcaption>
      </figure>

      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-lg font-bold text-balance">{project.title}</h3>
        <span className="font-mono text-sm text-primary">{project.year}</span>
      </div>

      <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{project.description}</p>

      <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
        {project.stack.map((tech) => (
          <li key={tech} className="rounded-full bg-pencil/30 px-2.5 py-0.5 text-xs">
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex gap-4 border-t border-dashed border-border pt-3 text-sm">
        {project.codeUrl && (
          <a
            href={project.codeUrl}
            target="_blank"
            rel="noreferrer"
            className="font-bold underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
          >
            {"Code ↗"}
            <span className="sr-only">{` for ${project.title}`}</span>
          </a>
        )}
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            className="font-bold underline decoration-redline decoration-2 underline-offset-4 hover:text-redline"
          >
            {"Live demo ↗"}
            <span className="sr-only">{` for ${project.title}`}</span>
          </a>
        )}
      </div>
    </motion.li>
  );
}

export function ProjectsPanel() {
  const [filter, setFilter] = useState<string>(ALL);
  const visible = filter === ALL ? site.projects : site.projects.filter((project) => project.category === filter);

  return (
    <article className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <SectionTitle eyebrow="§2" title="Projects" />
        <p className="max-w-2xl pt-2 leading-relaxed text-pretty text-muted-foreground">
          A few things I&apos;ve built. Each figure is plotted from scratch, just like the projects.
        </p>
      </div>

      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const isActive = category === filter;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setFilter(category)}
              className={`rounded-full border px-3 py-1 font-mono text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isActive
                  ? "border-ink bg-ink text-paper"
                  : "border-border bg-paper text-ink hover:border-ink"
              }`}
            >
              {category === ALL ? "∀ all" : category}
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.ul>
    </article>
  );
}
