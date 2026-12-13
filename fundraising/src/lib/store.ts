import fs from "node:fs";
import path from "node:path";
import type { Charity, MatchOverrideRecord, Obligation, ProposalPack, WorkspaceData } from "@/lib/types";

function dataFile(): string {
  return process.env.WORKSPACE_DATA_PATH || path.join(process.cwd(), ".data", "workspace.json");
}

function empty(): WorkspaceData {
  return { charities: [], overrides: [], proposals: [], obligations: [] };
}

export function readWorkspace(): WorkspaceData {
  const target = dataFile();
  if (!fs.existsSync(target)) return empty();
  const parsed = JSON.parse(fs.readFileSync(target, "utf8")) as WorkspaceData;
  return {
    charities: parsed.charities ?? [],
    overrides: parsed.overrides ?? [],
    proposals: parsed.proposals ?? [],
    obligations: parsed.obligations ?? [],
  };
}

export function writeWorkspace(data: WorkspaceData): void {
  const target = dataFile();
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, JSON.stringify(data, null, 2));
}

export function upsertCharity(charity: Charity): Charity {
  const data = readWorkspace();
  const index = data.charities.findIndex((item) => item.id === charity.id);
  const next = { ...charity, updatedAt: new Date().toISOString() };
  if (index === -1) data.charities.unshift(next);
  else data.charities[index] = next;
  writeWorkspace(data);
  return next;
}

export function getCharity(id: string): Charity | null {
  return readWorkspace().charities.find((item) => item.id === id) ?? null;
}

export function setOverride(record: MatchOverrideRecord): void {
  const data = readWorkspace();
  const index = data.overrides.findIndex(
    (item) => item.charityId === record.charityId && item.funderId === record.funderId,
  );
  if (index === -1) data.overrides.push(record);
  else data.overrides[index] = record;
  writeWorkspace(data);
}

export function overridesFor(charityId: string): MatchOverrideRecord[] {
  return readWorkspace().overrides.filter((item) => item.charityId === charityId);
}

export function saveProposal(proposal: ProposalPack): ProposalPack {
  const data = readWorkspace();
  const index = data.proposals.findIndex((item) => item.id === proposal.id);
  const next = { ...proposal, updatedAt: new Date().toISOString() };
  if (index === -1) data.proposals.unshift(next);
  else data.proposals[index] = next;
  writeWorkspace(data);
  return next;
}

export function findProposal(charityId: string, funderId: string): ProposalPack | null {
  return readWorkspace().proposals.find((item) => item.charityId === charityId && item.funderId === funderId) ?? null;
}

export function getProposal(id: string): ProposalPack | null {
  return readWorkspace().proposals.find((item) => item.id === id) ?? null;
}

export function replaceObligations(proposalId: string, obligations: Obligation[]): void {
  const data = readWorkspace();
  data.obligations = data.obligations.filter((item) => item.proposalId !== proposalId).concat(obligations);
  writeWorkspace(data);
}

export function obligationsFor(proposalId: string): Obligation[] {
  return readWorkspace().obligations.filter((item) => item.proposalId === proposalId);
}

export function allObligations(): Obligation[] {
  return readWorkspace().obligations;
}
