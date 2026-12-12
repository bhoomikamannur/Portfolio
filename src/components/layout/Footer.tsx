import { site } from "@/data/site";

const contacts = [
  ["Email", site.email, `mailto:${site.email}`],
  ["LinkedIn", "linkedin.com/in/bhoomika-mannur", site.links.linkedin],
  ["GitHub", "github.com/bhoomikamannur", site.links.github],
  ["Resume", "View resume ↗", site.links.resume],
];

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 mt-24 bg-forest text-cream">
      <div className="shell grid gap-10 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-4xl sm:text-5xl">Contact</h2>
          <p className="mt-4 font-label font-semibold">{site.availability}.</p>
          <p className="mt-3 max-w-md text-cream/85">
            If you’re working on something that sits between design and technology, or think my work might fit what
            you’re building, I’d love to talk.
          </p>
        </div>
        <dl className="grid content-start gap-4">
          {contacts.map(([label, text, href]) => (
            <div key={label} className="border-b border-cream/25 pb-3">
              <dt className="font-label text-[13px] uppercase tracking-widest text-cream/70">{label}</dt>
              <dd><a href={href} className="break-words underline-offset-4 hover:underline">{text}</a></dd>
            </div>
          ))}
        </dl>
      </div>
    </footer>
  );
}
