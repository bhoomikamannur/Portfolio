import { notFound } from "next/navigation";
import { flags } from "@/data/site";

/** Off by default. Add your statement below, then set flags.whyMdes = true. */
export default function WhyMdes() {
  if (!flags.whyMdes) notFound();
  return (
    <section className="shell max-w-3xl py-10">
      <h1 className="text-5xl font-black">Why MDes</h1>
      <p className="mt-6">Add your statement here.</p>
    </section>
  );
}
