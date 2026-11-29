/**
 * A selection of published research on cultural intelligence (owner request, 2026-11-28).
 *
 * Chosen from the Cultural Intelligence Center's public research listing for relevance to public service.
 * Authors, journals, years and DOIs were checked against Crossref on 2026-11-29. Every "about" line was written
 * for this program from the study's published abstract; where no abstract was available it says only what the
 * study set out to examine. Nothing from the Center's own write-ups is reproduced.
 */
export type CqStudy = { title: string; authors: string; year: number; venue: string; details?: string; doi?: string; listing: string; about: string; question: string };
export type CqTheme = { id: string; title: string; intro: string; studies: CqStudy[] };

const listing = (slug: string) => `https://culturalq.com/research/${slug}/`;

export const CQ_LIBRARY = { href: "https://culturalq.com/research/", approximateCount: 315, checked: "November 29, 2026" };

export const cqResearchThemes: CqTheme[] = [
  {
    id: "teams",
    title: "Teams and belonging",
    intro: "How cultural intelligence relates to inclusion, trust and shared work on teams.",
    studies: [
      { title: "Cultural intelligence, perceived inclusion, and cultural diversity in workgroups", authors: "Alexandra, Ehrhart and Randel", year: 2021, venue: "Personality and Individual Differences", details: "168, 110285", doi: "10.1016/j.paid.2020.110285", listing: listing("cultural-intelligence-perceived-inclusion-and-cultural-diversity-in-workgroup"),
        about: "Among 925 people in culturally mixed workgroups, those with higher cultural intelligence reported feeling more included, and feeling included went with further growth in cultural intelligence, especially where people saw more diversity around them.",
        question: "Inclusion may help people learn, not only reward learning they already have. Who on your team does not yet feel included enough to learn out loud?" },
      { title: "The culturally intelligent team: team cultural intelligence, cultural heterogeneity and team shared values", authors: "Adair, Hideg and Spence", year: 2013, venue: "Journal of Cross-Cultural Psychology", details: "44(6), 941–962", doi: "10.1177/0022022113492894", listing: listing("the-culturally-intelligent-team-the-impact-of-team-cultural-intelligence-and-cultural-heterogeneity-on-team-shared-values"),
        about: "Early in a team's life, some parts of cultural intelligence helped culturally mixed teams build shared values, while some parts worked against shared values in teams whose members were culturally alike. The effects differed by the kind of team.",
        question: "A skill that helps one team may not help another. What does your team actually need right now?" },
      { title: "Assessing the effects of cultural intelligence on team knowledge sharing from a socio-cognitive perspective", authors: "Chen and Lin", year: 2013, venue: "Human Resource Management", details: "52(5), 675–695", doi: "10.1002/hrm.21558", listing: listing("assessing-the-effects-of-cultural-intelligence-on-team-knowledge-sharing-from-a-socio-cognitive-perspective"),
        about: "In a study of team leaders in high-tech industries, several parts of cultural intelligence went with more knowledge sharing on culturally diverse teams, partly through the team's confidence that it could succeed together.",
        question: "What would make people on your team more willing to share what they know?" },
      { title: "Collaborating across cultures: cultural metacognition and affect-based trust in creative collaboration", authors: "Chua, Morris and Mor", year: 2012, venue: "Organizational Behavior and Human Decision Processes", details: "118(2), 116–131", doi: "10.1016/j.obhdp.2012.03.009", listing: listing("collaborating-across-cultures-cultural-metacognition-and-affect-based-trust-in-creative-collaboration"),
        about: "This study examines how thinking about and checking one's cultural assumptions relates to the kind of trust that comes from care, and to creative work across cultures.",
        question: "When did you last notice an assumption you were making about a colleague, and check it?" },
    ],
  },
  {
    id: "leading",
    title: "Leading people",
    intro: "What studies report about leaders' cultural intelligence and the people they lead.",
    studies: [
      { title: "Leader cultural intelligence in context: team cultural diversity and leader and team performance", authors: "Groves and Feyerherm", year: 2011, venue: "Group & Organization Management", details: "36(5), 535–566", doi: "10.1177/1059601111415664", listing: listing("leader-cultural-intelligence-in-context-testing-the-moderating-effects-of-team-cultural-diversity-on-leader-and-team-performance"),
        about: "With 99 leaders and 321 people who reported to them, leaders' cultural intelligence predicted how followers rated leader and team performance where teams were highly diverse by ethnicity and nationality, beyond emotional intelligence and other leadership skills.",
        question: "How would the people you lead describe the way you handle cultural difference?" },
      { title: "Unleashing innovative work behavior through leaders' cultural intelligence: the role of psychological safety", authors: "Khan and Usman", year: 2025, venue: "International Journal of Cross Cultural Management", details: "25(3), 703–721", doi: "10.1177/14705958251377283", listing: listing("unleashing-innovative-work-behavior-in-the-workplace-through-leader-s-cultural-intelligence-mediating-role-of-psychological-safety"),
        about: "Among 307 contact center employees in Pakistan, leaders' cultural intelligence went with more innovative behavior by staff, partly because staff felt safer taking risks.",
        question: "What would make it safer for someone on your team to try a new way of serving people?" },
      { title: "Cultural intelligence and international leadership potential: the importance of contact for members of the majority", authors: "Kim and Van Dyne", year: 2012, venue: "Applied Psychology", details: "61(2), 272–294", doi: "10.1111/j.1464-0597.2011.00468.x", listing: listing("cultural-intelligence-and-international-leadership-potential-the-importance-of-contact-for-members-of-the-majority"),
        about: "In two studies of working adults, earlier contact across cultures was linked to leadership potential through cultural intelligence for people in the majority group, but not for people in minority groups.",
        question: "If you belong to a majority group, what sustained contact across difference do you actually have, outside of helping or supervising someone?" },
      { title: "Cultural intelligence and work-related outcomes: a meta-analysis", authors: "Schlaegel, Richter and Taras", year: 2021, venue: "Journal of World Business", details: "56(4), 101209", doi: "10.1016/j.jwb.2021.101209", listing: listing("cultural-intelligence-and-work-related-outcomes-a-meta-analytic-examination-of-joint-effects-and-incremental-predictive-validity"),
        about: "Pooling 70 studies, this analysis found that the parts of cultural intelligence add to the prediction of six work outcomes beyond personality and other established predictors.",
        question: "Which part of cultural intelligence would make the most difference in your role: interest, knowledge, planning or action?" },
    ],
  },
  {
    id: "learning",
    title: "Training and learning",
    intro: "What helps cultural intelligence grow, and what can get in its way.",
    studies: [
      { title: "Examining the influence of cross-cultural training on cultural intelligence and specific self-efficacy", authors: "Rehg, Gundlach and Grigorian", year: 2012, venue: "Cross Cultural Management", details: "19(2), 215–232", doi: "10.1108/13527601211219892", listing: listing("examining-the-influence-of-cross-cultural-training-on-cultural-intelligence-and-specific-self-efficacy"),
        about: "Among 110 United States government contracting trainees, lecture-style training raised the knowledge and behavior parts of cultural intelligence, with weaker gains in motivation.",
        question: "A presentation can build knowledge. What would build the wish to keep learning?" },
      { title: "Predicting cultural intelligence development in experiential cross-cultural training", authors: "Alexandra", year: 2018, venue: "Academy of Management Learning & Education", details: "17(1), 62–78", doi: "10.5465/amle.2015.0096", listing: listing("predicting-cq-development-in-the-context-of-experiential-cross-cultural-training-the-role-of-social-dominance-orientation-and-the-propensity-to-change-stereotypes"),
        about: "With 122 postgraduate students, those who more strongly favored group hierarchy were less ready to revise stereotypes after contact, and gained less cultural intelligence from the training.",
        question: "Contact alone may not change a view. What helps you let new information revise what you already believed?" },
      { title: "Social complexity belief and contact in cultural intelligence development", authors: "Alexandra", year: 2018, venue: "Journal of Cross-Cultural Psychology", details: "49(8), 1283–1301", doi: "10.1177/0022022118779743", listing: listing("the-roles-of-social-complexity-belief-and-perceived-contact-characteristics-in-cultural-intelligence-development-among-individuals-receiving-contact-based-training"),
        about: "Among 174 management students in a multiweek contact program, people who already saw social life as complex gained more cultural intelligence, partly because they noticed when their expectations proved wrong.",
        question: "When did someone last surprise you, and what did you do with the surprise?" },
      { title: "Cross-cultural training effects on cultural essentialism beliefs and cultural intelligence", authors: "Fischer", year: 2011, venue: "International Journal of Intercultural Relations", details: "35(6), 767–775", doi: "10.1016/j.ijintrel.2011.08.005", listing: listing("cross-cultural-training-effects-on-cultural-essentialism-beliefs-and-cultural-intelligence"),
        about: "This study examines how training relates to cultural intelligence and to the belief that cultures are fixed and that membership defines a person.",
        question: "Does what you are learning about a community open questions, or close them?" },
      { title: "Effectiveness of cultural education training among nursing students", authors: "Majda and colleagues", year: 2021, venue: "International Journal of Environmental Research and Public Health", details: "18(8), 4002", doi: "10.3390/ijerph18084002", listing: listing("evaluating-the-effectiveness-of-cultural-education-training-cultural-competence-and-cultural-intelligence-development-among-nursing-students"),
        about: "Master's nursing students in Poland were measured before and two months after intercultural communication workshops, to see whether cultural competence and cultural intelligence changed.",
        question: "How would you know, two months later, whether a learning activity changed anything in your work?" },
    ],
  },
  {
    id: "health",
    title: "Health and human services",
    intro: "Studies with nurses and care settings, the closest work to ours in this selection.",
    studies: [
      { title: "Factors influencing cultural intelligence among nurses in Western Pacific countries", authors: "Lee, Chan, Schofield and colleagues", year: 2025, venue: "International Nursing Review", details: "72(4), e70129", doi: "10.1111/inr.70129", listing: listing("factors-influencing-cultural-intelligence-among-nurses-in-western-pacific-countries-a-cross-sectional-study"),
        about: "In a survey of 504 nurses in five countries, critical thinking, empathy and cultural learning, including coursework and study abroad, were associated with cultural intelligence.",
        question: "Empathy and careful thinking appear alongside knowledge. Which do you practice least on a busy day?" },
      { title: "Innovation and resilience among emergency nurses through cultural intelligence", authors: "Awad, El-Sayed and Ashour", year: 2025, venue: "BMC Nursing", details: "24(1), 919", doi: "10.1186/s12912-025-03569-w", listing: listing("unlocking-innovation-and-resilience-among-emergency-nurses-through-cultural-intelligence-insights-from-a-structural-equation-model"),
        about: "A one-time survey of 276 emergency nurses in Egypt found moderate levels of cultural intelligence and a statistical link among resilience, cultural intelligence and innovative behavior. A survey at one point in time cannot show cause.",
        question: "What support would help staff who are stretched thin keep adapting to the people in front of them?" },
      { title: "The significance of cultural intelligence in nurse leadership", authors: "Richard-Eaglin", year: 2021, venue: "Nurse Leader", details: "19(1), 90–94", doi: "10.1016/j.mnl.2020.07.009", listing: listing("the-significance-of-cultural-intelligence-in-nurse-leadership"),
        about: "This article discusses why cultural intelligence matters for leaders in nursing.",
        question: "Where does your leadership shape whether people feel safe asking for care or help?" },
      { title: "The role of cultural intelligence in recent immigrant newcomers' socialization", authors: "Malik, Cooper-Thomas and Zikic", year: 2014, venue: "International Journal of Cross Cultural Management", details: "14(2), 195–213", doi: "10.1177/1470595813507245", listing: listing("the-neglected-role-of-cultural-intelligence-in-recent-immigrant-newcomers-socialization"),
        about: "A conceptual paper proposing that newcomers' cultural intelligence helps them choose how to adjust at work, and that how diverse the organization is affects those choices. It offers a model rather than test results.",
        question: "What does a newcomer to your team have to figure out alone that you could explain?" },
    ],
  },
  {
    id: "measures",
    title: "What the measures can and cannot tell us",
    intro: "Read these before using any score.",
    studies: [
      { title: "Exploring cultural intelligence truths: a systematic review", authors: "Solomon and Steyn", year: 2017, venue: "SA Journal of Human Resource Management", details: "15", doi: "10.4102/sajhrm.v15i0.869", listing: listing("exploring-cultural-intelligence-truths-a-systematic-review"),
        about: "Reviewing 76 studies from 2002 to 2015, the authors found that about 60 percent of the hypotheses tested about cultural intelligence were supported, which leaves a meaningful share that were not.",
        question: "What claim about culture have you accepted without asking how well it is supported?" },
      { title: "A bi-factor theory of the four-factor model of cultural intelligence: meta-analysis and extensions", authors: "Rockstuhl and Van Dyne", year: 2018, venue: "Organizational Behavior and Human Decision Processes", details: "148, 124–144", doi: "10.1016/j.obhdp.2018.07.005", listing: listing("a-bi-factor-theory-of-the-four-factor-model-of-cultural-intelligence-meta-analysis-and-theoretical-extensions"),
        about: "This meta-analysis examines how the four parts of cultural intelligence relate to one overall ability.",
        question: "Is your next step about the whole ability, or one part of it?" },
    ],
  },
];
