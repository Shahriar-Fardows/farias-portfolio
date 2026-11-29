import type { Metadata } from "next";
import { Inria_Sans, JetBrains_Mono, Sora } from "next/font/google";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrubScope } from "@/components/motion/ScrubScope";
import { profile } from "@/data/profile";
import "./globals.css";

const inria = Inria_Sans({ subsets: ["latin"], weight: ["300", "400", "700"], variable: "--font-inria", display: "swap" });
const sora = Sora({ subsets: ["latin"], weight: ["800"], variable: "--font-sora", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono-face", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — CSE Undergraduate, Presidency University`,
    template: `%s | ${profile.name}`,
  },
  description: profile.summary,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inria.variable} ${sora.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-[var(--r-pill)] focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <div data-theme-root className="min-h-screen">
          <Navbar />
          <main id="main">{children}</main>
          <ScrubScope>
            <Footer />
          </ScrubScope>
        </div>
      </body>
    </html>
  );
}
