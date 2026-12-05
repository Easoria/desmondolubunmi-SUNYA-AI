import type { LeverEvidencePage } from "@/data/what-matters-most/types";

/**
 * Spec 52 Part 6–7 — lever evidence pages.
 * Headline findings from the two research passes; wording avoids unconfirmed sub-figures.
 */
export const LEVER_EVIDENCE_PAGES: LeverEvidencePage[] = [
  {
    leverSlug: "conservation",
    title: "Conservation",
    researchGrade: "Preliminary for fasting and input restriction; None found for speech restraint, sensory rest, or sexual conservation",
    traditionalGrade: "Very strong",
    shownToDo: [
      "Fasting reduced depressive symptoms (b = −0.281) and stress (b = −0.386) in low-risk-of-bias trials.",
      "Two weeks off mobile internet improved wellbeing (dz = 0.46) and objective sustained attention (dz = 0.24).",
    ],
    fairTest: [
      "A second meta-analysis of fasting found nothing on anxiety or mood.",
      "Ten social-media abstinence studies across 4,674 people found nothing on affect — so cutting one channel is not the same as cutting the load.",
    ],
    notShown: [
      "Nothing at all, on any outcome, for speech restraint, sensory rest or sexual conservation as wellbeing interventions.",
    ],
    whereItSits:
      "Capacity. Restraint of what you already spend — attention, speech, sensory load, appetite, sexual energy — is something you can still do with access to nothing.",
    mechanismSlugs: [
      "input-restriction-and-attentional-load",
      "time-restricted-eating-and-fasting",
      "sexual-behaviour-and-abstinence",
      "pelvic-floor-contraction-as-an-inner-practice",
    ],
  },
  {
    leverSlug: "breath",
    title: "Breath",
    researchGrade: "Strong for blood pressure and physiology; Moderate for stress and anxiety; Preliminary for mood against fair controls",
    traditionalGrade: "Very strong",
    shownToDo: [
      "Slow breathing lowers blood pressure 5.62/2.97 mmHg across 17 trials and raises vagally mediated heart-rate variability across 223 studies.",
      "Breathwork reduces stress at g = −0.35 and anxiety at g = −0.44 across roughly twenty trials.",
      "Ten days of activating breathwork cut TNF-α by 53% under a controlled immune challenge.",
    ],
    fairTest: [
      "In the only credibility-matched placebo trial (N = 400), coherent breathing did not separate from placebo breathing.",
      "Physiology is where this lever is strongest; mood is where fair tests are thin.",
    ],
    notShown: [
      "It has not been shown to outperform a matched sham breath on mood, once expectation is controlled.",
    ],
    whereItSits:
      "Capacity. Everyone alive is breathing; it is the one automatic process that is also under voluntary control.",
    mechanismSlugs: [
      "slow-and-paced-breathing",
      "activating-breathwork",
      "regulating-arousal",
    ],
  },
  {
    leverSlug: "movement",
    title: "Movement",
    researchGrade: "Strong for depression against active controls; Moderate for wellbeing and mortality associations; Preliminary for unbiased cognition estimates",
    traditionalGrade: "Very strong",
    shownToDo: [
      "Across 218 trials against active controls, walking or jogging reduced depression at g = −0.62 — the best evidence in the framework for low mood.",
      "Accelerometer-measured activity associates with mortality at HR 0.34.",
      "Subjective wellbeing improves at d = 0.36 (95% CI 0.30–0.42), stronger for positive affect than for cognitive wellbeing.",
    ],
    fairTest: [
      "The wellbeing effect is absent for negative affect.",
      "Objective cognition sits at g = 0.26–0.31, but an umbrella review of 24 meta-analyses finds bias and low power shrink that near zero.",
    ],
    notShown: [
      "It has not been shown, in the least biased summaries, to move cognition by a reliable amount once study quality is accounted for.",
    ],
    whereItSits:
      "Capacity. You move anyway; the question is whether you move enough, and in ways that restore rather than deplete.",
    mechanismSlugs: [
      "movement-mobility-and-exercise-timing",
      "progressive-muscle-relaxation-and-stillness",
      "hand-positions",
      "interoception-and-body-scan",
    ],
  },
  {
    leverSlug: "mind",
    title: "Mind",
    researchGrade: "Preliminary for values affirmation under acute stress; mostly null elsewhere",
    traditionalGrade: "Strong",
    shownToDo: [
      "Brief values affirmation lowered cortisol response to acute social stress — one of the few solid findings in this lever.",
      "Values clarification can improve positive affect in some trials.",
    ],
    fairTest: [
      "Working-memory training shows near-zero transfer to untrained attention or reasoning.",
      "Expressive writing: g = −0.12 at follow-up in one meta-analysis, nothing in another.",
      "A twenty-year randomised trial of cognitive training found no mortality effect.",
    ],
    notShown: [
      "It has not been shown to move depression or anxiety reliably through values work alone, or to transfer trained mental skills into everyday cognition.",
    ],
    whereItSits:
      "Capacity. Thought and directed attention are already running; this lever is about how they are used.",
    mechanismSlugs: [
      "expressive-writing",
      "mental-imagery-and-visualisation",
      "values-clarification-and-self-affirmation",
      "input-restriction-and-attentional-load",
      "decentering",
      "meditation",
    ],
  },
  {
    leverSlug: "sound",
    title: "Sound",
    researchGrade: "Moderate for anxiety and stress in clinical settings; Preliminary to null in healthy adults and for cognitive training claims",
    traditionalGrade: "Very strong",
    shownToDo: [
      "Across 104 trials and 9,617 people, music reduces anxiety and stress at d = 0.545, heart rate at d = 0.456, and cortisol at d = 0.349 — almost all in medical settings.",
    ],
    fairTest: [
      "In healthy adults recovering from a laboratory stressor: null (g = 0.15, p = .374).",
      "Music training's objective cognitive effect falls from d = 0.35 to d = 0.04 against active controls.",
    ],
    notShown: [
      "Choir singing specifically was not associated with survival.",
      "It has not been shown to restore healthy adults after ordinary stress once a fair comparator is used.",
    ],
    whereItSits:
      "Capacity. You make and receive sound anyway; deliberate use of voice and listening is the lever.",
    mechanismSlugs: [
      "sustained-vocalisation",
      "music-and-deliberately-chosen-sound",
      "sound-vibration-acting-on-tissue",
    ],
  },
  {
    leverSlug: "heart",
    title: "Heart",
    researchGrade: "Moderate for self-compassion programmes against waitlist; Preliminary once active controls and authorship bias are accounted for",
    traditionalGrade: "Very strong",
    shownToDo: [
      "Self-compassion interventions show large self-reported effects: rumination g = 1.37, self-compassion g = 0.75, stress g = 0.67, positive affect g = 0.48 — mostly waitlist-controlled.",
    ],
    fairTest: [
      "Meditation's effect on compassion rose only when the study used a waiting-list control rather than an active one, and only when the meditation teacher was a co-author of the paper.",
      "Trait compassion's heart-rate-variability correlation disappears after publication-bias adjustment.",
    ],
    notShown: [
      "It has not been shown that compassion training outperforms other plausible practices once expectation and authorship are controlled.",
    ],
    whereItSits:
      "Capacity. Feeling and relating are already happening; this lever trains how the heart meets experience.",
    mechanismSlugs: [
      "compassion-and-loving-kindness-training",
      "acceptance-and-psychological-flexibility",
      "religious-and-devotional-practice",
      "sustained-vocalisation",
    ],
  },
  {
    leverSlug: "awareness",
    title: "Awareness",
    researchGrade: "Strong for rumination; Moderate for some biomarkers; null for sustained attention, resting HRV, mortality, and wellbeing against active controls",
    traditionalGrade: "Very strong",
    shownToDo: [
      "Mindfulness reduces rumination at SMD = −0.59 across 19 trials.",
      "It also reduces cortisol, IL-6 and systolic pressure in pooled work.",
    ],
    fairTest: [
      "Objective attention overall sits around g = 0.18–0.19 — but sustained attention specifically is g = 0.03, null.",
      "Resting heart-rate variability: g = 0.08, null.",
      "Wellbeing is not superior to active controls across 136 trials and 11,605 people.",
      "Mortality is null in both an 81-trial Cochrane review and a cohort of meditators.",
    ],
    notShown: [
      "It has not been shown to outperform other active practices for wellbeing, or to move sustained attention or resting autonomic tone by a reliable amount.",
    ],
    whereItSits:
      "Capacity. That you are conscious is the most fundamental fact about you; this lever works with attention resting in awareness rather than in what it holds.",
    mechanismSlugs: [
      "quieting-repetitive-thought",
      "rumination-and-mind-wandering",
      "meditation",
      "decentering",
      "self-referential-processing",
      "awareness-without-thought",
      "interoception-and-body-scan",
    ],
  },
  {
    leverSlug: "sustenance",
    title: "Sustenance",
    researchGrade: "Strong for deprivation gradients; Preliminary for cash and earning interventions on wellbeing",
    traditionalGrade: "Strong",
    shownToDo: [
      "A 14.6-year life-expectancy gap between the top and bottom one per cent of US incomes.",
      "Unemployment raises all-cause mortality (HR 1.63), with clinical mental morbidity at 34% against 16%, and distress peaking around month nine.",
    ],
    fairTest: [
      "Cash transfers: d = 0.13 across 111,066 people; a US $1,000-a-month trial reduced stress in the first year and nothing by the third.",
      "Poverty's measured cognitive cost failed to replicate at payday.",
    ],
    notShown: [
      "Giving money has not been shown to produce lasting wellbeing gains on the scale the deprivation gradient would suggest.",
    ],
    whereItSits:
      "Condition. Money and livelihood are requirements of a life in the world; their absence breaks the system and nothing inside substitutes for them.",
    mechanismSlugs: [
      "financial-security-and-scarcity",
      "skill-mastery-and-self-efficacy",
      "work-and-values-congruence",
    ],
  },
  {
    leverSlug: "sleep",
    title: "Sleep",
    researchGrade: "Strong for deprivation effects and for improving mental health through sleep treatment",
    traditionalGrade: "Very strong",
    shownToDo: [
      "Across 154 experimental studies, every form of sleep loss reduced positive affect (SMD −0.27 to −1.14 depending on the form); positive affect was the most consistently damaged domain measured.",
      "Objective sustained attention falls at g = −0.73; hallucinations appear between 48 and 90 hours of deprivation.",
      "Improving sleep, across 65 trials and 8,608 people: depression g+ = −0.63, anxiety g+ = −0.51, rumination g+ = −0.49, composite mental health g+ = −0.53.",
    ],
    fairTest: [
      "The mortality U-curve for sleep duration is contested on measurement grounds.",
      "This is the clearest case of the restoration pattern: damage when missing, recovery when restored.",
    ],
    notShown: [
      "Optimising an already adequate sleeper into a higher state of wellbeing is not what these trials measure.",
    ],
    whereItSits:
      "Condition. Sleep is a requirement; its absence breaks attention, mood and physiology, and nothing inside replaces it.",
    mechanismSlugs: [
      "sleep-behaviour",
      "circadian-light-exposure-and-entrainment",
      "progressive-muscle-relaxation-and-stillness",
    ],
  },
  {
    leverSlug: "nutrition",
    title: "Nutrition",
    researchGrade: "Strong for deprivation; null for several optimisation trials against matched controls",
    traditionalGrade: "Very strong",
    shownToDo: [
      "Dehydration at 2% of body mass impairs objective attention at g = −0.52.",
      "Semi-starvation (Keys) produced food preoccupation and mood disturbance that persisted after weight recovered.",
      "Diet quality associates with mortality (RR 0.80); dietary risk is attributed millions of deaths in burden estimates.",
    ],
    fairTest: [
      "The MIND diet over three years against a calorie-matched control diet: null on cognition.",
      "Anxiety: null (g = 0.100).",
    ],
    notShown: [
      "Optimising an already fed person with a specialised diet has not been shown to move cognition or anxiety in the fair tests that exist.",
    ],
    whereItSits:
      "Condition. Food and water are requirements; their absence is not a psychology problem.",
    mechanismSlugs: [
      "diet-composition",
      "hydration",
      "time-restricted-eating-and-fasting",
      "botanical-preparations",
    ],
  },
  {
    leverSlug: "connection",
    title: "Connection",
    researchGrade: "Strong observationally for survival and depression risk; Preliminary to weak for randomised loneliness interventions",
    traditionalGrade: "Very strong",
    shownToDo: [
      "Social connection predicts survival at OR 1.50 across 148 studies and 308,849 people, rising to 1.91 on multidimensional measures — comparable to smoking, exceeding obesity.",
      "Loneliness predicts new-onset depression at OR 2.33.",
    ],
    fairTest: [
      "Fourteen of twenty randomised loneliness interventions failed; pooled effect size −0.198.",
      "Subjective loneliness fell to null for mortality after full adjustment in UK Biobank, while objective isolation held at 1.26.",
    ],
    notShown: [
      "Most tested programmes have not been shown to reduce loneliness when randomised.",
    ],
    whereItSits:
      "Condition. Being known by someone is a requirement of a human life; isolation has consequences nothing internal fully replaces.",
    mechanismSlugs: [
      "social-connection-and-isolation",
      "affective-touch-and-co-regulation",
      "prosocial-behaviour-and-volunteering",
      "forgiveness",
    ],
  },
  {
    leverSlug: "nature",
    title: "Nature",
    researchGrade: "Preliminary for mortality and cognition; Moderate for some mood outcomes in nature-based programmes",
    traditionalGrade: "Very strong",
    shownToDo: [
      "A 90-minute nature walk reduced rumination and subgenual prefrontal activity where an urban walk of the same length did not — its best mechanistic finding.",
      "Nature-based interventions show large effects on depression in some pooled work (SMD −0.87).",
    ],
    fairTest: [
      "Greenspace mortality HR 0.96, with two of nine cohorts null — the weakest mortality signal of the thirteen.",
      "Pooled stress for nature-based interventions: null (−0.32).",
      "Cold-water immersion: null mood, null stress at four of five timepoints, with an acute pro-inflammatory surge.",
      "Objective working memory g = 0.162; ten of thirteen cognitive tests null in an earlier review.",
    ],
    notShown: [
      "It has not been shown to be a high-return mortality intervention, or a reliable stress treatment in pooled nature programmes.",
    ],
    whereItSits:
      "Condition. Contact with the natural world is a circumstance of a life, not a technique you invent indoors.",
    mechanismSlugs: [
      "nature-exposure-and-awe",
      "cold-exposure",
      "grounding-and-earthing",
      "circadian-light-exposure-and-entrainment",
    ],
  },
  {
    leverSlug: "environment",
    title: "Environment",
    researchGrade: "Strong for air pollution and cold housing gradients; Moderate for the double-blinded indoor-air cognition finding; mixed for filtration and noise",
    traditionalGrade: "Strong",
    shownToDo: [
      "Indoor air: cognitive scores 61% higher in low-VOC conditions and 101% higher under high ventilation than in conventional office air — double-blinded, n = 24. The only double-blinded finding in either research pass.",
      "Air pollution is attributed 8.1 million deaths; PM2.5 mortality RR 1.08 per 10 µg/m³.",
      "Night noise raises cortical awakenings from 33 dB. Cold housing: roughly three times the excess winter deaths in the coldest quartile.",
    ],
    fairTest: [
      "HEPA filtration was null for blood pressure overall.",
      "Road noise on depression and anxiety is non-significant at very low certainty.",
    ],
    notShown: [
      "Filtering indoor air has not been shown to move blood pressure in the trials that exist, and traffic-noise mental-health effects remain uncertain.",
    ],
    whereItSits:
      "Condition. Air, temperature, noise and the room you live in are circumstances; their quality is not optional for a working system.",
    mechanismSlugs: [
      "air-quality-noise-and-visual-order",
      "energetic-properties-of-objects-and-spaces",
      "pressure-and-texture-on-the-skin",
    ],
  },
];

export function getLeverEvidencePage(slug: string): LeverEvidencePage | null {
  return LEVER_EVIDENCE_PAGES.find((page) => page.leverSlug === slug) ?? null;
}
