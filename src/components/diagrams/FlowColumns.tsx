/** Parallel vertical flows, e.g. one column per task or per user type. */
export type Flow = { title: string; steps: string[][] };

export function FlowColumns({ flows }: { flows: Flow[] }) {
  return (
    <div className={`grid gap-6 ${flows.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {flows.map((flow) => (
        <div key={flow.title}>
          <h3 className="mb-3 rounded-lg bg-accent px-4 py-2 text-lg text-cream">{flow.title}</h3>
          <ol>
            {flow.steps.map(([name, detail], i) => (
              <li key={name + i}>
                {i > 0 && <div aria-hidden className="mx-auto h-4 w-px bg-ink/40" />}
                <div className="rounded-lg border border-line bg-paper px-4 py-3">
                  <p className="font-label text-sm font-bold">{name}</p>
                  <p className="text-sm text-muted">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
