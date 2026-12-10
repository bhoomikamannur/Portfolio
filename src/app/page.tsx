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
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug}><ProjectCard project={p} index={i} /></Reveal>
          ))}
        </div>
      </section>
      <About />
    </>
  );
}
