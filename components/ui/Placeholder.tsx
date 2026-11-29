// Marks content that is not from Faria's résumé yet: a dashed magenta tag, obvious on review and easy
// to find later by searching for "placeholder" in data/. Text stays ink for contrast on any surface.
export function Placeholder({ label = "Placeholder" }: { label?: string }) {
  return (
    <span className="inline-flex h-6 shrink-0 items-center gap-1.5 rounded-[var(--r-pill)] border border-dashed border-accent px-2.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-2">
      <span aria-hidden className="size-1.5 rounded-full bg-accent" />
      {label}
    </span>
  );
}
