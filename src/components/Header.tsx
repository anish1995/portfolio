"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import type { NavLink } from "@/types/portfolio";

type HeaderProps = {
  name: string;
  navLinks: NavLink[];
};

export function Header({ name, navLinks }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const headerBg = useTransform(
    scrollY,
    [0, 80],
    ["rgba(6, 6, 10, 0)", "rgba(6, 6, 10, 0.85)"]
  );
  const headerBorder = useTransform(
    scrollY,
    [0, 80],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.06)"]
  );

  return (
    <motion.header
      style={{
        backgroundColor: headerBg,
        borderBottomColor: headerBorder,
      }}
      className="fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-lg font-semibold tracking-tight text-foreground"
          whileHover={{ scale: 1.02 }}
        >
          {name.split(" ")[0]}
          <span className="text-accent">.</span>
        </motion.a>

        <ul className="hidden items-center gap-10 md:flex">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <a
                href={link.href}
                className="group relative text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            </motion.li>
          ))}
        </ul>

        <motion.button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          whileTap={{ scale: 0.9 }}
        >
          <span
            className={`absolute block h-px w-5 bg-foreground transition-all duration-300 ${isOpen ? "rotate-45" : "-translate-y-1.5"}`}
          />
          <span
            className={`absolute block h-px w-5 bg-foreground transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`absolute block h-px w-5 bg-foreground transition-all duration-300 ${isOpen ? "-rotate-45" : "translate-y-1.5"}`}
          />
        </motion.button>
      </nav>

      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="overflow-hidden border-t border-border/40 md:hidden"
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-foreground"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.header>
  );
}
