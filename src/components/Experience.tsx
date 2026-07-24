"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { Experience as ExperienceType } from "@/types/portfolio";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { SectionHeading } from "./SectionHeading";

type ExperienceProps = {
  experience: ExperienceType[];
};

function TimelineItem({
  item,
  index,
  isLast,
}: {
  item: ExperienceType;
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="relative flex gap-8"
    >
      {/* Timeline line */}
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
          className="relative z-10 flex h-4 w-4 items-center justify-center"
        >
          <span className="absolute h-4 w-4 rounded-full bg-accent/20" />
          <span className="relative h-2 w-2 rounded-full bg-accent" />
        </motion.div>
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{
              duration: 0.8,
              delay: index * 0.15 + 0.3,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            className="w-px flex-1 origin-top bg-gradient-to-b from-accent/40 to-border/40"
          />
        )}
      </div>

      <motion.div
        whileHover={{ x: 4 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="glass-elevated mb-8 flex-1 rounded-2xl p-6 transition-shadow hover:shadow-lg hover:shadow-glow"
      >
        <p className="text-xs font-medium uppercase tracking-wider text-accent">
          {item.period}
        </p>
        <h3 className="mt-2 text-lg font-semibold text-foreground">
          {item.role}
        </h3>
        <p className="text-sm font-medium text-muted">{item.company}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {item.description}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function Experience({ experience }: ExperienceProps) {
  return (
    <section id="experience" className="scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <SectionHeading
            title="Experience"
            subtitle="A timeline of roles and achievements."
          />
        </SectionReveal>

        <div className="ml-2">
          {experience.map((item, index) => (
            <TimelineItem
              key={`${item.company}-${item.role}`}
              item={item}
              index={index}
              isLast={index === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
