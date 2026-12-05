export type {
  FailurePattern,
  LeverEvidencePage,
  OutcomeId,
  WhatMattersTabId,
} from "@/data/what-matters-most/types";
export {
  FINDING_GRID,
  OUTCOMES,
  countFilledCells,
} from "@/data/what-matters-most/grid";
export {
  LEVER_EVIDENCE_PAGES,
  getLeverEvidencePage,
} from "@/data/what-matters-most/levers";
export { FAILURE_PATTERNS } from "@/data/what-matters-most/patterns";
export { WHAT_MATTERS_REFERENCES } from "@/data/what-matters-most/references";

export const WHAT_MATTERS_MOST = {
  title: "What Matters Most",
  subtitle: "Which levers matter, what the research can establish, and what it cannot.",
  description:
    "What matters in general across the thirteen levers — conditions versus capacities, what the evidence can establish, and what it cannot. For what matters for you, start where you actually are.",
} as const;
