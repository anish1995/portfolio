"use client";

import { motion } from "framer-motion";
import type { ContactInfo, Experience, SocialMediaLink } from "@/types/portfolio";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { SocialIcon } from "@/components/SocialIcon";
import { SectionHeading } from "./SectionHeading";

type ContactProps = {
  email: string;
  phone: string;
  location: string;
  socialMedia: SocialMediaLink[];
  contact: ContactInfo;
  currentRole: Experience;
};

function InfoCard({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-accent">
        {label}
      </p>
      <p className="mt-1.5 text-sm font-medium text-foreground/90">{value}</p>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="glass block rounded-xl p-4 transition-shadow hover:shadow-md hover:shadow-glow"
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="glass rounded-xl p-4"
    >
      {content}
    </motion.div>
  );
}

export function Contact({
  email,
  phone,
  location,
  socialMedia,
  contact,
  currentRole,
}: ContactProps) {
  return (
    <section id="contact" className="scroll-mt-24 px-6 py-16">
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
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-52 w-52 rounded-full bg-accent-secondary/8 blur-3xl" />

            <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-14">
              <div>
                <p className="text-base leading-relaxed text-muted sm:text-lg">
                  I&apos;m currently open to new opportunities. Whether you have a
                  project in mind or just want to connect, my inbox is always open.
                </p>

                <motion.a
                  href={`mailto:${email}`}
                  className="mt-8 inline-block text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <span className="gradient-text">{email}</span>
                </motion.a>

                <motion.a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="mt-3 block text-base font-medium text-muted transition-colors hover:text-foreground"
                  whileHover={{ x: 4 }}
                >
                  {phone}
                </motion.a>

                <p className="mt-2 text-sm text-muted">{location}</p>

                <div className="mt-10 flex flex-wrap gap-4">
                  <AnimatedButton href={`mailto:${email}`} variant="primary">
                    Send Email
                  </AnimatedButton>
                  <AnimatedButton
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    variant="secondary"
                  >
                    Call Me
                  </AnimatedButton>
                </div>

                <div className="mt-10 flex flex-wrap gap-3 border-t border-border/40 pt-10">
                  {socialMedia.map((link) => (
                    <motion.a
                      key={link.platform}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      whileHover={{ y: -3, scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/60 bg-surface/50 text-muted transition-colors hover:border-accent/40 hover:bg-accent/10 hover:text-foreground"
                    >
                      <SocialIcon platform={link.platform} />
                    </motion.a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border/60 bg-surface/50 px-4 py-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-xs font-medium tracking-wide text-muted">
                    Open to opportunities
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <InfoCard label="Location" value={location} />
                  <InfoCard label="Timezone" value={contact.timezone} />
                  <InfoCard
                    label="Current role"
                    value={`${currentRole.role} @ ${currentRole.company}`}
                  />
                  <InfoCard label="Response time" value={contact.responseTime} />
                </div>

                <div className="glass flex flex-1 flex-col rounded-2xl p-6">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                    Open to discussing
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {contact.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </SectionReveal>
      </div>
    </section>
  );
}
