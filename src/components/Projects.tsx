"use client";

import { motion } from "framer-motion";
import type { Project } from "@/types/portfolio";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import { SectionHeading } from "./SectionHeading";

type ProjectsProps = {
  projects: Project[];
};

export function Projects({ projects }: ProjectsProps) {
  return (
    <section id="projects" className="scroll-mt-24 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <SectionHeading
            title="Projects"
            subtitle="A curated selection of work I'm proud of."
          />
        </SectionReveal>

        <StaggerChildren className="grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <StaggerItem key={project.title} className="h-full">
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="glass-elevated group flex h-full min-h-[22rem] flex-col rounded-2xl p-6 transition-shadow hover:shadow-xl hover:shadow-glow"
              >
                <h3 className="line-clamp-2 min-h-[3.5rem] text-lg font-semibold tracking-tight text-foreground">
                  {project.title}
                </h3>

                <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <ul className="mt-5 flex min-h-[2rem] flex-wrap gap-2">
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
                      whileHover={{ x: 4 }}
                      className="text-sm font-medium text-muted hover:text-foreground"
                    >
                      Source →
                    </motion.a>
                  )}
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
