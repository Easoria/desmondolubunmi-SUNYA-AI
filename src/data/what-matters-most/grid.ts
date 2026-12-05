import type { LeverSlug } from "@/data/levers";
import type { OutcomeId } from "@/data/what-matters-most/types";

/**
 * Eight inner-state outcomes used in the empty-cell grid.
 * Spec 52 v4 — plain-language labels; order matches the page: quiet mind → nervous system.
 */
export const OUTCOMES: Array<{ id: OutcomeId; label: string }> = [
  { id: "mental-chatter", label: "Quiet mind" },
  { id: "composure", label: "Composure" },
  { id: "clarity", label: "Clarity" },
  { id: "contentment", label: "Contentment" },
  { id: "kindness", label: "Kindness" },
  { id: "stress", label: "Stress" },
  { id: "positive-affect", label: "Good feeling" },
  { id: "nervous-system", label: "Nervous system" },
];

/**
 * Presence/absence of any finding for lever × outcome.
 * Spec 52: 54 of 104 cells empty; contentment studied for none of the thirteen;
 * composure for one. Encoded from the two research passes' reported coverage.
 */
export const FINDING_GRID: Record<LeverSlug, Record<OutcomeId, boolean>> = {
  conservation: {
    stress: true,
    "positive-affect": true,
    "mental-chatter": false,
    composure: false,
    clarity: true,
    "nervous-system": false,
    contentment: false,
    kindness: false,
  },
  breath: {
    stress: true,
    "positive-affect": true,
    "mental-chatter": false,
    composure: false,
    clarity: false,
    "nervous-system": true,
    contentment: false,
    kindness: false,
  },
  movement: {
    stress: true,
    "positive-affect": true,
    "mental-chatter": false,
    composure: false,
    clarity: true,
    "nervous-system": true,
    contentment: false,
    kindness: false,
  },
  mind: {
    stress: true,
    "positive-affect": true,
    "mental-chatter": false,
    composure: false,
    clarity: true,
    "nervous-system": false,
    contentment: false,
    kindness: false,
  },
  sound: {
    stress: true,
    "positive-affect": true,
    "mental-chatter": false,
    composure: false,
    clarity: true,
    "nervous-system": true,
    contentment: false,
    kindness: false,
  },
  heart: {
    stress: true,
    "positive-affect": true,
    "mental-chatter": true,
    composure: false,
    clarity: false,
    "nervous-system": true,
    contentment: false,
    kindness: true,
  },
  awareness: {
    stress: true,
    "positive-affect": true,
    "mental-chatter": true,
    composure: false,
    clarity: true,
    "nervous-system": true,
    contentment: false,
    kindness: true,
  },
  sustenance: {
    stress: true,
    "positive-affect": true,
    "mental-chatter": false,
    composure: false,
    clarity: true,
    "nervous-system": false,
    contentment: false,
    kindness: false,
  },
  sleep: {
    stress: true,
    "positive-affect": true,
    "mental-chatter": true,
    composure: true,
    clarity: true,
    "nervous-system": true,
    contentment: false,
    kindness: false,
  },
  nutrition: {
    stress: true,
    "positive-affect": true,
    "mental-chatter": false,
    composure: false,
    clarity: true,
    "nervous-system": false,
    contentment: false,
    kindness: false,
  },
  connection: {
    stress: true,
    "positive-affect": true,
    "mental-chatter": false,
    composure: false,
    clarity: false,
    "nervous-system": false,
    contentment: false,
    kindness: true,
  },
  nature: {
    stress: true,
    "positive-affect": true,
    "mental-chatter": true,
    composure: false,
    clarity: true,
    "nervous-system": false,
    contentment: false,
    kindness: false,
  },
  environment: {
    stress: true,
    "positive-affect": false,
    "mental-chatter": false,
    composure: false,
    clarity: true,
    "nervous-system": true,
    contentment: false,
    kindness: false,
  },
};

export function countFilledCells(): { filled: number; total: number } {
  let filled = 0;
  let total = 0;
  for (const lever of Object.values(FINDING_GRID)) {
    for (const present of Object.values(lever)) {
      total += 1;
      if (present) filled += 1;
    }
  }
  return { filled, total };
}
