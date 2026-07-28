"use client";

import { motion, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { HeroBackground } from "@/components/HeroBackground";
import { HeroVisual } from "@/components/HeroVisual";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import type { Skill, SocialLink } from "@/types/portfolio";

type HeroProps = {
  name: string;
  title: string;
  tagline: string;
  location: string;
  socialLinks: SocialLink[];
  skills: Skill[];
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number],
    },
  },
};

export function Hero({
  name,
  title,
  tagline,
  location,
  socialLinks,
  skills,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 pb-12"
    >
      <HeroBackground active={isVisible} />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/50 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-medium tracking-wide text-muted">
              {location} · Available for work
            </span>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-accent"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-5xl font-semibold tracking-tight sm:text-6xl lg:text-5xl xl:text-6xl"
          >
            <span className="gradient-text">{name}</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 text-xl font-medium text-foreground/80 sm:text-2xl lg:text-2xl xl:text-3xl"
          >
            {title}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
          >
            {tagline}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap gap-4"
          >
            <AnimatedButton href="#projects" variant="primary">
              View My Work
            </AnimatedButton>
            <AnimatedButton href="#contact" variant="secondary">
              Get In Touch
            </AnimatedButton>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-12 flex flex-wrap gap-8"
          >
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-sm font-medium text-muted"
                whileHover={{ x: 4, color: "var(--accent)" }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <span>{link.label}</span>
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <HeroVisual
          name={name}
          title={title}
          location={location}
          skills={skills}
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-muted"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.2em]">
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-accent/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
