import type { Charity } from "@/lib/types";

export function costPerPerson(expenditure: number | null, users: number | null): number | null {
  if (expenditure == null || users == null || users <= 0 || expenditure < 0) return null;
  return expenditure / users;
}

export function costPerInteraction(
  expenditure: number | null,
  interactions: number | null,
): number | null {
  if (expenditure == null || interactions == null || interactions <= 0 || expenditure < 0) return null;
  return expenditure / interactions;
}

export function peopleForAmount(amountEur: number, perPerson: number | null): number | null {
  if (perPerson == null || perPerson <= 0 || amountEur <= 0) return null;
  return Math.max(1, Math.round(amountEur / perPerson));
}

export function euro(amount: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function statutoryShare(charity: Pick<Charity, "statutoryIncome" | "totalIncome">): number | null {
  if (charity.statutoryIncome == null || charity.totalIncome == null || charity.totalIncome <= 0) {
    return null;
  }
  return charity.statutoryIncome / charity.totalIncome;
}

/** Historical estimate only. Never a promise of future sessions. */
export function unitEstimateSentence(charity: Pick<Charity, "annualExpenditure" | "directUsersCount" | "yearLabel">): string | null {
  const perPerson = costPerPerson(charity.annualExpenditure, charity.directUsersCount);
  const people = peopleForAmount(10_000, perPerson);
  if (people == null) return null;
  const year = charity.yearLabel?.trim() || "the latest audited";
  const yearPhrase = charity.yearLabel?.trim() ? `${year} audited figures` : "the latest audited figures";
  return `Based on ${yearPhrase}, every €10,000 helps support roughly ${people} adults. That is a historical estimate, not a promise of future sessions.`;
}

export function formatShare(share: number | null): string | null {
  if (share == null) return null;
  return `${Math.round(share * 100)}%`;
}
