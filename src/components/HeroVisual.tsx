"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Skill } from "@/types/portfolio";

type HeroVisualProps = {
  name: string;
  title: string;
  location: string;
  skills: Skill[];
};

const floatTransition = {
  duration: 5,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

export function HeroVisual({ skills }: HeroVisualProps) {
  const featuredSkills = skills.slice(0, 6);

  return (
    <div className="relative hidden h-full min-h-[28rem] items-center justify-center lg:flex">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.9,
          delay: 0.5,
          ease: [0.21, 0.47, 0.32, 0.98],
        }}
        className="relative w-full max-w-[30rem]"
      >
        <div aria-hidden className="hero-illustration-glow" />

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={floatTransition}
          className="hero-illustration-frame relative aspect-square w-full"
        >
          <Image
            src="/hero-illustration-cutout.png?v=3"
            alt="Software engineer working on a laptop surrounded by tech icons"
            fill
            priority
            unoptimized
            sizes="(min-width: 1024px) 30rem, 0px"
            className="hero-illustration-image object-contain drop-shadow-[0_20px_40px_rgba(124,131,255,0.18)]"
          />
        </motion.div>

        {featuredSkills.map((skill, index) => {
          const positions = [
            "left-0 top-[18%]",
            "right-2 top-[8%]",
            "left-4 bottom-[22%]",
            "right-0 bottom-[30%]",
            "left-[12%] bottom-[6%]",
            "right-[10%] top-[42%]",
          ];

          return (
            <motion.span
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, index % 2 === 0 ? -6 : 6, 0],
              }}
              transition={{
                opacity: { delay: 0.8 + index * 0.1, duration: 0.5 },
                scale: { delay: 0.8 + index * 0.1, duration: 0.5 },
                y: {
                  delay: 1.2 + index * 0.15,
                  duration: 4 + index * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              className={`glass absolute ${positions[index]} rounded-full border border-accent/20 bg-surface-elevated/90 px-3 py-1.5 text-[11px] font-medium text-foreground/90 shadow-lg shadow-accent/5 backdrop-blur-md`}
            >
              {skill.name}
            </motion.span>
          );
        })}
      </motion.div>
    </div>
  );
}
