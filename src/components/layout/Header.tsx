"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const links = [
  { href: "/#projects", id: "projects", label: "Projects" },
  { href: "/#about", id: "about", label: "About" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["projects", "about", "contact"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const link = (id: string) =>
    `relative inline-flex min-h-[44px] items-center hover:text-clay after:absolute after:inset-x-0 after:bottom-2 after:h-[2px] after:origin-left after:bg-terracotta after:transition-transform after:duration-300 ${
      active === id ? "after:scale-x-100" : "after:scale-x-0"
    }`;

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md transition-[background-color,border-color] duration-300 ${
        scrolled ? "border-b border-line/70 bg-cream/70" : "border-b border-transparent bg-cream/0"
      }`}
    >
      <div className="shell flex items-center justify-between gap-3 py-1">
        <Link href="/" className="whitespace-nowrap font-display text-lg font-semibold"><span className="sm:hidden">Bhoomika</span><span className="hidden sm:inline">{site.name}</span></Link>
        <nav aria-label="Main" className="flex gap-x-3 whitespace-nowrap font-label text-[13px] font-semibold sm:gap-x-6 sm:text-sm">
          {links.map((l) => (
            <Link key={l.id} href={l.href} className={link(l.id)}>{l.label}</Link>
          ))}
          <a href={site.links.resume} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center hover:text-clay">Resume ↗</a>
          <Link href="/#contact" className={link("contact")}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}
