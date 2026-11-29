# Architecture

```
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · GSAP 3 (ScrollTrigger + SplitText)
output: "export"  →  static HTML in /out  →  any static host
```

```
app/
├── layout.tsx            fonts (Sora 800, Inria Sans), theme root, Navbar, Footer
├── page.tsx              portfolio: Hero · About · Education · Skills · Work · Contact
└── proposal/page.tsx     business proposal (11 sections + sticky TOC)
components/
├── layout/   Navbar · MobileMenu · Footer
├── motion/   HeroReveal (load) · ScrubScope (scroll, data-scrub="…")
├── sections/ one file per portfolio section
├── proposal/ ProposalToc
└── ui/       Placeholder tag · Viewfinder (brand mark)
data/
├── profile.ts            resume content (single source)
└── proposal.ts           proposal content
```

Content data-তে, markup component-এ। Section server component; শুধু motion আর nav client।
