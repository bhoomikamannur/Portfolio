import { existsSync } from "node:fs";
import path from "node:path";

/** Server only: returns the public URL of an image if the file has been added. */
export function findImage(base: string): string | null {
  for (const ext of ["webp", "png", "jpg", "jpeg"]) {
    const file = path.join(process.cwd(), "public", "images", `${base}.${ext}`);
    if (existsSync(file)) return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/${base}.${ext}`;
  }
  return null;
}
