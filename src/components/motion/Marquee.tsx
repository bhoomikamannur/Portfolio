const items = ["User research", "Wireframing", "Prototyping", "Usability testing", "Figma", "React", "Next.js", "Flutter", "Node.js", "Accessibility"];

/** Slow scrolling strip of skills. Pauses on hover; static for reduced motion. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-8 whitespace-nowrap font-label text-sm font-bold uppercase tracking-wider">
          {t}<span className="text-terracotta">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group mb-20 overflow-hidden border-y border-ink/80 py-4" role="presentation">
      <div className="marquee-track flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}{row(true)}
      </div>
    </div>
  );
}
