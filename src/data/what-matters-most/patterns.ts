import type { FailurePattern } from "@/data/what-matters-most/types";

/** Spec 52 — five patterns (ex-zones), reframed as priority logic with problem links. */
export const FAILURE_PATTERNS: FailurePattern[] = [
  {
    id: "01",
    title: "Survival Crisis",
    lead: "No inner practice takes root while survival is genuinely in question.",
    signs: [
      "Rent, food, or safety is genuinely at risk",
      "The body is in continuous alarm about money or housing",
      "Advice to meditate or breathe lands as insulting",
    ],
    firstLever: { slug: "sustenance", name: "Sustenance" },
    problemLinks: [{ slug: "money-pressure", title: "Money pressure" }],
  },
  {
    id: "02",
    title: "Nervous System Collapse",
    lead: "The system cannot hold practice while sleep and energy are broken.",
    signs: [
      "Sleep is fragmented or chronically short",
      "Ordinary tasks feel heavier than they should",
      "Rest does not restore",
    ],
    firstLever: { slug: "sleep", name: "Sleep" },
    problemLinks: [
      { slug: "cant-sleep", title: "Can't sleep" },
      { slug: "exhaustion", title: "Exhaustion" },
    ],
  },
  {
    id: "03",
    title: "Emotional Accumulation",
    lead: "Unfelt feeling sits in the body and steals capacity from everything else.",
    signs: [
      "Numbness, irritability, or grief that will not move",
      "The heart feels closed or overloaded",
      "Insight arrives and does not change how you feel",
    ],
    firstLever: { slug: "heart", name: "Heart" },
    problemLinks: [
      { slug: "emotional-numbness", title: "Emotional numbness" },
      { slug: "grief", title: "Grief" },
    ],
  },
  {
    id: "04",
    title: "Mental Fragmentation",
    lead: "A scattered or racing mind cannot aim a practice.",
    signs: [
      "Thought will not settle",
      "Attention breaks before anything finishes",
      "Inputs keep multiplying",
    ],
    firstLever: { slug: "breath", name: "Breath" },
    problemLinks: [
      { slug: "a-racing-mind", title: "A racing mind" },
      { slug: "a-scattered-mind", title: "A scattered mind" },
    ],
  },
  {
    id: "05",
    title: "The Hollow Seeker",
    lead: "When the outer life is broadly fine and nothing feels worth doing, the question is meaning — not another technique.",
    signs: [
      "Conditions are fine and the point has gone",
      "Practices work briefly and then feel empty",
      "Acquisition does not land",
    ],
    firstLever: { slug: "awareness", name: "Awareness" },
    problemLinks: [
      { slug: "emptiness-and-meaninglessness", title: "Emptiness and meaninglessness" },
    ],
  },
];
