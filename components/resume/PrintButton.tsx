import { LuDownload } from "react-icons/lu";

// Downloads the ready-made one-page A4 PDF of the résumé (public/faria-rahman-resume.pdf), printed
// from this page's own print layout. Regenerate it after changing data/profile.ts (docs/rules.md).
export const resumePdf = "/faria-rahman-resume.pdf";

export function PrintButton() {
  return (
    <a
      href={resumePdf}
      download="Faria-Rahman-Resume.pdf"
      className="group inline-flex h-[52px] items-center gap-2.5 rounded-[var(--r-pill)] bg-accent px-7 text-[16px] font-bold text-accent-ink transition-colors duration-[var(--d-fast)] hover:bg-accent-hover active:translate-y-px"
    >
      <LuDownload
        aria-hidden
        className="size-5 transition-transform duration-[var(--d-normal)] group-hover:translate-y-0.5 motion-reduce:transition-none"
      />
      Download PDF
    </a>
  );
}
