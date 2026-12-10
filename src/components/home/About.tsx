import { Reveal } from "@/components/motion/Reveal";
import { about, background } from "@/data/profile";

const entries = [
  ["Education", background.education],
  ["Experience", background.experience],
  ["Leadership", background.leadership],
  ["Sports", background.sports],
] as const;

export function About() {
  return (
    <section id="about" className="shell scroll-mt-6 pt-24">
      <Reveal>
        <h2 className="mb-10 text-4xl sm:text-5xl">About me</h2>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <p className="font-display text-2xl leading-snug sm:text-3xl">{about.statement}</p>
            <div className="mt-8 grid max-w-2xl gap-5">
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {about.focus.map((f) => (
                <li key={f} className="rounded-full border border-ink px-4 py-1.5 font-label text-sm font-semibold">{f}</li>
              ))}
            </ul>
          </div>
          <div>
            {entries.map(([label, e]) => (
              <div key={label} className="border-t border-line py-5">
                <p className="eyebrow">{label}</p>
                <h3 className="mt-1 text-lg">{e.title}</h3>
                <p className="text-sm text-muted">{e.meta}</p>
                <p className="mt-1 text-[15px]">{e.detail}</p>
              </div>
            ))}
            <div className="border-t border-line py-5">
              <p className="eyebrow">Skills</p>
              <dl className="mt-2 grid gap-2">
                {background.skills.map(([k, v]) => (
                  <div key={k}><dt className="font-label text-sm font-bold">{k}</dt><dd className="text-[15px]">{v}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
