import { About } from "@/components/home/About";
import { Hero } from "@/components/home/Hero";
import { ProjectCard } from "@/components/home/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="projects" className="shell scroll-mt-6">
        <h2 className="mb-8 text-4xl sm:text-5xl">Projects</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} className={i === 0 ? "md:col-span-3" : ""}><ProjectCard project={p} index={i} featured={i === 0} /></Reveal>
          ))}
        </div>
      </section>
      <About />
    </>
  );
}
