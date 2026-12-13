import type { Charity, LintIssue, LintReport } from "@/lib/types";

const BANNED: { pattern: RegExp; label: string; fix: string }[] = [
  { pattern: /\bunderwriting\b/i, label: "underwriting", fix: "Say funding or a grant." },
  { pattern: /\bcatch the people\b/i, label: "catch the people", fix: "Describe who the charity supports." },
  { pattern: /\bvirtual town hall\b/i, label: "virtual town hall", fix: "Say a live online insight session, and only if this tier includes one." },
  { pattern: /\btown hall\b/i, label: "town hall", fix: "Say a live online insight session, and only if this tier includes one." },
  { pattern: /\ball-hands\b/i, label: "all-hands", fix: "Say a live online insight session, and only if this tier includes one." },
  { pattern: /\ball hands\b/i, label: "all hands", fix: "Say a live online insight session, and only if this tier includes one." },
  { pattern: /\bsynerg(?:y|ies)\b/i, label: "synergy", fix: "Say fit, in plain words." },
  { pattern: /\bleverag(?:e|ing)\b/i, label: "leveraging", fix: "Use a plain verb such as use or build on." },
  { pattern: /\bdigital self-care toolkit\b/i, label: "digital self-care toolkit", fix: "Remove it. Companies already have apps. Offer direct social impact and one Impact and ESG report." },
  { pattern: /\bself-care toolkit\b/i, label: "self-care toolkit", fix: "Remove it. Offer direct social impact and one Impact and ESG report." },
  { pattern: /\bsponsored by\b/i, label: "Sponsored by", fix: "Use Supported by." },
];

const MEDIA_PROMISES = [
  /\bmedia campaign\b/i,
  /\bradio campaign\b/i,
  /\btelevision campaign\b/i,
  /\btv campaign\b/i,
  /\bnational radio\b/i,
  /\bco-branded\b/i,
  /\b132\s?m\b/i,
];

const SEASONAL = /\b(christmas|new year|easter|halloween|black friday|ahead of)\b|\b(in|this|early|late)\s+(january|february|march|april|may|june|july|august|september|october|november|december)\b/i;

const GUARANTEE = /\bguarantee[ds]?\b|\bwill deliver \d+\s+(sessions?|adults?|people)\b|\bexactly \d+\s+(sessions?|people|adults?)\b/i;

const PLACEHOLDER = /\[[^\]\n]{1,80}\]/;

const PADDING = [/\bquarterly dashboard\b/i, /\bclient impact pack\b/i, /\besg report\b/i, /\bimpact pack\b/i];

export function wordCount(text: string): number {
  const words = text
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return words.length;
}

export function htmlToText(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<\/h[1-6]>/gi, "\n")
    .replace(/<\/tr>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function issue(location: string, severity: LintIssue["severity"], originalText: string, suggestedFix: string): LintIssue {
  return { location, severity, originalText, suggestedFix };
}

export function lintDonorPack(input: {
  emailText: string;
  proposalText: string;
  charity: Charity;
  seasonal: boolean;
  renderedUrls?: string[];
  urlOk?: Set<string>;
}): LintReport {
  const issues: LintIssue[] = [];
  const email = input.emailText;
  const proposal = input.proposalText;
  const combined = `${email}\n${proposal}`;

  for (const rule of BANNED) {
    const match = combined.match(rule.pattern);
    if (match) {
      issues.push(issue(email.match(rule.pattern) ? "email" : "proposal", "error", match[0], rule.fix));
    }
  }

  for (const pattern of MEDIA_PROMISES) {
    const match = combined.match(pattern);
    if (match) {
      issues.push(
        issue(
          "proposal",
          "error",
          match[0],
          "Keep a verified award as past proof in the fit section if you must mention an outlet. Do not promise a radio, television, or co-branded media campaign.",
        ),
      );
    }
  }

  if (!input.seasonal && SEASONAL.test(combined)) {
    const match = combined.match(SEASONAL);
    issues.push(issue("email", "error", match?.[0] ?? "seasonal phrase", "Remove the season or month. Outreach stays evergreen unless seasonal mode is on."));
  }

  if (GUARANTEE.test(combined)) {
    const match = combined.match(GUARANTEE);
    issues.push(issue("proposal", "error", match?.[0] ?? "guarantee", "Use a historical estimate: based on audited figures, every €10,000 helps support roughly N adults."));
  }

  const placeholder = combined.match(PLACEHOLDER);
  if (placeholder) {
    issues.push(issue("email", "error", placeholder[0], "Delete the bracket. Write the real fact or remove the sentence."));
  }

  if (/\b(sister-in-law|internal note|as an ai|language model)\b/i.test(combined)) {
    issues.push(issue("email", "error", "internal note", "Remove internal notes and model commentary from donor copy."));
  }

  const paddingHits = PADDING.filter((pattern) => pattern.test(proposal));
  if (paddingHits.length >= 2) {
    issues.push(issue("proposal", "error", "split reporting", "Fold dashboards, packs, and ESG lines into one Impact and ESG report."));
  }

  if (/\b1:1 match\b/i.test(combined) && !/for every €1/i.test(combined)) {
    issues.push(issue("proposal", "error", "1:1 match", "Translate the rule into plain English, or delete it."));
  }

  const oneOffs = input.charity.services.filter((service) => service.kind === "one_off");
  for (const service of oneOffs) {
    if (service.name && combined.toLowerCase().includes(service.name.toLowerCase())) {
      issues.push(issue("proposal", "error", service.name, "This is a one-off pilot or event. Do not pitch it as an ongoing service."));
    }
  }

  for (const person of input.charity.team.filter((member) => !member.clinical)) {
    const name = person.name.trim();
    if (!name) continue;
    const pattern = new RegExp(`${escapeRegExp(name)}[^.]{0,80}\\b(clinical|therapist|counsellor|counselor|delivers therapy)\\b`, "i");
    const reverse = new RegExp(`\\b(clinical lead|accredited clinician)\\b[^.]{0,80}${escapeRegExp(name)}`, "i");
    if (pattern.test(combined) || reverse.test(combined)) {
      issues.push(issue("proposal", "error", name, `${name} is non-clinical. Do not give them clinical delivery.`));
    }
  }

  const emailWords = wordCount(email);
  if (emailWords < 180 || emailWords > 240) {
    issues.push(
      issue(
        "email",
        "error",
        `${emailWords} words`,
        "Keep the cover email between 180 and 240 words.",
      ),
    );
  }

  if (!/direct social impact/i.test(proposal)) {
    issues.push(issue("proposal", "error", "missing direct social impact", "Put Direct social impact first under what the company receives."));
  }

  for (const block of proposal.split(/\n(?=Community Grant|Supporting Partner|Lead Impact Partner)/i)) {
    if (!/^(Community Grant|Supporting Partner|Lead Impact Partner)/i.test(block.trim())) continue;
    const impactAt = block.toLowerCase().indexOf("direct social impact");
    const reportAt = block.toLowerCase().indexOf("impact and esg");
    if (impactAt === -1 || (reportAt !== -1 && impactAt > reportAt)) {
      issues.push(issue("proposal", "error", "tier order", "Direct social impact has to be the first thing the company receives."));
      break;
    }
  }

  if (/\b(workshop|live online insight session|bespoke live)\b/i.test(tierSlice(proposal, "community grant"))) {
    issues.push(issue("proposal", "error", "tier 1 session", "The community grant includes no custom staff talk."));
  }

  if (input.renderedUrls && input.urlOk) {
    for (const url of input.renderedUrls) {
      if (!input.urlOk.has(url)) {
        issues.push(issue("proposal", "error", url, "Remove this link. It did not return HTTP 200."));
      }
    }
  }

  const guessed = combined.match(/\b[a-z]+\.[a-z]+@[a-z0-9.-]+\.[a-z]{2,}\b/i);
  if (guessed) {
    issues.push(issue("email", "error", guessed[0], "Remove the email. Only an address read on a live source may be stored, and it belongs in the internal brief."));
  }

  const errors = issues.filter((item) => item.severity === "error");
  return { passed: errors.length === 0, issues };
}

function tierSlice(proposal: string, heading: string): string {
  const lower = proposal.toLowerCase();
  const start = lower.indexOf(heading);
  if (start === -1) return "";
  const next = lower.indexOf("supporting partner", start + heading.length);
  return proposal.slice(start, next === -1 ? start + 500 : next);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function applyPlainFixes(text: string): string {
  return text
    .replace(/\bsponsored by\b/gi, "Supported by")
    .replace(/\bunderwriting\b/gi, "funding")
    .replace(/\bleveraging\b/gi, "using")
    .replace(/\bleverage\b/gi, "use")
    .replace(/\bsynergy\b/gi, "fit")
    .replace(/\bvirtual town hall\b/gi, "live online insight session")
    .replace(/\btown hall\b/gi, "live online insight session")
    .replace(/\ball-hands\b/gi, "live online insight session")
    .replace(/\ball hands\b/gi, "live online insight session");
}
