/** Simple text mind map: a root and nested branches, drawn with borders. */
export type MindNode = { label: string; note?: string; children?: MindNode[] };

function Branch({ node, depth }: { node: MindNode; depth: number }) {
  return (
    <li className="relative">
      <div
        className={`inline-block rounded-lg border px-3 py-1.5 text-sm ${
          node.note ? "border-accent/60 bg-accent/10" : "border-line bg-paper"
        } ${depth === 0 ? "font-label font-bold" : ""}`}
      >
        {node.label}
      </div>
      {node.note && <p className="mt-1 max-w-md text-xs italic text-muted">{node.note}</p>}
      {node.children && node.children.every((c) => !c.children) ? (
        <ul className="ml-4 mt-2 flex flex-wrap gap-2 border-l border-ink/30 pl-4 sm:ml-6 sm:pl-6">
          {node.children.map((c) => (
            <Branch key={c.label} node={c} depth={depth + 1} />
          ))}
        </ul>
      ) : (
        node.children && (
          <ul className="ml-4 mt-2 space-y-2 border-l border-ink/30 pl-4 sm:ml-6 sm:pl-6">
            {node.children.map((c) => (
              <Branch key={c.label} node={c} depth={depth + 1} />
            ))}
          </ul>
        )
      )}
    </li>
  );
}

export function MindMap({ root }: { root: MindNode }) {
  return (
    <div className="rounded-2xl border border-line bg-paper/60 p-5 sm:p-8">
      <ul>
        <Branch node={root} depth={0} />
      </ul>
    </div>
  );
}
