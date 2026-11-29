/* eslint-disable @next/next/no-img-element -- static export, the portrait is a local file */
import type { Metadata } from "next";
import Link from "next/link";
import { FaLinkedinIn } from "react-icons/fa6";
import { LuArrowLeft, LuMail, LuMapPin, LuPhone } from "react-icons/lu";

import {
  achievements,
  education,
  experience,
  gmailHref,
  interests,
  languages,
  profile,
  projects,
  resumeSummary,
  softSkills,
  technicalSkills,
} from "@/data/profile";
import { PrintButton } from "@/components/resume/PrintButton";
import { ScrubScope } from "@/components/motion/ScrubScope";
import { Contact } from "@/components/sections/Contact";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${profile.name}, ${profile.role} at ${profile.university}.`,
};

// Section title on the sheet: magenta number, mono caps label, hairline.
function Title({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 border-b border-line pb-2 font-mono text-[11.5px] uppercase tracking-[0.12em] text-ink-3">
      <span className="text-accent">{n}</span>
      {children}
    </h2>
  );
}

// The résumé as an A4-like sheet on the site's dark page: header with name, role, contacts and the
// portrait on the magenta disc; a main column (profile, education, experience, projects) and a side
// column (skills, languages, contests, interests). "Download PDF" prints only the sheet.
export default function ResumePage() {
  const contacts = [
    { label: profile.email, href: gmailHref(), icon: LuMail, external: true },
    {
      label: profile.phoneDisplay,
      href: `tel:${profile.phone}`,
      icon: LuPhone,
      external: false,
    },
    {
      label: profile.linkedinDisplay,
      href: profile.linkedin,
      icon: FaLinkedinIn,
      external: true,
    },
    { label: profile.location, href: null, icon: LuMapPin, external: false },
  ];
  const realProjects = projects.filter((project) => !project.placeholder);
  const skillsArePlaceholder = technicalSkills.some((group) => group.placeholder);

  return (
    <ScrubScope>
      <div id="top" data-resume-page className="px-5 pb-20 pt-[112px] md:px-8 md:pt-[132px] md:pb-28">
        <div data-print-hide className="mx-auto flex max-w-[880px] flex-wrap items-end justify-between gap-6">
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-[var(--r-xs)] font-mono text-[13px] text-ink-2 hover:text-ink"
            >
              <LuArrowLeft
                aria-hidden
                className="size-4 text-accent-2 transition-transform group-hover:-translate-x-0.5"
              />
              Back to portfolio
            </Link>
            <h1 className="font-heading mt-4 text-[clamp(36px,5vw,56px)] leading-none">Résumé</h1>
          </div>
          <PrintButton />
        </div>

        <article
          data-resume-sheet
          data-surface="light"
          aria-label={`Résumé of ${profile.name}`}
          className="skill-in mx-auto mt-10 max-w-[880px] rounded-[var(--r-md)] border-[1.5px] border-edge bg-surface-1 p-6 shadow-[8px_8px_0_0_var(--accent)] sm:p-10 md:p-12"
        >
          {/* Header */}
          <header className="flex flex-col-reverse gap-6 border-b-2 border-edge pb-8 sm:flex-row sm:items-center sm:justify-between print:flex-row print:items-center print:justify-between print:pb-5">
            <div>
              <p className="font-heading text-[clamp(36px,6vw,54px)] leading-[0.95]">{profile.name}</p>
              <p className="mt-3 text-[17px] font-bold">
                CSE Undergraduate <span className="text-accent">·</span> {profile.university}
              </p>
              <ul className="mt-5 grid gap-x-6 gap-y-2 text-[14px] text-ink-2 sm:grid-cols-2 print:mt-3 print:grid-cols-2 print:text-[12.5px]">
                {contacts.map(({ label, href, icon: Icon, external }) => (
                  <li key={label} className="flex min-w-0 items-center gap-2">
                    <Icon aria-hidden className="size-4 shrink-0 text-accent" />
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="truncate hover:text-ink hover:underline print:overflow-visible print:whitespace-normal"
                      >
                        {label}
                      </a>
                    ) : (
                      <span className="truncate">{label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative size-28 shrink-0 overflow-hidden rounded-full bg-accent sm:size-32">
              <img src={profile.photo} alt="" width={422} height={594} className="absolute inset-x-0 top-[6%] w-full" />
            </div>
          </header>

          <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-10 print:mt-5 print:grid-cols-12 print:gap-8">
            {/* Main column */}
            <div className="grid content-start gap-9 md:col-span-8 print:col-span-8 print:gap-6">
              <section>
                <Title n="01">Profile</Title>
                <p className="mt-4 text-[15.5px] leading-[1.65] text-ink-2">{resumeSummary}</p>
              </section>

              <section>
                <Title n="02">Education</Title>
                <ol className="mt-4 grid gap-5">
                  {[...education].reverse().map((item) => (
                    <li key={item.level} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-4">
                      <div>
                        <p className="text-[16px] font-bold leading-snug">{item.title}</p>
                        <p className="text-[14.5px] text-ink-2">{item.school}</p>
                        <p className="mt-1 text-[14px] font-bold text-accent">{item.result}</p>
                      </div>
                      <p className="font-mono text-[12px] text-ink-3 sm:pt-1 sm:text-right">{item.period}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <Title n="03">Experience</Title>
                <ol className="mt-4 grid gap-5">
                  {experience.map((item) => (
                    <li key={item.org} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-4">
                      <div>
                        <p className="text-[16px] font-bold leading-snug">
                          {item.role} <span className="font-normal text-ink-3">·</span>{" "}
                          <span className="font-normal">{item.org}</span>
                        </p>
                        <p className="mt-1 text-[14.5px] text-ink-2">{item.note}</p>
                      </div>
                      <p className="font-mono text-[12px] text-ink-3 sm:pt-1 sm:text-right">{item.period}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {realProjects.length > 0 && (
                <section>
                  <Title n="04">Projects</Title>
                  <ul className="mt-4 grid gap-4">
                    {realProjects.map((project) => (
                      <li key={project.title}>
                        <p className="text-[16px] font-bold leading-snug">{project.title}</p>
                        <p className="mt-1 text-[14.5px] leading-[1.6] text-ink-2">{project.text}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Side column */}
            <aside className="grid content-start gap-9 md:col-span-4 print:col-span-4 print:gap-6">
              <section>
                <Title n="05">Technical skills</Title>
                {skillsArePlaceholder && (
                  <div data-print-hide className="mt-3">
                    <Placeholder label="Placeholder · confirm" />
                  </div>
                )}
                <dl className="mt-4 grid gap-3">
                  {technicalSkills.map((group) => (
                    <div key={group.title}>
                      <dt className="text-[13px] font-bold">{group.title}</dt>
                      <dd className="text-[14px] leading-[1.5] text-ink-2">{group.items.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section>
                <Title n="06">Soft skills</Title>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {softSkills.map((skill) => (
                    <li key={skill} className="rounded-[var(--r-pill)] border border-line px-2.5 py-1 text-[13px]">
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <Title n="07">Languages</Title>
                <dl className="mt-4 grid gap-2">
                  {languages.map((language) => (
                    <div key={language.name} className="flex items-baseline justify-between gap-3 text-[14.5px]">
                      <dt className="font-bold">{language.name}</dt>
                      <dd className="text-ink-2">{language.level}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section>
                <Title n="08">Contests</Title>
                <ul className="mt-4 grid gap-3">
                  {achievements.map((item) => (
                    <li key={item.by}>
                      <p className="text-[14.5px] font-bold leading-snug">{item.title}</p>
                      <p className="text-[13px] text-ink-3">
                        {item.by} · {item.year}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <Title n="09">Interests</Title>
                <p className="mt-4 text-[14.5px] text-ink-2">{interests.join(" · ")}</p>
              </section>
            </aside>
          </div>
        </article>
      </div>

      {/* Same closing block as the home page, so the footer below reads the same on every page. */}
      <Contact />
    </ScrubScope>
  );
}
