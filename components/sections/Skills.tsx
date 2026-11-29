import { languages, softSkills, technicalSkills } from "@/data/profile";
import { SkillsCode } from "@/components/sections/SkillsCode";
import { SectionHead } from "@/components/ui/SectionHead";

// Light band. The technical skills are shown as source and output (SkillsCode): a dark editor whose
// characters type in with the scroll (on desktop the section holds the screen until the file is done), beside the same data rendered as rows, linked on hover. Soft
// skills and languages close the section.
export function Skills() {
  return (
    <section id="skills" data-surface="light" aria-labelledby="skills-heading" className="scroll-mt-20 overflow-x-clip">
      {/* Desktop: a tall track whose sticky child holds the screen while the code types itself in;
          the page moves on only once the whole file is written. */}
      <div data-type-track className="lg:h-[260vh] motion-reduce:lg:h-auto">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center motion-reduce:lg:static motion-reduce:lg:h-auto">
          <div className="mx-auto w-full max-w-[1320px] px-5 py-20 md:px-8 md:py-28 lg:py-0 lg:pt-[76px] xl:px-12 motion-reduce:lg:py-28">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
              <SectionHead index="03" id="skills" title="Technical skills" className="lg:col-span-7" />
              <p data-scrub="rise" className="max-w-[44ch] text-ink-2 lg:col-span-5 lg:pb-1.5">
                Written the way I&apos;d write it: as code. Point at a line or a group to see the two light up together.
              </p>
            </div>

            <div className="mt-12 md:mt-16 lg:mt-10">
              <SkillsCode groups={technicalSkills} />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1320px] gap-10 border-t border-line px-5 py-14 md:grid-cols-12 md:gap-8 md:px-8 md:py-20 xl:px-12">
        <div data-scrub="rise" className="md:col-span-7">
          <h3 className="font-mono text-[13px] text-ink-3">Soft skills</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <li key={skill} className="rounded-[var(--r-pill)] border border-line px-4 py-2 text-[15.2px]">
                {skill}
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <h3 className="font-mono text-[13px] text-ink-3">Languages</h3>
          <dl data-scrub="stagger" className="mt-4 grid gap-4">
            {languages.map((language) => (
              <div key={language.name} className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <dt className="font-heading text-[26px] leading-none">{language.name}</dt>
                <dd className="text-[15.2px] text-ink-2">{language.level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
