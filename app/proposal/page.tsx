import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowLeft, LuDownload } from "react-icons/lu";

import { keyFigures, proposal, proposalMeta, proposalPdf } from "@/data/proposal";
import { HeroReveal } from "@/components/motion/HeroReveal";
import { ScrubScope } from "@/components/motion/ScrubScope";
import { ProposalBlock } from "@/components/proposal/ProposalBlock";
import { Contact } from "@/components/sections/Contact";
import { ProposalToc } from "@/components/proposal/ProposalToc";

export const metadata: Metadata = {
  title: `Business Proposal — ${proposalMeta.title}`,
  description: proposalMeta.subtitle,
};

// The proposal reads like a document: a title block with the cover details, four key figures, then a
// sticky numbered contents beside a reading column of eleven sections.
export default function ProposalPage() {
  const meta = [
    { label: "Prepared by", value: proposalMeta.author },
    { label: "Programme", value: proposalMeta.programme },
    { label: "Date", value: proposalMeta.date },
  ];

  return (
    <ScrubScope>
      <section id="top" aria-labelledby="proposal-heading" className="pb-16 pt-[128px] md:pb-20 md:pt-[164px] print:pb-10 print:pt-0">
        <HeroReveal>
          <div className="mx-auto max-w-[1320px] px-5 md:px-8 xl:px-12">
            <Link
              data-reveal="fade"
              data-print-hide
              href="/#work"
              className="group inline-flex items-center gap-2 rounded-[var(--r-xs)] font-mono text-[13px] text-ink-2 hover:text-ink"
            >
              <LuArrowLeft aria-hidden className="size-4 text-accent-2 transition-transform group-hover:-translate-x-0.5" />
              Back to portfolio
            </Link>
            <p data-reveal="fade" className="mt-8 font-mono text-[13px] text-ink-3">
              <span className="text-accent-2">Business proposal</span> / {proposalMeta.title}
            </p>
            <h1 id="proposal-heading" data-reveal="lines" className="font-heading mt-5 max-w-[16ch] text-[clamp(44px,7vw,104px)] leading-[1]">
              The first step from campus to career.
            </h1>
            <p data-reveal="fade" className="mt-7 max-w-[60ch] text-[17.6px] leading-[1.55] text-ink-2">
              {proposalMeta.subtitle}
            </p>
            <div data-reveal="fade" data-print-hide className="mt-9">
              <a
                href={proposalPdf}
                download="Faria-Rahman-Business-Proposal.pdf"
                className="group inline-flex h-[52px] items-center gap-2.5 rounded-[var(--r-pill)] bg-accent px-7 text-[16px] font-bold text-accent-ink transition-colors duration-[var(--d-fast)] hover:bg-accent-hover active:translate-y-px"
              >
                <LuDownload
                  aria-hidden
                  className="size-5 transition-transform duration-[var(--d-normal)] group-hover:translate-y-0.5 motion-reduce:transition-none"
                />
                Download PDF
              </a>
            </div>

            <dl data-reveal="fade" className="mt-12 grid gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="text-[13.33px] text-ink-3">{item.label}</dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-2 text-[15.2px] font-bold">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </HeroReveal>
      </section>

      <section aria-label="Key figures" className="border-y border-line">
        <dl className="mx-auto grid max-w-[1320px] grid-cols-2 lg:grid-cols-4">
          {keyFigures.map((item, index) => (
            <div
              key={item.label}
              className={`flex flex-col-reverse gap-2 px-5 py-8 md:px-8 xl:px-12 ${index % 2 === 1 ? "border-l border-line" : ""} ${
                index > 1 ? "border-t border-line lg:border-t-0" : ""
              } ${index === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="text-[14px] text-ink-2">{item.label}</dt>
              <dd className="font-heading text-[clamp(32px,3.6vw,52px)] leading-[0.95]">
                {item.value} <span className="text-[0.45em] text-ink-3">{item.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12 xl:px-12 print:block print:py-8">
        <aside data-print-hide className="lg:col-span-3">
          <ProposalToc items={proposal.map(({ id, title }) => ({ id, title }))} />
        </aside>

        <article id="proposal-body" data-proposal-print className="lg:col-span-8 lg:col-start-5">
          {proposal.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="scroll-mt-28 border-t border-line pb-16 pt-8 first:border-t-0 first:pt-0 md:pb-20 print:pb-10"
            >
              <div data-print-keep>
              <p className="font-mono text-[13px] text-accent-2">{String(index + 1).padStart(2, "0")}</p>
              <h2 id={`${section.id}-heading`} data-scrub="words" className="font-heading mt-3 text-[clamp(30px,3.6vw,48px)] leading-[1.02]">
                {section.title}
              </h2>
              <p data-scrub="rise" className="mt-5 max-w-[60ch] text-[20px] leading-[1.5] text-ink">
                {section.lead}
              </p>
              </div>
              <div className="mt-8 grid gap-6 print:block print:space-y-6">
                {section.blocks.map((block, i) => (
                  <ProposalBlock key={i} block={block} />
                ))}
              </div>
            </section>
          ))}
        </article>
      </div>

      {/* Same closing block as the home page, so the footer below reads the same on every page. */}
      <Contact />
    </ScrubScope>
  );
}
