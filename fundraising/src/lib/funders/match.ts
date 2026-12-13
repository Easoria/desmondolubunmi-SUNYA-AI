import { statutoryShare } from "@/lib/canon/unit-math";
import type { Charity, FunderContact, IrishFunder, MatchOverride } from "@/lib/types";

export type MatchRow = {
  funder: IrishFunder;
  score: number;
  included: boolean;
  reasons: string[];
  warnings: string[];
  contacts: FunderContact[];
};

const THEME_WORDS: { theme: string; pattern: RegExp }[] = [
  { theme: "mental health", pattern: /mental health|anxiety|depression|counselling|counseling|therapy/i },
  { theme: "suicide prevention", pattern: /suicide|self-harm|self harm/i },
  { theme: "carers", pattern: /carer/i },
  { theme: "youth", pattern: /youth|young people|adolescent/i },
  { theme: "children", pattern: /child|children/i },
  { theme: "older people", pattern: /older people|older adults|ageing|aging/i },
  { theme: "health equity", pattern: /waiting list|cannot afford|no workplace|uninsured|equity/i },
  { theme: "wellbeing", pattern: /wellbeing|well-being/i },
  { theme: "community", pattern: /community|local/i },
  { theme: "social enterprise", pattern: /social enterprise/i },
];

export function charityThemes(charity: Charity): string[] {
  const text = [
    charity.capacity.whoWeHelp,
    ...charity.services.filter((service) => service.kind === "ongoing").map((service) => `${service.name} ${service.detail}`),
  ].join(" ");
  const themes = THEME_WORDS.filter((item) => item.pattern.test(text)).map((item) => item.theme);
  if (!themes.includes("mental health")) themes.push("mental health");
  return themes;
}

export function matchFunders(input: {
  charity: Charity;
  funders: IrishFunder[];
  contacts: FunderContact[];
  overrides: MatchOverride[];
}): MatchRow[] {
  const themes = new Set(charityThemes(input.charity));
  const excluded = new Set(input.charity.capacity.excludedIndustries.map((item) => item.toLowerCase()));
  const counties = new Set(input.charity.capacity.counties.map((item) => item.toLowerCase()));
  const share = statutoryShare(input.charity);

  const rows = input.funders.map((funder) => {
    const reasons: string[] = [];
    const warnings: string[] = [];
    let score = 35;
    let included = funder.defaultInclude;
    const override = input.overrides.find((item) => item.funderId === funder.id);

    if (excluded.has(funder.sector.toLowerCase())) {
      included = false;
      score = 0;
      warnings.push(`Excluded industry: ${funder.sector}.`);
    }

    if (funder.decisionRoute === "staff_vote_poll") {
      warnings.push("Employee or customer popularity route. Default exclude for a lean team.");
      if (!override?.forceInclude) {
        included = false;
        score = Math.min(score, 15);
      } else {
        included = true;
        reasons.push("Included because you overrode the popularity-route filter.");
      }
    }

    if (funder.occupiedBy.length > 0) {
      warnings.push(`Occupied door: public lock-in with ${funder.occupiedBy.join(", ")}.`);
      if (!override?.forceInclude) {
        included = false;
        score = Math.min(score, 12);
      } else {
        included = true;
        reasons.push("Included because you overrode the occupied-door flag.");
      }
    }

    if (funder.irelandConfidence === "low" && !override?.forceInclude) {
      included = false;
      warnings.push("Irish footprint is not verified. Left out until a local page is checked.");
      score = Math.min(score, 20);
    }

    const overlap = funder.themes.filter((theme) => themes.has(theme));
    score += overlap.length * 12;
    if (overlap.length) reasons.push(`Theme overlap: ${overlap.join(", ")}.`);

    if (funder.priority === "cash_budget") {
      score += 8;
      reasons.push("Sector can hold a real cash budget in Ireland.");
    }

    if (funder.archetype === "health_insurer" || funder.archetype === "multi_site_pharma" || funder.archetype === "regional_medtech") {
      score += 6;
    }

    if (share != null && share >= 0.5 && (funder.kind === "grant" || funder.archetype === "foundation")) {
      score += 4;
      reasons.push("High statutory share, so an unrestricted or core grant is worth a look when the criteria allow it.");
    }

    if (funder.counties.length > 0) {
      const local = funder.counties.some((county) => counties.has(county.toLowerCase()));
      if (!local) {
        score -= 25;
        warnings.push(`Limited to ${funder.counties.join(", ")}.`);
        if (counties.size > 0) included = false;
      } else {
        score += 10;
        reasons.push(`Works in ${funder.counties.join(", ")}.`);
      }
    }

    if (funder.themes.includes("youth") || funder.themes.includes("children")) {
      const servesYoung = themes.has("youth") || themes.has("children");
      if (!servesYoung) {
        score -= 18;
        warnings.push("This funder focuses on children or young people.");
      }
    }

    if (funder.recentHook) reasons.push("A verified public hook is on file.");
    if (!funder.recentHook && funder.decisionRoute !== "staff_vote_poll") {
      warnings.push("No verified initiative from the last 18 months is stored. Do not invent one in the email.");
    }

    score = Math.max(0, Math.min(100, Math.round(score)));
    return {
      funder,
      score,
      included,
      reasons,
      warnings,
      contacts: input.contacts.filter((contact) => contact.funderId === funder.id),
    };
  });

  return rows.sort((a, b) => Number(b.included) - Number(a.included) || b.score - a.score);
}

export function topIncluded(rows: MatchRow[], limit = 8): MatchRow[] {
  return rows.filter((row) => row.included).slice(0, limit);
}
