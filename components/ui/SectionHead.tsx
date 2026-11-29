// Section number set like a code-editor gutter ("01 / about"), then the heading.
export function SectionHead({
  index,
  id,
  title,
  className = "",
}: {
  index: string;
  id: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="font-mono text-[13px] text-ink-3">
        <span className="text-accent-2">{index}</span> / {id}
      </p>
      <h2 id={`${id}-heading`} data-scrub="words" className="font-heading mt-4 text-[clamp(36px,4.6vw,64px)] leading-[1]">
        {title}
      </h2>
    </div>
  );
}
