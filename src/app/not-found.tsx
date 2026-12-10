import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell py-24">
      <h1 className="text-5xl">Page not found</h1>
      <Link href="/" className="mt-6 inline-block underline">Back home</Link>
    </section>
  );
}
