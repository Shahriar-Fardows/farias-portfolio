# Memory

## Current
Build ও QA শেষ (2026-11-29)। Deploy-এর জন্য Vercel login দরকার — CLI logged in নয়।

## AI-এর নিজের সিদ্ধান্ত (Faria/Shahriar-এর নয়)
- Proposal-এর portal-এর কোনো নাম নেই — "Shuru" নাম Shahriar-এর অনুরোধে সরানো (2026-11-29); লেখায় "the portal"
- Budget BDT-তে, মোট ৳22,00,000, সব "estimate"; objective/KPI গুলো target, ফল নয়
- Hero photo এখন Faria-র দেওয়া transparent cutout (`faria-portrait.png`, 422×594); resume crop সরানো হয়েছে
- Technical skills resume-এ নেই → "Placeholder · confirm" tag
- Phone number দেখানো হয়েছে (resume-এ ছিল); বাসার ঠিকানা দেখানো হয়নি, শুধু "Dhaka, Bangladesh"
- CGPA 2.55 দেখানো হয়েছে (resume-এ ছিল) — Faria চাইলে `education`-এ সরাতে পারেন
- `cacheComponents` / `partialPrefetching` সরানো — static export-এর সাথে চলে না (PPR invariant error)
- Hero heading ২ লাইন, ছোট size (Shahriar-এর অনুরোধ, 2026-11-29); পরে Jaff v3-এর block (timeline) backdrop, hero full screen; REC/blink/viewfinder সরানো (Shahriar-এর অনুরোধ)
- HeroReveal animation শেষে SplitText revert করে — font swap-এ heading-এর শেষ অংশ কেটে যাচ্ছিল
- Skills section contact-sheet design-এ বদলানো (Shahriar-এর অনুরোধ)
- Proposal PDF print-এ light token + `@page proposal`; named page `[data-theme-root]`-এ — `main`-এ দিলে লুকানো footer আলাদা ফাঁকা পাতা বানায় (2026-11-30)
- সব placeholder সরানো (Shahriar-এর অনুরোধ, 2026-11-30): `components/ui/Placeholder.tsx` মোছা; technical skills resume-এ ছিল না, এখন label ছাড়া দেখানো হয়

## Known issues
- Browser hidden/background হলে GSAP rAF থামে — real issue নয়
