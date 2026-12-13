import type { AuditedFigures } from "@/lib/types";

/**
 * Pull numbers that sit next to an audited label.
 * If the label is missing, the field stays null. Nothing is estimated.
 */
export function extractAuditedFigures(text: string): AuditedFigures {
  const flat = text.replace(/\s+/g, " ");
  return {
    annualExpenditure: amountNear(flat, /charitable expenditure|total expenditure|total annual expenditure/i),
    directUsersCount: countNear(flat, /direct users supported|people supported|service users supported|adults supported/i),
    clinicalInteractionsCount: countNear(flat, /clinical interactions|1-to-1 sessions|one-to-one sessions|group attendances/i),
    statutoryIncome: amountNear(flat, /statutory income|hse income|statutory funding/i),
    unrestrictedIncome: amountNear(flat, /unrestricted income|unrestricted funds/i),
    totalIncome: amountNear(flat, /total income/i),
    yearLabel: yearNear(flat),
  };
}

function amountNear(text: string, label: RegExp): number | null {
  const index = text.search(label);
  if (index === -1) return null;
  const window = text.slice(index, index + 90);
  const euro = window.match(/€\s*([0-9][0-9,]*(?:\.\d+)?)/);
  if (euro) return parseNumber(euro[1]);
  for (const match of window.matchAll(/([0-9][0-9,]*(?:\.\d+)?)/g)) {
    const value = parseNumber(match[1]);
    if (value != null && value >= 1000 && !(value >= 1990 && value <= 2035 && !match[1].includes(","))) return value;
  }
  return null;
}

function countNear(text: string, label: RegExp): number | null {
  const index = text.search(label);
  if (index === -1) return null;
  const window = text.slice(index, index + 60);
  const match = window.match(/([0-9][0-9,]*)/);
  return match ? parseNumber(match[1]) : null;
}

function yearNear(text: string): string | null {
  const match = text.match(/\b(20[1-2][0-9])\b/);
  return match?.[1] ?? null;
}

function parseNumber(raw: string): number | null {
  const value = Number(raw.replace(/,/g, ""));
  if (!Number.isFinite(value) || value < 0) return null;
  return value;
}
