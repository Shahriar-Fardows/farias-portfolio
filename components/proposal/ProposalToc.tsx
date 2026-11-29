"use client";

import { useEffect, useState } from "react";

type Item = { id: string; title: string };

// Sticky contents for the proposal: numbered links, the section being read marked green, and a thin
// reading-progress bar. On phones it is a horizontal strip of numbered chips under the header.
export function ProposalToc({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -70% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    const article = document.getElementById("proposal-body");
    const onScroll = () => {
      if (!article) return;
      const rect = article.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.5;
      setProgress(Math.min(1, Math.max(0, -rect.top / total)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  return (
    <nav aria-label="Proposal contents" className="lg:sticky lg:top-28">
      <p className="flex items-center justify-between font-mono text-[12px] text-ink-3">
        <span>Contents</span>
        <span className="tabular-nums">{Math.round(progress * 100)}%</span>
      </p>
      <div aria-hidden className="mt-3 h-[3px] overflow-hidden rounded-full bg-surface-2">
        <div className="h-full origin-left rounded-full bg-accent-2" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <ol className="mt-4 hidden lg:block">
        {items.map((item, index) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`grid grid-cols-[32px_1fr] gap-2 rounded-[var(--r-xs)] py-1.5 text-[15px] leading-[1.35] transition-colors duration-[var(--d-fast)] ${
                  isActive ? "font-bold text-accent-2" : "text-ink-2 hover:text-ink"
                }`}
              >
                <span className="font-mono text-[12px] leading-[1.7] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
