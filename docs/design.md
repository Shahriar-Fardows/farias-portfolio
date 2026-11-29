# Design — Jaff Media v3 থেকে নেওয়া

Reference: `F:\Shahriar\client work\jaff-media` → `/v3` (docs/design-v3.md)। একই token, type আর motion; brand mark আলাদা।

| Token | Value |
|---|---|
| base | `#000` · surface `oklch(.191 0 0)` / `oklch(.23 0 0)` |
| ink | `#f2f2f2` · ink-2 `oklch(.82 0 0)` · ink-3 `oklch(.7 0 0)` |
| accent (magenta, primary CTA) | `#c60d60` |
| accent-2 (green, live / focus / underline) | `#10c77b` |
| light band | `#f2f2f2`, hard edge `#141414` + `4px 4px 0` shadow |
| radius | 16 / 18 / 24 / pill |
| type | Sora 800 −0.03em heading · Inria Sans body 16/24.8 |

## Faria-র জন্য নির্দিষ্ট (Distinctiveness)

| দিক | সিদ্ধান্ত | কেন |
|---|---|---|
| Hero | Full screen (`min-h-svh`), **numbers strip-সহ এক screen-এ**, portrait বড় (desktop ≤520px); Jaff v3-এর editing-timeline **block backdrop** (playhead line নেই), portrait ছোট; transparent portrait magenta **arch**-এ, arch-এ শাড়ির check pattern | Shahriar-এর অনুরোধ (Jaff bg) + ছবির শাড়ি |
| Skills | Light band-এ কালো **code editor** (`skills.ts`): scroll-এর সাথে অক্ষর একটা একটা করে type হয় (`type`, `[data-char]`); desktop-এ section pin থাকে (`[data-type-track]`, 260vh) যতক্ষণ না পুরো file লেখা শেষ, পাশে একই data-র "output" row; code line বা row-এ hover করলে দুটোই একসাথে জ্বলে, status bar-এ line নম্বর | CSE student — skill-কে code হিসেবে |
| Email | সব email button Gmail compose (`gmailHref`) নতুন tab-এ | Shahriar-এর অনুরোধ |
| Work | Dark band; featured proposal card light + magenta offset shadow | Skills light হওয়ায় rhythm ঠিক রাখতে |
| Rule | কোনো blinking/REC নেই, ছবির পাশে viewfinder line নেই | Shahriar-এর অনুরোধ (2026-11-29) |
| Content presentation | Section number `01 /` code-gutter style mono | CSE student |
| Education | Horizontal timeline scrub (desktop), stacked (phone) | ProcessV3 pattern, ৩টা ধাপ |
| Proposal | Document layout: sticky numbered TOC + reading column ≤ 68ch | Grader-এর জন্য পড়ার মতো |

## Motion (`data-scrub`)

`words` · `rise` · `stagger` · `tilt` · `count` · `type` · `clip` · `big` — Jaff v3 ScrubScope-এর মতো, scrub 1, power2.out। Hero load-এ line mask reveal।

> Soft-skills marquee বাদ (Shahriar চান না, 2026-11-29) — soft skills এখন languages-এর পাশে pill সারিতে।
> Education-এর BSc card-এ "BSc" লেখা পুরো সাদা (আগে ফিকে ছিল)।

## Résumé (`/resume`)

| বিষয় | সিদ্ধান্ত |
|---|---|
| Screen | Dark page-এ A4-ধাঁচের light sheet, magenta offset shadow; header-এ নাম + contact + magenta disc-এ portrait; main (profile, education, experience, projects) + side (skills, soft skills, languages, contests, interests) |
| PDF | "Download PDF" = তৈরি করা file `public/faria-rahman-resume.pdf` (`download`); Ctrl+P-ও একই layout দেয়; `@media print`-এ `[data-print-hide]` (navbar, footer, toolbar, placeholder tag) লুকায়, `@page` A4 margin 0, sheet padding 12mm, `zoom: 0.84` → **এক পাতা** (Edge headless দিয়ে যাচাই) |
| Placeholder | Technical skills screen-এ "Placeholder" tag, print-এ tag নেই — Faria নিশ্চিত না করা পর্যন্ত PDF-এ অনুমানের skill যাবে |

## Footer ও page-এর শেষ

- Home, proposal, résumé — তিনটা page-ই magenta Contact block দিয়ে শেষ, তারপর একই footer (print-এ দুটোই লুকানো)
- Footer columns: intro · **Pages** (Home, Proposal, Resume) · **Quick links** (home-এর section) · Contact

## Favicon

| File | কী |
|---|---|
| `app/icon.svg` | Magenta (#c60d60) rounded square-এ মোটা সাদা "F" + wordmark-এর সবুজ dot (#10c77b) — নতুন browser |
| `app/favicon.ico` | একই design 16/32/48/64px — পুরনো browser |
| `app/apple-icon.png` | 180px, কোণা গোল না (iOS নিজে গোল করে) |

## Heading motion (2026-11-29 বদল)

`data-scrub="words"` আর scroll-এ scrub হয় না: phone-এ অর্ধেক-ওঠা শব্দ কাটা/ওভারল্যাপ দেখাত। এখন heading screen-এ আসলে **একবার** ওঠে (0.8s, `once`), তারপর SplitText revert — heading সাধারণ text।
