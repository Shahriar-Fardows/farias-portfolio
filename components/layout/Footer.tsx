import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { LuArrowUp, LuMail, LuPhone } from "react-icons/lu";

import { navLinks } from "@/data/nav";

// Separate pages (their own URL) from quick links (sections of the home page).
const pages = [{ label: "Home", href: "/" }, ...navLinks.filter((item) => !item.href.includes("#"))];
const quickLinks = navLinks.filter((item) => item.href.includes("#"));
import { gmailHref, profile } from "@/data/profile";

// Four short columns (intro, pages, quick links, contact), then the name set edge to edge in Sora with the green dot, then the legal
// line. The GitHub link appears only once profile.github is filled in.
export function Footer() {
  const contacts = [
    { label: profile.email, href: gmailHref(), icon: LuMail, external: true },
    { label: profile.phoneDisplay, href: `tel:${profile.phone}`, icon: LuPhone, external: false },
    { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedinIn, external: true },
    profile.github ? { label: "GitHub", href: profile.github, icon: FaGithub, external: true } : null,
  ].filter((contact) => contact !== null);

  const link = "rounded-[var(--r-xs)] text-ink-2 transition-colors duration-[var(--d-fast)] hover:text-ink";

  return (
    <footer data-print-hide className="overflow-hidden pt-16 md:pt-20">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 xl:px-12">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12 md:gap-8">
          <p className="col-span-2 max-w-[30ch] text-[17.6px] leading-[1.5] text-ink md:col-span-4">
            CSE undergraduate at Presidency University, Dhaka. Open to internship opportunities.
          </p>

          <nav aria-label="Pages" className="md:col-span-2 md:col-start-6">
            <p className="text-[13.33px] text-ink-3">Pages</p>
            <ul className="mt-3 grid gap-2">
              {pages.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Quick links" className="md:col-span-2">
            <p className="text-[13.33px] text-ink-3">Quick links</p>
            <ul className="mt-3 grid gap-2">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-3 md:col-start-10">
            <p className="text-[13.33px] text-ink-3">Contact</p>
            <ul className="mt-3 grid gap-2">
              {contacts.map(({ label, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`inline-flex items-center gap-2 break-all ${link}`}
                  >
                    <Icon aria-hidden className="size-4 shrink-0 text-accent-2" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="overflow-hidden">
        <p
          aria-hidden
          data-scrub="big"
          className="font-heading mt-14 flex items-baseline justify-center gap-[0.04em] whitespace-nowrap text-center text-[clamp(56px,14.5vw,224px)] leading-[0.82] text-ink md:mt-20"
        >
          {profile.name}
          <span className="mb-[0.12em] size-[0.12em] shrink-0 self-end rounded-full bg-accent-2" />
        </p>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1320px] flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-6 text-[13.33px] text-ink-3 md:px-8 xl:px-12">
        <p>&copy; 2026 {profile.name}</p>
        <a href="#top" className={`group inline-flex items-center gap-2 ${link}`}>
          Back to top
          <LuArrowUp
            aria-hidden
            className="size-4 transition-transform duration-[var(--d-normal)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
          />
        </a>
      </div>
    </footer>
  );
}
