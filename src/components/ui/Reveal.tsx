"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export type RevealVariant = "up" | "left" | "right" | "scale" | "blur" | "mask";

const EASE = [0.22, 1, 0.36, 1] as const;

const HIDDEN = {
  up: { opacity: 0, y: 40 },
  left: { opacity: 0, x: -40 },
  right: { opacity: 0, x: 40 },
  scale: { opacity: 0, scale: 0.92 },
  blur: { opacity: 0, y: 20, filter: "blur(12px)" },
  mask: { y: "110%" },
} as const;

const SHOWN = {
  up: { opacity: 1, y: 0 },
  left: { opacity: 1, x: 0 },
  right: { opacity: 1, x: 0 },
  scale: { opacity: 1, scale: 1 },
  blur: { opacity: 1, y: 0, filter: "blur(0px)" },
  mask: { y: "0%" },
} as const;

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  /** Re-play the animation each time it scrolls into view. */
  repeat?: boolean;
}

/**
 * Animates its children in when they scroll into view.
 * `mask` clips the content and slides it up from behind a line, good for headings.
 * Reduced-motion users get no transform (see MotionConfig in ClientWrapper).
 */
export function Reveal({ children, variant = "up", delay = 0, duration = 0.8, className, repeat = false }: RevealProps) {
  const motionDiv = (
    <motion.div
      initial={HIDDEN[variant]}
      whileInView={SHOWN[variant]}
      viewport={{ once: !repeat, margin: "0px 0px -12% 0px" }}
      transition={{ duration, delay, ease: EASE }}
      className={variant === "mask" ? undefined : className}
    >
      {children}
    </motion.div>
  );
  if (variant !== "mask") return motionDiv;
  return <div className={`overflow-hidden ${className ?? ""}`}>{motionDiv}</div>;
}

const containerVariants = (stagger: number, delayChildren: number) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** Children wrapped in <StaggerItem> appear one after the other on scroll. */
export function Stagger({
  children,
  className,
  stagger = 0.08,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  return (
    <motion.div
      variants={containerVariants(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
