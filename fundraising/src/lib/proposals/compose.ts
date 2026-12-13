import { peopleForAmount, costPerPerson, statutoryShare, formatShare, euro, unitEstimateSentence } from "@/lib/canon/unit-math";
import type { Archetype, Charity, IrishFunder, FunderContact } from "@/lib/types";

export type CanvasDraft = {
  emailHtml: string;
  proposalHtml: string;
  internalHtml: string;
  emailText: string;
  proposalText: string;
};

const TIER_ASK = [
  { tier: 1 as const, name: "Community Grant", range: "€5,000–€10,000", amount: 10_000 },
  { tier: 2 as const, name: "Supporting Partner", range: "€10,000–€20,000", amount: 20_000 },
  { tier: 3 as const, name: "Lead Impact Partner", range: "€20,000–€30,000+", amount: 30_000 },
];

export function composePack(input: {
  charity: Charity;
  funder: IrishFunder;
  contacts: FunderContact[];
  seasonal: boolean;
  excludedNames: string[];
}): CanvasDraft {
  const emailText = buildEmail(input.charity, input.funder, input.seasonal);
  const proposalText = buildProposal(input.charity, input.funder);
  return {
    emailText,
    proposalText,
    emailHtml: paragraphsToHtml(emailText),
    proposalHtml: proposalToHtml(proposalText),
    internalHtml: internalBrief(input),
  };
}

function buildEmail(charity: Charity, funder: IrishFunder, seasonal: boolean): string {
  const ongoing = charity.services.filter((service) => service.kind === "ongoing");
  const perPerson = costPerPerson(charity.annualExpenditure, charity.directUsersCount);
  const atTen = peopleForAmount(10_000, perPerson);
  const sender = charity.capacity.senderName || "The fundraising lead";
  const award = charity.awards.find((item) => item.trim()) ?? null;
  const hook = hookSentences(funder);
  const who = charity.capacity.whoWeHelp.trim();
  const serviceLine = ongoing.length
    ? `The work is already running: ${ongoing.map((service) => service.name).slice(0, 2).join("; ")}.`
    : "";
  const scale = charity.directUsersCount
    ? `In ${charity.yearLabel || "the latest audited year"} it supported ${charity.directUsersCount.toLocaleString("en-IE")} people directly${
        charity.annualExpenditure != null ? `, with charitable expenditure of ${euro(charity.annualExpenditure)}` : ""
      }.`
    : "";
  const unit = unitEstimateSentence(charity);
  const valuePeople = atTen != null ? `about ${atTen} adults for every €10,000, on those audited figures` : "direct support for the adults already using the service";
  const share = statutoryShare(charity);
  const shareLine =
    share != null && share >= 0.5
      ? `Statutory income is about ${formatShare(share)} of total income, so unrestricted support for the existing service matters.`
      : "The ask is support for the existing service, not a new programme.";
  const counties = charity.capacity.counties.length
    ? `People use it in ${listPhrase(charity.capacity.counties)}.`
    : "";
  const seasonalLine = seasonal ? "" : "";

  const blocks = [
    award
      ? `${firstName(sender)}, ${charity.name} is ${award.replace(/\.$/, "")}. ${who.charAt(0).toUpperCase()}${who.slice(1)}.`
      : `${firstName(sender)}, ${charity.name} supports ${who}.`,
    [hook, serviceLine].filter(Boolean).join(" "),
    [scale, unit, counties, shareLine].filter(Boolean).join(" "),
    `What ${funder.name} would receive is that direct social impact first — ${valuePeople} — and one clear Impact and ESG report. Recognition would read Supported by ${funder.name}. ${noNewProgramme(charity)}`,
    `Would a 15–20 minute call over the coming weeks be useful?`,
    signOff(charity),
  ].filter((block) => block && block.trim());

  void seasonalLine;
  return fitWords(blocks, 180, 230);
}

function buildProposal(charity: Charity, funder: IrishFunder): string {
  const ongoing = charity.services.filter((service) => service.kind === "ongoing").slice(0, 3);
  const stories = charity.proof.slice(0, 3);
  const clinician = charity.team.find((person) => person.clinical);
  const sessions = sessionsAllowed(charity);
  const lines: string[] = [
    contactBlock(charity),
    "",
    `Why ${funder.name} and ${charity.name} fit together`,
    "",
    fitParagraph(charity, funder, ongoing.map((service) => service.name)),
    "",
    "Real stories of impact",
    "",
  ];

  if (stories.length === 0) {
    lines.push("No verified story is on the truth profile yet. Add one before sending.");
  }
  for (const story of stories) {
    lines.push(story.title);
    lines.push(story.story);
    if (story.quote) {
      lines.push(`“${story.quote}” — ${story.quoteAttribution || "Service user, name withheld"}`);
    }
    lines.push("");
  }

  lines.push(`Partnership options and what ${funder.name} receives`);
  lines.push("");
  for (const tier of TIER_ASK) {
    lines.push(`${tier.name} (${tier.range})`);
    lines.push(`What ${funder.name} receives: ${tierReceives(tier.tier, tier.amount, charity, funder, clinician?.name ?? null, sessions)}`);
    lines.push("");
  }
  lines.push(funder.coFundingPlain);
  lines.push("Any grant would fund net-new reach, a distinct cohort, or core capacity where the funder allows it. It would not pay for sessions already covered by HSE or NOSP allocations.");
  lines.push(unitEstimateSentence(charity) ?? "Unit math is not on the truth profile yet, so no cost-per-person line is included.");
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

function tierReceives(
  tier: 1 | 2 | 3,
  amount: number,
  charity: Charity,
  funder: IrishFunder,
  clinician: string | null,
  sessions: number,
): string {
  const people = peopleForAmount(amount, costPerPerson(charity.annualExpenditure, charity.directUsersCount));
  const impact = people
    ? `Direct social impact (about ${people} adults, a historical estimate from the audited figures, not a fixed headcount)`
    : "Direct social impact (the audited headcount is not on file yet, so no figure is stated)";
  const report =
    tier === 1
      ? "one annual Impact and ESG summary covering reach, outcomes, and a short curated story"
      : tier === 2
        ? "one tailored Impact and ESG report covering reach, outcomes, and curated stories"
        : "twice-yearly Impact and ESG reports covering reach, outcomes, and curated stories";
  const recognition =
    tier === 3
      ? `prominent Supported by ${funder.name} recognition`
      : `Supported by ${funder.name} recognition`;
  const parts = [impact, report];
  if (tier === 2 || tier === 3) {
    if (sessions >= (tier === 2 ? 1 : 2)) {
      parts.push(sessionLine(tier, funder.archetype, clinician));
    }
    parts.push(archetypeLine(funder, charity, clinician));
  }
  parts.push(recognition);
  if (tier === 1) parts.push("No staff speaking slot in this tier");
  return (
    parts
      .filter(Boolean)
      .map((part, index) => (index === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1)))
      .join(". ") + "."
  );
}

function sessionLine(tier: 2 | 3, archetype: Archetype, clinician: string | null): string {
  const count = tier === 2 ? "One bespoke live online insight session" : "Two bespoke live online insight sessions";
  if (archetype === "multi_site_pharma") {
    return `${count}, streamed once to the Irish sites, on a theme such as working carers or resilience`;
  }
  if (archetype === "health_insurer" && clinician) {
    return `${count} with ${clinician}, who is tagged as clinical staff`;
  }
  if (archetype === "regional_medtech") {
    return `${count} for local teams, with no product promotion`;
  }
  return count;
}

function archetypeLine(funder: IrishFunder, charity: Charity, clinician: string | null): string {
  const place = charity.capacity.counties.length ? listPhrase(charity.capacity.counties) : "the counties where the service already runs";
  switch (funder.archetype) {
    case "foundation":
      return `A short geographic note for foundation reporting, covering ${place}`;
    case "multi_site_pharma":
      return "A plain breakdown of adults without workplace cover, kept inside the same Impact and ESG report";
    case "regional_medtech":
      return funder.counties.length
        ? `Local impact around ${listPhrase(funder.counties)}, only where the charity already works, inside the same report`
        : "Local impact stated only for places named on the company's own page, inside the same report";
    case "health_insurer":
      return clinician
        ? `Cohort alignment with the insurer's published research, and a clinical contribution only from ${clinician}`
        : "Cohort alignment with the insurer's published research. No clinical speaking role is offered, because no clinician is tagged on the truth profile";
    default:
      return "The same Impact and ESG report, written so a community or CSR committee can read it";
  }
}

function fitParagraph(charity: Charity, funder: IrishFunder, services: string[]): string {
  const hook = funder.recentHook
    ? `${funder.recentHook}`
    : `${funder.name} is on the Irish funder cache. No verified initiative from the last 18 months is attached, so this draft does not name one.`;
  const award = charity.awards[0] ? ` ${charity.name} is ${charity.awards[0].replace(/\.$/, "")}.` : "";
  const service = services.length ? ` Ongoing work: ${services.join("; ")}.` : "";
  return `${hook}${award} ${charity.name} supports ${charity.capacity.whoWeHelp}.${service} ${funder.footprint}`;
}

function internalBrief(input: {
  charity: Charity;
  funder: IrishFunder;
  contacts: FunderContact[];
  excludedNames: string[];
}): string {
  const contacts = input.contacts.length
    ? input.contacts
        .map((contact) => {
          const who = contact.name || contact.title || "Unnamed route";
          const bits = [
            who,
            contact.title,
            contact.confidence,
            contact.email ? `email on source: ${contact.email}` : "no email stored",
            contact.switchboard ? `switchboard ${contact.switchboard}` : null,
            contact.linkedinQuery ? `LinkedIn search: ${contact.linkedinQuery}` : null,
            contact.sourceUrl,
            contact.note,
          ].filter(Boolean);
          return bits.join(" — ");
        })
        .join("\n")
    : "No verified contact is stored. Search the Lobbying Register and the company's own site. Do not invent an email.";
  return [
    `Internal call brief for ${input.funder.name}`,
    "",
    "This page is not for the donor.",
    "",
    `Decision route: ${input.funder.decisionRoute}.`,
    input.funder.occupiedBy.length ? `Occupied by: ${input.funder.occupiedBy.join(", ")}.` : "No occupied-door flag.",
    input.funder.notes,
    "",
    "Why this row was matchable",
    input.funder.coFundingPlain,
    input.funder.budgetNote,
    input.funder.deadlineNote,
    "",
    "Contacts",
    contacts,
    "",
    "Left off this shortlist",
    input.excludedNames.length ? input.excludedNames.join(", ") : "None.",
    "",
    "Do not paste this brief into the email or the proposal.",
  ].join("\n");
}

function hookSentences(funder: IrishFunder): string {
  if (funder.recentHook) return funder.recentHook;
  return `${funder.name} has a public Irish footprint on file. This note does not name a specific report, because none from the last 18 months has been checked.`;
}

function noNewProgramme(charity: Charity): string {
  if (charity.capacity.fundingObjective === "project_expansion") {
    return "The expansion would build on a service that is already running, not a pilot invented for this letter.";
  }
  return "Nothing new is being invented for this letter.";
}

function contactBlock(charity: Charity): string {
  const lines = [
    charity.capacity.senderName,
    [charity.capacity.senderRole, charity.name].filter(Boolean).join(", "),
    [charity.rcn ? `RCN ${charity.rcn}` : null, charity.chy ? `CHY ${charity.chy}` : null].filter(Boolean).join(" · "),
  ].filter((line) => line && line.trim());
  return lines.slice(0, 3).join("\n");
}

function signOff(charity: Charity): string {
  return [charity.capacity.senderName, charity.capacity.senderRole, charity.name].filter(Boolean).join("\n");
}

function sessionsAllowed(charity: Charity): number {
  if (charity.capacity.speakerBandwidth === "none") return 0;
  if (charity.capacity.speakerBandwidth === "limited") return 2;
  return 4;
}

function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] || name;
}

function listPhrase(items: string[]): string {
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function fitWords(blocks: string[], min: number, max: number): string {
  let text = blocks.join("\n\n");
  if (wordCount(text) > max) {
    const trimmed = [...blocks];
    while (trimmed.length > 4 && wordCount(trimmed.join("\n\n")) > max) {
      trimmed.splice(trimmed.length - 3, 1);
    }
    text = trimmed.join("\n\n");
  }
  return text.trim();
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function paragraphsToHtml(text: string): string {
  return text
    .split(/\n\n+/)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function proposalToHtml(text: string): string {
  return text
    .split("\n")
    .map((line) => {
      if (!line.trim()) return "";
      if (/^Why .+ fit together$/.test(line) || line === "Real stories of impact" || /^Partnership options/.test(line)) {
        return `<h2>${escapeHtml(line)}</h2>`;
      }
      if (/^(Community Grant|Supporting Partner|Lead Impact Partner)\b/.test(line)) {
        return `<h3>${escapeHtml(line)}</h3>`;
      }
      return `<p>${escapeHtml(line)}</p>`;
    })
    .join("");
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function linkifyVerified(html: string, urls: { url: string; ok: boolean }[]): string {
  let next = html;
  for (const item of urls) {
    if (!item.ok) continue;
    const safe = escapeHtml(item.url);
    if (!next.includes(safe)) continue;
    next = next.replaceAll(safe, `<a href="${safe}">${safe}</a>`);
  }
  return next;
}
