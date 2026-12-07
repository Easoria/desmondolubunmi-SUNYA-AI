import type { LeverEvidencePage } from "@/data/what-matters-most/types";

/**
 * Spec 52 v4 Part 8–9 — lever evidence pages.
 * Plain claim first; numbers in the italic apparatus line; footnotes on the apparatus.
 */
export const LEVER_EVIDENCE_PAGES: LeverEvidencePage[] = [
  {
    leverSlug: "conservation",
    title: "Conservation",
    researchStrength:
      "**Research strength — Moderate** for stopping smoking. **Preliminary** for fasting and input restriction. **None found** for speech restraint, sensory rest, or sexual conservation.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      {
        claim:
          "People who stopped smoking had less anxiety and less depression afterwards than people who carried on.",
        apparatus: "102 studies, over 169,500 people.[^5]",
      },
      {
        claim:
          "Fasting has been tested and helps a little with low mood and stress.",
        apparatus:
          "11 studies, 1,436 people.[^1]",
      },
      {
        claim:
          "Two weeks off mobile internet improved both wellbeing and measured attention.",
        apparatus: "467 people.[^2]",
      },
    ],
    fairTest: [
      {
        claim:
          "The smoking finding compares people who quit against people who kept smoking. Nobody was assigned to quit. Cochrane rated the certainty very low for depression, low for anxiety, and moderate only for the two measured together — and suspected publication bias.",
        apparatus: "Same review.[^5]",
      },
      {
        claim:
          "A second review of fasting found nothing for anxiety or mood at all.",
        apparatus: "Meta-analysis of the same question.[^3]",
      },
      {
        claim:
          "Ten studies of quitting social media found no change in how people felt — so cutting one channel is not the same as cutting the load.",
        apparatus: "10 studies, 4,674 people.[^4]",
      },
    ],
    notShown: [
      {
        claim:
          "Speech restraint, sensory rest and sexual conservation have never been tested for anything.",
      },
    ],
    whereItSits:
      "Capacity. Restraint of what you already spend — attention, speech, sensory load, appetite, sexual energy — is something you can still do with access to nothing.",
    mechanismSlugs: [
      "input-restriction-and-attentional-load",
      "time-restricted-eating-and-fasting",
      "sexual-behaviour-and-abstinence",
      "pelvic-floor-contraction-as-an-inner-practice",
      "substance-cessation",
      "graded-exposure",
    ],
    references: [
      "Berthelot, E., Etchecopaz-Chevreuil, C., & Piolino, P. (2021). Fasting interventions for major depressive disorder: A systematic review and meta-analysis. *Nutrients, 13*(11), 3947. https://doi.org/10.3390/nu13113947",
      "Castelo, N., Kushlev, K., Ward, A. F., & Whillans, A. V. (2025). Reducing smartphone use improves wellbeing and attention. *PNAS Nexus, 4*(2), pgaf017.",
      "Fernández-Rodríguez, R., et al. (2023). Intermittent fasting and mental health: A systematic review and meta-analysis. *Critical Reviews in Food Science and Nutrition, 63*(32), 11169–11184.",
      "Lemahieu, L., et al. (2025). Social media abstinence and affect: A meta-analysis of ten studies. *Scientific Reports, 15*(1), 7581.",
      "Taylor, G. M. J., Lindson, N., Farley, A., Leinberger-Jabari, A., Sawyer, K., te Water Naudé, R., Theodoulou, A., King, N., Burke, C., & Aveyard, P. (2021). Smoking cessation for improving mental health. *Cochrane Database of Systematic Reviews*, (3), CD013522. https://doi.org/10.1002/14651858.CD013522.pub2",
    ],
  },
  {
    leverSlug: "breath",
    title: "Breath",
    researchStrength:
      "**Research strength — Strong** for blood pressure and physiology, **Moderate** for stress and anxiety, **Preliminary** for mood against a fair comparison.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      {
        claim:
          "Slow breathing lowers blood pressure by a clinically meaningful amount, and shifts the nervous system toward rest in a way that can be measured on instruments rather than questionnaires.",
        apparatus:
          "Blood pressure down 5.6/3.0 mmHg across 17 trials.[^1] Nervous system: 223 studies.[^2]",
      },
      {
        claim: "It also reduces stress and anxiety.",
        apparatus: "Roughly 20 trials.[^3]",
      },
      {
        claim:
          "Ten days of intense breathwork measurably changed how the immune system responded to a controlled challenge.",
        apparatus: "Inflammatory marker down 53%.[^4]",
      },
    ],
    fairTest: [
      {
        claim:
          "In the one trial that compared slow breathing against a placebo breathing pattern participants found equally convincing, it performed no better.",
        apparatus: "400 people.[^5]",
      },
    ],
    notShown: [
      {
        claim:
          "It has not been shown to outperform a matched sham breath on mood, once expectation is controlled.",
        apparatus: "Same placebo comparison.[^5]",
      },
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
      "**Research strength — Strong** for depression against fair comparisons, **Moderate** for wellbeing and mortality, **Preliminary** for unbiased cognition estimates.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      {
        claim:
          "Walking or jogging reduces depression by about twice as much as antidepressants typically do, and that held up against the strong test.",
        apparatus:
          "218 trials, 14,170 people with major depression, tested against active comparisons.[^1] Antidepressants typically around SMD 0.30.",
      },
      {
        claim: "People who move more also die later, by a wide margin.",
        apparatus:
          "Movement measured by accelerometer, not self-report.[^2]",
      },
      {
        claim: "Its effect on general wellbeing is real but small.",
        apparatus: "157 studies.[^3]",
      },
    ],
    fairTest: [
      {
        claim:
          "Its much-advertised effect on thinking and memory largely disappears once the weaker studies are accounted for.",
        apparatus: "Umbrella review of 24 meta-analyses.[^4]",
      },
    ],
    notShown: [
      {
        claim:
          "It has not been shown, in the least biased summaries, to move cognition by a reliable amount once study quality is accounted for.",
        apparatus: "Same umbrella review.[^4]",
      },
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
      {
        claim:
          "One finding does hold: a brief written exercise on your own values measurably lowered the stress-hormone response to being put under pressure.",
        apparatus: "Cortisol response to acute social stress.[^1]",
      },
      {
        claim: "Clarifying what you value does lift mood.",
        apparatus: "50 trials, 12,634 people.[^2]",
      },
    ],
    fairTest: [
      {
        claim: "Brain-training does not transfer to anything you have not trained.",
        apparatus: "87 studies.[^3]",
      },
      {
        claim:
          "Expressive writing produces very little by the time anyone follows up, and one review found nothing at all.",
        apparatus: "31 trials, 4,012 people in one review; null in another.[^4][^5]",
      },
      {
        claim:
          "A twenty-year trial of cognitive training found no effect on how long people lived.",
        apparatus: "Long-term randomised follow-up.[^6]",
      },
    ],
    notShown: [
      {
        claim:
          "Clarifying values rarely touches depression or anxiety, and trained mental skills have not been shown to transfer into everyday cognition.",
        apparatus: "Values synthesis[^2] and brain-training review.[^3]",
      },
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
      "graded-exposure",
      "activity-scheduling",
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
      "**Research strength — Moderate** in clinical settings, **Preliminary** to null in healthy adults and for cognitive-training claims.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      {
        claim:
          "Music reliably reduces anxiety and stress in hospitals and clinics, and it moves things you can measure — heart rate and the stress hormone, not just how people say they feel.",
        apparatus: "104 trials, 9,617 people — almost all in medical settings.[^1]",
      },
    ],
    fairTest: [
      {
        claim:
          "In healthy adults recovering from laboratory stress, it did nothing.",
        apparatus: "14 trials, 706 people.[^2]",
      },
      {
        claim:
          "Music training's effect on children's thinking collapses to nothing against the strong test.",
        apparatus:
          "54 trials, 6,984 children; effect falls from moderate to nothing against an active comparison.[^3]",
      },
    ],
    notShown: [
      {
        claim:
          "Choir singing specifically shows no survival benefit, in the one study that looked.",
        apparatus: "Population study of cultural attendance and singing.[^4]",
      },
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
      "**Research strength — Moderate** against waiting-list comparisons, **Preliminary** once fair comparisons and authorship bias are accounted for.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      {
        claim:
          "Self-compassion training produces some of the biggest numbers anywhere in this evidence base — on rumination, on self-criticism, on stress.",
        apparatus: "27 trials, mostly waitlist-controlled.[^1]",
      },
    ],
    fairTest: [
      {
        claim:
          "When meditation's effect on compassion was examined properly, it only appeared in studies using a waiting list as the comparison, and only when the meditation teacher was one of the paper's authors.",
        apparatus: "22 trials, 1,685 people.[^2]",
      },
      {
        claim:
          "The link between compassion and nervous-system measures vanishes once publication bias is accounted for.",
        apparatus: "16 studies, 1,732 people.[^3]",
      },
    ],
    notShown: [
      {
        claim:
          "It has not been shown that compassion training outperforms other plausible practices once expectation and authorship are controlled.",
        apparatus: "Same meditation synthesis.[^2]",
      },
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
      "**Research strength — Strong** for the racing mind, **Moderate** for some biomarkers; null for sustained attention, resting nervous-system tone, mortality, and wellbeing against fair comparisons.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      {
        claim:
          "Mindfulness reliably reduces rumination, and that is its clearest result.",
        apparatus: "19 trials, 1,138 people with depression.[^1]",
      },
      {
        claim: "It also lowers the stress hormone and inflammatory markers.",
        apparatus: "45 trials.[^2]",
      },
    ],
    fairTest: [
      {
        claim:
          "On the things measured by instruments rather than questionnaires it mostly fails: no effect on resting nervous-system tone, and no effect on sustained attention — the one thing you would most expect it to improve.",
        apparatus:
          "Nervous-system tone: 19 trials, no effect.[^3] Sustained attention: 27 trials, no effect.[^4]",
      },
      {
        claim:
          "It does not extend life, in either a review of 81 trials or a study following 8,402 meditators — that cohort claim is a 2026 preprint and is labelled as such.",
        apparatus: "Cochrane review of 81 trials.[^5]",
      },
      {
        claim:
          "On general wellbeing it is no better than whatever else people were given instead.",
        apparatus: "136 trials, 11,605 people.[^6]",
      },
    ],
    notShown: [
      {
        claim:
          "It has not been shown to outperform other active practices for wellbeing, or to move sustained attention or resting autonomic tone by a reliable amount.",
        apparatus: "Same sources as above.[^3][^4][^6]",
      },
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
      "Brown, L., Berry, D., & Rahrig, H. (2021). Mindfulness and resting heart rate variability: A meta-analysis. *International Journal of Psychophysiology*.",
      "Yakobi, O., Smilek, D., & Danckert, J. (2021). The effects of mindfulness meditation on attention and working memory: A meta-analysis. *Cognitive Therapy and Research, 45*(4), 543–560.",
      "Rees, K., et al. (2024). Meditation for preventing cardiovascular disease. *Cochrane Database of Systematic Reviews, 2*, CD013358.",
      "Galante, J., Friedrich, C., Dawson, A. F., Modrego-Alarcón, M., Gebbing, P., Delgado-Suárez, I., Gupta, R., Dean, L., Dalgleish, T., White, I. R., & Jones, P. B. (2021). Mindfulness-based programmes for mental health promotion in adults in nonclinical settings: A systematic review and meta-analysis of randomised controlled trials. *PLoS Medicine, 18*(1), e1003481. https://doi.org/10.1371/journal.pmed.1003481",
    ],
  },
  {
    leverSlug: "sustenance",
    title: "Sustenance",
    researchStrength:
      "**Research strength — Strong** for deprivation gradients, **Preliminary** for cash and earning interventions on wellbeing.",
    traditionalConvergence: "**Traditional convergence — Strong**.",
    shownToDo: [
      {
        claim:
          "The difference in life expectancy between rich and poor Americans is measured in years, not percentages.",
        apparatus:
          "14.6 years between the richest and poorest one per cent of men.[^1]",
      },
      {
        claim:
          "Losing a job raises the risk of dying, and doubles the rate of diagnosable mental illness. Distress after job loss peaks around nine months.",
        apparatus:
          "63% higher risk of death, 42 studies.[^2] Mental illness in 34% of unemployed against 16% of employed.[^3]",
      },
    ],
    fairTest: [
      {
        claim:
          "Handing people money improves their mental health considerably less than you would expect, and less than therapy does.",
        apparatus: "38 studies, 111,066 people.[^4]",
      },
      {
        claim:
          "The widely cited finding that poverty measurably lowers cognitive performance failed to replicate when tested again.",
        apparatus: "Original claim[^5] and failed replication.[^6]",
      },
    ],
    notShown: [
      {
        claim:
          "Giving money has not been shown to produce lasting wellbeing gains on the scale the deprivation gradient would suggest.",
        apparatus: "Same cash-transfer synthesis.[^4]",
      },
    ],
    whereItSits:
      "Condition. Money and livelihood are requirements of a life in the world; their absence breaks the system and nothing inside substitutes for them.",
    mechanismSlugs: [
      "financial-security-and-scarcity",
      "skill-mastery-and-self-efficacy",
      "work-and-values-congruence",
      "activity-scheduling",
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
      {
        claim:
          "Take sleep away and the first thing to go is your capacity to feel good — more consistently than anything else that was measured.",
        apparatus:
          "154 experiments, 1,338 separate results, fifty years of research.[^1]",
      },
      {
        claim:
          "Attention goes too, measured on tasks rather than questionnaires. Hallucinations begin between the second and fourth day.",
        apparatus: "Sustained attention.[^2] Hallucinations.[^3]",
      },
      {
        claim:
          "Put sleep back and depression, anxiety and rumination all improve, by roughly twice what antidepressants typically achieve for depression.",
        apparatus: "65 trials, 8,608 people.[^4]",
      },
    ],
    fairTest: [
      {
        claim:
          "This is the clearest case of the restoration pattern: damage when missing, recovery when restored. The mortality U-curve for sleep duration is contested on measurement grounds.",
      },
    ],
    notShown: [
      {
        claim:
          "Optimising an already adequate sleeper into a higher state of wellbeing is not what these trials measure.",
      },
    ],
    whereItSits:
      "Condition. Sleep is a requirement; its absence breaks attention, mood and physiology, and nothing inside replaces it.",
    mechanismSlugs: [
      "sleep-behaviour",
      "circadian-light-exposure-and-entrainment",
      "progressive-muscle-relaxation-and-stillness",
      "substance-cessation",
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
      {
        claim: "Being slightly dehydrated measurably blunts attention.",
        apparatus: "33 studies; about two per cent of body weight in water.[^1]",
      },
      {
        claim:
          "Prolonged starvation does damage that outlasts the weight recovery.",
        apparatus: "The Minnesota starvation study.[^2]",
      },
      {
        claim: "People who eat better do live longer.",
        apparatus: "113 reports, 3.3 million people.[^3]",
      },
    ],
    fairTest: [
      {
        claim:
          "The diet designed specifically to protect the brain, given to 604 people for three years against a matched control diet, did nothing measurable for their thinking.",
        apparatus: "MIND diet trial.[^4]",
      },
      {
        claim: "Dietary interventions have no detectable effect on anxiety at all.",
        apparatus: "11 trials, no effect.[^5]",
      },
    ],
    notShown: [
      {
        claim:
          "Optimising an already fed person with a specialised diet has not been shown to move cognition or anxiety in the fair tests that exist.",
        apparatus: "MIND[^4] and anxiety[^5] syntheses.",
      },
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
      "**Research strength — Strong** that it matters for survival and depression risk, **Preliminary** to weak that we know how to fix loneliness.",
    traditionalConvergence: "**Traditional convergence — Very strong**.",
    shownToDo: [
      {
        claim:
          "Having weak social ties predicts dying earlier at roughly the level smoking does, and more than obesity.",
        apparatus: "148 studies, 308,849 people.[^1]",
      },
      {
        claim: "Loneliness more than doubles the chance of becoming depressed.",
        apparatus: "New-onset depression.[^2]",
      },
    ],
    fairTest: [
      {
        claim:
          "Of twenty trials designed to make lonely people less lonely, fourteen produced no significant change.",
        apparatus: "20 randomised trials.[^3]",
      },
      {
        claim:
          "In the largest dataset, it is being objectively isolated that predicts death — the subjective feeling of loneliness stopped predicting it once everything else was accounted for.",
        apparatus: "479,054 people.[^4]",
      },
    ],
    notShown: [
      {
        claim:
          "Most tested programmes have not been shown to reduce loneliness when randomised.",
        apparatus: "Same intervention synthesis.[^3]",
      },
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
      {
        claim:
          "Roughly two hours a week outdoors in nature is the threshold associated with better health and wellbeing — whether in one long trip or several short local visits.",
        apparatus:
          "Nationally representative English survey, 19,806 people. Observational, not a randomised trial.[^1]",
      },
      {
        claim:
          "The strongest single experimental result: a ninety-minute walk in nature reduced rumination, and reduced activity in the brain region associated with it, where a city walk of the same length did not.",
        apparatus: "38 people, with brain imaging.[^2]",
      },
      {
        claim: "Nature-based programmes reduce depression.",
        apparatus: "14 studies in the pooled work.[^3]",
      },
    ],
    fairTest: [
      {
        claim:
          "Living near green space is associated with dying slightly later, and two of the nine studies found no link at all — the weakest mortality signal of the thirteen.",
        apparatus: "9 studies, 8.3 million people.[^4]",
      },
      {
        claim:
          "Nature-based programmes' effect on stress comes out as nothing when pooled.",
        apparatus:
          "Pooled stress null in the same nature-programme synthesis.[^3]",
      },
      {
        claim:
          "Cold-water immersion did nothing for mood, and nothing for stress at four of five time points — while producing a short burst of inflammation.",
        apparatus: "11 studies, 3,177 people.[^5]",
      },
    ],
    notShown: [
      {
        claim:
          "It has not been shown to be a high-return mortality intervention, or a reliable stress treatment in pooled nature programmes. The two-hour weekly figure is an association from survey data, not proof that assigning people that dose would produce the same result.",
        apparatus: "Two-hour threshold[^1] and green-space mortality.[^4]",
      },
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
      "White, M. P., Alcock, I., Grellier, J., Wheeler, B. W., Hartig, T., Warber, S. L., Bone, A., Depledge, M. H., & Fleming, L. E. (2019). Spending at least 120 minutes a week in nature is associated with good health and wellbeing. *Scientific Reports, 9*(1), 7730. https://doi.org/10.1038/s41598-019-44097-3",
      "Bratman, G. N., Hamilton, J. P., Hahn, K. S., Daily, G. C., & Gross, J. J. (2015). Nature experience reduces rumination and subgenual prefrontal cortex activation. *Proceedings of the National Academy of Sciences, 112*(28), 8567–8572.",
      "Nature-based intervention pooled estimates for depression and stress as reported in the research pass (source author list incomplete — verify before treating as a headline citation).",
      "Rojas-Rueda, D., et al. (2019). Green spaces and mortality: A systematic review and meta-analysis of cohort studies. *The Lancet Planetary Health, 3*(11), e469–e477.",
      "Cain, T., et al. (2025). Acute effects of cold-water immersion: A randomised trial. *PLOS ONE, 20*(1), e0317615.",
    ],
  },
  {
    leverSlug: "environment",
    title: "Environment",
    researchStrength:
      "**Research strength — Strong** for air pollution and cold housing, **Moderate** for the controlled indoor-air cognition finding; mixed for filtration and noise.",
    traditionalConvergence: "**Traditional convergence — Strong**.",
    shownToDo: [
      {
        claim:
          "Office workers tested in air of varying quality — without them or the researchers knowing which — scored 61% higher in low-chemical air and 101% higher with good ventilation. This is the only finding in the whole evidence base that nobody can argue with on that design.",
        apparatus: "24 participants; neither side knew which air they were in.[^1]",
      },
      {
        claim: "Air pollution is among the largest causes of death on earth.",
        apparatus:
          "8.1 million deaths attributed;[^2] risk of death up 8% per 10 µg/m³ of fine particles.[^3]",
      },
      {
        claim:
          "Noise above about 33 decibels wakes your brain even when you do not notice. Cold housing roughly triples excess winter deaths in the worst-heated homes.",
        apparatus: "Night noise.[^4] Cold housing.[^5]",
      },
    ],
    fairTest: [
      {
        claim:
          "Filtering the air in people's houses did nothing for their blood pressure.",
        apparatus: "154 people.[^6]",
      },
    ],
    notShown: [
      {
        claim:
          "Filtering indoor air has not been shown to move blood pressure in the trials that exist, and traffic-noise mental-health effects remain uncertain.",
        apparatus: "Filtration trial.[^6]",
      },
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
