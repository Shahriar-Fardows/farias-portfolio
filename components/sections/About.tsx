import { facts, profile } from "@/data/profile";
import { SectionHead } from "@/components/ui/SectionHead";

// Light band: her story on the left, a "quick facts" card with the hard edge and offset shadow right.
export function About() {
  return (
    <section id="about" data-surface="light" aria-labelledby="about-heading" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-10 xl:px-12">
        <div className="lg:col-span-7">
          <SectionHead index="01" id="about" title="A problem solver with a photographer's eye." />
          <div data-scrub="stagger" className="mt-10 grid max-w-[62ch] gap-5 text-[17.6px] leading-[1.6] text-ink-2">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>

        <aside
          data-scrub="tilt"
          aria-label="Quick facts"
          className="self-end rounded-[var(--r-md)] border-[1.5px] border-edge bg-surface-1 p-6 shadow-[var(--shadow-1)] md:p-8 lg:col-span-4 lg:col-start-9"
        >
          <p className="flex items-center justify-between border-b border-line pb-4 text-[14px]">
            <span className="font-bold">Quick facts</span>
            <span className="font-mono text-[12px] text-ink-3">{facts.length} lines</span>
          </p>
          <dl>
            {facts.map((fact, index) => (
              <div key={fact.label} className="grid grid-cols-[28px_1fr] gap-x-3 border-b border-line py-4 last:border-b-0">
                <span aria-hidden className="pt-0.5 font-mono text-[12px] tabular-nums text-ink-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <dt className="text-[13.33px] text-ink-3">{fact.label}</dt>
                  <dd className="mt-0.5 text-[16px] font-bold">{fact.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
