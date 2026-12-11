import { site } from "@/data/site";

export function Hero() {
  const [first, last] = site.name.split(" ");
  return (
    <section className="shell grid gap-10 pb-20 pt-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end lg:pt-20">
      <div className="min-w-0">
        <p className="eyebrow">{site.role} · Portfolio 2026</p>
        <h1 className="mt-4 text-[clamp(2.3rem,13vw,3.6rem)] font-black uppercase leading-[0.9] sm:text-[clamp(3.6rem,10vw,6rem)] lg:text-[clamp(3.6rem,6vw,5.5rem)]">
          {first}<br /><span className="text-terracotta">{last}</span>
        </h1>
      </div>
      <div className="border-l-2 border-terracotta pl-6">
        <p className="text-xl leading-relaxed sm:text-2xl">{site.hero}</p>
        <p className="mt-6 inline-block max-w-full rounded-full border border-forest px-4 py-1.5 font-label text-[12px] font-bold uppercase tracking-wider text-forest">
          {site.availability}
        </p>
      </div>
    </section>
  );
}
