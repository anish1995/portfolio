"use client";

import { motion } from "framer-motion";

type FooterProps = {
  name: string;
};

export function Footer({ name }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-muted">
          © {year} {name}. Crafted with precision.
        </p>
        <motion.a
          href="#"
          className="text-sm font-medium text-muted"
          whileHover={{ y: -2, color: "var(--accent)" }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          Back to top ↑
        </motion.a>
      </div>
    </footer>
  );
}
