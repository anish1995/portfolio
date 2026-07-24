"use client";

import { motion } from "framer-motion";
import { CountUp } from "@/components/motion/CountUp";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import type { Stat } from "@/types/portfolio";

type StatsProps = {
  stats: Stat[];
};

export function Stats({ stats }: StatsProps) {
  return (
    <section className="relative px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <StaggerChildren className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass-elevated group rounded-2xl p-6 text-center transition-shadow hover:shadow-lg hover:shadow-glow"
              >
                <p className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-muted transition-colors group-hover:text-foreground/70">
                  {stat.label}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
