"use client";

import { motion } from "framer-motion";
import type { ProcessInfo } from "@/types/portfolio";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { SectionHeading } from "./SectionHeading";

type ProcessProps = {
  process: ProcessInfo;
};

function ProcessNode({ index }: { index: number }) {
  return (
    <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-accent/50 bg-background text-xs font-semibold text-accent transition-all duration-300 group-hover/step:scale-105 group-hover/step:border-accent group-hover/step:bg-accent group-hover/step:text-accent-foreground group-focus-within/step:scale-105 group-focus-within/step:border-accent group-focus-within/step:bg-accent group-focus-within/step:text-accent-foreground">
      {String(index + 1).padStart(2, "0")}
    </div>
  );
}

function ProcessCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <motion.div
      tabIndex={0}
      className="mt-5 flex h-[11rem] w-full items-center justify-center overflow-hidden rounded-xl border border-border/40 bg-surface/30 px-3 outline-none transition-colors duration-300 group-hover/step:bg-surface-elevated/50 group-focus-within/step:bg-surface-elevated/50 sm:px-4"
    >
      <div className="flex w-full flex-col items-center transition-transform duration-300 ease-out group-hover/step:-translate-y-3 group-focus-within/step:-translate-y-3">
        <h3 className="text-center text-xs font-semibold leading-snug text-foreground sm:text-sm">
          {title}
        </h3>

        <div className="grid w-full grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover/step:mt-2.5 group-hover/step:grid-rows-[1fr] group-focus-within/step:mt-2.5 group-focus-within/step:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="px-1 text-center text-[11px] leading-relaxed text-muted opacity-0 transition-opacity duration-300 group-hover/step:opacity-100 group-focus-within/step:opacity-100 sm:text-xs">
              {description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProcessStepItem({
  title,
  description,
  index,
  isFirst,
  isLast,
}: {
  title: string;
  description: string;
  index: number;
  isFirst: boolean;
  isLast: boolean;
}) {
  return (
    <div className="group/step flex min-w-[9.5rem] flex-1 flex-col items-center sm:min-w-[10.5rem]">
      <div className="flex w-full items-center">
        <div
          className={`h-px flex-1 ${isFirst ? "bg-transparent" : "bg-gradient-to-r from-transparent to-accent/35"}`}
        />
        <ProcessNode index={index} />
        <div
          className={`h-px flex-1 ${isLast ? "bg-transparent" : "bg-gradient-to-r from-accent/35 to-transparent"}`}
        />
      </div>

      <ProcessCard title={title} description={description} />
    </div>
  );
}

export function Process({ process }: ProcessProps) {
  return (
    <section id="process" className="scroll-mt-24 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <SectionHeading title="Process" subtitle={process.intro} />
        </SectionReveal>

        <SectionReveal delay={0.15}>
          <div className="-mx-2 overflow-x-auto px-2 pb-2 [scrollbar-width:thin] lg:overflow-visible">
            <div className="flex min-w-[68rem] items-start lg:min-w-0">
              {process.steps.map((step, index) => (
                <ProcessStepItem
                  key={step.title}
                  title={step.title}
                  description={step.description}
                  index={index}
                  isFirst={index === 0}
                  isLast={index === process.steps.length - 1}
                />
              ))}
            </div>
          </div>

          <p className="mt-4 text-center text-[11px] text-muted/70 lg:hidden">
            Scroll horizontally to view all steps
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
