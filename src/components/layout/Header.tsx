import Link from "next/link";
import { site } from "@/data/site";

export function Header() {
  return (
    <header className="shell flex flex-wrap items-center justify-between gap-3 py-6">
      <Link href="/" className="font-display text-lg font-semibold">{site.name}</Link>
      <nav aria-label="Main" className="flex gap-5 font-label text-sm font-semibold">
        <Link href="/#projects" className="hover:text-clay">Projects</Link>
        <Link href="/#about" className="hover:text-clay">About me</Link>
        <a href={site.links.resume} target="_blank" rel="noreferrer" className="hover:text-clay">Resume ↗</a>
        <a href="#contact" className="hover:text-clay">Contact</a>
      </nav>
    </header>
  );
}
