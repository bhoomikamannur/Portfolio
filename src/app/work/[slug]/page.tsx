import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseHero } from "@/components/case-study/CaseHero";
import { Shot } from "@/components/ui/Shot";
import { caseStudies } from "@/content/work";
import { getProject, nextProject, projects } from "@/data/projects";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getProject(params.slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default function CaseStudy({ params }: Props) {
  const project = getProject(params.slug);
  if (!project) notFound();
  const Body = caseStudies[project.slug];
  const next = nextProject(project.slug);
  const phones = project.covers.length > 1;

  return (
    <article style={{ "--accent": project.accent } as React.CSSProperties}>
      <CaseHero project={project} />
      <div className={`shell py-6 ${phones ? "flex justify-center gap-6" : ""}`}>
        {project.covers.map((id) => <Shot key={id} id={id} className={phones ? "!mx-0" : ""} />)}
      </div>
      <Body />
      <nav aria-label="Next" className="shell mt-10 border-t border-line pt-8">
        <Link href={next ? `/work/${next.slug}/` : "/#projects"} className="font-display text-3xl hover:text-accent">
          {next ? `Next case study: ${next.title} →` : "Back to all projects →"}
        </Link>
      </nav>
    </article>
  );
}
