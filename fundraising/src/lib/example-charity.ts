import type { Charity } from "@/lib/types";

/** Fictional charity for trying the workspace. Do not send anything it produces. */
export function exampleCharity(id: string, now: string): Charity {
  return {
    id,
    name: "Harbour Light",
    websiteUrl: "",
    rcn: "",
    chy: "",
    sample: true,
    brandKit: {
      logoUrl: null,
      primaryHex: "#1f4d45",
      secondaryHex: "#c47b4a",
      fontStack: null,
    },
    yearLabel: "2025",
    annualExpenditure: 500_000,
    directUsersCount: 5_000,
    clinicalInteractionsCount: 8_000,
    statutoryIncome: 350_000,
    unrestrictedIncome: 120_000,
    totalIncome: 500_000,
    services: [
      {
        id: "ex_groups",
        name: "Weekly anxiety and depression support groups for adults",
        detail: "Recurring groups, already running.",
        kind: "ongoing",
      },
      {
        id: "ex_121",
        name: "Low-cost one-to-one counselling for adults",
        detail: "Regular clinical work.",
        kind: "ongoing",
      },
      {
        id: "ex_webinar",
        name: "Four-week guest webinar for Mental Health Awareness Month 2024",
        detail: "A finished short run. Not a core service.",
        kind: "one_off",
      },
    ],
    team: [
      { id: "ex_aine", name: "Áine Walsh", role: "Accredited counsellor", clinical: true },
      { id: "ex_sean", name: "Sean Byrne", role: "Fundraising lead", clinical: false },
    ],
    proof: [
      {
        id: "ex_story",
        title: "A weekly group after a long wait",
        story:
          "An adult in Cork had been on a public waiting list and could not afford private therapy. They joined a weekly Harbour Light group that was already running, and kept coming through the year.",
        quote: "I needed somewhere to go every week that I could actually afford.",
        quoteAttribution: "Adult participant, Cork. Name withheld.",
      },
    ],
    awards: [],
    capacity: {
      staffClinical: 4,
      staffNonClinical: 2,
      volunteers: 18,
      excludedIndustries: ["tobacco", "alcohol", "gambling"],
      exclusionsConfirmed: true,
      speakerBandwidth: "limited",
      eventBandwidth: "No roadshows. At most two short online sessions a year.",
      senderName: "Sean Byrne",
      senderRole: "Fundraising lead",
      whoWeHelp:
        "adults across Ireland who cannot afford private therapy, have no workplace cover, or are waiting on public lists",
      counties: ["Cork", "Galway", "Dublin"],
      fundingObjective: "unrestricted_core",
      figuresConfirmed: true,
    },
    scrapeNotes: "Sample profile. These figures and the story are fictional.",
    pdfNotes: null,
    truthVerifiedAt: null,
    createdAt: now,
    updatedAt: now,
  };
}
