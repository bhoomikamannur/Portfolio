import { images, type ShotId } from "@/data/images";
import { ZoomImage } from "@/components/ui/ZoomImage";
import { findImage } from "@/lib/findImage";

type Props = { id: ShotId; caption?: string; className?: string; noZoom?: boolean };

/** A screenshot slot. Shows a labelled placeholder until the file exists. */
export function Shot({ id, caption, className = "", noZoom = false }: Props) {
  const { path, width, height, alt, frame } = images[id];
  const src = findImage(path);

  const screen = src ? (
    noZoom ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} width={width} height={height} loading="lazy" className="block h-auto w-full" />
    ) : (
      <ZoomImage src={src} alt={alt} width={width} height={height} />
    )
  ) : (
    <div
      role="img"
      aria-label={`${alt} (image not added yet)`}
      style={{ aspectRatio: `${width} / ${height}` }}
      className="flex flex-col items-center justify-center gap-2 bg-line/40 p-4 text-center"
    >
      <span className="font-label text-[13px] font-bold uppercase tracking-widest text-muted">{alt}</span>
      <code className="break-all text-[13px] text-muted">{path}.png</code>
    </div>
  );

  return (
    <figure className={`${frame === "phone" || frame === "bare" ? "mx-auto w-full max-w-[260px]" : "w-full"} ${className}`}>
      {frame === "phone" && (
        <div className="overflow-hidden rounded-[1.6rem] border-[3px] border-ink bg-ink">
          <div className="overflow-hidden rounded-[1.3rem] bg-paper">{screen}</div>
        </div>
      )}
      {frame === "browser" && (
        <div className="overflow-hidden rounded-xl border border-line bg-paper">
          <div aria-hidden className="flex gap-1.5 border-b border-line px-3 py-2">
            {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-line" />)}
          </div>
          {screen}
        </div>
      )}
      {frame === "bare" && <div className="overflow-hidden rounded-[1.25rem] shadow-[0_2px_14px_rgba(42,33,28,0.14)]">{screen}</div>}
      {frame === "plain" && <div className="overflow-hidden rounded-lg border border-line bg-paper">{screen}</div>}
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
