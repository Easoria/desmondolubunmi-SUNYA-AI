export const CONTACT_CONFIDENCE = [
  "VERIFIED_EMAIL",
  "VERIFIED_INBOX_OR_PORTAL",
  "NAME_VERIFIED_NEEDS_INTRO",
] as const;

export type ContactConfidence = (typeof CONTACT_CONFIDENCE)[number];

export const DECISION_ROUTES = [
  "direct_csr",
  "foundation",
  "portal",
  "medical_affairs",
  "staff_vote_poll",
] as const;

export type DecisionRoute = (typeof DECISION_ROUTES)[number];

export const ARCHETYPES = [
  "foundation",
  "multi_site_pharma",
  "regional_medtech",
  "health_insurer",
  "infrastructure",
  "telecoms",
  "other",
] as const;

export type Archetype = (typeof ARCHETYPES)[number];

export const PIPELINE_STAGES = [
  "identified",
  "warm_intro",
  "sent",
  "call",
  "funded",
  "stewardship",
] as const;

export type PipelineStage = (typeof PIPELINE_STAGES)[number];

export type ServiceKind = "ongoing" | "one_off" | "unsorted";

export type ServiceItem = {
  id: string;
  name: string;
  detail: string;
  kind: ServiceKind;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  clinical: boolean;
};

export type ProofAsset = {
  id: string;
  title: string;
  story: string;
  quote: string;
  quoteAttribution: string;
};

export type BrandKit = {
  logoUrl: string | null;
  primaryHex: string;
  secondaryHex: string;
  fontStack: string | null;
};

export type FundingObjective = "unrestricted_core" | "project_expansion";
export type SpeakerBandwidth = "none" | "limited" | "regular";

export type Capacity = {
  staffClinical: number;
  staffNonClinical: number;
  volunteers: number;
  excludedIndustries: string[];
  exclusionsConfirmed: boolean;
  speakerBandwidth: SpeakerBandwidth;
  figuresConfirmed: boolean;
  eventBandwidth: string;
  senderName: string;
  senderRole: string;
  whoWeHelp: string;
  counties: string[];
  fundingObjective: FundingObjective;
};

export type Charity = {
  id: string;
  name: string;
  websiteUrl: string;
  rcn: string;
  chy: string;
  sample: boolean;
  brandKit: BrandKit;
  yearLabel: string;
  annualExpenditure: number | null;
  directUsersCount: number | null;
  clinicalInteractionsCount: number | null;
  statutoryIncome: number | null;
  unrestrictedIncome: number | null;
  totalIncome: number | null;
  services: ServiceItem[];
  team: TeamMember[];
  proof: ProofAsset[];
  awards: string[];
  capacity: Capacity;
  scrapeNotes: string | null;
  pdfNotes: string | null;
  truthVerifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type FunderContact = {
  id: string;
  funderId: string;
  name: string | null;
  title: string | null;
  email: string | null;
  confidence: ContactConfidence;
  sourceUrl: string | null;
  linkedinQuery: string | null;
  switchboard: string | null;
  note: string | null;
};

export type IrishFunder = {
  id: string;
  name: string;
  kind: "grant" | "foundation" | "corporate";
  sector: string;
  archetype: Archetype;
  decisionRoute: DecisionRoute;
  priority: "cash_budget" | "staff_vote" | "ethical_review";
  irelandConfidence: "high" | "medium" | "low";
  websiteUrl: string | null;
  lastHttpStatus: number | null;
  themes: string[];
  counties: string[];
  footprint: string;
  footprintUrl: string | null;
  recentHook: string | null;
  recentHookUrl: string | null;
  coFundingPlain: string;
  deadline: string | null;
  deadlineNote: string;
  budgetNote: string;
  occupiedBy: string[];
  defaultInclude: boolean;
  notes: string;
};

export type OccupiedDoor = {
  corporateId: string;
  lockedWith: string;
  detail: string;
  sourceUrl: string;
  lastHttpStatus: number;
};

export type VerificationSource = {
  name: string;
  url: string;
  lastHttpStatus: number;
  note: string;
};

export type SeedFile = {
  version: string;
  method: string;
  verificationSources: VerificationSource[];
  occupiedDoors: OccupiedDoor[];
  contacts: FunderContact[];
  funders: IrishFunder[];
};

export type MatchOverride = {
  funderId: string;
  forceInclude: boolean;
};

export type ProposalPack = {
  id: string;
  charityId: string;
  funderId: string;
  stage: PipelineStage;
  selectedTier: 1 | 2 | 3;
  seasonal: boolean;
  emailHtml: string;
  proposalHtml: string;
  internalHtml: string;
  fundedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Obligation = {
  id: string;
  proposalId: string;
  title: string;
  detail: string;
  dueOn: string;
  status: "open" | "done";
};

export type WorkspaceData = {
  charities: Charity[];
  overrides: MatchOverrideRecord[];
  proposals: ProposalPack[];
  obligations: Obligation[];
};

export type MatchOverrideRecord = MatchOverride & { charityId: string };

export type LintIssue = {
  location: string;
  severity: "error" | "warning";
  originalText: string;
  suggestedFix: string;
};

export type LintReport = {
  passed: boolean;
  issues: LintIssue[];
};

export type AuditedFigures = {
  annualExpenditure: number | null;
  directUsersCount: number | null;
  clinicalInteractionsCount: number | null;
  statutoryIncome: number | null;
  unrestrictedIncome: number | null;
  totalIncome: number | null;
  yearLabel: string | null;
};
