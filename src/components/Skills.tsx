"use client";

import { motion } from "framer-motion";
import type { Skill } from "@/types/portfolio";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import { SectionHeading } from "./SectionHeading";

type SkillsProps = {
  skills: Skill[];
};

export function Skills({ skills }: SkillsProps) {
  const categories = [...new Set(skills.map((skill) => skill.category))];

  return (
    <section id="skills" className="scroll-mt-24 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <SectionHeading
            title="Skills"
            subtitle="Technologies and tools I work with daily."
          />
        </SectionReveal>

        <StaggerChildren
          className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.08}
        >
          {categories.map((category) => (
            <StaggerItem key={category} className="h-full">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="glass-elevated flex h-full min-h-[12rem] flex-col rounded-2xl p-6 transition-shadow hover:shadow-lg hover:shadow-glow"
              >
                <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                  {category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {skills
                    .filter((skill) => skill.category === category)
                    .map((skill) => (
                      <motion.li
                        key={skill.name}
                        whileHover={{ scale: 1.05 }}
                        className="rounded-lg border border-border/60 bg-background/50 px-3 py-1.5 text-sm font-medium text-foreground/90"
                      >
                        {skill.name}
                      </motion.li>
                    ))}
                </ul>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
