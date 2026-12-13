"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { verifyBlockers } from "@/lib/canon/gate";
import { rewriteSelection, type MicroAction } from "@/lib/canon/micro-edit";
import { htmlToText, lintDonorPack } from "@/lib/canon/linter";
import { observeEmails } from "@/lib/canon/observe-email";
import { checkUrl, extractUrls, stripUnverifiedLinks } from "@/lib/canon/url-check";
import { blankCharity } from "@/lib/blank-charity";
import { exampleCharity } from "@/lib/example-charity";
import { loadContacts, loadFunders } from "@/lib/funders/load";
import { matchFunders } from "@/lib/funders/match";
import { parseAnnualReport } from "@/lib/ingest/pdf";
import { normaliseWebsite, scrapeCharitySite } from "@/lib/ingest/scrape";
import { obligationsForFunded } from "@/lib/pipeline/obligations";
import { composePack, linkifyVerified } from "@/lib/proposals/compose";
import {
  findProposal,
  getCharity,
  getProposal,
  overridesFor,
  replaceObligations,
  saveProposal,
  setOverride,
  upsertCharity,
} from "@/lib/store";
import type { Charity, PipelineStage } from "@/lib/types";

function materialChange(before: Charity, after: Charity): boolean {
  return JSON.stringify({
    services: before.services,
    numbers: [before.annualExpenditure, before.directUsersCount, before.clinicalInteractionsCount],
    who: before.capacity.whoWeHelp,
    team: before.team,
    proof: before.proof,
    excluded: before.capacity.excludedIndustries,
  }) !== JSON.stringify({
    services: after.services,
    numbers: [after.annualExpenditure, after.directUsersCount, after.clinicalInteractionsCount],
    who: after.capacity.whoWeHelp,
    team: after.team,
    proof: after.proof,
    excluded: after.capacity.excludedIndustries,
  });
}

export async function createBlankCharity(): Promise<void> {
  const now = new Date().toISOString();
  const charity = blankCharity(crypto.randomUUID(), now);
  upsertCharity(charity);
  redirect(`/charities/${charity.id}`);
}

export async function createSampleCharity(): Promise<void> {
  const now = new Date().toISOString();
  const charity = exampleCharity(crypto.randomUUID(), now);
  upsertCharity(charity);
  redirect(`/charities/${charity.id}`);
}

export async function saveCharity(charity: Charity): Promise<{ unverified: boolean }> {
  const existing = getCharity(charity.id);
  let next = charity;
  let unverified = false;
  if (existing?.truthVerifiedAt && materialChange(existing, charity)) {
    next = { ...charity, truthVerifiedAt: null };
    unverified = true;
  }
  upsertCharity(next);
  revalidatePath(`/charities/${charity.id}`);
  return { unverified };
}

export async function verifyCharity(id: string): Promise<{ ok: boolean; blockers: string[] }> {
  const charity = getCharity(id);
  if (!charity) return { ok: false, blockers: ["Charity not found."] };
  const blockers = verifyBlockers(charity);
  if (blockers.length) return { ok: false, blockers };
  upsertCharity({ ...charity, truthVerifiedAt: new Date().toISOString() });
  revalidatePath(`/charities/${id}`);
  revalidatePath(`/charities/${id}/funders`);
  return { ok: true, blockers: [] };
}

export async function scrapeIntoDraft(url: string) {
  const pageUrl = normaliseWebsite(url);
  const checked = await checkUrl(pageUrl);
  if (checked.status === "not_found") {
    throw new Error("That website returned 404. Check the address.");
  }
  return scrapeCharitySite(checked.finalUrl || pageUrl);
}

export async function readAnnualReport(formData: FormData) {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Choose the audited PDF first.");
  }
  if (file.size > 12_000_000) throw new Error("Keep the PDF under 12 MB.");
  const bytes = new Uint8Array(await file.arrayBuffer());
  return parseAnnualReport(bytes);
}

export async function generatePack(charityId: string, funderId: string, seasonal: boolean): Promise<void> {
  const charity = getCharity(charityId);
  if (!charity?.truthVerifiedAt) {
    throw new Error("Verify the truth profile before generating a donor pack.");
  }
  const funder = loadFunders().find((item) => item.id === funderId);
  if (!funder) throw new Error("Funder not in the Irish cache.");
  const contacts = loadContacts().filter((contact) => contact.funderId === funderId);
  const rows = matchFunders({
    charity,
    funders: loadFunders(),
    contacts: loadContacts(),
    overrides: overridesFor(charityId),
  });
  const row = rows.find((item) => item.funder.id === funderId);
  if (!row?.included) {
    throw new Error("This funder is excluded. Override the filter on the radar before drafting.");
  }
  const excludedNames = rows.filter((item) => !item.included).map((item) => item.funder.name);
  const draft = composePack({ charity, funder, contacts, seasonal, excludedNames });
  const urls = [
    ...extractUrls(draft.emailHtml),
    ...extractUrls(draft.proposalHtml),
    funder.websiteUrl,
    funder.recentHookUrl,
    funder.footprintUrl,
  ].filter((url): url is string => Boolean(url));
  const unique = [...new Set(urls)];
  const checks = await Promise.all(unique.map((url) => checkUrl(url)));
  const ok = new Set(checks.filter((item) => item.status === "ok").map((item) => item.url));
  const emailHtml = stripUnverifiedLinks(linkifyVerified(draft.emailHtml, unique.map((url) => ({ url, ok: ok.has(url) }))), checks);
  const proposalHtml = stripUnverifiedLinks(
    linkifyVerified(draft.proposalHtml, unique.map((url) => ({ url, ok: ok.has(url) }))),
    checks,
  );
  const existing = findProposal(charityId, funderId);
  const now = new Date().toISOString();
  saveProposal({
    id: existing?.id ?? crypto.randomUUID(),
    charityId,
    funderId,
    stage: existing?.stage ?? "identified",
    selectedTier: existing?.selectedTier ?? 1,
    seasonal,
    emailHtml,
    proposalHtml,
    internalHtml: draft.internalHtml,
    fundedAt: existing?.fundedAt ?? null,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  });
  redirect(`/charities/${charityId}/canvas/${funderId}`);
}

export async function saveCanvas(input: {
  proposalId: string;
  emailHtml: string;
  proposalHtml: string;
  internalHtml: string;
  seasonal: boolean;
  selectedTier: 1 | 2 | 3;
}): Promise<{ passed: boolean; issues: { location: string; severity: "error" | "warning"; originalText: string; suggestedFix: string }[] }> {
  const proposal = getProposal(input.proposalId);
  if (!proposal) throw new Error("Pack not found.");
  const charity = getCharity(proposal.charityId);
  if (!charity) throw new Error("Charity not found.");
  const urls = extractUrls(input.emailHtml + input.proposalHtml);
  const checks = await Promise.all(urls.map((url) => checkUrl(url)));
  const ok = new Set(checks.filter((item) => item.status === "ok").map((item) => item.url));
  const emailHtml = stripUnverifiedLinks(input.emailHtml, checks);
  const proposalHtml = stripUnverifiedLinks(input.proposalHtml, checks);
  const report = lintDonorPack({
    emailText: htmlToText(emailHtml),
    proposalText: htmlToText(proposalHtml),
    charity,
    seasonal: input.seasonal,
    renderedUrls: extractUrls(emailHtml + proposalHtml),
    urlOk: ok,
  });
  saveProposal({
    ...proposal,
    emailHtml,
    proposalHtml,
    internalHtml: input.internalHtml,
    seasonal: input.seasonal,
    selectedTier: input.selectedTier,
  });
  revalidatePath(`/charities/${proposal.charityId}/canvas/${proposal.funderId}`);
  return report;
}

export async function editSelection(proposalId: string, action: MicroAction, selection: string): Promise<string> {
  const proposal = getProposal(proposalId);
  if (!proposal) throw new Error("Pack not found.");
  const charity = getCharity(proposal.charityId);
  if (!charity) throw new Error("Charity not found.");
  return rewriteSelection(action, selection, charity);
}

export async function moveStage(proposalId: string, stage: PipelineStage): Promise<void> {
  const proposal = getProposal(proposalId);
  if (!proposal) throw new Error("Pack not found.");
  const wasFunded = proposal.stage === "funded" || proposal.stage === "stewardship";
  const fundedAt = stage === "funded" || stage === "stewardship" ? proposal.fundedAt ?? new Date().toISOString() : proposal.fundedAt;
  const next = saveProposal({ ...proposal, stage, fundedAt });
  if ((stage === "funded" || stage === "stewardship") && !wasFunded) {
    const rows = obligationsForFunded(next, fundedAt ?? new Date().toISOString()).map((row) => ({
      ...row,
      id: crypto.randomUUID(),
    }));
    replaceObligations(proposal.id, rows);
  }
  revalidatePath(`/charities/${proposal.charityId}/pipeline`);
}

export async function setObligationDone(id: string, done: boolean): Promise<void> {
  const { readWorkspace, writeWorkspace } = await import("@/lib/store");
  const data = readWorkspace();
  const item = data.obligations.find((row) => row.id === id);
  if (!item) return;
  item.status = done ? "done" : "open";
  writeWorkspace(data);
  const proposal = getProposal(item.proposalId);
  if (proposal) revalidatePath(`/charities/${proposal.charityId}/pipeline`);
}

export async function forceInclude(charityId: string, funderId: string, forceIncludeFlag: boolean): Promise<void> {
  setOverride({ charityId, funderId, forceInclude: forceIncludeFlag });
  revalidatePath(`/charities/${charityId}/funders`);
}

export async function recheckSource(url: string): Promise<{
  httpStatus: number | null;
  status: string;
  fundraisingEmails: string[];
  ignoredJournalistEmails: string[];
}> {
  const checked = await checkUrl(url);
  if (checked.status !== "ok") {
    return { httpStatus: checked.httpStatus, status: checked.status, fundraisingEmails: [], ignoredJournalistEmails: [] };
  }
  const response = await fetch(checked.finalUrl || url, {
    headers: { "User-Agent": "MeithealContactCheck/1.0" },
  });
  const text = await response.text();
  const observed = observeEmails(text);
  return {
    httpStatus: checked.httpStatus,
    status: checked.status,
    fundraisingEmails: observed.filter((item) => !item.journalistsOnly).map((item) => item.email),
    ignoredJournalistEmails: observed.filter((item) => item.journalistsOnly).map((item) => item.email),
  };
}
