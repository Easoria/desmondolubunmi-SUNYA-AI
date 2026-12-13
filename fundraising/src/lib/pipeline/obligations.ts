import type { Obligation, ProposalPack } from "@/lib/types";

export function obligationsForFunded(proposal: ProposalPack, fundedAtIso: string): Omit<Obligation, "id">[] {
  const tier = proposal.selectedTier;
  const templates: [string, string, number][] =
    tier === 1
      ? [
          ["Confirm Supported by recognition is in place", "No staff event. Check the agreed credit line only.", 3],
          ["Mid-year reach check", "Numbers only, from the existing service. Not a second report.", 6],
          ["Annual Impact and ESG summary", "One report: reach, outcomes, and a short curated story.", 11],
        ]
      : tier === 2
        ? [
            ["Schedule the single live online insight session", "One session only, if speaker bandwidth still allows it.", 3],
            ["Tailored Impact and ESG report", "One report. Do not split it into a dashboard and a separate ESG pack.", 6],
            ["Renewal conversation", "Share updated audited-style reach figures. Do not promise next year's sessions.", 11],
          ]
        : [
            ["First insight session and first Impact and ESG report", "One session and one report.", 3],
            ["Second Impact and ESG report", "The twice-yearly report. Not a new product line.", 6],
            ["Second insight session and annual review", "The second session, then a plain review of the year.", 11],
          ];

  return templates.map(([title, detail, months]) => ({
    proposalId: proposal.id,
    title,
    detail,
    dueOn: addMonths(fundedAtIso, Number(months)),
    status: "open" as const,
  }));
}

export function addMonths(isoDate: string, months: number): string {
  const date = new Date(isoDate);
  const day = date.getUTCDate();
  date.setUTCMonth(date.getUTCMonth() + months);
  if (date.getUTCDate() < day) date.setUTCDate(0);
  return date.toISOString().slice(0, 10);
}
