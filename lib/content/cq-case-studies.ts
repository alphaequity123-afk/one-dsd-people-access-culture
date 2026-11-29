/**
 * Case studies published by the Cultural Intelligence Center (owner request, 2026-11-29).
 *
 * Read from the Center's public case study pages on 2026-11-29. Every title and summary here was written for this
 * program; nothing from the Center's write-ups is reproduced. These are accounts by an organization that sells the
 * assessment and training it describes, not independent research. Results are reported only where the Center's
 * page states one, and are labeled as its claim.
 */
export type CqCaseStudy = { id: string; title: string; setting: string; did: string; reported: string; question: string; href: string };
export type CqCaseGroup = { id: string; title: string; cases: CqCaseStudy[] };

const at = (slug: string) => `https://culturalq.com/case-study/${slug}/`;
const NONE = "The web page describes the program but states no result.";

export const CQ_CASES_CHECKED = "November 29, 2026";
export const CQ_CASES_HOME = "https://culturalq.com/case-study/";

export const cqCaseGroups: CqCaseGroup[] = [
  {
    id: "health",
    title: "Health care and public education",
    cases: [
      { id: "nhs-rollout", title: "A health system trains staff and senior leaders", setting: "Barts NHS Trust, East London, a public health system serving more than 2.5 million people",
        did: "Beginning in March 2022, the trust worked with a partner organization to certify 10 facilitators and train more than 1,400 staff, including 325 senior leaders.",
        reported: "The Center reports better staff engagement, team relationships and patient care, and an industry award in 2023. The page gives no figures for those changes.",
        question: "If training reached your leaders first, how would you know whether anything changed for the people served?", href: at("bringing-cultural-intelligence-to-the-nhs") },
      { id: "nhs-practice", title: "Moving from awareness to everyday practice", setting: "Barts Health NHS Trust",
        did: "Awareness of diversity and inclusion had grown, but practice had not changed in every clinical area. The trust was also working with staff shortages and heavy workloads, and wanted change that would last across the whole organization.",
        reported: "The web page sets out the problem and states no result.",
        question: "Where has awareness grown in your work while daily practice has stayed the same?", href: at("fixing-systemic-issues-around-inequality-staff-wellbeing-and-consistency-of-care-with-cultural-intelligence-cq") },
      { id: "school-district", title: "A school district takes on racial equity", setting: "One of the largest public school systems in the United States, not named",
        did: "Leaders made racial equity a stated priority, with training, new norms and measures of progress and accountability. More than 100 facilitators were certified, and they went on to assess and train more than 22,000 employees.",
        reported: NONE,
        question: "What would you measure, besides the number of people trained?", href: at("large-independent-school-district-creates-racial-equity-program") },
    ],
  },
  {
    id: "universities",
    title: "Universities and leadership programs",
    cases: [
      { id: "military-academy", title: "Testing a leadership program against a comparison group", setting: "A military academy, not named",
        did: "The academy wanted measurable evidence, and built a program for 613 future officers covering interest, knowledge, planning and behavior. The title says it used experimental and control groups.",
        reported: NONE,
        question: "Could part of your own training be compared with a group that has not had it yet?", href: at("military-academy-leadership-development-program-with-experimental-and-control-groups") },
      { id: "michigan", title: "Measuring what study abroad changes", setting: "University of Michigan",
        did: "169 students in faculty-led programs of two to eight weeks took an assessment before and after. Leaders, faculty and career staff were certified to discuss the results with students.",
        reported: NONE,
        question: "Who helps people make sense of an assessment after they take it?", href: at("university-of-michigan-students-prepare-for-global-workplace") },
      { id: "study-abroad", title: "Finding that immersion was not enough", setting: "An organization that sends students abroad, not named",
        did: "Before-and-after assessment showed that only one of four capabilities, knowledge, was rising. A review of materials, applications, partners, orientation, the experience itself and debriefing led to a more deliberate design.",
        reported: "The title reports a 15% increase in assessment scores after the revision.",
        question: "Which experiences do you assume build skill just because people attend them?", href: at("revised-study-abroad-program-leads-to-15-increase-in-cq-scores") },
      { id: "qut", title: "Preparing business students for culturally mixed work", setting: "Queensland University of Technology Business School, Australia",
        did: "The school set out to prepare graduates to work with people from different cultural backgrounds, after employers reported that graduates were not ready.",
        reported: NONE,
        question: "What do the people who receive your work say new staff are not ready for?", href: at("cq-in-the-classroom-at-queensland-university-of-technology-qut-business-school") },
      { id: "undergraduate-program", title: "A program built into the whole undergraduate degree", setting: "A university business school, not named",
        did: "An accreditation review showed the school had no clear way to assess or develop intercultural and global skills, so a leadership program was built into existing courses for all undergraduates.",
        reported: NONE,
        question: "Which skill do you say you value but have no way to see?", href: at("undergrads-better-prepared-for-global-careers") },
      { id: "experiential-class", title: "A class built on practice and reflection", setting: "A three-month international management course",
        did: "An assessment with personal feedback and online modules replaced the textbook. Class time went to application, goals and role-play, and students completed activities outside class, discussed them in pairs and wrote reflections.",
        reported: NONE,
        question: "What could people try between sessions and talk through with a partner?", href: at("international-management-class-emphasizing-experiential-learning") },
      { id: "four-years", title: "Following students for four years", setting: "A private university, not named",
        did: "Students took an assessment as first-year students, had refresher activities each year, and took it again as seniors with a report comparing the two.",
        reported: NONE,
        question: "What would a yearly return to the same skill look like for your team?", href: at("private-university-enhances-student-cq-over-four-years") },
    ],
  },
  {
    id: "business",
    title: "Businesses",
    cases: [
      { id: "global-enterprise", title: "Preparing a new generation of global leaders", setting: "A large global company, not named",
        did: "Growth had stalled and senior leaders were mostly European and North American men. The company added cultural intelligence to its core values and to its talent development work.",
        reported: "The title reports savings of $2 million a year. The web page does not show how that was calculated.",
        question: "Who is missing from the group that decides how your work changes?", href: at("high-potential-program-saves-global-business-2-million-annually") },
      { id: "expatriates", title: "Supporting staff and families on assignments abroad", setting: "A large international bank, not named",
        did: "Staff sent abroad were slow to settle into their roles, said earlier training had not prepared them, and reported that families struggled. The bank designed preparation and support for them.",
        reported: "The title reports the learning period falling from nine months to three.",
        question: "Does your onboarding support the whole move, or only the tasks?", href: at("expat-learning-curve-drops-from-9-months-to-3-months") },
      { id: "complaints", title: "Handling complaints across cultures", setting: "An information technology company with call centers in India and the Philippines, not named",
        did: "Middle and senior managers learned to apply cultural intelligence to complaints from customers who mostly came from other countries.",
        reported: "The title reports a 20% improvement in customer satisfaction.",
        question: "When someone complains, what might be getting lost between their way of explaining and yours of listening?", href: at("cq-leadership-development-program-improves-customer-satisfaction-20") },
      { id: "product-delays", title: "Reducing friction between research and project teams", setting: "A large pharmaceutical company, not named",
        did: "Many of its scientists were Indian and Chinese and most project managers were Western. Teams across sites and time zones described misunderstandings and delays, and one project management group piloted the approach.",
        reported: "The title reports 25% fewer product delays.",
        question: "Where does your team blame a person for what may be a difference in how people work?", href: at("pharmaceutical-company-reduces-product-delays-by-25") },
    ],
  },
];
