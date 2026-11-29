import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { LuArrowRight, LuMail, LuMapPin, LuPhone } from "react-icons/lu";

import { gmailHref, newTab, profile } from "@/data/profile";

// The site's one magenta surface (closing the home, proposal and résumé pages, just above the footer), opening from a rounded inset as it scrolls in. Contact lines sit on
// a white card with the hard edge; every line is a working link (mail, phone, LinkedIn).
export function Contact() {
  const lines = [
    { label: "Email", value: profile.email, href: gmailHref(), icon: LuMail, external: true },
    { label: "Phone", value: profile.phoneDisplay, href: `tel:${profile.phone}`, icon: LuPhone, external: false },
    { label: "LinkedIn", value: "Faria Rahman", href: profile.linkedin, icon: FaLinkedinIn, external: true },
    profile.github ? { label: "GitHub", value: "GitHub profile", href: profile.github, icon: FaGithub, external: true } : null,
    { label: "Location", value: profile.location, href: null, icon: LuMapPin, external: false },
  ].filter((line) => line !== null);

  return (
    <section
      id="contact"
      data-print-hide
      data-surface="accent"
      data-scrub="clip"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 overflow-x-clip bg-accent py-20 text-accent-ink md:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-10 xl:px-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-[13px] text-accent-ink/80">05 / contact</p>
          <h2 id="contact-heading" data-scrub="words" className="font-heading mt-4 text-[clamp(44px,6vw,88px)] leading-[0.98]">
            Let&apos;s work together.
          </h2>
          <p data-scrub="rise" className="mt-7 max-w-[38ch] text-[17.6px] leading-[1.55]">
            Have an internship, a project or a contest team I could join? Email is the fastest way to reach me.
          </p>
        </div>

        <figure
          data-scrub="tilt"
          data-surface="light"
          className="rounded-[var(--r-md)] border-[1.5px] border-edge p-6 shadow-[var(--shadow-1)] md:p-8 lg:col-span-5 lg:col-start-8"
        >
          <figcaption className="flex items-center justify-between gap-4 border-b border-line pb-4 text-[14px]">
            <span className="font-bold">Contact</span>
            <span className="inline-flex items-center gap-2 text-ink-3">
              <span aria-hidden className="size-2 rounded-full bg-accent-2" />
              Open to internships
            </span>
          </figcaption>
          <ul className="mt-2">
            {lines.map(({ label, value, href, icon: Icon, external }) => {
              const inner = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center rounded-[var(--r-pill)] bg-surface-2">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13.33px] text-ink-3">{label}</span>
                    <span className="block text-[14.5px] font-bold [overflow-wrap:anywhere] sm:text-[16px]">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={label} className="border-b border-line last:border-b-0">
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-3 rounded-[var(--r-xs)] py-3.5 sm:gap-4"
                    >
                      {inner}
                      <LuArrowRight
                        aria-hidden
                        className="ml-auto size-4 shrink-0 text-ink-3 transition-transform duration-[var(--d-normal)] group-hover:translate-x-0.5 group-hover:text-ink motion-reduce:transition-none"
                      />
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 py-3.5 sm:gap-4">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <a
            href={gmailHref("Hello Faria")}
            {...newTab}
            className="group mt-5 flex h-[52px] items-center justify-between gap-3 rounded-[var(--r-pill)] bg-edge pl-5 pr-2 text-[16px] font-bold text-surface-1 active:translate-y-px"
          >
            <span className="flex items-center gap-2.5">
              <LuMail aria-hidden className="size-5 text-accent-2" />
              Send an email
            </span>
            <span className="grid size-9 place-items-center rounded-[var(--r-pill)] bg-accent-2 text-accent-2-ink transition-transform duration-[var(--d-normal)] ease-[var(--ease-out)] group-hover:translate-x-0.5 motion-reduce:transition-none">
              <LuArrowRight aria-hidden className="size-4" />
            </span>
          </a>
        </figure>
      </div>
    </section>
  );
}
