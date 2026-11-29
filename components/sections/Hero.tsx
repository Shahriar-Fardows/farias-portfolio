/* eslint-disable @next/next/no-img-element -- static export, the portrait is a local file */
import { LuArrowDown, LuArrowUpRight } from "react-icons/lu";

import { profile } from "@/data/profile";
import { HeroReveal } from "@/components/motion/HeroReveal";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";
import { Numbers } from "@/components/sections/Numbers";

// Full-screen hero on Jaff Media v3's editing-timeline backdrop. Two-line headline with the key word
// in an ink pill on the left; on the right Faria stands on a magenta arch whose fine check echoes her
// saree, the portrait's flat bottom edge resting on the numbers strip, which closes the same screen.
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col overflow-hidden pt-[100px] md:pt-[92px]"
    >
      <HeroBackdrop />
      <HeroReveal className="relative flex flex-1 flex-col">
        <div className="relative mx-auto grid w-full max-w-[1320px] flex-1 gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-8 xl:px-12">
          <div className="self-center lg:col-span-7 lg:pb-6">
            <p data-reveal="fade" className="inline-flex items-center gap-2.5 font-mono text-[13px] text-ink-2">
              <span aria-hidden className="size-2 rounded-full bg-accent-2" />
              Open to internships · {profile.location}
            </p>

            <h1
              id="hero-heading"
              data-reveal="lines"
              className="font-heading mt-6 text-[clamp(30px,8vw,42px)] leading-[1.1] text-ink md:text-[clamp(42px,4.6vw,64px)]"
            >
              <span className="block">Hi, I&apos;m Faria Rahman.</span>
              <span className="block">
                I solve{" "}
                <span className="inline-block rounded-[var(--r-pill)] bg-ink px-[0.3em] pb-[0.06em] text-accent">problems.</span>
              </span>
            </h1>

            <p data-reveal="fade" className="mt-7 max-w-[50ch] text-[17.6px] leading-[1.55] text-ink-2">
              Third-year Computer Science &amp; Engineering student at Presidency University, Dhaka. Programming
              contest participant, photography club batch representative, and quick to learn new tools.
            </p>

            <div data-reveal="fade" className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="/proposal"
                className="group inline-flex h-[52px] items-center gap-2.5 rounded-[var(--r-pill)] bg-accent px-7 text-[16px] font-bold text-accent-ink transition-colors duration-[var(--d-fast)] hover:bg-accent-hover active:translate-y-px"
              >
                Read my business proposal
                <LuArrowUpRight
                  aria-hidden
                  className="size-5 transition-transform duration-[var(--d-normal)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </a>
              <a href="#about" className="group inline-flex items-center gap-2 rounded-[var(--r-xs)] py-1 text-[16px] text-ink">
                <span className="border-b-2 border-accent-2 pb-0.5">About me</span>
                <LuArrowDown
                  aria-hidden
                  className="size-4 text-accent-2 transition-transform duration-[var(--d-normal)] group-hover:translate-y-0.5 motion-reduce:transition-none"
                />
              </a>
            </div>
          </div>

          <figure data-reveal="frame" className="relative mx-auto w-full self-end max-w-[340px] md:max-w-[440px] lg:col-span-5 lg:mr-0 lg:max-w-[min(520px,calc((100svh-215px)*0.71))]">
            <div className="relative aspect-[422/594]">
              {/* The arch: magenta with a fine check (her saree's pattern), rounded top. */}
              <div
                aria-hidden
                className="absolute inset-x-[4%] bottom-0 top-[22%] rounded-t-[var(--r-pill)] bg-accent"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgb(0 0 0 / 0.14) 0 1.5px, transparent 1.5px 26px), repeating-linear-gradient(0deg, rgb(0 0 0 / 0.14) 0 1.5px, transparent 1.5px 26px)",
                }}
              />
              <img
                src={profile.photo}
                alt="Faria Rahman"
                width={422}
                height={594}
                fetchPriority="high"
                className="absolute inset-0 size-full object-contain object-bottom"
              />
            </div>
          </figure>
        </div>
      </HeroReveal>
      {/* The numbers strip belongs to the first screen: hero and strip together fill 100svh. */}
      <Numbers />
    </section>
  );
}
