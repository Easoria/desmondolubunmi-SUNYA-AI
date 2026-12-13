# COST & SPEED OVERRIDE (READ BEFORE PART 2 OF PRODUCT_SPEC_AND_CANON.md)

Override the paid services and 8-week timeline in `PRODUCT_SPEC_AND_CANON.md` with these lean, €0-cost architecture rules and 3-pass fast MVP plan:

## 1. Zero-Cost / Ultra-Low-Cost Stack Overrides
- **Hosting & DB:** Vercel Hobby (Free) + Supabase Free Tier (PostgreSQL + Auth + Storage + pgvector).
- **NO Paid Background Queue:** Do NOT install Trigger.dev or Inngest. Use Next.js App Router API routes / Server Actions with streaming progress or clean async route handlers.
- **NO Paid Scraping API:** Do NOT use Firecrawl. Scrape websites using built-in `fetch` + `cheerio`, with `https://r.jina.ai/{url}` as a free fallback for JS-rendered sites. Parse uploaded Annual Report PDFs using `pdf-parse` (or `pdf-parse-debugging-disabled` / `unpdf` compatible with Next.js server routes).
- **AI + Live Search Engine (Default Free / Near-Zero Tier):**
  - Default to **Google Gemini API (**`gemini-2.5-flash`**)** using `@google/genai`, which provides a free/low-cost tier AND built-in **Google Search Grounding** for live Irish CSR research.
  - Abstract the AI client (`src/lib/ai/client.ts`) cleanly so `AI_PROVIDER=gemini | anthropic` can be swapped via `.env.local`.
  - Keep deterministic checks in pure TypeScript ($0 AI tokens): unit-cost math, HTTP `HEAD/GET` URL validation (`200 OK` check), and regex banned-word linting.
- **Branded PDF Export (€0):** Use clean printable React layout + Tailwind `@media print` CSS (`window.print()`) styled dynamically with the charity's extracted `brand_kit` logo and primary/secondary hex colours. Do NOT integrate paid PDF APIs.

## 2. Fast 3-Pass Build Plan (Ignore the 8-Week Timeline)
Build the full working MVP across three rapid passes:
- **Pass 1 — App Shell, Auth & Truth Engine:** Next.js + Supabase schema, Charity Onboarding (website scraper + brand colour/logo extractor + Annual Report PDF upload + audited unit-math calculator + Proof Bank stories/quotes), and the mandatory **"Verify Truth Profile"** confirmation screen.
- **Pass 2 — Irish Funder Radar, Verification & Editable AI Canvas:** Seed `irish_funders`, `funder_contacts`, and `occupied_doors` from `seed_irish_funders.json`. Build Funder Matching + live HTTP URL Validator + `lobbying.ie`/Google Search Grounding contact check. Build the TipTap/BlockNote editable canvas generating the Dual Output (Donor-Ready Email + 2-Page Proposal + Succinct Contact Block vs. Internal Call Prep Brief), paragraph-level micro-edit (`"Improve selection without rewriting full doc"`), automated Quality Linter, and Branded Print-to-PDF.
- **Pass 3 — Lightweight CRM & Obligation Calendar:** Pipeline Kanban/Table (`Identified → Warm Intro → Sent → Call → Funded → Active Stewardship`) that auto-creates `donor_obligations` tasks with due dates the moment a deal moves to `funded`.
