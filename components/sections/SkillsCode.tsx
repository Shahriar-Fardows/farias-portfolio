"use client";

import { useState } from "react";

import type { SkillGroup } from "@/data/profile";
import { Placeholder } from "@/components/ui/Placeholder";

// Faria's skills twice: as source and as output. Left, a dark code editor with `skills.ts` — the
// lines type themselves in as the editor scrolls up (data-scrub="type"). Right, the same data
// rendered as four rows. Pointing at a group in either place lights it up in both: the code line
// gets a magenta highlight, the row lifts onto a white card, and the status bar reports the line.
type Token = { text: string; kind: "kw" | "key" | "str" | "punc" | "comment" | "plain" };

const tone: Record<Token["kind"], string> = {
  kw: "text-[var(--code-keyword)]",
  key: "text-accent-2",
  str: "text-ink",
  punc: "text-ink-3",
  comment: "text-ink-3 italic",
  plain: "text-ink-2",
};

export function SkillsCode({ groups }: { groups: SkillGroup[] }) {
  const [active, setActive] = useState<number | null>(null);
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  const hasPlaceholder = groups.some((group) => group.placeholder);

  // Source lines; `group` ties a line to its rendered row.
  const lines: { tokens: Token[]; group?: number }[] = [
    { tokens: [{ text: "// skills.ts — Faria Rahman, CSE @ Presidency University", kind: "comment" }] },
    {
      tokens: [
        { text: "export const ", kind: "kw" },
        { text: "skills", kind: "plain" },
        { text: " = {", kind: "punc" },
      ],
    },
    ...groups.map((group, index) => ({
      group: index,
      tokens: [
        { text: "  ", kind: "plain" as const },
        { text: group.code, kind: "key" as const },
        { text: ": [", kind: "punc" as const },
        ...group.items.flatMap((item, i) => [
          { text: `"${item}"`, kind: "str" as const },
          ...(i < group.items.length - 1 ? [{ text: ", ", kind: "punc" as const }] : []),
        ]),
        { text: "],", kind: "punc" as const },
      ],
    })),
    {
      tokens: [
        { text: "} ", kind: "punc" },
        { text: "as const", kind: "kw" },
        { text: ";", kind: "punc" },
      ],
    },
    { tokens: [] },
    hasPlaceholder
      ? { tokens: [{ text: "// TODO: placeholder list — Faria to confirm", kind: "comment" }] }
      : { tokens: [{ text: `// ${total} skills and counting`, kind: "comment" }] },
  ];

  const activeLine = active === null ? null : lines.findIndex((line) => line.group === active) + 1;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10" onMouseLeave={() => setActive(null)}>
      {/* Editor */}
      <figure
        data-surface="dark"
        aria-label="Skills as a TypeScript file"
        className="flex flex-col overflow-hidden rounded-[var(--r-md)] border-[1.5px] border-edge bg-bg shadow-[6px_6px_0_0_var(--accent)] lg:col-span-7"
      >
        <div className="flex items-end justify-between border-b border-line bg-surface-1 pl-2 pr-4">
          <div className="flex">
            <span className="relative border-x border-line bg-bg px-4 py-3 font-mono text-[12.5px] text-ink">
              <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] bg-accent" />
              skills.ts
            </span>
            <span className="px-4 py-3 font-mono text-[12.5px] text-ink-3 max-sm:hidden">about.md</span>
          </div>
          <span className="pb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">TypeScript</span>
        </div>

        <div className="flex-1 overflow-x-auto py-4">
          <ol data-scrub="type" className="min-w-max font-mono text-[12px] leading-[2.1] md:text-[13px]">
            {lines.map((line, index) => {
              const grouped = line.group !== undefined;
              const lit = grouped && line.group === active;
              return (
                <li
                  key={index}
                  onMouseEnter={grouped ? () => setActive(line.group!) : undefined}
                  className={`relative grid grid-cols-[48px_1fr] pr-6 transition-colors duration-[var(--d-slow)] ${
                    lit ? "bg-accent/25" : grouped ? "hover:bg-surface-2" : ""
                  }`}
                >
                  <span
                    aria-hidden
                    className={`select-none pr-4 text-right tabular-nums transition-colors duration-[var(--d-slow)] ${lit ? "text-ink" : "text-ink-3/60"}`}
                  >
                    {index + 1}
                  </span>
                  <span data-line className="whitespace-pre">
                    {line.tokens.length === 0
                      ? " "
                      : line.tokens.map((token, i) => (
                          <span key={i} className={tone[token.kind]}>
                            {/* One span per character, so the scroll can type them in one by one. */}
                            {Array.from(token.text).map((char, c) => (
                              <span key={c} data-char>
                                {char}
                              </span>
                            ))}
                          </span>
                        ))}
                  </span>
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 left-0 w-[3px] bg-accent transition-opacity duration-[var(--d-slow)] ${lit ? "opacity-100" : "opacity-0"}`}
                  />
                </li>
              );
            })}
          </ol>
        </div>

        <figcaption className="flex items-center justify-between gap-4 bg-accent px-4 py-1.5 font-mono text-[11.5px] text-accent-ink">
          <span>{activeLine ? `Ln ${activeLine} · ${groups[active!].title}` : "Ln 1 · skills.ts"}</span>
          <span className="max-sm:hidden">
            {groups.length} groups · {total} skills · UTF-8
          </span>
        </figcaption>
      </figure>

      {/* Output */}
      <div className="lg:col-span-5">
        <p className="flex items-center justify-between font-mono text-[12px] text-ink-3">
          <span>
            <span className="text-accent">▸</span> output
          </span>
          {hasPlaceholder && <Placeholder label="Placeholder · confirm" />}
        </p>
        <ol data-scrub="stagger" className="mt-4 grid gap-2">
          {groups.map((group, index) => {
            const lit = index === active;
            return (
              <li
                key={group.title}
                onMouseEnter={() => setActive(index)}
                onClick={() => setActive(lit ? null : index)}
                className={`cursor-default rounded-[var(--r-sm)] border-[1.5px] p-4 transition-[background-color,border-color,box-shadow,transform] duration-[var(--d-slower)] ease-[var(--ease-out)] md:p-5 ${
                  lit
                    ? "-translate-x-1 -translate-y-1 border-edge bg-surface-1 shadow-[var(--shadow-1)]"
                    : "border-transparent bg-surface-2/50"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="flex items-baseline gap-3">
                    <span className={`font-mono text-[12px] transition-colors ${lit ? "text-accent" : "text-ink-3"}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-heading text-[clamp(20px,1.8vw,24px)] leading-[1.1]">{group.title}</span>
                  </h3>
                  <span className="font-mono text-[12px] text-ink-3">{group.items.length}</span>
                </div>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={`rounded-[var(--r-pill)] border px-3 py-1 text-[14px] transition-colors duration-[var(--d-slower)] ${
                        lit ? "border-edge bg-edge text-surface-1" : "border-line text-ink-2"
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
