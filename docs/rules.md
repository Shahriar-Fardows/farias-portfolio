# Rules

## Next.js 16 / Tailwind v4 — training data থেকে আলাদা

| বিষয় | এখন |
|---|---|
| Static site | `output: "export"` in `next.config.ts`; `next/image` optimize হয় না → `unoptimized` |
| Layout props | `LayoutProps<"/">` global type |
| Tailwind | v4, config file নেই — token `@theme inline` in `globals.css` |
| Docs | `node_modules/next/dist/docs/` আগে পড়ো |

## কাজের নিয়ম

- Resume-এ নেই এমন তথ্য বানানো নিষেধ — `placeholder: true` দিয়ে চিহ্নিত করো
- Proposal-এ বানানো statistic নয়; সংখ্যা লাগলে "[add source]" placeholder
- Component-এ raw hex নয় — token
- সব motion `prefers-reduced-motion`-এ বন্ধ
- না জিজ্ঞেস করে dependency নয়

## Résumé PDF আবার বানানো

`public/faria-rahman-resume.pdf` হাতে বানানো file — `data/profile.ts` বদলালে **আবার বানাতে হবে**, না হলে Download-এ পুরনো তথ্য যাবে:

```bash
npm run build
python -m http.server 3200 --directory out        # আলাদা terminal-এ
"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --no-pdf-header-footer \
  --virtual-time-budget=6000 --print-to-pdf="public/faria-rahman-resume.pdf" http://localhost:3200/resume.html
npm run build                                        # নতুন PDF out/-এ নিতে
```

## Proposal PDF আবার বানানো

`public/faria-rahman-business-proposal.pdf` (A4, ~১০ পাতা) `/proposal` page-এর print layout থেকে বানানো — `data/proposal.ts` বদলালে **আবার বানাতে হবে**। `--force-prefers-reduced-motion` দরকার, না হলে GSAP scroll animation-এর লুকানো লেখা PDF-এ ফাঁকা আসে:

```bash
npm run build
python -m http.server 3202 --directory out        # আলাদা terminal-এ
"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --no-pdf-header-footer   --force-prefers-reduced-motion --virtual-time-budget=8000   --print-to-pdf="F:\Shahriar\farias-portfolio\public\faria-rahman-business-proposal.pdf" http://localhost:3202/proposal.html
npm run build                                        # নতুন PDF out/-এ নিতে
```

Print-এ proposal light token-এ যায় (`html:has(#proposal-body)`), `@page proposal`-এ 14mm/12mm margin — `app/globals.css` দেখো। Edge-এর `--print-to-pdf`-এ absolute Windows path দিতে হয়।
