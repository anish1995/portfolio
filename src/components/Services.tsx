"use client";

import { motion } from "framer-motion";
import type { Service } from "@/types/portfolio";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import { SectionHeading } from "./SectionHeading";

type ServicesProps = {
  services: Service[];
};

export function Services({ services }: ServicesProps) {
  return (
    <section id="services" className="scroll-mt-24 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <SectionHeading
            title="Services"
            subtitle="End-to-end software solutions for modern businesses."
          />
        </SectionReveal>

        <StaggerChildren
          className="grid auto-rows-fr gap-6 md:grid-cols-2"
          staggerDelay={0.1}
        >
          {services.map((service, index) => (
            <StaggerItem key={service.title} className="h-full">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="glass-elevated group flex h-full flex-col rounded-2xl p-8 transition-shadow hover:shadow-lg hover:shadow-glow"
              >
                <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-sm font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
