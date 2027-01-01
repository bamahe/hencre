# HenCRE Monthly Site Audit — January 2027

**Date:** 2027-01-01 | **Auditor:** Claude (automated monthly audit) | **Branch:** main

## Summary

| Check | Status | Notes |
|---|---|---|
| Build | ✅ PASS | Clean build, 412 static pages, 0 errors |
| Sitemap | ⚠️→✅ FIXED | 375 URLs; 30 existing blog posts were missing; now 405 |
| Page spot-check | ✅ PASS* | *Run against local `next start` (hencre.com blocked by sandbox proxy). All 375 sitemap URLs returned 200 |
| JSON-LD | ✅ PASS | All JSON-LD blocks on all 375 pages parse; types include WebSite, BreadcrumbList, BlogPosting, FAQPage |
| Internal links | ⚠️→✅ FIXED | 333 unique hrefs checked; 1 broken link fixed |
| Blog freshness | ✅ PASS | Latest post 2026-12-30 (2 days ago); 205 in manifest + 30 hand-authored = 235 |
| robots.txt | ✅ PASS | 12 AI crawlers allowed; AhrefsBot, SemrushBot, MJ12bot, DotBot blocked |
| Meta tags | ⚠️ WARNING | See below |
| /api/lead | ✅ PASS | Empty POST returns 400 with Zod validation issues |
| Images | ✅ PASS | No `<img>` without alt in rendered HTML; referenced static images exist |
| Content freshness | ⚠️ WARNING | See below |
| Competitive intel | ℹ️ INFO | See below |

## Fixes applied
1. `tampa-bay-leed-green-building-commercial-real-estate-2026`: link `/blog/florida-business-rent-tax-repeal` (404) → `/blog/florida-business-rent-tax-repeal-tampa-bay`.
2. `src/app/sitemap.ts`: added 30 blog posts that exist as pages but were not in `blog-manifest.json` (e.g. `tampa-bay-commercial-real-estate-forecast-2027`, `tampa-bay-cre-year-end-planning-2026`). Build re-verified.

## Issues not fixed (need a decision)
- **Meta descriptions:** 331 of 375 pages have descriptions over 155 chars (only 44 are within 120-155). Same issue as last audit; needs a bulk rewrite.
- **Titles:** 263 of 375 are 60+ chars (e.g. /about 67, /faq 67, /insights 67, /blog 63), likely including the site suffix. Spot-checked pages were 53-60. All pages have canonical tags.
- **Manifest gap:** the 30 posts above are not in `blog-manifest.json`, so they may not appear on the /blog index. Confirm whether that is intentional.
- **Turnstile bot check is disabled** in `src/app/api/lead/route.ts` (`if (false && ...)`, commented as crashing client nav). The lead form currently has no bot protection beyond Zod validation. Worth revisiting.
- **Dated references (2027 now):** investment-sales cites "NAR Commercial Real Estate Transactions Report 2024"; nnn-net-lease cites Boulder Group 2024 cap rate; remax-commercial cites 2024 revenue. Many blog posts and service pages are titled or framed "2026". Refresh stats/titles with current-year data. No expired programs found.

## Competitive intel (search: "commercial real estate tampa bay")
Top results: 1. Cushman & Wakefield (Tampa, since 1978); 2. CBRE (Tampa, since 1981); 3. Avison Young (Tampa); 4. Marcus & Millichap (Tampa); 5. Crexi/LoopNet (marketplaces, with market content). Also: Focus Property, Tampa Bay Business Weekly. Crexi cites a CBRE survey ranking Tampa a top 10 US investor target for 2026.
