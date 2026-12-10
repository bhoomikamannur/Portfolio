"use client";

import { motion, useScroll } from "framer-motion";

/** The one scroll-linked element: reading progress along the top edge. */
export function GrowthLine() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-terracotta"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
