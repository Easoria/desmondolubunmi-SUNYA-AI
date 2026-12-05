import type { LeverSlug } from "@/data/levers";

export type WhatMattersTabId =
  | "what-matters"
  | "the-evidence"
  | "the-sequence"
  | "lever-map"
  | "safety";

export type OutcomeId =
  | "stress"
  | "positive-affect"
  | "mental-chatter"
  | "composure"
  | "clarity"
  | "nervous-system"
  | "contentment"
  | "kindness";

/** Spec 52 v4 — plain claim first; numbers in the apparatus line beneath. */
export type EvidenceFinding = {
  /** Plain-language claim; may include **bold** markers. */
  claim: string;
  /** Optional italic apparatus line with study sizes and [^n] footnotes. */
  apparatus?: string;
};

export type LeverEvidencePage = {
  leverSlug: LeverSlug;
  title: string;
  /** Full grade line with **markers**, matching mechanism pages. */
  researchStrength: string;
  /** Full traditional-convergence line with **markers**. */
  traditionalConvergence: string;
  shownToDo: EvidenceFinding[];
  fairTest: EvidenceFinding[];
  notShown: EvidenceFinding[];
  whereItSits: string;
  mechanismSlugs: string[];
  /** APA 7th entries, 1-indexed to match [^n] markers in the body. */
  references: string[];
};

export type FailurePattern = {
  id: string;
  title: string;
  lead: string;
  signs: string[];
  firstLever: { slug: LeverSlug; name: string };
  problemLinks: Array<{ slug: string; title: string }>;
};
