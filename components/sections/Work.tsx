import { LuArrowUpRight, LuTrophy } from "react-icons/lu";

import { achievements, experience, projects } from "@/data/profile";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionHead } from "@/components/ui/SectionHead";

// Dark band. Projects first (the proposal is the featured one: a light card with a magenta offset
// shadow; placeholders are dashed), then experience as dated rows and the two contests.
export function Work() {
  const [featured, ...others] = projects;

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 xl:px-12">
        <SectionHead index="04" id="work" title="Projects and experience" />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <a
            href={featured.href}
            data-scrub="tilt"
            data-surface="light"
            className="group flex flex-col rounded-[var(--r-md)] border-[1.5px] border-edge bg-surface-1 p-6 shadow-[4px_4px_0_0_var(--accent)] transition-[box-shadow,transform] duration-[var(--d-fast)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--accent)] active:translate-x-0 active:translate-y-0 active:shadow-none md:p-8 lg:col-span-7 lg:row-span-2"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[12px] text-ink-3">{featured.kind}</span>
              <span className="grid size-11 place-items-center rounded-[var(--r-pill)] bg-accent text-accent-ink transition-transform duration-[var(--d-normal)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none">
                <LuArrowUpRight aria-hidden className="size-5" />
              </span>
            </div>
            <h3 className="font-heading mt-auto pt-16 text-[clamp(30px,3.4vw,48px)] leading-[1.02]">{featured.title}</h3>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.55] text-ink-2">{featured.text}</p>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {featured.tags.map((tag) => (
                <li key={tag} className="rounded-[var(--r-pill)] border border-line px-3 py-1 text-[13.33px] text-ink-2">
                  {tag}
                </li>
              ))}
            </ul>
            <span className="mt-8 inline-flex w-fit border-b-2 border-accent pb-0.5 font-bold">Read the proposal</span>
          </a>

          {others.map((project) => (
            <article
              key={project.title}
              data-scrub="rise"
              className="flex flex-col rounded-[var(--r-md)] border-[1.5px] border-dashed border-line-strong p-6 md:p-7 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[12px] text-ink-3">{project.kind}</span>
                {project.placeholder && <Placeholder />}
              </div>
              <h3 className="font-heading mt-6 text-[24px] leading-[1.1]">{project.title}</h3>
              <p className="mt-2 text-[15.2px] leading-[1.55] text-ink-2">{project.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h3 className="font-heading text-[clamp(26px,2.6vw,36px)] leading-[1.05]">Experience</h3>
            <ol data-scrub="stagger" className="mt-6 border-t border-line">
              {experience.map((item) => (
                <li key={item.org} className="grid gap-1 border-b border-line py-6 md:grid-cols-[180px_1fr] md:gap-6">
                  <span className="font-mono text-[13px] text-ink-3 md:pt-1">{item.period}</span>
                  <div>
                    <p className="text-[18px] font-bold">{item.role}</p>
                    <p className="text-[16px] text-ink-2">{item.org}</p>
                    <p className="mt-2 text-[15.2px] text-ink-3">{item.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="font-heading text-[clamp(26px,2.6vw,36px)] leading-[1.05]">Contests</h3>
            <ul data-scrub="stagger" className="mt-6 grid gap-4">
              {achievements.map((item) => (
                <li key={item.by} className="flex gap-4 rounded-[var(--r-sm)] bg-surface-1 p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[var(--r-pill)] bg-accent-2 text-accent-2-ink">
                    <LuTrophy aria-hidden className="size-5" />
                  </span>
                  <div>
                    <p className="font-bold">{item.title}</p>
                    <p className="text-[14px] text-ink-3">
                      {item.by} · {item.year}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
