import { About } from "@/components/home/About";
import { Hero } from "@/components/home/Hero";
import { ProjectCard } from "@/components/home/ProjectCard";
import { Marquee } from "@/components/motion/Marquee";
import { DrawRule } from "@/components/motion/Rise";
import { Tilt } from "@/components/motion/Tilt";
import { Reveal } from "@/components/motion/Reveal";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <section id="projects" className="shell scroll-mt-20">
        <h2 className="text-4xl sm:text-5xl">Projects</h2>
        <DrawRule className="mb-8 mt-3 w-20" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i > 0 ? (i - 1) * 0.1 : 0} className={i === 0 ? "md:col-span-3" : ""}><Tilt className="h-full"><ProjectCard project={p} index={i} featured={i === 0} /></Tilt></Reveal>
          ))}
        </div>
      </section>
      <About />
    </>
  );
}
