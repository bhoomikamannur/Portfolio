import type { Project } from "@/data/projects";

export function CaseHero({ project }: { project: Project }) {
  return (
    <header className="shell pb-6 pt-10">
      <p className="eyebrow">{project.tags}</p>
      <h1 className="mt-3 text-[clamp(3rem,9vw,6.5rem)] font-black leading-none">{project.title}</h1>
      <p className="mt-4 text-xl text-muted">{project.subtitle}</p>
      <dl className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
        {project.meta.map(([label, value]) => (
          <div key={label}>
            <dt className="eyebrow">{label}</dt>
            <dd className="mt-1 text-sm">{value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
