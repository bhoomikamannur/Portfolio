"use client";
import { useRef } from "react";

/** Click an image to see it larger in a native dialog. Escape or click outside closes it. */
export function ZoomImage({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} aria-label={`Enlarge: ${alt}`} className="block w-full cursor-zoom-in">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={width} height={height} loading="lazy" className="block h-auto w-full" />
      </button>
      <dialog
        ref={ref}
        onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
        className="m-auto max-h-[92vh] max-w-[92vw] overflow-auto rounded-lg bg-paper p-2 backdrop:bg-ink/70"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="block h-auto max-h-[86vh] w-auto max-w-full" />
        <button type="button" onClick={() => ref.current?.close()} className="mt-2 block min-h-[44px] w-full font-label text-sm font-bold">Close</button>
      </dialog>
    </>
  );
}
