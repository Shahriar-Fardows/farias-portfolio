import { LuGraduationCap } from "react-icons/lu";

import { education } from "@/data/profile";
import { EducationTrack } from "@/components/sections/EducationTrack";

// Academic path as a timeline of three cards: SSC → HSC → BSc, the current degree as the magenta
// finale. On desktop the section holds the screen and scrolling moves the track (EducationTrack).
export function Education() {
  const last = education.length - 1;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 py-20 md:py-28 lg:h-[280vh] lg:py-0 motion-reduce:lg:h-auto motion-reduce:lg:py-28"
    >
      <EducationTrack>
        <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:overflow-hidden motion-reduce:lg:static motion-reduce:lg:h-auto">
          <div className="mx-auto grid w-full max-w-[1320px] gap-6 px-5 md:px-8 lg:grid-cols-12 lg:items-end lg:gap-10 xl:px-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[13px] text-ink-3">
                <span className="text-accent-2">02</span> / education
              </p>
              <h2 id="education-heading" className="font-heading mt-4 text-[clamp(36px,4.6vw,64px)] leading-[1]">
                Academic background
              </h2>
            </div>
            <p className="max-w-[44ch] text-ink-2 lg:col-span-5 lg:pb-1.5">
              From Police Lines School &amp; College in Rangpur to a CSE degree in Dhaka, with a perfect GPA 5.00 at
              higher secondary level.
            </p>
          </div>

          {/* Ruler: ticks, a green fill and the magenta playhead, driven by the same scroll. */}
          <div aria-hidden className="mx-auto mt-10 hidden w-full max-w-[1320px] px-5 md:px-8 lg:block xl:px-12">
            <div className="relative h-6">
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between">
                {Array.from({ length: 49 }, (_, i) => (
                  <span key={i} className={`w-px bg-line-strong ${i % 24 === 0 ? "h-4" : "h-2"}`} />
                ))}
              </div>
              <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-surface-2" />
              <span data-fill className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 rounded-full bg-accent-2" />
              <span data-playhead className="absolute -bottom-1 left-0 h-7 w-[3px] -translate-x-1/2 rounded-full bg-accent">
                <span className="absolute -top-1.5 left-1/2 size-[11px] -translate-x-1/2 rotate-45 rounded-[2px] bg-accent" />
              </span>
            </div>
          </div>

          <div className="mt-10 lg:mt-8">
            <ol
              data-track
              className="grid gap-5 px-5 md:px-8 lg:flex lg:w-max lg:gap-6 lg:pl-[max(2rem,calc((100vw-1320px)/2+3rem))] lg:pr-[max(2rem,calc((100vw-1320px)/2+3rem))] xl:px-12"
            >
              {education.map((item, index) => {
                const finale = index === last;
                return (
                  <li
                    key={item.level}
                    data-card
                    className={`group flex flex-col rounded-[var(--r-md)] border p-6 transition-[opacity,border-color] duration-[var(--d-slow)] md:p-8 lg:h-[min(54vh,440px)] lg:w-[min(600px,44vw)] lg:shrink-0 lg:data-[active=false]:opacity-40 ${
                      finale ? "border-transparent bg-accent text-accent-ink" : "border-line bg-surface-1 lg:data-[active=true]:border-accent-2"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`font-heading text-[clamp(56px,6vw,96px)] leading-[0.8] transition-colors duration-[var(--d-slow)] ${
                          finale ? "text-accent-ink" : "text-line-strong group-data-[active=true]:text-accent-2"
                        }`}
                      >
                        {item.level}
                      </span>
                      <span className={`text-right font-mono text-[12px] ${finale ? "text-accent-ink" : "text-ink-3"}`}>
                        {item.period}
                      </span>
                    </div>

                    <h3 className="font-heading mt-auto flex items-center gap-3 pt-8 text-[clamp(22px,2vw,30px)] leading-[1.12]">
                      {item.title}
                      {finale && (
                        <span className="grid size-8 shrink-0 place-items-center rounded-[var(--r-pill)] bg-accent-2 text-accent-2-ink">
                          <LuGraduationCap aria-hidden className="size-4" />
                        </span>
                      )}
                    </h3>
                    <p className={`mt-2 text-[15.2px] ${finale ? "" : "text-ink-2"}`}>{item.school}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {[item.result, item.status].map((tag) => (
                        <li
                          key={tag}
                          className={`rounded-[var(--r-pill)] border px-3 py-1 text-[13.33px] ${
                            finale ? "border-accent-ink/40" : "border-line text-ink-2"
                          }`}
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </EducationTrack>
    </section>
  );
}
