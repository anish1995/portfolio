"use client";

import { SectionReveal } from "@/components/motion/SectionReveal";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import { SectionHeading } from "./SectionHeading";

type AboutProps = {
  paragraphs: string[];
};

export function About({ paragraphs }: AboutProps) {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <SectionHeading
            title="About Me"
            subtitle="Crafting digital experiences with precision and care."
          />
        </SectionReveal>

        <StaggerChildren className="grid gap-8 md:grid-cols-2">
          {paragraphs.map((paragraph, index) => (
            <StaggerItem key={index}>
              <div className="glass rounded-2xl p-8">
                <p className="text-base leading-[1.8] text-muted sm:text-lg">
                  {paragraph}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
