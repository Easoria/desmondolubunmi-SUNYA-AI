# Meitheal — Fundraising intelligence canon

Niche AI-assisted fundraising workspace for Irish mental health and wellbeing charities.

Target stack: Next.js (App Router, TypeScript, Tailwind CSS), Supabase (PostgreSQL, Auth, Storage, pgvector), tiered model routing, free fetch + cheerio / Jina Reader, background work as Next.js server actions. Paid overrides live in `COST_AND_SPEED_OVERRIDE.md` and win on conflict.

These rules govern every research step, match score, email, and proposal. They are enforced in system prompts, Zod schemas, and the TypeScript linter.

## 1. Charity Truth Profile

Before any donor search or donor-facing sentence, the workspace must hold a human-approved Truth Profile.

Required inputs:

- Charity website URL, plus Charities Regulator RCN and Revenue CHY number.
- Latest audited annual report or financial statements (PDF).
- Proof bank: client case studies, anonymised stories, and verified service-user quotes.
- Operational form: clinical vs non-clinical headcount, volunteer network, excluded donor industries, speaker and event bandwidth.
- Brand kit extracted from the website: logo, primary and secondary hex, typography. Used only for print export.

Extraction rules:

- Separate permanent recurring programmes from past one-off pilots, awareness-month events, and short workshops. Never pitch a past one-off workshop as an ongoing core service.
- Unit math is arithmetic on audited fields, never an LLM guess.
  - Cost per person supported = annual charitable expenditure ÷ direct users supported.
  - Cost per clinical interaction = annual expenditure ÷ (1-to-1 sessions + group attendances), when both counts exist.
  - Always phrase impact as a historical estimate. Example: "Based on 2025 audited figures, every €10,000 helps support roughly 100 adults." Never as a legal guarantee of future sessions.
- Tag each named person clinical or non-clinical. Never give clinical delivery or clinical authority to a CEO, fundraiser, or other non-clinical role.
- Statutory concentration = statutory income ÷ total income, so the ask can be unrestricted core support or a restricted project grant.

Human gate: the user must click **Verify Truth Profile** before matching or generation unlocks. The timestamp is `truth_verified_at`.

## 2. Irish donor and grant qualification

- Decision route `staff_vote_poll` (Charity of the Year popularity polls such as Lidl, Aldi, Applegreen, Tesco) is excluded unless the user explicitly includes that row.
- Occupied doors: corporates in a public multi-year lock-in with a major Irish mental health charity (Jigsaw, Pieta, Aware, ISPCC, Family Carers Ireland, and any other named in the seed) are flagged and excluded unless the user overrides.
- Hard-filter industries the charity excluded (commonly tobacco, alcohol, gambling).
- Prefer sectors with Irish cash budgets (health insurance, pharma, medtech, telecoms foundations, infrastructure, grants) over internal employee groups.
- No double-funding: do not propose new grant funds for sessions already paid by HSE or NOSP core allocations. Frame grants as net-new expansion, a distinct cohort, or core capacity where the funder allows it.
- Never show bare "1:1 match required". Use plain English:
  - "No co-funding required — covers up to 100% of the request."
  - "Requires an outside corporate or philanthropic donor to contribute €1 for every €1 awarded by the grant."

## 3. Contact and link verification

- Never fabricate an email. Never infer `firstname.lastname@domain`.
- Approved sources: the organisation's own site, a live grant portal, lobbying.ie, charitiesregulator.ie, or a warm-intro path such as Business in the Community Ireland when no direct email is public.
- Every contact is one of:
  - `VERIFIED_EMAIL` — the address was read on a live trusted page.
  - `VERIFIED_INBOX_OR_PORTAL` — an official team route or grant portal URL, not a guessed personal inbox.
  - `NAME_VERIFIED_NEEDS_INTRO` — a real name and title, a LinkedIn search query, and a switchboard if one was published. No email.
- A journalists-only inbox is not a fundraising contact.
- Every URL rendered in donor-facing output must return HTTP 200. A 404 is stripped. A bot wall (401, 403, 429) is not rendered as a live link.

## 4. Value architecture

Flipped value: direct social impact (approximate people helped, and place or cohort) is the first item under "What [Company] receives."

Three tiers, funding existing proven work unless the user asks for a new-project grant:

- Tier 1 — Community Grant (€5,000–€10,000). About 50–100 adults where the audited math supports that range. One annual Impact and ESG summary. "Supported by [Company]" recognition. No custom staff workshop.
- Tier 2 — Supporting Partner (€10,000–€20,000). About 100–200 adults. One tailored Impact and ESG report. One bespoke live online insight session. Recognition.
- Tier 3 — Lead Impact Partner (€20,000–€30,000+). About 200–300+ adults. Twice-yearly tailored Impact and ESG reports. Two live online insight sessions. Prominent recognition.

If speaker bandwidth is none, do not promise live sessions at any tier.

Archetype adjustments for tiers 2 and 3, never a generic perk list:

- Corporate foundation: county reach and stories shaped for group foundation reporting.
- Multi-site pharma: underserved and non-EAP equity, and one session streamed across Irish sites, on themes such as working carers or resilience.
- Regional medtech: impact around the Irish plant towns actually on the source page, shift-worker or recovery relevance, and non-commercial compliance.
- Health insurer: cohort alignment with their published research, and a clinical contribution only from a person tagged clinical.

Anti-padding: one Impact and ESG report holds reach, outcomes, and curated stories. Do not split that into a quarterly dashboard, a client impact pack, and a separate ESG report.

People-helped ranges above are the canon ladder. If audited unit math implies a different count, show the audited estimate and say so. Do not invent a tighter guarantee.

## 5. Tone and document shape

- Warm and specific about who the charity helps. Do not lecture a company about its EAP.
- "Supported by", not "Sponsored by".
- Evergreen, unless the user turns seasonal mode on.
- No `[Insert …]` placeholders, no internal referral notes, no model commentary in donor copy.
- Banned or flagged: underwriting, virtual town hall, all-hands, synergy, leveraging, "catch the people", "digital self-care toolkit", and unkeepable commercial radio or TV plug promises. Verified awards stay in the fit section as proof, not as a promised perk.

Cover email, 180–240 words:

1. Warm evergreen opening and the top real proof point if one exists.
2. Two sentences linking a verified recent initiative, only when a source URL passed the 200 check.
3. Who the charity helps, scale, and unit-cost math.
4. One sentence on the value returned.
5. A 15–20 minute call over the coming weeks, signed by the charity sender.

Proposal, two pages:

- Sender contact block, two or three lines.
- Section 1: why this company and this charity fit. No detached About section.
- Section 2: two or three real proof-bank stories and a verified quote.
- Section 3: the three-tier partnership options, direct social impact first.

The internal call brief holds rationale, excluded targets, and the backup contact tree. It is never the print export.

## 6. Prompts

Truth extractor (fast model): extract only facts stated in the website text and the audited report. Separate ongoing services from one-off pilots. Separate clinical and non-clinical people. Do not estimate missing numbers. Return null for missing fields. JSON only.

Donor match and contact verifier (reasoning model, optional): exclude staff-vote polls and occupied doors unless told otherwise. One verifiable hook from the past 12–18 months, or none. Never construct an email. Every URL goes through the HTTP check before it is kept. If this model is unavailable, the deterministic matcher and the cached seed are the result.

Canvas writer (reasoning model, optional): follow sections 4 and 5. If the model output fails the linter, discard it and keep the deterministic draft.

Quality linter (regex first, fast model only to explain a remaining issue):

```json
{ "passed": true, "issues": [{ "location": "", "severity": "error", "original_text": "", "suggested_fix": "" }] }
```

Flag banned jargon, one-off services pitched as ongoing, non-clinical staff described as clinical, unverified URLs, guessed emails, hard session guarantees, bracket placeholders, and split reporting padding.

## 7. Pipeline

1. `ingestCharityTruth` — fetch the site, extract brand, parse the PDF, classify services, stop for sign-off.
2. `matchIrishFunders` — filter the shared cache, rank a short list. No per-charity web sweep.
3. `deepResearchAndVerifyContact` — only for a shortlisted funder. Search grounding only when an API key exists. HTTP-check every URL. Never store a 404.
4. `generateCanvasPack` — unit math in TypeScript, proof assets from the bank, linter, TipTap HTML.
5. `activateObligationsOnFunded` — when stage becomes `funded`, insert obligations due at about +3, +6, and +11 months from the selected tier. Do not add staff workshops the tier does not include.

## 8. Build passes

Pass 1 is the shell, schema, ingestion, and the verify screen. Pass 2 is the funder radar, canvas, linter, and print. Pass 3 is the pipeline and obligations. See `COST_AND_SPEED_OVERRIDE.md`.
