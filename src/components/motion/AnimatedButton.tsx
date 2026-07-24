"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";

type AnimatedButtonProps = HTMLMotionProps<"a"> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variantStyles = {
  primary:
    "bg-accent text-accent-foreground shadow-lg shadow-accent/20 hover:shadow-accent/30",
  secondary:
    "border border-border/80 bg-surface/50 text-foreground backdrop-blur-sm hover:border-accent/40 hover:bg-surface",
  ghost: "text-muted hover:text-foreground",
};

export function AnimatedButton({
  children,
  variant = "primary",
  className = "",
  ...props
}: AnimatedButtonProps) {
  return (
    <motion.a
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-shadow ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.a>
  );
}
