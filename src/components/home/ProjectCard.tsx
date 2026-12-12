import Link from "next/link";
import { Shot } from "@/components/ui/Shot";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index, featured = false }: { project: Project; index: number; featured?: boolean }) {
  const phones = project.covers.length > 1;
  return (
    <Link href={`/work/${project.slug}/`} className={`card group flex h-full flex-col overflow-hidden !p-0 transition duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[0_10px_24px_-14px_rgba(42,33,28,0.35)] ${featured ? "md:flex-row" : ""}`}>
      <div className={`flex items-center justify-center gap-4 overflow-hidden px-6 pt-6 ${featured ? "aspect-[16/10] md:w-[58%] md:flex-none md:aspect-auto md:pb-6" : "aspect-[16/10]"}`}>
        {project.covers.map((id) => (
          <Shot key={id} id={id} noZoom className={`transition-transform duration-500 group-hover:scale-[1.03] ${phones ? "!mx-0 !w-[32%] !max-w-none self-start" : ""}`} />
        ))}
      </div>
      <div className={`flex flex-1 flex-col border-t border-line p-6 ${featured ? "md:justify-center md:border-l md:border-t-0 md:p-10" : ""}`}>
        <p className="font-label text-[13px] font-bold uppercase tracking-widest" style={{ color: project.accent }}>
          0{index + 1}
        </p>
        <h3 className={`mt-2 ${featured ? "text-4xl md:text-5xl" : "text-3xl"}`}>{project.title}</h3>
        <p className="mt-1 font-label text-[13px] uppercase tracking-wider text-muted">{project.tags}</p>
        <p className="mt-3">{project.summary}</p>
        <p className="mt-1 text-sm text-muted">{project.team}</p>
        <span className="mt-5 font-label text-sm font-bold group-hover:underline">Case study <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
      </div>
    </Link>
  );
}
