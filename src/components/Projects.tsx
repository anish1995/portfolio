"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Project } from "@/types/portfolio";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import { SectionHeading } from "./SectionHeading";

type ProjectsProps = {
  projects: Project[];
};

export function Projects({ projects }: ProjectsProps) {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="projects" className="scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <SectionHeading
            title="Projects"
            subtitle="A curated selection of work I'm proud of."
          />
        </SectionReveal>

        <StaggerChildren className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const isExpanded = expanded === index;

            return (
              <StaggerItem key={project.title}>
                <motion.article
                  layout
                  onClick={() =>
                    setExpanded(isExpanded ? null : index)
                  }
                  whileHover={{ y: -8 }}
                  transition={{
                    layout: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] },
                    y: { type: "spring", stiffness: 300, damping: 22 },
                  }}
                  className={`glass-elevated group flex cursor-pointer flex-col rounded-2xl p-6 transition-shadow hover:shadow-xl hover:shadow-glow ${
                    isExpanded ? "md:col-span-2 lg:col-span-1 ring-1 ring-accent/30" : ""
                  }`}
                >
                  <motion.div layout="position">
                    <div className="mb-4 flex items-start justify-between">
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {project.title}
                      </h3>
                      <motion.span
                        animate={{ rotate: isExpanded ? 45 : 0 }}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border/60 text-sm text-muted"
                      >
                        +
                      </motion.span>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.p
                        key={isExpanded ? "expanded" : "collapsed"}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-sm leading-relaxed text-muted"
                      >
                        {project.description}
                      </motion.p>
                    </AnimatePresence>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
                          className="overflow-hidden"
                        >
                          <p className="mt-4 text-xs leading-relaxed text-muted/80">
                            Click the links below to explore this project in
                            detail. Built with modern best practices for
                            performance and accessibility.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex gap-5">
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          whileHover={{ x: 4 }}
                          className="text-sm font-medium text-accent"
                        >
                          Live Demo →
                        </motion.a>
                      )}
                      {project.repoUrl && (
                        <motion.a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          whileHover={{ x: 4 }}
                          className="text-sm font-medium text-muted hover:text-foreground"
                        >
                          Source →
                        </motion.a>
                      )}
                    </div>
                  </motion.div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
