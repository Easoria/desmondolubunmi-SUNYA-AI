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

export type LeverEvidencePage = {
  leverSlug: LeverSlug;
  title: string;
  researchGrade: string;
  traditionalGrade: string;
  shownToDo: string[];
  fairTest: string[];
  notShown: string[];
  whereItSits: string;
  mechanismSlugs: string[];
};

export type FailurePattern = {
  id: string;
  title: string;
  lead: string;
  signs: string[];
  firstLever: { slug: LeverSlug; name: string };
  problemLinks: Array<{ slug: string; title: string }>;
};
