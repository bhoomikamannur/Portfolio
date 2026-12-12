/** Layout building blocks used inside the MDX case studies. */
import { Children } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { DrawRule, Rise, StepLine } from "@/components/motion/Rise";

export function Section({ title, kicker, children }: { title: string; kicker?: string; children: React.ReactNode }) {
  return (
    <section className="shell py-12">
      <Reveal>
        {kicker && <p className="eyebrow mb-2">{kicker}</p>}
        <h2 className="text-3xl sm:text-4xl">{title}</h2>
        <DrawRule className="mb-8 mt-3 w-16" />
        {children}
      </Reveal>
    </section>
  );
}

export function Lead({ children }: { children: React.ReactNode }) {
  return <div className="mb-8 max-w-3xl text-xl leading-relaxed">{children}</div>;
}

const columns = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" };

export function Grid({ cols = 3, children }: { cols?: 2 | 3 | 4; children: React.ReactNode }) {
  return <div className={`grid grid-cols-1 items-start gap-5 ${columns[cols]}`}>{Children.map(children, (c, i) => <Rise index={i}>{c}</Rise>)}</div>;
}

export function Cards({ items, cols = 3 }: { items: string[][]; cols?: 2 | 3 | 4 }) {
  return (
    <ul className={`grid grid-cols-1 gap-x-6 gap-y-8 ${columns[cols]}`}>
      {items.map(([title, text], i) => (
        <Rise as="li" index={i} key={title} className="border-t-2 border-ink pt-3">
          <h3 className="text-xl">{title}</h3>
          <p className="mt-2 text-[15px] text-muted">{text}</p>
        </Rise>
      ))}
    </ul>
  );
}

export function Stats({ items }: { items: string[][] }) {
  return (
    <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([value, label], i) => (
        <Rise as="li" index={i} key={label} className="border-t-2 border-accent pt-3">
          <span className="font-display text-5xl font-black text-accent">{value}</span>
          <span className="mt-2 block text-sm">{label}</span>
        </Rise>
      ))}
    </ul>
  );
}

/** Rows that stack into labelled blocks on small screens. */
export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table className="w-full border-collapse text-left text-[15px]">
      <thead className="sr-only md:not-sr-only">
        <tr>{head.map((h) => <th key={h} className="eyebrow border-b-2 border-ink py-3 pr-4">{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join()} className="block border-b border-line py-4 md:table-row md:py-0">
            {row.map((cell, i) => (
              <td key={i} className={`block py-1 pr-4 align-top md:table-cell md:py-4 ${i === 0 ? "font-semibold" : ""}`}>
                <span className="mr-2 font-label text-[13px] font-bold uppercase tracking-wider text-muted md:hidden">{head[i]}</span>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Steps({ items }: { items: string[][] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
      {items.map(([title, text], i) => (
        <Rise as="li" index={i} key={title} className="relative pt-3">
          <StepLine index={i} />
          <span className="font-label text-[13px] font-bold text-accent">0{i + 1}</span>
          <h3 className="mt-1 text-lg">{title}</h3>
          <p className="mt-1 text-sm text-muted">{text}</p>
        </Rise>
      ))}
    </ol>
  );
}

export function Quote({ children, by }: { children: React.ReactNode; by?: string }) {
  return (
    <blockquote className="my-8 border-l-4 border-accent pl-6">
      <div className="font-display text-2xl italic sm:text-3xl">{children}</div>
      {by && <footer className="eyebrow mt-3">{by}</footer>}
    </blockquote>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return <div className="mt-5 text-sm italic text-muted">{children}</div>;
}

export function Action({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-full bg-accent px-6 py-3 font-label text-sm font-bold text-cream">
      {children}
    </a>
  );
}

export function BeforeAfter({ title, problem, decision, children }: { title: string; problem: string; decision: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <h3 className="mb-4 text-2xl">{title}</h3>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
      <dl className="mt-4 grid gap-5 sm:grid-cols-2">
        <div><dt className="eyebrow">Problem</dt><dd className="mt-1">{problem}</dd></div>
        <div><dt className="eyebrow">Decision</dt><dd className="mt-1">{decision}</dd></div>
      </dl>
    </div>
  );
}
