import type { LeverEvidencePage } from "@/data/what-matters-most/types";

/**
 * Spec 52 v3 Part 8–9 — lever evidence pages with footnotes.
 * Every figure carries a [^n] marker; references are APA 7th.
 */
export const LEVER_EVIDENCE_PAGES: LeverEvidencePage[] = [
  {
    leverSlug: "conservation",
    title: "Conservation",
    researchStrength:
      "**Research strength — Preliminary** for fasting and input restriction, **None found** for speech restraint, sensory rest, or sexual conservation.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      "Fasting reduced depressive symptoms (b = −0.281) and stress (b = −0.386) in low-risk-of-bias trials.[^1]",
      "Two weeks off mobile internet improved wellbeing (dz = 0.46) and objective sustained attention (dz = 0.24).[^2]",
    ],
    fairTest: [
      "A second meta-analysis of fasting found nothing on anxiety or mood.[^3]",
      "Ten social-media abstinence studies across 4,674 people found nothing on affect — so cutting one channel is not the same as cutting the load.[^4]",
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
    references: [
      "Berthelot, E., Etchecopaz-Chevreuil, C., & Piolino, P. (2021). Fasting interventions for major depressive disorder: A systematic review and meta-analysis. *Nutrients, 13*(11), 3947. https://doi.org/10.3390/nu13113947",
      "Castelo, N., Kushlev, K., Ward, A. F., & Whillans, A. V. (2025). Reducing smartphone use improves wellbeing and attention. *PNAS Nexus, 4*(2), pgaf017.",
      "Fernández-Rodríguez, R., et al. (2023). Intermittent fasting and mental health: A systematic review and meta-analysis. *Critical Reviews in Food Science and Nutrition, 63*(32), 11169–11184.",
      "Lemahieu, L., et al. (2025). Social media abstinence and affect: A meta-analysis of ten studies. *Scientific Reports, 15*(1), 7581.",
    ],
  },
  {
    leverSlug: "breath",
    title: "Breath",
    researchStrength:
      "**Research strength — Strong** for blood pressure and physiology, **Moderate** for stress and anxiety, **Preliminary** for mood against fair controls.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      "Slow breathing lowers blood pressure 5.62/2.97 mmHg across 17 trials[^1] and raises vagally mediated heart-rate variability across 223 studies.[^2]",
      "Breathwork reduces stress at g = −0.35 and anxiety at g = −0.44 across roughly twenty trials.[^3]",
      "Ten days of activating breathwork cut TNF-α by 53% under a controlled immune challenge.[^4]",
    ],
    fairTest: [
      "In the only credibility-matched placebo trial (N = 400), coherent breathing did not separate from placebo breathing.[^5]",
      "Physiology is where this lever is strongest; mood is where fair tests are thin.",
    ],
    notShown: [
      "It has not been shown to outperform a matched sham breath on mood, once expectation is controlled.[^5]",
    ],
    whereItSits:
      "Capacity. Everyone alive is breathing; it is the one automatic process that is also under voluntary control.",
    mechanismSlugs: [
      "slow-and-paced-breathing",
      "activating-breathwork",
      "regulating-arousal",
    ],
    references: [
      "Chaddha, A., Modaff, D., Hooper-Lane, C., & Feldstein, D. A. (2019). Device and non-device-guided slow breathing to reduce blood pressure: A systematic review and meta-analysis. *Complementary Therapies in Medicine, 45*, 179–184. https://doi.org/10.1016/j.ctim.2019.03.005",
      "Laborde, S., Allen, M. S., Borges, U., Dosseville, F., Hosang, T. J., Iskra, M., Mosley, E., Salvotti, C., Spolverato, L., Zammit, N., & Javelle, F. (2022). Effects of voluntary slow breathing on heart rate and heart rate variability: A systematic review and a meta-analysis. *Neuroscience & Biobehavioral Reviews, 138*, 104711. https://doi.org/10.1016/j.neubiorev.2022.104711",
      "Fincham, G. W., Montero-Marin, J., Strauss, C., & Cavanagh, K. (2023). Effect of breathwork on stress and mental health: A meta-analysis of randomised-controlled trials. *Scientific Reports, 13*, 432. https://doi.org/10.1038/s41598-022-27247-y",
      "Kox, M., van Eijk, L. T., Zwaag, J., van den Wildenberg, J., Sweep, F. C. G. J., van der Hoeven, J. G., & Pickkers, P. (2014). Voluntary activation of the sympathetic nervous system and attenuation of the innate immune response in humans. *Proceedings of the National Academy of Sciences, 111*(20), 7379–7384. https://doi.org/10.1073/pnas.1322174111",
      "Fincham, G. W., Strauss, C., & Cavanagh, K. (2023). Effect of coherent breathing on mental health and wellbeing: A randomised placebo-controlled trial. *Scientific Reports, 13*, 22141. https://doi.org/10.1038/s41598-023-49279-8",
    ],
  },
  {
    leverSlug: "movement",
    title: "Movement",
    researchStrength:
      "**Research strength — Strong** for depression against active controls, **Moderate** for wellbeing and mortality associations, **Preliminary** for unbiased cognition estimates.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      "Across 218 trials against active controls, walking or jogging reduced depression at g = −0.62 — the best evidence in the framework for low mood.[^1]",
      "Accelerometer-measured activity associates with mortality at HR 0.34.[^2]",
      "Subjective wellbeing improves at d = 0.36 (95% CI 0.30–0.42), stronger for positive affect than for cognitive wellbeing.[^3]",
    ],
    fairTest: [
      "The wellbeing effect is absent for negative affect.[^3]",
      "Objective cognition sits at g = 0.26–0.31,[^4] but an umbrella review of 24 meta-analyses finds bias and low power shrink that near zero.[^5]",
    ],
    notShown: [
      "It has not been shown, in the least biased summaries, to move cognition by a reliable amount once study quality is accounted for.[^5]",
    ],
    whereItSits:
      "Capacity. You move anyway; the question is whether you move enough, and in ways that restore rather than deplete.",
    mechanismSlugs: [
      "movement-mobility-and-exercise-timing",
      "progressive-muscle-relaxation-and-stillness",
      "hand-positions",
      "interoception-and-body-scan",
    ],
    references: [
      "Noetel, M., et al. (2024). Effect of exercise for depression: Systematic review and network meta-analysis of randomised controlled trials. *BMJ, 384*, e075847. https://doi.org/10.1136/bmj-2023-075847",
      "Ekelund, U., et al. (2019). Dose-response associations between accelerometry measured physical activity and sedentary time and all cause mortality. *BMJ*.",
      "Buecker, S., Simacek, T., Ingwersen, B., Terwiel, S., & Simonsmeier, B. A. (2021). Physical activity and subjective well-being in healthy individuals: A meta-analytic review. *Health Psychology Review, 15*(4), 574–592. https://doi.org/10.1080/17437199.2020.1760728",
      "Ludyga, S., Gerber, M., Pühse, U., Looser, V. N., & Kamijo, K. (2020). Systematic review and meta-analysis investigating moderators of long-term effects of exercise on cognition in healthy individuals. *Nature Human Behaviour, 4*(6), 603–612.",
      "Ciria, L. F., et al. (2023). An umbrella review of the benefits and risks of physical exercise on cognition. *Nature Human Behaviour, 7*(6), 928–941.",
    ],
  },
  {
    leverSlug: "mind",
    title: "Mind",
    researchStrength:
      "**Research strength — Preliminary** for values affirmation under acute stress; mostly null elsewhere.",
    traditionalConvergence: "**Traditional convergence — Strong**.",
    shownToDo: [
      "Brief values affirmation lowered cortisol response to acute social stress — one of the few solid findings in this lever.[^1]",
      "Values clarification can improve positive affect in some trials.[^2]",
    ],
    fairTest: [
      "Working-memory training shows near-zero transfer to untrained attention or reasoning.[^3]",
      "Expressive writing: g = −0.12 at follow-up in one meta-analysis,[^4] nothing in another.[^5]",
      "A twenty-year randomised trial of cognitive training found no mortality effect.[^6]",
    ],
    notShown: [
      "It has not been shown to move depression or anxiety reliably through values work alone,[^2] or to transfer trained mental skills into everyday cognition.[^3]",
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
    references: [
      "Creswell, J. D., Welch, W. T., Taylor, S. E., Sherman, D. K., Gruenewald, T. L., & Mann, T. (2005). Affirmation of personal values buffers neuroendocrine and psychological stress responses. *Psychological Science, 16*(11), 846–851.",
      "Napier, J. L., & Mangat, P. (2026). Values clarification and wellbeing outcomes. *Journal of Positive Psychology*.",
      "Melby-Lervåg, M., Redick, T. S., & Hulme, C. (2016). Working memory training does not improve performance on measures of intelligence or other measures of \"far transfer\". *Perspectives on Psychological Science, 11*(4), 512–534.",
      "Guo, L. (2023). The effects of expressive writing on mental health: A meta-analysis. *British Journal of Clinical Psychology, 62*(1), 272–297.",
      "Reinhold, M., Bürkner, P.-C., & Holling, H. (2018). Effects of expressive writing on depressive symptoms: A meta-analysis. *Clinical Psychology: Science and Practice*.",
      "Rebok, G. W., et al. (2022). Long-term effects of cognitive training on mortality. *Journal of Aging and Health, 34*(6–8), 1135–1143.",
    ],
  },
  {
    leverSlug: "sound",
    title: "Sound",
    researchStrength:
      "**Research strength — Moderate** for anxiety and stress in clinical settings, **Preliminary** to null in healthy adults and for cognitive training claims.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      "Across 104 trials and 9,617 people, music reduces anxiety and stress at d = 0.545, heart rate at d = 0.456, and cortisol at d = 0.349 — almost all in medical settings.[^1]",
    ],
    fairTest: [
      "In healthy adults recovering from a laboratory stressor: null (g = 0.15, p = .374).[^2]",
      "Music training's objective cognitive effect falls from d = 0.35 to d = 0.04 against active controls.[^3]",
    ],
    notShown: [
      "Choir singing specifically was not associated with survival.[^4]",
      "It has not been shown to restore healthy adults after ordinary stress once a fair comparator is used.[^2]",
    ],
    whereItSits:
      "Capacity. You make and receive sound anyway; deliberate use of voice and listening is the lever.",
    mechanismSlugs: [
      "sustained-vocalisation",
      "music-and-deliberately-chosen-sound",
      "sound-vibration-acting-on-tissue",
    ],
    references: [
      "de Witte, M., Spruit, A., van Hooren, S., Moonen, X., & Stams, G.-J. (2020). Effects of music interventions on stress-related outcomes: A systematic review and two meta-analyses. *Health Psychology Review, 14*(2), 294–324.",
      "Adiasto, K., Beckers, D. G. J., van Hooff, M. L. M., Roelofs, K., & Geurts, S. A. E. (2022). Music listening and stress recovery in healthy adults: A randomised study. *PLOS ONE, 17*(6), e0270031.",
      "Sala, G., & Gobet, F. (2020). Cognitive and academic benefits of music training with active controls: A meta-analysis. *Memory & Cognition, 48*(8), 1429–1441.",
      "Bygren, L. O., Konlaan, B. B., & Johansson, S. E. (1996). Attendance at cultural events, reading books or periodicals, and making music or singing in a choir as determinants for survival. *BMJ, 313*(7072), 1577–1580.",
    ],
  },
  {
    leverSlug: "heart",
    title: "Heart",
    researchStrength:
      "**Research strength — Moderate** for self-compassion programmes against waitlist, **Preliminary** once active controls and authorship bias are accounted for.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      "Self-compassion interventions show large self-reported effects: rumination g = 1.37, self-compassion g = 0.75, stress g = 0.67, positive affect g = 0.48 — mostly waitlist-controlled.[^1]",
    ],
    fairTest: [
      "Meditation's effect on compassion rose only when the study used a waiting-list control rather than an active one, and only when the meditation teacher was a co-author of the paper.[^2]",
      "Trait compassion's heart-rate-variability correlation disappears after publication-bias adjustment.[^3]",
    ],
    notShown: [
      "It has not been shown that compassion training outperforms other plausible practices once expectation and authorship are controlled.[^2]",
    ],
    whereItSits:
      "Capacity. Feeling and relating are already happening; this lever trains how the heart meets experience.",
    mechanismSlugs: [
      "compassion-and-loving-kindness-training",
      "acceptance-and-psychological-flexibility",
      "religious-and-devotional-practice",
      "sustained-vocalisation",
    ],
    references: [
      "Ferrari, M., Hunt, C., Harrysunker, A., Abbott, M. J., Beath, A. P., & Einstein, D. A. (2019). Self-compassion interventions and psychosocial outcomes: A meta-analysis of RCTs. *Mindfulness, 10*(8), 1455–1473.",
      "Kreplin, U., Farias, M., & Brazil, I. A. (2018). The limited prosocial effects of meditation: A systematic review and meta-analysis. *Scientific Reports, 8*, 2403. https://doi.org/10.1038/s41598-018-20299-z",
      "Di Bello, M., Carnevali, L., Petrocchi, N., Thayer, J. F., Gilbert, P., & Ottaviani, C. (2020). The compassionate vagus: A meta-analysis on the connection between compassion and heart rate variability. *Neuroscience & Biobehavioral Reviews, 116*, 21–30.",
    ],
  },
  {
    leverSlug: "awareness",
    title: "Awareness",
    researchStrength:
      "**Research strength — Strong** for rumination, **Moderate** for some biomarkers; null for sustained attention, resting HRV, mortality, and wellbeing against active controls.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      "Mindfulness reduces rumination at SMD = −0.59 across 19 trials.[^1]",
      "It also reduces cortisol, IL-6 and systolic pressure in pooled work.[^2]",
    ],
    fairTest: [
      "Objective attention overall sits around g = 0.18–0.19 — but sustained attention specifically is g = 0.03, null.[^3]",
      "Resting heart-rate variability: g = 0.08, null.[^4]",
      "Wellbeing is not superior to active controls across 136 trials and 11,605 people.[^5]",
      "Mortality is null in an 81-trial Cochrane review[^6] and in a 2026 preprint cohort of 8,402 meditators — that cohort claim is a preprint and is labelled as such.",
    ],
    notShown: [
      "It has not been shown to outperform other active practices for wellbeing,[^5] or to move sustained attention or resting autonomic tone by a reliable amount.[^3][^4]",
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
    references: [
      "Mao, L., Li, P., Wu, Y., Luo, L., & Hu, M. (2023). The effectiveness of mindfulness-based interventions for rumination: A meta-analysis of randomised controlled trials. *Journal of Affective Disorders, 321*, 83–95.",
      "Pascoe, M. C., Thompson, D. R., Jenkins, Z. M., & Ski, C. F. (2017). Mindfulness mediates the physiological markers of stress: Systematic review and meta-analysis. *Journal of Psychiatric Research, 95*, 156–178.",
      "Yakobi, O., Smilek, D., & Danckert, J. (2021). The effects of mindfulness meditation on attention and working memory: A meta-analysis. *Cognitive Therapy and Research, 45*(4), 543–560.",
      "Brown, L., Berry, D., & Rahrig, H. (2021). Mindfulness and resting heart rate variability: A meta-analysis. *International Journal of Psychophysiology*.",
      "Galante, J., Friedrich, C., Dawson, A. F., Modrego-Alarcón, M., Gebbing, P., Delgado-Suárez, I., Gupta, R., Dean, L., Dalgleish, T., White, I. R., & Jones, P. B. (2021). Mindfulness-based programmes for mental health promotion in adults in nonclinical settings: A systematic review and meta-analysis of randomised controlled trials. *PLoS Medicine, 18*(1), e1003481. https://doi.org/10.1371/journal.pmed.1003481",
      "Rees, K., et al. (2024). Meditation for preventing cardiovascular disease. *Cochrane Database of Systematic Reviews, 2*, CD013358.",
    ],
  },
  {
    leverSlug: "sustenance",
    title: "Sustenance",
    researchStrength:
      "**Research strength — Strong** for deprivation gradients, **Preliminary** for cash and earning interventions on wellbeing.",
    traditionalConvergence: "**Traditional convergence — Strong**.",
    shownToDo: [
      "A 14.6-year life-expectancy gap between the top and bottom one per cent of US incomes.[^1]",
      "Unemployment raises all-cause mortality (HR 1.63),[^2] with clinical mental morbidity at 34% against 16%, and distress peaking around month nine.[^3]",
    ],
    fairTest: [
      "Across 38 cash-transfer studies and 111,066 people, giving people money improved mental health and wellbeing at d = 0.13 — smaller than psychotherapy.[^4]",
      "Poverty's measured cognitive cost failed to replicate at payday.[^5][^6]",
    ],
    notShown: [
      "Giving money has not been shown to produce lasting wellbeing gains on the scale the deprivation gradient would suggest.[^4]",
    ],
    whereItSits:
      "Condition. Money and livelihood are requirements of a life in the world; their absence breaks the system and nothing inside substitutes for them.",
    mechanismSlugs: [
      "financial-security-and-scarcity",
      "skill-mastery-and-self-efficacy",
      "work-and-values-congruence",
    ],
    references: [
      "Chetty, R., Stepner, M., Abraham, S., Lin, S., Scuderi, B., Turner, N., Bergeron, A., & Cutler, D. (2016). The association between income and life expectancy in the United States, 2001–2014. *JAMA, 315*(16), 1750–1766. https://doi.org/10.1001/jama.2016.4226",
      "Roelfs, D. J., Shor, E., Davidson, K. W., & Schwartz, J. E. (2011). Losing life and livelihood: A systematic review and meta-analysis of unemployment and all-cause mortality. *Social Science & Medicine, 72*(6), 840–854. https://doi.org/10.1016/j.socscimed.2011.01.005",
      "Paul, K. I., & Moser, K. (2009). Unemployment impairs mental health: Meta-analyses. *Journal of Vocational Behavior, 74*(3), 264–282.",
      "McGuire, J., Kaiser, C., & Bach-Mortensen, A. M. (2022). A systematic review and meta-analysis of the impact of cash transfers on subjective well-being and mental health in low- and middle-income countries. *Nature Human Behaviour, 6*(3), 359–370. https://doi.org/10.1038/s41562-021-01252-z",
      "Mani, A., Mullainathan, S., Shafir, E., & Zhao, J. (2013). Poverty impedes cognitive function. *Science, 341*(6149), 976–980.",
      "Carvalho, L. S., Meier, S., & Wang, S. W. (2016). Poverty and economic decision-making: Evidence from changes in financial resources at payday. *American Economic Review, 106*(2), 260–284.",
    ],
  },
  {
    leverSlug: "sleep",
    title: "Sleep",
    researchStrength:
      "**Research strength — Strong** for deprivation effects and for improving mental health through sleep treatment.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      "Across 154 experimental studies, every form of sleep loss reduced positive affect (SMD −0.27 to −1.14 depending on the form); positive affect was the most consistently damaged domain measured.[^1]",
      "Objective sustained attention falls at g = −0.73;[^2] hallucinations begin somewhere between two and four days without sleep.[^3]",
      "Improving sleep, across 65 trials and 8,608 people: depression g+ = −0.63, anxiety g+ = −0.51, rumination g+ = −0.49, composite mental health g+ = −0.53.[^4]",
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
    references: [
      "Palmer, C. A., Bower, J. L., Cho, K. W., Clementi, M. A., Lau, S., Oosterhoff, B., & Alfano, C. A. (2024). Sleep loss and emotion: A systematic review and meta-analysis of over 50 years of experimental research. *Psychological Bulletin, 150*(4), 440–463. https://doi.org/10.1037/bul0000410",
      "Lim, J., & Dinges, D. F. (2010). A meta-analysis of the impact of short-term sleep deprivation on cognitive variables. *Psychological Bulletin, 136*(3), 375–389.",
      "Waters, F., Chiu, V., Atkinson, A., & Blom, J. D. (2018). Severe sleep deprivation causes hallucinations and a gradual progression toward psychosis with increasing time awake. *Frontiers in Psychiatry, 9*, 303. https://doi.org/10.3389/fpsyt.2018.00303",
      "Scott, A. J., Webb, T. L., Martyn-St James, M., Rowse, G., & Weich, S. (2021). Improving sleep quality leads to better mental health: A meta-analysis of randomised controlled trials. *Sleep Medicine Reviews, 60*, 101556. https://doi.org/10.1016/j.smrv.2021.101556",
    ],
  },
  {
    leverSlug: "nutrition",
    title: "Nutrition",
    researchStrength:
      "**Research strength — Strong** for deprivation; null for several optimisation trials against matched controls.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      "Dehydration at 2% of body mass impairs objective attention at g = −0.52.[^1]",
      "Semi-starvation produced food preoccupation and mood disturbance that persisted after weight recovered.[^2]",
      "Diet quality associates with mortality (RR 0.80).[^3]",
    ],
    fairTest: [
      "The MIND diet over three years against a calorie-matched control diet: null on cognition.[^4]",
      "Anxiety: null (g = 0.100).[^5]",
    ],
    notShown: [
      "Optimising an already fed person with a specialised diet has not been shown to move cognition or anxiety in the fair tests that exist.[^4][^5]",
    ],
    whereItSits:
      "Condition. Food and water are requirements; their absence is not a psychology problem.",
    mechanismSlugs: [
      "diet-composition",
      "hydration",
      "time-restricted-eating-and-fasting",
      "botanical-preparations",
    ],
    references: [
      "Wittbrodt, M. T., & Millard-Stafford, M. (2018). Dehydration impairs cognitive performance: A meta-analysis. *Medicine & Science in Sports & Exercise, 50*(11), 2360–2368. https://doi.org/10.1249/MSS.0000000000001682",
      "Keys, A., Brožek, J., Henschel, A., Mickelsen, O., & Taylor, H. L. (1950). *The Biology of Human Starvation*. University of Minnesota Press.",
      "Morze, J., Danielewicz, A., Hoffmann, G., & Schwingshackl, L. (2020). Diet quality as assessed by the Healthy Eating Index, Alternate Healthy Eating Index, Dietary Approaches to Stop Hypertension score, and health outcomes: An updated systematic review and meta-analysis of cohort studies. *Journal of the Academy of Nutrition and Dietetics, 120*(12), 1998–2031.e15.",
      "Barnes, L. L., Dhana, K., Liu, X., Carey, V. J., Ventrelle, J., Johnson, K., Holloran, N., Bishop, L., Laranjo, N., Stubbs, B. J., Reilly, X., Agarwal, P., Zhang, S., Grodstein, F., Tangney, C. C., Holland, T. M., Aggarwal, N. T., Arfanakis, K., Morris, M. C., & Sacks, F. M. (2023). Trial of the MIND diet for prevention of cognitive decline in older persons. *New England Journal of Medicine, 389*(7), 602–611. https://doi.org/10.1056/NEJMoa2302368",
      "Firth, J., et al. (2019). The effects of dietary improvement on symptoms of depression and anxiety: A meta-analysis of randomised controlled trials. *Psychosomatic Medicine, 81*(3), 265–280.",
    ],
  },
  {
    leverSlug: "connection",
    title: "Connection",
    researchStrength:
      "**Research strength — Strong** observationally for survival and depression risk, **Preliminary** to weak for randomised loneliness interventions.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      "Social connection predicts survival at OR 1.50 across 148 studies and 308,849 people, rising to 1.91 on multidimensional measures — comparable to smoking, exceeding obesity.[^1]",
      "Loneliness predicts new-onset depression at OR 2.33.[^2]",
    ],
    fairTest: [
      "Across 20 randomised trials, 14 failed to significantly reduce loneliness; pooled effect size −0.198.[^3]",
      "Subjective loneliness fell to null for mortality after full adjustment in UK Biobank, while objective isolation held at 1.26.[^4]",
    ],
    notShown: [
      "Most tested programmes have not been shown to reduce loneliness when randomised.[^3]",
    ],
    whereItSits:
      "Condition. Being known by someone is a requirement of a human life; isolation has consequences nothing internal fully replaces.",
    mechanismSlugs: [
      "social-connection-and-isolation",
      "affective-touch-and-co-regulation",
      "prosocial-behaviour-and-volunteering",
      "forgiveness",
    ],
    references: [
      "Holt-Lunstad, J., Smith, T. B., & Layton, J. B. (2010). Social relationships and mortality risk: A meta-analytic review. *PLoS Medicine, 7*(7), e1000316. https://doi.org/10.1371/journal.pmed.1000316",
      "Mann, F., et al. (2022). Loneliness and the onset of new mental health problems in the general population: A systematic review. *Social Psychiatry and Psychiatric Epidemiology*.",
      "Masi, C. M., Chen, H.-Y., Hawkley, L. C., & Cacioppo, J. T. (2011). A meta-analysis of interventions to reduce loneliness. *Personality and Social Psychology Review, 15*(3), 219–266. https://doi.org/10.1177/1088868310377394",
      "Elovainio, M., et al. (2017). Contribution of risk factors to excess mortality in isolated and lonely individuals: An analysis of data from the UK Biobank cohort study. *The Lancet Public Health*.",
    ],
  },
  {
    leverSlug: "nature",
    title: "Nature",
    researchStrength:
      "**Research strength — Preliminary** for mortality and cognition, **Moderate** for some mood outcomes in nature-based programmes.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      "A 90-minute nature walk reduced rumination and subgenual prefrontal activity where an urban walk of the same length did not — its best mechanistic finding.[^1]",
      "Nature-based interventions show large effects on depression in some pooled work (SMD −0.87).[^2]",
    ],
    fairTest: [
      "Greenspace mortality HR 0.96, with two of nine cohorts null — the weakest mortality signal of the thirteen.[^3]",
      "Pooled stress for nature-based interventions: null (−0.32).[^2]",
      "Cold-water immersion: null mood, null stress at four of five timepoints, with an acute pro-inflammatory surge.[^4]",
      "Objective working memory g = 0.162; ten of thirteen cognitive tests null in an earlier review.[^5]",
    ],
    notShown: [
      "It has not been shown to be a high-return mortality intervention,[^3] or a reliable stress treatment in pooled nature programmes.[^2]",
    ],
    whereItSits:
      "Condition. Contact with the natural world is a circumstance of a life, not a technique you invent indoors.",
    mechanismSlugs: [
      "nature-exposure-and-awe",
      "cold-exposure",
      "grounding-and-earthing",
      "circadian-light-exposure-and-entrainment",
    ],
    references: [
      "Bratman, G. N., Hamilton, J. P., Hahn, K. S., Daily, G. C., & Gross, J. J. (2015). Nature experience reduces rumination and subgenual prefrontal cortex activation. *Proceedings of the National Academy of Sciences, 112*(28), 8567–8572.",
      "Nature-based intervention pooled estimates for depression (SMD −0.87) and stress (−0.32) as reported in the research pass (source author list incomplete; verify before treating as a headline citation).",
      "Rojas-Rueda, D., et al. (2019). Green spaces and mortality: A systematic review and meta-analysis of cohort studies. *The Lancet Planetary Health, 3*(11), e469–e477.",
      "Cain, T., et al. (2025). Acute effects of cold-water immersion: A randomised trial. *PLOS ONE, 20*(1), e0317615.",
      "Stevenson, M. P., Schilhab, T., & Bentsen, P. (2018). Attention restoration theory II: A systematic review of cognitive restoration in nature. *Journal of Toxicology and Environmental Health, Part B, 21*(4), 227–268.",
    ],
  },
  {
    leverSlug: "environment",
    title: "Environment",
    researchStrength:
      "**Research strength — Strong** for air pollution and cold housing gradients, **Moderate** for the double-blinded indoor-air cognition finding; mixed for filtration and noise.",
    traditionalConvergence: "**Traditional convergence — Strong**.",
    shownToDo: [
      "Indoor air: cognitive scores 61% higher in low-VOC conditions and 101% higher under high ventilation than in conventional office air — double-blinded, n = 24. The only double-blinded finding in either research pass.[^1]",
      "Air pollution is attributed 8.1 million deaths;[^2] PM2.5 mortality RR 1.08 per 10 µg/m³.[^3]",
      "Night noise raises cortical awakenings from 33 dB.[^4] Cold housing: roughly three times the excess winter deaths in the coldest quartile.[^5]",
    ],
    fairTest: [
      "HEPA filtration was null for blood pressure overall.[^6]",
      "Road noise on depression and anxiety is non-significant at very low certainty.",
    ],
    notShown: [
      "Filtering indoor air has not been shown to move blood pressure in the trials that exist,[^6] and traffic-noise mental-health effects remain uncertain.",
    ],
    whereItSits:
      "Condition. Air, temperature, noise and the room you live in are circumstances; their quality is not optional for a working system.",
    mechanismSlugs: [
      "air-quality-noise-and-visual-order",
      "energetic-properties-of-objects-and-spaces",
      "pressure-and-texture-on-the-skin",
    ],
    references: [
      "Allen, J. G., MacNaughton, P., Satish, U., Santanam, S., Vallarino, J., & Spengler, J. D. (2016). Associations of cognitive function scores with carbon dioxide, ventilation, and volatile organic compound exposures in office workers: A controlled exposure study of green and conventional office environments. *Environmental Health Perspectives, 124*(6), 805–812. https://doi.org/10.1289/ehp.1510037",
      "Brauer, M., et al. (2024). Global burden and strength of evidence for 88 risk factors in 204 countries and 811 subnational locations, 1990–2021: A systematic analysis for the Global Burden of Disease Study 2021. *The Lancet, 403*(10440), 2162–2203.",
      "Chen, J., & Hoek, G. (2020). Long-term exposure to PM and all-cause and cause-specific mortality: A systematic review and meta-analysis. *Environment International, 143*, 105974.",
      "Basner, M., & McGuire, S. (2018). WHO environmental noise guidelines for the European region: A systematic review on environmental noise and effects on sleep. *International Journal of Environmental Research and Public Health, 15*(3), 519.",
      "Liddell, C., & Morris, C. (2010). Fuel poverty and human health: A review of recent evidence. *Energy Policy, 38*(6), 2987–2997.",
      "Brugge, D., et al. (2025). HEPA filtration and blood pressure: A randomised trial. *JACC, 86*(8), 577–589.",
    ],
  },
];

export function getLeverEvidencePage(slug: string): LeverEvidencePage | null {
  return LEVER_EVIDENCE_PAGES.find((page) => page.leverSlug === slug) ?? null;
}
