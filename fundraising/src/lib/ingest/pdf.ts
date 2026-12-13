import { extractText, getDocumentProxy } from "unpdf";
import { extractAuditedFigures } from "@/lib/ingest/figures";
import type { AuditedFigures } from "@/lib/types";

export async function parseAnnualReport(bytes: Uint8Array): Promise<{ textExcerpt: string; figures: AuditedFigures; notes: string[] }> {
  const pdf = await getDocumentProxy(bytes);
  const extracted = await extractText(pdf, { mergePages: true });
  const text = Array.isArray(extracted.text) ? extracted.text.join("\n") : extracted.text;
  const figures = extractAuditedFigures(text);
  const notes: string[] = [];
  if (figures.annualExpenditure == null || figures.directUsersCount == null) {
    notes.push("Expenditure or direct users were not beside a clear label. Type the audited figures yourself. Nothing was guessed.");
  }
  return {
    textExcerpt: text.replace(/\s+/g, " ").trim().slice(0, 2000),
    figures,
    notes,
  };
}
