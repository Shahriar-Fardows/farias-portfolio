"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LuArrowUpRight } from "react-icons/lu";

import { navLinks } from "@/data/nav";
import { gmailHref, newTab, profile } from "@/data/profile";
import { MobileMenu } from "@/components/layout/MobileMenu";

// Full-width bar: wordmark with the green dot, centred links with magenta dots between them, the
// proposal pill right. Scrolled → dark blurred backing; hides while scrolling down, returns on scroll up.
// On the home page a scroll spy marks the section in view green; on another page, that page's link.
export function Navbar() {
  const pathname = usePathname();
  // On the home page a scroll spy picks the active link; on any other page it is that page.
  const onHome = !pathname || pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > lastY + 6 && y > 480) setHidden(true);
      else if (y < lastY - 6) setHidden(false);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const sections = navLinks
      .filter((link) => link.href.startsWith("/#"))
      .map((link) => document.getElementById(link.href.slice(2)))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`/#${entry.target.id}`);
        });
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [onHome]);

  const current = onHome ? active : pathname.replace(/\/$/, "");

  return (
    <header
      data-print-hide
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-[var(--d-slower)] ease-[var(--ease-out)] motion-reduce:transition-none ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${scrolled ? "bg-bg/80 backdrop-blur-md" : "bg-transparent"}`}
    >
      <div className="grid h-[76px] w-full grid-cols-[1fr_auto] items-center gap-6 border-b border-line px-5 md:px-8 lg:grid-cols-[1fr_auto_1fr] xl:px-12">
        <Link href="/" className="flex items-center gap-2 justify-self-start rounded-[var(--r-xs)]" aria-label={`${profile.name}, home`}>
          <span className="font-heading whitespace-nowrap text-[22px] leading-none text-ink">{profile.name}</span>
          <span aria-hidden className="mt-2 size-2 rounded-full bg-accent-2" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex h-12 items-center">
            {navLinks.map((link, index) => {
              const isActive = current === link.href;
              return (
                <li key={link.href} className="flex items-center">
                  {index > 0 && <span aria-hidden className="size-1 rounded-full bg-accent" />}
                  <a
                    href={link.href}
                    aria-current={isActive ? (onHome ? "location" : "page") : undefined}
                    className={`flex h-10 items-center rounded-[var(--r-pill)] px-3 text-[15.2px] xl:px-4 transition-colors duration-[var(--d-fast)] active:translate-y-px ${
                      isActive ? "font-bold text-accent-2" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <a
            href={gmailHref()}
            {...newTab}
            className="group hidden h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--r-pill)] bg-accent px-6 text-[16px] xl:px-8 font-bold text-accent-ink transition-colors duration-[var(--d-fast)] hover:bg-accent-hover active:translate-y-px md:inline-flex"
          >
            Email Faria
            <LuArrowUpRight
              aria-hidden
              className="size-5 transition-transform duration-[var(--d-normal)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </a>
          <MobileMenu links={navLinks} />
        </div>
      </div>
    </header>
  );
}
