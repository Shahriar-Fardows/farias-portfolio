import type { Block } from "@/data/proposal";
import { Placeholder } from "@/components/ui/Placeholder";

// Renders one content block of the proposal. Tables scroll sideways on phones instead of squashing.
export function ProposalBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p className="text-[17px] leading-[1.7] text-ink-2">{block.text}</p>;

    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag className="grid gap-3">
          {block.items.map((item, index) => (
            <li key={item} className="grid grid-cols-[36px_1fr] gap-2 border-b border-line pb-3 text-[17px] leading-[1.6]">
              <span className="font-mono text-[13px] leading-[1.9] text-accent-2">
                {block.ordered ? String(index + 1).padStart(2, "0") : "—"}
              </span>
              {item}
            </li>
          ))}
        </Tag>
      );
    }

    case "defs":
      return (
        <dl className="border-t border-line">
          {block.items.map((item) => (
            <div key={item.term} className="grid gap-1 border-b border-line py-4 md:grid-cols-[180px_1fr] md:gap-6">
              <dt className="font-bold text-ink">{item.term}</dt>
              <dd className="text-[16.5px] leading-[1.6] text-ink-2">{item.text}</dd>
            </div>
          ))}
        </dl>
      );

    case "steps":
      return (
        <ol data-scrub="stagger" className="grid gap-4 sm:grid-cols-2">
          {block.items.map((step) => (
            <li key={step.label} className="flex flex-col rounded-[var(--r-md)] border border-line bg-surface-1 p-6">
              <span className="font-heading text-[48px] leading-[0.8] text-accent-2">{step.label}</span>
              <h4 className="font-heading mt-6 text-[22px] leading-[1.15]">{step.title}</h4>
              <p className="mt-2 text-[15.2px] leading-[1.55] text-ink-2">{step.text}</p>
            </li>
          ))}
        </ol>
      );

    case "groups":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {block.items.map((group, index) => (
            <div
              key={group.title}
              className={`rounded-[var(--r-md)] p-6 ${index === 0 ? "bg-accent text-accent-ink" : "border border-line bg-surface-1"}`}
            >
              <h4 className="font-heading text-[22px] leading-[1.15]">{group.title}</h4>
              <ul className="mt-4 grid gap-2">
                {group.items.map((item) => (
                  <li key={item} className={`flex gap-2.5 text-[15.2px] leading-[1.5] ${index === 0 ? "" : "text-ink-2"}`}>
                    <span aria-hidden className={`mt-[0.55em] size-1.5 shrink-0 rounded-full ${index === 0 ? "bg-accent-ink" : "bg-accent-2"}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "table":
      return (
        <div className="overflow-x-auto rounded-[var(--r-md)] border border-line">
          <table className={`w-full border-collapse text-left text-[14px] sm:text-[15.2px] ${block.head.length > 3 ? "min-w-[640px]" : ""}`}>
            <caption className="border-b border-line bg-surface-1 px-3 py-3 sm:px-5 text-left font-bold text-ink">{block.caption}</caption>
            <thead>
              <tr className="border-b border-line">
                {block.head.map((cell, i) => (
                  <th
                    key={cell}
                    scope="col"
                    className={`px-3 py-3 font-mono sm:px-5 text-[12px] font-normal uppercase tracking-[0.04em] text-ink-3 ${
                      block.numeric?.includes(i) ? "text-right" : ""
                    }`}
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => {
                const isSub = row[0] === "Subtotal" || row[0] === "Contingency";
                return (
                  <tr key={row[0]} className={`border-b border-line last:border-b-0 ${isSub ? "bg-surface-1" : ""}`}>
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={`px-3 py-3 align-top sm:px-5 leading-[1.5] ${i === 0 ? "font-bold text-ink" : "text-ink-2"} ${
                          block.numeric?.includes(i) ? "text-right tabular-nums" : ""
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
            {block.foot && (
              <tfoot>
                <tr className="bg-accent text-accent-ink">
                  {block.foot.map((cell, i) => (
                    <td
                      key={i}
                      className={`px-3 py-4 font-heading sm:px-5 text-[18px] ${block.numeric?.includes(i) ? "text-right tabular-nums" : ""}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      );

    case "note":
      return (
        <p
          className={`flex flex-col items-start gap-3 rounded-[var(--r-sm)] p-5 text-[15.2px] leading-[1.55] sm:flex-row ${
            block.placeholder ? "border border-dashed border-accent text-ink-2" : "bg-surface-1 text-ink-3"
          }`}
        >
          {block.placeholder && <Placeholder />}
          <span>{block.text}</span>
        </p>
      );
  }
}
