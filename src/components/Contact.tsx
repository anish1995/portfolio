"use client";

import { motion } from "framer-motion";
import type { SocialLink } from "@/types/portfolio";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { SectionHeading } from "./SectionHeading";

type ContactProps = {
  email: string;
  location: string;
  socialLinks: SocialLink[];
};

export function Contact({ email, location, socialLinks }: ContactProps) {
  return (
    <section id="contact" className="scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <SectionHeading
            title="Contact"
            subtitle="Let's build something remarkable together."
          />
        </SectionReveal>

        <SectionReveal delay={0.15}>
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="glass-elevated relative overflow-hidden rounded-3xl p-10 md:p-14"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-accent/10 blur-3xl" />

            <p className="relative max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              I&apos;m currently open to new opportunities. Whether you have a
              project in mind or just want to connect, my inbox is always open.
            </p>

            <motion.a
              href={`mailto:${email}`}
              className="relative mt-8 inline-block text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <span className="gradient-text">{email}</span>
            </motion.a>

            <p className="relative mt-4 text-sm text-muted">{location}</p>

            <div className="relative mt-10 flex flex-wrap gap-4">
              <AnimatedButton href={`mailto:${email}`} variant="primary">
                Send Email
              </AnimatedButton>
            </div>

            <div className="relative mt-10 flex flex-wrap gap-8 border-t border-border/40 pt-10">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-muted"
                  whileHover={{ x: 4, color: "var(--accent)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  {link.label} →
                </motion.a>
              ))}
            </div>
          </motion.div>
        </SectionReveal>
      </div>
    </section>
  );
}
