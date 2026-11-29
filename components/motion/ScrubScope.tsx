"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Scroll-scrubbed motion (same system as Jaff Media v3). Every effect is tied to scroll position, so it
// plays forward as the element comes up the screen and reverses on the way back. Sections stay server
// components and opt in with data-scrub:
//   words    heading words rise out of their own mask one after another
//   rise     the element rises into place and fades in
//   stagger  its children rise one after another
//   tilt     a card swings up from a slight tilt
//   count    a number counts up (data-value, data-decimals; final value already in the HTML)
//   type     code characters ([data-char]) appear one by one with the scroll, like typing
//   clip     the block opens from a rounded inset to full width
//   big      large type slides up out of its own line (footer name)
// Reduced motion leaves everything as rendered.
const scrub = 1;
const ease = "power2.out";

// Trigger positions are measured once; when the page's height changes afterwards (web fonts swapping
// in, the education track sizing itself) they go stale and effects near the bottom never finish.
// One shared observer re-measures, debounced, whenever the body resizes.
let watchingLayout = false;
function watchLayout() {
  if (watchingLayout || typeof ResizeObserver === "undefined") return;
  watchingLayout = true;
  let timer: number | undefined;
  new ResizeObserver(() => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
  }).observe(document.body);
}

export function ScrubScope({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      watchLayout();
      const all = (kind: string) => Array.from(root.querySelectorAll<HTMLElement>(`[data-scrub="${kind}"]`));
      const entering = (trigger: Element, end = "top 45%") => ({ trigger, start: "top 96%", end, scrub });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Headings are not scrubbed: tied to the scroll they could sit half-risen while being read
        // (words clipped and overlapping, worst on phones). They play once as they come into view,
        // then the split is undone so the heading is plain text again.
        all("words").forEach((heading) => {
          SplitText.create(heading, {
            type: "words",
            mask: "words",
            autoSplit: true,
            onSplit(self) {
              gsap.set(self.masks, { paddingBottom: "0.14em", marginBottom: "-0.14em" });
              return gsap.from(self.words, {
                yPercent: 105,
                duration: 0.8,
                stagger: 0.06,
                ease: "power3.out",
                scrollTrigger: { trigger: heading, start: "top 88%", once: true },
                onComplete: () => self.revert(),
              });
            },
          });
        });

        all("rise").forEach((element) => {
          gsap.fromTo(element, { y: 90, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease, scrollTrigger: entering(element, "top 55%") });
        });

        all("stagger").forEach((group) => {
          gsap.fromTo(
            group.children,
            { y: 80, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, stagger: 0.14, ease, scrollTrigger: entering(group, "top 35%") },
          );
        });

        all("tilt").forEach((card) => {
          gsap.fromTo(
            card,
            { y: 110, rotate: -4, autoAlpha: 0 },
            { y: 0, rotate: 0, autoAlpha: 1, ease, scrollTrigger: entering(card, "top 50%") },
          );
        });

        all("count").forEach((number) => {
          const value = Number(number.dataset.value);
          const decimals = Number(number.dataset.decimals ?? 0);
          if (!Number.isFinite(value)) return;
          const counter = { n: 0 };
          const update = () => {
            number.textContent = counter.n.toFixed(decimals);
          };
          // On screen at load (hero strip): count once after the headline, not with the scroll.
          if (number.dataset.play === "load") {
            gsap.to(counter, { n: value, duration: 1.6, delay: 0.6, ease: "power2.out", onUpdate: update });
            return;
          }
          gsap.to(counter, {
            n: value,
            ease: "power1.out",
            onUpdate: update,
            scrollTrigger: entering(number.closest("dl") ?? number, "top 45%"),
          });
        });

        // Code typing itself in: every [data-char] appears in turn, tied to the scroll, so the file is
        // written as you scroll down and erased as you scroll back up.
        all("type").forEach((code) => {
          const chars = code.querySelectorAll<HTMLElement>("[data-char]");
          if (!chars.length) return;
          // Inside a [data-type-track] on desktop the section is pinned (sticky), so typing runs over
          // the whole track: it starts as the section reaches the top and ends as the pin releases.
          const track = code.closest<HTMLElement>("[data-type-track]");
          const pinned = track !== null && window.matchMedia("(min-width: 1024px)").matches;
          const scrollTrigger = pinned
            ? { trigger: track, start: "top top", end: "bottom bottom", scrub: 0.6 }
            : { trigger: code, start: "top 85%", end: "bottom 45%", scrub: 0.6 };
          gsap.fromTo(
            chars,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.01,
              stagger: 0.05,
              ease: "none",
              scrollTrigger,
            },
          );
        });

        all("clip").forEach((block) => {
          gsap.fromTo(
            block,
            { clipPath: "inset(6% 5% 0% 5% round 40px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "power1.out",
              scrollTrigger: { trigger: block, start: "top bottom", end: "top 25%", scrub },
            },
          );
        });

        all("big").forEach((type) => {
          gsap.fromTo(
            type,
            { yPercent: 70 },
            {
              yPercent: 0,
              ease,
              scrollTrigger: { trigger: type.parentElement ?? type, start: "top bottom", end: "bottom bottom", scrub },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
