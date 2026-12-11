import Link from "next/link";
import { site } from "@/data/site";

export function Header() {
  return (
    <header className="shell flex flex-wrap items-center justify-between gap-3 py-2">
      <Link href="/" className="font-display text-lg font-semibold">{site.name}</Link>
      <nav aria-label="Main" className="flex gap-x-5 font-label text-sm font-semibold">
        <Link href="/#projects" className="inline-flex min-h-[44px] items-center hover:text-clay">Projects</Link>
        <Link href="/#about" className="inline-flex min-h-[44px] items-center hover:text-clay">About me</Link>
        <a href={site.links.resume} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center hover:text-clay">Resume ↗</a>
        <a href="#contact" className="inline-flex min-h-[44px] items-center hover:text-clay">Contact</a>
      </nav>
    </header>
  );
}
