import { DrawRule, Rise } from "@/components/motion/Rise";
import { about, background } from "@/data/profile";

const entries = [
  ["Education", [background.education]],
  ["Experience", background.experience],
  ["Leadership", [background.leadership]],
] as const;

export function About() {
  return (
    <section id="about" className="shell scroll-mt-20 pt-24">
      <div>
        <h2 className="text-4xl sm:text-5xl">About me</h2>
        <DrawRule className="mb-10 mt-3 w-20" />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <Rise><p className="font-display text-2xl leading-snug sm:text-3xl">{about.statement}</p></Rise>
            <div className="mt-8 grid max-w-2xl gap-5">
              {about.paragraphs.map((p, i) => <Rise key={p} index={i}><p>{p}</p></Rise>)}
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {about.focus.map((f, i) => (
                <Rise as="li" index={i} key={f} className="rounded-full border border-ink px-4 py-1.5 font-label text-sm font-semibold">{f}</Rise>
              ))}
            </ul>
          </div>
          <div>
            {entries.map(([label, list], i) => (
              <Rise index={i} key={label} className="border-t border-line py-5">
                <p className="eyebrow">{label}</p>
                {list.map((e) => (
                  <div key={e.title} className="mt-3 first:mt-1">
                    <h3 className="text-lg">{e.title}</h3>
                    <p className="text-sm text-muted">{e.meta}</p>
                    <p className="mt-1 text-[15px]">{e.detail}</p>
                  </div>
                ))}
              </Rise>
            ))}
            <Rise index={3} className="border-t border-line py-5">
              <p className="eyebrow">Skills</p>
              <dl className="mt-2 grid gap-2">
                {background.skills.map(([k, v]) => (
                  <div key={k}><dt className="font-label text-sm font-bold">{k}</dt><dd className="text-[15px]">{v}</dd></div>
                ))}
              </dl>
            </Rise>
          </div>
        </div>
      </div>
    </section>
  );
}
