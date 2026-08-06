"use client";

import { motion } from "framer-motion";
import type { ValueProposition } from "@/types/portfolio";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { SectionHeading } from "./SectionHeading";

type WhyWorkWithMeProps = {
  valueProposition: ValueProposition;
};

const pillars = [
  "Scalability",
  "Security",
  "Maintainability",
  "Future growth",
];

export function WhyWorkWithMe({ valueProposition }: WhyWorkWithMeProps) {
  return (
    <section id="why-me" className="scroll-mt-24 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <SectionHeading
            title={valueProposition.title}
            subtitle="A partnership focused on outcomes, not just output."
          />
        </SectionReveal>

        <SectionReveal delay={0.15}>
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="glass-elevated relative overflow-hidden rounded-3xl border border-accent/10 p-10 md:p-14"
          >
            <div className="pointer-events-none absolute -top-16 right-0 h-48 w-48 rounded-full bg-accent/8 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-12 left-0 h-40 w-40 rounded-full bg-accent-secondary/8 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
              <p className="text-base leading-[1.85] text-muted sm:text-lg">
                {valueProposition.description}
              </p>

              <ul className="grid grid-cols-2 gap-3 sm:gap-4">
                {pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="rounded-xl border border-border/60 bg-surface/50 px-4 py-3 text-center text-xs font-medium text-foreground/90 sm:text-sm"
                  >
                    {pillar}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </SectionReveal>
      </div>
    </section>
  );
}
