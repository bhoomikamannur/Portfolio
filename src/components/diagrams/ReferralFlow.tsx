const destinations = [
  ["Room 4", "Psychiatric Social Work"],
  ["Rooms 5 & 6", "Clinical Psychology"],
  ["Room 7", "Psychiatry · De-addiction"],
  ["Room 9", "Neurology OPD"],
  ["CAP Department", "Referral destination"],
];

function Node({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-lg border border-line bg-paper px-4 py-3 text-center">
      <p className="font-label text-sm font-bold">{title}</p>
      <p className="text-sm text-muted">{text}</p>
    </div>
  );
}

const Arrow = () => <p aria-hidden className="py-1 text-center text-accent">↓</p>;

export function ReferralFlow() {
  return (
    <figure>
      <div className="mx-auto max-w-sm">
        <Node title="Receptionist" text="Register or UHID lookup" />
        <Arrow />
        <Node title="Rooms 2 & 3" text="Initial psychiatric consultation" />
        <Arrow />
      </div>
      <div className="grid gap-3 border-t-2 border-accent pt-3 sm:grid-cols-3 lg:grid-cols-5">
        {destinations.map(([t, d]) => <Node key={t} title={t} text={d} />)}
      </div>
      <Arrow />
      <div className="mx-auto max-w-sm">
        <Node title="Back to Rooms 2 / 3" text="Referred back to origin, with continuity across the journey" />
        <Arrow />
        <Node title="Final decision" text="Admit, medication, external referral, or complete" />
      </div>
      <figcaption className="mt-5 text-sm italic text-muted">
        Redrawn from the team’s DIMHANS workflow wireframe. Follow-up Rooms 10–12 refer on to the same specialities.
      </figcaption>
    </figure>
  );
}
