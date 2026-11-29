"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LuArrowUpRight, LuMail, LuMenu, LuX } from "react-icons/lu";

import type { NavLink } from "@/data/nav";
import { gmailHref, newTab, profile } from "@/data/profile";

// Full-screen menu that slides in from the right below lg. Portalled out of the header (its backdrop
// blur would trap a fixed panel). Escape, a link or the close button shuts it; focus moves into the
// panel on open and back to the menu button on close.
export function MobileMenu({ links }: { links: NavLink[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setPortalTarget(toggleRef.current?.closest<HTMLElement>("[data-theme-root]") ?? document.body);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const toggle = toggleRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 50);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      toggle?.focus();
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        onClick={() => setIsOpen(true)}
        className="grid size-11 place-items-center rounded-[var(--r-pill)] border border-line text-ink transition-colors hover:bg-surface-2"
      >
        <LuMenu aria-hidden className="size-5" />
      </button>

      {portalTarget &&
        createPortal(
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            inert={!isOpen}
            className={`fixed inset-0 z-[70] flex flex-col bg-bg text-ink transition-[transform,visibility] duration-500 ease-[var(--ease-out)] motion-reduce:transition-none lg:hidden ${
              isOpen ? "visible translate-x-0" : "invisible translate-x-full"
            }`}
          >
            <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-line px-5">
              <span className="font-heading flex items-center gap-2 text-[22px] leading-none">
                {profile.name}
                <span aria-hidden className="mt-2 size-2 rounded-full bg-accent-2" />
              </span>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                onClick={close}
                className="grid size-11 place-items-center rounded-[var(--r-pill)] border border-line hover:bg-surface-2"
              >
                <LuX aria-hidden className="size-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pt-4">
              <ul>
                {links.map((link, index) => (
                  <li
                    key={link.href}
                    style={{ transitionDelay: isOpen ? `${150 + index * 60}ms` : "0ms" }}
                    className={`border-b border-line transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
                      isOpen ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
                    }`}
                  >
                    <a href={link.href} onClick={close} className="group flex items-center justify-between py-4">
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[12px] text-accent-2">{String(index + 1).padStart(2, "0")}</span>
                        <span className="font-heading text-[2rem] leading-tight">{link.label}</span>
                      </span>
                      <LuArrowUpRight
                        aria-hidden
                        className="size-6 text-ink-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-2"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="shrink-0 border-t border-line px-5 py-6">
              <a
                href={gmailHref()}
                {...newTab}
                className="flex h-[52px] w-full items-center justify-center gap-2.5 rounded-[var(--r-pill)] bg-accent text-[16px] font-bold text-accent-ink active:translate-y-px"
              >
                <LuMail aria-hidden className="size-5" />
                Email Faria
              </a>
            </div>
          </div>,
          portalTarget,
        )}
    </div>
  );
}
