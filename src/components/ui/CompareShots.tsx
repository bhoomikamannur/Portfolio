import { Shot } from "@/components/ui/Shot";
import type { ShotId } from "@/data/images";

/** Plain before and after pair. */
export function CompareShots({ before, after }: { before: ShotId; after: ShotId }) {
  return (<><Shot id={before} caption="Before" /><Shot id={after} caption="After" /></>);
}
