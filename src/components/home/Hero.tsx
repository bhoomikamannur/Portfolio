"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";

const HIGHLIGHT = "work harder than it should";

/** Letters lift slightly on hover. Whole word stays one accessible string. */
function Letters({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split("").map((c, i) => (
          <span key={i} className="inline-block transition-transform duration-200 hover:[color:var(--swap,#C56A4D)]">{c}</span>
        ))}
      </span>
    </>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const [first, last] = site.name.split(" ");
  const [before, after] = site.hero.split(HIGHLIGHT);
  const hl = HIGHLIGHT;
  const rise = (i: number) => ({
    initial: reduce ? false : { y: "105%" },
    animate: { y: 0 },
    transition: { duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  });
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  return (
    <section className="relative shell grid gap-10 pb-20 pt-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end lg:pt-20">
      <div className="min-w-0">
        <motion.p className="eyebrow" {...fade(0)}>{site.role} · Portfolio 2026</motion.p>
        <h1 className="mt-4 text-[clamp(2.3rem,13vw,3.6rem)] font-black uppercase leading-[0.9] sm:text-[clamp(3.6rem,10vw,6rem)] lg:text-[clamp(3.6rem,6vw,5.5rem)]">
          <span className="block overflow-hidden pb-[0.08em]"><motion.span className="block" {...rise(0)}><Letters text={first} /></motion.span></span>
          <span className="block overflow-hidden pb-[0.08em]"><motion.span className="block text-terracotta [--swap:#2A211C]" {...rise(1)}><Letters text={last} /></motion.span></span>
        </h1>
      </div>
      <div className="border-l-2 border-terracotta pl-6">
        <motion.p className="text-xl leading-relaxed sm:text-2xl" {...fade(0.5)}>
          {before}
          {hl}
          {after}
        </motion.p>
        <motion.p className="mt-6 inline-block max-w-full rounded-full border border-forest px-4 py-1.5 font-label text-[12px] font-bold uppercase tracking-wider text-forest" {...fade(0.8)}>
          {site.availability}
        </motion.p>
      </div>
    </section>
  );
}
