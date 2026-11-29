"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Desktop only: while the education section holds the screen (sticky), scrolling slides the card track
// from right to left; the ruler fill and playhead run with it, and the card nearest the playhead is
// marked active. Phones and reduced motion get the stacked cards as rendered.
export function EducationTrack({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      const section = root?.closest("section");
      const track = root?.querySelector<HTMLElement>("[data-track]");
      if (!root || !section || !track) return;
      const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-card]"));
      const fill = root.querySelector<HTMLElement>("[data-fill]");
      const playhead = root.querySelector<HTMLElement>("[data-playhead]");

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const setActive = (progress: number) => {
          const index = Math.min(cards.length - 1, Math.round(progress * (cards.length - 1)));
          cards.forEach((card, i) => card.setAttribute("data-active", String(i === index)));
        };
        setActive(0);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => setActive(self.progress),
          },
        });
        tl.to(track, { x: () => -distance(), ease: "none" }, 0);
        if (fill) tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
        if (playhead) tl.fromTo(playhead, { left: "0%" }, { left: "100%", ease: "none" }, 0);

        return () => cards.forEach((card) => card.removeAttribute("data-active"));
      });

      return () => mm.revert();
    },
    { scope },
  );

  // Full height of the section, so the sticky child inside has room to stick.
  return (
    <div ref={scope} className="lg:h-full">
      {children}
    </div>
  );
}
