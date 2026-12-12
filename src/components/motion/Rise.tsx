"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = { children: React.ReactNode; index?: number; className?: string; as?: "div" | "li" };

/** One item rising into place. Pass index to stagger siblings. */
export function Rise({ children, index = 0, className, as = "div" }: Props) {
  const reduce = useReducedMotion();
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 36, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay: Math.min(index, 5) * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

/** A rule that draws itself left to right. */
export function DrawRule({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className={`h-[3px] origin-left bg-terracotta ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

/** Top border of a process step; steps draw in one after another. */
export function StepLine({ index }: { index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent"
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.2 + index * 0.25, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
