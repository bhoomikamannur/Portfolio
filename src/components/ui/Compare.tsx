"use client";

import { useState } from "react";

/** Drag to compare a before and after screen. Keyboard works through the range input. */
export function CompareSlider({ before, after, beforeAlt, afterAlt }: { before: string; after: string; beforeAlt: string; afterAlt: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="sm:col-span-2">
      <div className="relative mx-auto aspect-[1.414/1] w-full max-w-3xl select-none overflow-hidden rounded-lg border border-line bg-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt={afterAlt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt={beforeAlt} className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} loading="lazy" />
        <span className="pointer-events-none absolute left-3 top-3 rounded bg-ink/80 px-2 py-1 font-label text-[13px] font-bold text-cream">Before</span>
        <span className="pointer-events-none absolute right-3 top-3 rounded bg-ink/80 px-2 py-1 font-label text-[13px] font-bold text-cream">After</span>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-cream shadow" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream font-label text-sm font-bold text-ink shadow">↔</span>
        </div>
        <input
          type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare before and after"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-3 text-center text-sm text-muted">Drag to compare</p>
    </div>
  );
}
