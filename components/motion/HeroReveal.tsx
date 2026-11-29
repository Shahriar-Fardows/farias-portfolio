"use client";

import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, SplitText);

// Plays the hero entrance once: headline lines rise out of a mask, then copy and the photo follow.
// Elements carry data-reveal="lines" | "fade" | "frame"; CSS keeps them hidden until this runs.
export function HeroReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headline = root.querySelector<HTMLElement>('[data-reveal="lines"]');
        const fades = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal="fade"]'));
        const frame = root.querySelector<HTMLElement>('[data-reveal="frame"]');

        if (headline) {
          SplitText.create(headline, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              gsap.set(self.masks, { paddingBottom: "0.14em", marginBottom: "-0.14em" });
              gsap.set(headline, { autoAlpha: 1 });
              // Once the lines are in, drop the masks: they are measured at split time, and a late font
              // swap or resize would otherwise clip the end of a line.
              return gsap.from(self.lines, {
                yPercent: 110,
                duration: 1,
                stagger: 0.12,
                ease: "power3.out",
                onComplete: () => self.revert(),
              });
            },
          });
        }

        if (fades.length) {
          gsap.fromTo(
            fades,
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08, delay: 0.35, ease: "power3.out" },
          );
        }

        if (frame) {
          gsap.fromTo(
            frame,
            { autoAlpha: 1, clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, delay: 0.45, ease: "power3.inOut" },
          );
        }
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
