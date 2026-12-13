import raw from "../../../seed_irish_funders.json";
import type {
  Archetype,
  ContactConfidence,
  DecisionRoute,
  FunderContact,
  IrishFunder,
  OccupiedDoor,
  VerificationSource,
} from "@/lib/types";

type RawContact = {
  id: string;
  funder_id: string;
  name: string | null;
  title: string | null;
  email: string | null;
  confidence: ContactConfidence;
  source_url: string | null;
  linkedin_query: string | null;
  switchboard: string | null;
  note: string | null;
};

type RawFunder = {
  id: string;
  name: string;
  kind: IrishFunder["kind"];
  sector: string;
  archetype: Archetype;
  decision_route: DecisionRoute;
  priority: IrishFunder["priority"];
  ireland_confidence: IrishFunder["irelandConfidence"];
  website_url: string | null;
  last_http_status: number | null;
  themes: string[];
  counties: string[];
  footprint: string;
  footprint_url: string | null;
  recent_hook: string | null;
  recent_hook_url: string | null;
  co_funding_plain: string;
  deadline: string | null;
  deadline_note: string;
  budget_note: string;
  occupied_by: string[];
  default_include: boolean;
  notes: string;
};

type RawSource = {
  name: string;
  url: string;
  last_http_status: number;
  note: string;
};

type RawSeed = {
  version: string;
  method: string;
  verification_sources: RawSource[];
  occupied_doors: {
    corporate_id: string;
    locked_with: string;
    detail: string;
    source_url: string;
    last_http_status: number;
  }[];
  contacts: RawContact[];
  funders: RawFunder[];
};

const seed = raw as RawSeed;

export function seedVersion(): string {
  return seed.version;
}

export function seedMethod(): string {
  return seed.method;
}

export function loadFunders(): IrishFunder[] {
  return seed.funders.map(mapFunder);
}

export function loadContacts(): FunderContact[] {
  return seed.contacts.map((contact) => ({
    id: contact.id,
    funderId: contact.funder_id,
    name: contact.name,
    title: contact.title,
    email: contact.email,
    confidence: contact.confidence,
    sourceUrl: contact.source_url,
    linkedinQuery: contact.linkedin_query,
    switchboard: contact.switchboard,
    note: contact.note,
  }));
}

export function loadOccupiedDoors(): OccupiedDoor[] {
  return seed.occupied_doors.map((door) => ({
    corporateId: door.corporate_id,
    lockedWith: door.locked_with,
    detail: door.detail,
    sourceUrl: door.source_url,
    lastHttpStatus: door.last_http_status,
  }));
}

export function loadVerificationSources(): VerificationSource[] {
  return seed.verification_sources.map((source) => ({
    name: source.name,
    url: source.url,
    lastHttpStatus: source.last_http_status,
    note: source.note,
  }));
}

function mapFunder(funder: RawFunder): IrishFunder {
  return {
    id: funder.id,
    name: funder.name,
    kind: funder.kind,
    sector: funder.sector,
    archetype: funder.archetype,
    decisionRoute: funder.decision_route,
    priority: funder.priority,
    irelandConfidence: funder.ireland_confidence,
    websiteUrl: funder.website_url,
    lastHttpStatus: funder.last_http_status,
    themes: funder.themes,
    counties: funder.counties,
    footprint: funder.footprint,
    footprintUrl: funder.footprint_url,
    recentHook: funder.recent_hook,
    recentHookUrl: funder.recent_hook_url,
    coFundingPlain: funder.co_funding_plain,
    deadline: funder.deadline,
    deadlineNote: funder.deadline_note,
    budgetNote: funder.budget_note,
    occupiedBy: funder.occupied_by,
    defaultInclude: funder.default_include,
    notes: funder.notes,
  };
}

export function renderableUrl(url: string | null | undefined, httpStatus: number | null | undefined): string | null {
  if (!url || httpStatus == null || httpStatus < 200 || httpStatus >= 300) return null;
  return url;
}
