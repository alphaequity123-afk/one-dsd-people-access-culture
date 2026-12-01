import type { CoursePack } from "./source-types";

/**
 * Presentation-only cover replacements. Preserved course records and publication
 * history remain unchanged; both program views receive the same cover.
 */
const coverOverrides: Readonly<Record<string, { src: string; alt: string }>> = {
  "cultural-humility-vs-checklist": {
    src: "/images/covers/cultural-humility-professional-conversation.webp",
    alt: "A professionally dressed Black man explains his perspective while a white woman colleague listens across a table.",
  },
  "cultural-intelligence-amharic": {
    src: "/images/covers/amharic-speaking-minnesota.webp",
    alt: "A visitor and service navigator review a community service flyer at a counter.",
  },
  "cultural-intelligence-arabic": {
    src: "/images/covers/arabic-speaking-minnesota.webp",
    alt: "A visitor and service navigator review service options on a tablet at a library table.",
  },
  "cq-nordic-europe": {
    src: "/images/covers/catalog/season-P757.webp",
    alt: "A meeting room with a long table set with notebooks, pens and water glasses, a green summer lakeshore outside the windows.",
  },
  "idi-denial": {
    src: "/images/covers/idi-denial.webp",
    alt: "A closed meeting-room door stands between a quiet table and an office beyond.",
  },
  "ipe-18-cross-division-coordination": {
    src: "/images/covers/cross-division-coordination.webp",
    alt: "Colleagues align a shared project timeline and planning documents on a table.",
  },
  "cq-anglo": {
    src: "/images/covers/cq-anglo.webp",
    alt: "A library meeting room is arranged for a small facilitated conversation.",
  },
  "idi-polarization": {
    src: "/images/covers/idi-polarization.webp",
    alt: "Two chairs and notebooks face each other across a table prepared for dialogue.",
  },
  "cq-confucian-asia": {
    src: "/images/covers/cq-confucian-asia.webp",
    alt: "Colleagues arrange discussion cards and notebooks during a workshop.",
  },
  "ipe-05-bias-assumptions-accountability": {
    src: "/images/covers/bias-assumptions-accountability.webp",
    alt: "A colleague checks decision criteria against a policy binder at a desk.",
  },
  "cultural-intelligence-cambodian": {
    src: "/images/covers/cambodian-khmer-minnesota.webp",
    alt: "Two colleagues review a community service flyer together at a library table.",
  },
  "cultural-intelligence-bosnian": {
    src: "/images/covers/catalog/season-P740.webp",
    alt: "A Bosnian American man and his mother review a folder with a navigator at a civic office counter.",
  },
  "cultural-intelligence-burmese": {
    src: "/images/covers/burmese-minnesota.webp",
    alt: "A navigator points out locations on a map while two visitors look on.",
  },
  "cultural-intelligence-chinese": {
    src: "/images/covers/chinese-minnesota.webp",
    alt: "An older man and a young woman sit with a service navigator who points to a form on the table in a bright community office with a river and city skyline visible through the windows.",
  },
  "cultural-intelligence-colombian": {
    src: "/images/covers/catalog/other-P748.webp",
    alt: "Colombian American community members of different ages talk with a library outreach worker around a worktable.",
  },
  "cultural-intelligence-cuban": {
    src: "/images/covers/cuban-minnesota.webp",
    alt: "A service navigator and visitors examine printed information at a table.",
  },
  "cultural-intelligence-ecuadorian": {
    src: "/images/covers/ecuadorian-minnesota.webp",
    alt: "People discuss printed community information across a library table.",
  },
  "cultural-intelligence-ethiopian": {
    src: "/images/covers/ethiopian-minnesota.webp",
    alt: "Three adults hold a thoughtful conversation around a table at a community center.",
  },
  "cultural-intelligence-filipino": {
    src: "/images/covers/filipino-minnesota.webp",
    alt: "Two adults greet a visitor across a community center table.",
  },
  "cultural-intelligence-french": {
    src: "/images/covers/catalog/season-P837.webp",
    alt: "A French-speaking woman and her father review a printed service guide with a navigator at a civic office counter.",
  },
  "cultural-intelligence-guatemalan": {
    src: "/images/covers/guatemalan-minnesota.webp",
    alt: "A visitor and navigator review printed service materials together.",
  },
  "cultural-intelligence-indian": {
    src: "/images/covers/indian-minnesota.webp",
    alt: "A professional reviews planning documents at a desk overlooking the city.",
  },
  "cultural-intelligence-japanese": {
    src: "/images/covers/japanese-minnesota.webp",
    alt: "An older visitor speaks while a service navigator listens at a library table.",
  },
  "cultural-intelligence-karen": {
    src: "/images/covers/catalog/season-P909.webp",
    alt: "A Karen woman stands in a public-service office while three Karen community members of different generations talk at a table behind her.",
  },
  "cultural-intelligence-kenyan": {
    src: "/images/covers/kenyan-minnesota.webp",
    alt: "Two colleagues collaborate over service information at a table.",
  },
  "cultural-intelligence-korean": {
    src: "/images/covers/korean-minnesota.webp",
    alt: "A professional welcomes visitors from a desk in a community office.",
  },
  "cultural-intelligence-lao": {
    src: "/images/covers/lao-minnesota.webp",
    alt: "A professional walks through a public-service building with a folder.",
  },
  "cultural-intelligence-latino": {
    src: "/images/covers/catalog/season-P915.webp",
    alt: "Three Latino colleagues of different ages talk as they walk through a public-service atrium.",
  },
  "cultural-intelligence-lebanese": {
    src: "/images/covers/lebanese-minnesota.webp",
    alt: "Two colleagues discuss a document in a neutral office setting.",
  },
  "cultural-intelligence-liberian": {
    src: "/images/covers/liberian-minnesota.webp",
    alt: "A professional walks beside a public-service building in the city.",
  },
  "cultural-intelligence-mexican": {
    src: "/images/covers/mexican-minnesota.webp",
    alt: "A professional arranges printed materials beside a window.",
  },
  "cultural-intelligence-minnesota": {
    src: "/images/covers/catalog/owner-P924.webp",
    alt: "Neighbors of different ages and backgrounds greet one another as they arrive at the entrance of a public library.",
  },
  "cultural-intelligence-somali": {
    src: "/images/covers/catalog/season-P947.webp",
    alt: "A Somali man stands in a public-service office while two Somali women of different generations talk at a table behind him.",
  },
  "cultural-intelligence-nigerian": {
    src: "/images/covers/nigerian-minnesota.webp",
    alt: "A professional stands with a clipboard near an accessible meeting room.",
  },
  "cultural-intelligence-oromo": {
    src: "/images/covers/oromo-minnesota.webp",
    alt: "Two colleagues work together over a blank planning sheet.",
  },
  "cultural-intelligence-american": {
    src: "/images/covers/american-culture.webp",
    alt: "A public-service worker welcomes a visitor across a reception counter.",
  },
  "cultural-intelligence-puerto-rican": {
    src: "/images/covers/catalog/season-P936.webp",
    alt: "A Puerto Rican man carries folders through a public-service building as an older woman and her granddaughter review a form nearby.",
  },
  "cultural-intelligence-russian": {
    src: "/images/covers/catalog/other-P942.webp",
    alt: "A county worker goes through a form with a Russian-speaking woman, her son and an interpreter.",
  },
  "cultural-intelligence-salvadoran": {
    src: "/images/covers/salvadoran-minnesota.webp",
    alt: "A professional reviews documents at a public-service desk.",
  },
  "cultural-intelligence-thai": {
    src: "/images/covers/thai-minnesota.webp",
    alt: "Two colleagues review a service plan together at a table.",
  },
  "cultural-intelligence-vietnamese": {
    src: "/images/covers/catalog/season-P964.webp",
    alt: "A Vietnamese American staff member with a tablet points the way in a public-service atrium while an older woman and her grandson wait nearby.",
  },
  "cultural-intelligence-tribal": {
    src: "/images/covers/catalog/plain-no-people.webp",
    alt: "A notebook, a pen and a glass of water on a table by a window.",
  },
  "cultural-intelligence-alaska-native": {
    src: "/images/covers/catalog/plain-no-people.webp",
    alt: "A notebook, a pen and a glass of water on a table by a window.",
  },
  "cultural-intelligence-european-american": {
    src: "/images/covers/catalog/dc-i68-whiteness-and-european-american-cultures.webp",
    alt: "Minnesotans of European heritage and different ages look at old family photographs and a church record book.",
  },
  "cultural-intelligence-ukrainian": {
    src: "/images/covers/ukrainian-minnesota.webp",
    alt: "Two colleagues review a document together at an office table.",
  },
  "cultural-intelligence-native-american": {
    src: "/images/covers/catalog/plain-no-people.webp",
    alt: "A notebook, a pen and a glass of water on a table by a window.",
  },
  "cultural-intelligence-rural": {
    src: "/images/covers/rural-minnesota.webp",
    alt: "Two staff members prepare materials for a community service visit.",
  },
  "dsd-01-minnesota-service-system": {
    src: "/images/covers/dsd-minnesota-service-system.webp",
    alt: "A navigator and visitor review service options on a tablet at a counter.",
  },
  "dsd-03-self-direction-independent-living": {
    src: "/images/covers/dsd-self-direction.webp",
    alt: "A man using a prosthetic leg organizes what he needs before leaving home.",
  },
  "dsd-04-personal-outcomes-quality": {
    src: "/images/covers/dsd-personal-outcomes.webp",
    alt: "A navigator and visitor discuss personal goals at a worktable.",
  },
  "dsd-05-customized-employment": {
    src: "/images/covers/dsd-customized-employment.webp",
    alt: "A worker and job coach organize materials together at a workplace.",
  },
  "dsd-07-executive-function-strengths": {
    src: "/images/covers/dsd-executive-function.webp",
    alt: "A worker uses colored planning cards and headphones to organize tasks.",
  },
  "dsd-08-brain-injury-practice": {
    src: "/images/covers/dsd-brain-injury-practice.webp",
    alt: "A visitor and navigator talk through a service plan at a table.",
  },
  "dsd-09-aging-health-access": {
    src: "/images/covers/dsd-aging-health-access.webp",
    alt: "An older adult reviews a card with a service navigator.",
  },
  "pi-protecting-program-without-harm": {
    src: "/images/covers/program-integrity-without-harm.webp",
    alt: "Two colleagues review a service process and supporting documents together.",
  },
  "div-f05-implicit-bias-iat": {
    src: "/images/covers/implicit-bias-reflection.webp",
    alt: "A colleague pauses to reflect while reviewing material at her laptop.",
  },
  "div-f02-microaggressions": {
    src: "/images/covers/microaggressions-recognition-impact.webp",
    alt: "Two colleagues discuss a workplace interaction at a sunlit table.",
  },
  "div-f01-white-privilege": {
    src: "/images/covers/white-privilege-opportunity.webp",
    alt: "Two office doorways offer different levels of access to rooms beyond.",
  },
  "div-i02-ambiguous-bias": {
    src: "/images/covers/ambiguous-bias-reflection.webp",
    alt: "A colleague reflects while considering two unmarked folders at a table.",
  },
  "div-f10-equality-equity-fairness": {
    src: "/images/covers/equality-equity-fairness.webp",
    alt: "Colleagues prepare an accessible meeting room and arrange documents on a table.",
  },
  "div-f03-intercultural-communication": {
    src: "/images/covers/intercultural-communication.webp",
    alt: "One colleague speaks while another listens closely across a table.",
  },
  "div-f04-cultural-values": {
    src: "/images/covers/cultural-values-worldviews.webp",
    alt: "Notes and a hand-drawn concept map sit on a collaborative worktable.",
  },
  "div-f06-social-identity": {
    src: "/images/covers/social-identity-belonging.webp",
    alt: "Colleagues of different ages and backgrounds share a conversation around a laptop.",
  },
  "div-f07-stereotypes-prejudice-discrimination": {
    src: "/images/covers/stereotypes-prejudice-discrimination.webp",
    alt: "Colleagues carefully review documents and assumptions together around a table.",
  },
  "div-f08-ethnocentrism": {
    src: "/images/covers/ethnocentrism.webp",
    alt: "Colleagues compare notes and perspectives around a shared worktable.",
  },
  "div-f09-intersectionality": {
    src: "/images/covers/intersectionality.webp",
    alt: "Several hands arrange overlapping translucent sheets during a workshop.",
  },
  "div-i01-microinterventions": {
    src: "/images/covers/microinterventions.webp",
    alt: "Three colleagues practice a thoughtful response in a workplace conversation.",
  },
  "dsd-06-benefits-assets-economic": {
    src: "/images/covers/dsd-benefits-assets-economic.webp",
    alt: "A benefits navigator and visitor review a blank budget worksheet together.",
  },
  "di-access-needs-and-individualized-support": {
    src: "/images/covers/di-access-needs.webp",
    alt: "Two colleagues arrange assistive input devices at an adjustable desk.",
  },
  "di-accessibility-auditing-and-barrier-analysis": {
    src: "/images/covers/di-accessibility-audit.webp",
    alt: "A staff member examines the step-free route into a public building.",
  },
  "di-accessibility-basics": {
    src: "/images/covers/di-accessibility-basics.webp",
    alt: "A hand reaches for the automatic door opener beside a step-free entrance.",
  },
  "di-accessible-content-and-digital-learning": {
    src: "/images/covers/di-accessible-content.webp",
    alt: "A colleague compares a large-print document with a simplified laptop page.",
  },
  "di-accommodations-and-interactive-process": {
    src: "/images/covers/di-accommodations.webp",
    alt: "Two colleagues adjust a monitor and chair in a shared workspace.",
  },
  "di-capstone-remove-a-real-barrier": {
    src: "/images/covers/di-capstone-remove-barrier.webp",
    alt: "A staff member measures a public doorway threshold to plan an access improvement.",
  },
  "di-co-design-and-lived-experience": {
    src: "/images/covers/di-co-design-lived-experience.webp",
    alt: "Colleagues with varied lived experiences collaborate around a worktable.",
  },
  "di-conflict-resolution-and-neurodiversity": {
    src: "/images/covers/catalog/other-P776.webp",
    alt: "Two colleagues, one wearing noise-reducing headphones, work through a disagreement calmly in a quiet, softly lit room.",
  },
  "di-allyship-and-everyday-action": {
    src: "/images/covers/di-allyship-everyday-action.webp",
    alt: "A colleague makes space at an accessible meeting table and shares an agenda.",
  },
  "di-change-management-and-implementation": {
    src: "/images/covers/di-change-management.webp",
    alt: "Several colleagues arrange plain colored cards on a planning table.",
  },
  "di-de-escalation-without-coercion": {
    src: "/images/covers/catalog/other-P778.webp",
    alt: "A staff member sits at eye level listening calmly to a visitor who uses a wheelchair while a colleague waits nearby.",
  },
  "di-disability-data-privacy-and-measurement": {
    src: "/images/covers/di-data-privacy.webp",
    alt: "A data analyst reviews anonymized charts at a private workstation.",
  },
  "di-disability-diversity-belonging": {
    src: "/images/covers/di-diversity-belonging.webp",
    alt: "Colleagues of varied backgrounds talk together in an accessible meeting room.",
  },
  "di-models-and-perspectives": {
    src: "/images/covers/di-models-perspectives.webp",
    alt: "Two colleagues review an accessible office floor plan from different sides of a table.",
  },
  "di-language-and-respectful-interaction": {
    src: "/images/covers/di-respectful-language.webp",
    alt: "A staff member and wheelchair user speak with one another at eye level.",
  },
  "di-inclusive-communication": {
    src: "/images/covers/di-inclusive-communication.webp",
    alt: "Two colleagues talk face to face in a quiet, well-lit workspace.",
  },
  "di-trauma-informed-culturally-responsive-practice": {
    src: "/images/covers/di-trauma-informed.webp",
    alt: "A staff member offers a visitor a choice of seats in a calm room.",
  },
  "di-inclusive-meetings-events-learning": {
    src: "/images/covers/di-inclusive-meetings.webp",
    alt: "An accessible public-service meeting room welcomes people using varied seating.",
  },
  "di-rights-policy-and-organizational-duties": {
    src: "/images/covers/di-rights-policy.webp",
    alt: "A staff member organizes a policy binder and accessible-format documents.",
  },
  "di-inclusive-supervision-and-team-culture": {
    src: "/images/covers/di-inclusive-supervision.webp",
    alt: "A supervisor listens to a colleague during a one-to-one conversation.",
  },
  "di-facilitation-and-peer-learning": {
    src: "/images/covers/di-facilitation-peer-learning.webp",
    alt: "A colleague facilitates a small peer discussion in a civic meeting room.",
  },
  "di-governance-accountability-resourcing": {
    src: "/images/covers/di-governance-resourcing.webp",
    alt: "Colleagues review unlabeled planning and budget materials at a table.",
  },
  "di-inclusive-policy-procurement-technology": {
    src: "/images/covers/di-inclusive-procurement.webp",
    alt: "A staff member checks the usability of an accessible workstation.",
  },
  "di-measuring-culture-and-sustained-progress": {
    src: "/images/covers/catalog/season-P787.webp",
    alt: "Two colleagues, one using a wheelchair, review a progress chart on a monitor at a worktable.",
  },
  "di-leadership-case-for-inclusion": {
    src: "/images/covers/di-leadership-inclusion.webp",
    alt: "Two public-service leaders, one using a wheelchair, discuss an inclusion decision.",
  },
  "ipe-02-disability-culture-justice": {
    src: "/images/covers/ipe-02-disability-culture-justice.webp",
    alt: "Two colleagues, one using a wheelchair, discuss artwork at a community center.",
  },
  "ipe-04-person-centered-systems": {
    src: "/images/covers/ipe-04-person-centered-systems.webp",
    alt: "A staff member listens closely to an older visitor at a service desk.",
  },
  "ipe-06-accessible-communication": {
    src: "/images/covers/ipe-06-accessible-communication.webp",
    alt: "An older visitor and navigator use a tablet to review service information.",
  },
  "ipe-07-participation-and-voice": {
    src: "/images/covers/ipe-07-participation-and-voice.webp",
    alt: "A facilitator arranges chairs for a participatory conversation.",
  },
  "ipe-08-choosing-a-learning-focus": {
    src: "/images/covers/ipe-08-choosing-a-learning-focus.webp",
    alt: "Blank index cards and a pencil are arranged on a worktable.",
  },
  "ipe-09-accessible-public-communications": {
    src: "/images/covers/ipe-09-accessible-public-communications.webp",
    alt: "A communications professional compares a document with a tablet in a quiet office.",
  },
  "ipe-12-policy-writing-equity-lens": {
    src: "/images/covers/ipe-12-policy-writing-equity-lens.webp",
    alt: "A policy analyst compares two draft pages at his desk.",
  },
  "ipe-13-program-service-design": {
    src: "/images/covers/catalog/season-P881.webp",
    alt: "People of different ages and backgrounds move through an accessible civic reception lobby, one using a wheelchair at the counter.",
  },
  "ipe-14-documentation-and-narrative": {
    src: "/images/covers/ipe-14-documentation-and-narrative.webp",
    alt: "A records analyst organizes folders at a desk.",
  },
  "ipe-15-stakeholder-partnership": {
    src: "/images/covers/catalog/season-P883.webp",
    alt: "Three community partners of different ages talk while walking a park path beside a lake.",
  },
  "ipe-16-digital-equity-technology": {
    src: "/images/covers/catalog/season-P884.webp",
    alt: "A blind man tests an accessible self-service kiosk in a public lobby while a technologist takes notes.",
  },
  "ipe-17-responding-to-feedback": {
    src: "/images/covers/ipe-17-responding-to-feedback.webp",
    alt: "A manager reflects while reviewing feedback in a private office.",
  },
  "ipe-19-history-public-institutions": {
    src: "/images/covers/ipe-19-history-public-institutions.webp",
    alt: "Archival folders and a magnifier rest on a reading table.",
  },
  "ipe-20-tribal-sovereignty": {
    src: "/images/covers/catalog/plain-no-people.webp",
    alt: "A notebook, a pen and a glass of water on a table by a window.",
  },
  "ipe-21-race-disability-outcomes": {
    src: "/images/covers/ipe-21-race-disability-outcomes.webp",
    alt: "A visitor using a cane talks with a navigator at a service counter.",
  },
  "ipe-22-immigration-system-navigation": {
    src: "/images/covers/catalog/season-P889.webp",
    alt: "A navigator points to a page in a printed guide for a man and his mother at a service counter.",
  },
  "ipe-03-public-power": {
    src: "/images/covers/ipe-03-public-power.webp",
    alt: "Residents approach several service counters in a public lobby.",
  },
  "ipe-10-language-access": {
    src: "/images/covers/ipe-10-language-access.webp",
    alt: "A visitor, interpreter, and navigator talk over a tablet at a counter.",
  },
  "ipe-11-inclusive-meetings": {
    src: "/images/covers/ipe-11-inclusive-meetings.webp",
    alt: "Colleagues of varied backgrounds share a roundtable discussion.",
  },
  "ipe-23-lgbtqia2s-inclusion-privacy": {
    src: "/images/covers/ipe-23-lgbtqia2s-inclusion-privacy.webp",
    alt: "A staff member reflects at a private desk separated from the public area.",
  },
  "ipe-24-religion-spirituality-practice": {
    src: "/images/covers/catalog/season-P891.webp",
    alt: "A quiet reflection room with chairs arranged in a circle around a low wooden table.",
  },
  "ipe-25-trauma-responsive-administration": {
    src: "/images/covers/ipe-25-trauma-responsive-administration.webp",
    alt: "A navigator offers a visitor two appointment options in a calm office.",
  },
  "ipe-26-power-conflict-repair": {
    src: "/images/covers/ipe-26-power-conflict-repair.webp",
    alt: "Two colleagues discuss a work process that needs repair.",
  },
  "ipe-27-ethical-decision-making": {
    src: "/images/covers/ipe-27-ethical-decision-making.webp",
    alt: "A professional weighs two unmarked folders before a decision.",
  },
  "ipe-28-complex-issue-inquiry": {
    src: "/images/covers/ipe-28-complex-issue-inquiry.webp",
    alt: "A facilitator helps colleagues explore an issue using blank cards.",
  },
  "ipe-29-reflective-team": {
    src: "/images/covers/ipe-29-reflective-team.webp",
    alt: "Colleagues reflect together over a planning sheet.",
  },
  "ipe-30-policy-procedure-governance": {
    src: "/images/covers/ipe-30-policy-procedure-governance.webp",
    alt: "Colleagues organize unlabeled policy binders and notes at a table.",
  },
  "ipe-31-inclusive-workforce-culture": {
    src: "/images/covers/ipe-31-inclusive-workforce-culture.webp",
    alt: "Coworkers from varied backgrounds share a casual outdoor conversation.",
  },
  "ipe-32-complaints-incident-learning": {
    src: "/images/covers/ipe-32-complaints-incident-learning.webp",
    alt: "A staff member studies documents and a simple chart at her desk.",
  },
  "ipe-33-responsible-data-evaluation": {
    src: "/images/covers/ipe-33-responsible-data-evaluation.webp",
    alt: "An analyst studies an unlabeled data chart at her desk.",
  },
  "ipe-34-co-design-partnership": {
    src: "/images/covers/ipe-34-co-design-partnership.webp",
    alt: "Three colleagues collaborate on a service design at a table.",
  },
  "ipe-35-inclusive-learning-design": {
    src: "/images/covers/ipe-35-inclusive-learning-design.webp",
    alt: "An instructional designer reviews a tactile learning material and document.",
  },
  "ipe-36-leading-difficult-dialogue": {
    src: "/images/covers/ipe-36-leading-difficult-dialogue.webp",
    alt: "A facilitator leads a careful group conversation.",
  },
  "ipe-37-resource-allocation-equity": {
    src: "/images/covers/ipe-37-resource-allocation-equity.webp",
    alt: "A fiscal analyst arranges blank planning cards beside a calculator.",
  },
  "ipe-38-sustaining-voluntary-learning": {
    src: "/images/covers/catalog/season-P905.webp",
    alt: "A staff member reflects while reading on a tablet at his desk as an older colleague looks over.",
  },
  "div-i03-identity-safety": {
    src: "/images/covers/identity-safety.webp",
    alt: "Colleagues listen to one another during a small workplace conversation.",
  },
  "div-i04-code-switching": {
    src: "/images/covers/code-switching.webp",
    alt: "A formal meeting room and a relaxed conversation area sit side by side.",
  },
  "div-i05-colorism": {
    src: "/images/covers/colorism.webp",
    alt: "Three adults with varied skin tones sit together in a sunlit room.",
  },
  "div-i06-classism": {
    src: "/images/covers/classism.webp",
    alt: "Everyday work items and a packed meal sit on a shared table.",
  },
  "div-i07-gender-double-binds": {
    src: "/images/covers/gender-double-binds.webp",
    alt: "A woman facilitates a workplace discussion while colleagues listen.",
  },
  "div-i08-racial-socialization": {
    src: "/images/covers/racial-socialization.webp",
    alt: "Two family members talk together in a living room.",
  },
  "div-i09-accent-bias": {
    src: "/images/covers/accent-bias.webp",
    alt: "Two colleagues exchange ideas face to face in an office corridor.",
  },
  "div-i10-receiving-feedback": {
    src: "/images/covers/receiving-feedback.webp",
    alt: "A person reviews a feedback document with a pen at a table.",
  },
  "div-a01-aversive-racism": {
    src: "/images/covers/aversive-racism.webp",
    alt: "An empty meeting room has chairs set apart around a table.",
  },
  "div-a02-whiteness-institutional-norm": {
    src: "/images/covers/whiteness-institutional-norm.webp",
    alt: "A row of similar framed portraits ends with an empty frame.",
  },
  "div-a03-intersectional-discrimination": {
    src: "/images/covers/intersectional-discrimination.webp",
    alt: "Colleagues, including a wheelchair user, cross a public-service atrium together.",
  },
  "div-a04-epistemic-injustice": {
    src: "/images/covers/epistemic-injustice.webp",
    alt: "A colleague speaks while a small group listens closely.",
  },
  "div-a05-racial-battle-fatigue": {
    src: "/images/covers/racial-battle-fatigue.webp",
    alt: "A professional pauses by a window overlooking the city at dusk.",
  },
  "div-a06-restorative-identity-harm": {
    src: "/images/covers/restorative-identity-harm.webp",
    alt: "Chairs are arranged in a circle for a restorative conversation.",
  },
  "div-a07-networks-opportunity-hoarding": {
    src: "/images/covers/networks-opportunity-hoarding.webp",
    alt: "A network of outdoor paths includes one route that stops short of the others.",
  },
  "div-a08-bias-reduction-interventions": {
    src: "/images/covers/bias-reduction-interventions.webp",
    alt: "A professional arranges blank process cards beside a checklist.",
  },
  "div-a09-intergroup-contact": {
    src: "/images/covers/intergroup-contact.webp",
    alt: "Two neighbors work together planting seedlings in a community garden.",
  },
  "div-a10-moral-exclusion-dehumanization": {
    src: "/images/covers/moral-exclusion-dehumanization.webp",
    alt: "One chair sits apart from others in a public-service waiting area.",
  },
  "dsd-10-early-adversity-resilience": {
    src: "/images/covers/dsd-early-adversity-resilience.webp",
    alt: "A staff member prepares reflection cards in a calm service room.",
  },
  "dsd-11-community-mapping-belonging": {
    src: "/images/covers/dsd-community-mapping-belonging.webp",
    alt: "Colleagues examine a tabletop model of community connections.",
  },
  "dsd-12-communication-methods": {
    src: "/images/covers/dsd-communication-methods.webp",
    alt: "A woman using a tablet discusses communication choices with a colleague.",
  },
  "dsd-13-coaching-direct-support": {
    src: "/images/covers/dsd-coaching-direct-support.webp",
    alt: "A supervisor coaches a colleague through a work task.",
  },
  "idi-adaptation": {
    src: "/images/covers/idi-adaptation.webp",
    alt: "Two staff members at a public-service counter welcome a visitor, one gesturing openly and the other with a hand on his chest, while three colleagues work in the background.",
  },
  "idi-integration": {
    src: "/images/covers/catalog/owner-P860.webp",
    alt: "Five colleagues of different ages and backgrounds listen as one of them speaks at a round meeting table.",
  },
  "cultural-intelligence-hmong": {
    src: "/images/covers/catalog/dc-s34-working-respectfully-with-hmong-communities.webp",
    alt: "A Hmong American family of three generations reviews a service guide with a Hmong American navigator.",
  },
  "acceptance-in-dhs-work": {
    src: "/images/covers/catalog/other-P730.webp",
    alt: "Four colleagues of different ages and backgrounds listen as one explains how his family makes decisions.",
  },
  "conflict-at-work": {
    src: "/images/covers/catalog/other-P750.webp",
    alt: "Two colleagues talk through a disagreement over a printed work process while a third helps them listen.",
  },
  "disability-and-language": {
    src: "/images/covers/catalog/other-P792.webp",
    alt: "A young man using a wheelchair and his mother talk with a county staff member through an interpreter, with a translated form on the table.",
  },
  "health-wellness-and-safety": {
    src: "/images/covers/catalog/other-P793.webp",
    alt: "A man who uses a walker reviews his medication list and blood-pressure log with a home health nurse while his daughter listens.",
  },
  "working-with-an-interpreter": {
    src: "/images/covers/catalog/other-P801.webp",
    alt: "A county worker talks with a Karen man through an in-person interpreter seated beside him.",
  },
  "family-and-natural-support-systems": {
    src: "/images/covers/catalog/other-P804.webp",
    alt: "A man who uses a wheelchair leads a conversation with his mother, cousin and a family friend about who helps on which days.",
  },
  "how-it-shows-up-in-minnesota-human-services": {
    src: "/images/covers/catalog/other-P815.webp",
    alt: "People of different ages and backgrounds wait in a county human services lobby while a staff member calls the next name.",
  },
  "outcomes-not-intentions": {
    src: "/images/covers/catalog/other-P817.webp",
    alt: "Three staff of different ages and backgrounds, one using a wheelchair, review printed outcome charts together.",
  },
  "equal-opportunity-in-employment": {
    src: "/images/covers/catalog/other-P826.webp",
    alt: "A three-person hiring panel, one member using a wheelchair, interviews a young candidate with matching question sheets.",
  },
  "intercultural-competence-without-a-score": {
    src: "/images/covers/catalog/other-P866.webp",
    alt: "Five colleagues of different ages and backgrounds talk over coffee in an office hallway.",
  },
  "what-minimization-does-in-dhs-work": {
    src: "/images/covers/catalog/other-P923.webp",
    alt: "Six staff of different ages and backgrounds, one using a wheelchair, review the same printed form and point out different things.",
  },
  "somali-minnesota-brief": {
    src: "/images/covers/catalog/other-P946.webp",
    alt: "Two Somali American men of different generations talk over tea by a cafe window while a young woman works at the counter.",
  },
  "dsd-02-service-coordination-navigation": {
    src: "/images/covers/catalog/stock-dsd-02-service-coordination-navigation.webp",
    alt: "A service coordinator helps a man who uses a wheelchair and his caregiver map out his services.",
  },
  "cq-germanic-europe": {
    src: "/images/covers/catalog/stock-cq-germanic-europe.webp",
    alt: "A German American man and his daughter ask for the written rule and a county worker shows it in a handbook.",
  },
  "cq-eastern-europe": {
    src: "/images/covers/catalog/stock-cq-eastern-europe.webp",
    alt: "A county worker shows a Ukrainian American woman and her neighbor who will see their information on a consent form.",
  },
  "cq-latin-europe": {
    src: "/images/covers/catalog/stock-cq-latin-europe.webp",
    alt: "An Italian American woman shares family news at the start of an appointment while a county worker listens.",
  },
  "cq-latin-america": {
    src: "/images/covers/catalog/stock-cq-latin-america.webp",
    alt: "A county worker pulls up extra chairs as a Mexican American family of three generations arrives for an appointment.",
  },
  "sf-unconscious-bias-everyday-decisions": {
    src: "/images/covers/catalog/stock-sf-unconscious-bias-everyday-decisions.webp",
    alt: "Four colleagues of different ages and backgrounds compare notes on the same application against a shared checklist.",
  },
  "cq-southern-asia": {
    src: "/images/covers/catalog/stock-cq-southern-asia.webp",
    alt: "Three South Asian American colleagues and a project lead confirm a date on a printed calendar.",
  },
  "cq-sub-saharan-africa": {
    src: "/images/covers/catalog/stock-cq-sub-saharan-africa.webp",
    alt: "A Liberian American elder advises his niece about a form while a county worker waits.",
  },
  "cq-arab": {
    src: "/images/covers/catalog/stock-cq-arab.webp",
    alt: "A Syrian American family of three generations goes over the next step on a checklist with a county worker.",
  },
  "pi-what-fraud-enforcement-costs": {
    src: "/images/covers/catalog/stock-pi-what-fraud-enforcement-costs.webp",
    alt: "Three program integrity staff of different ages review a case file and a laptop together.",
  },
  "pi-public-perception-and-culture": {
    src: "/images/covers/catalog/stock-pi-public-perception-and-culture.webp",
    alt: "Community members of different ages and backgrounds ask questions at a public information session.",
  },
  "ipe-01-intercultural-practice": {
    src: "/images/covers/catalog/stock-ipe-01-intercultural-practice.webp",
    alt: "Five disability services staff of different ages and backgrounds, one using a wheelchair, review case papers together.",
  },
  "cv-understanding-your-lens": {
    src: "/images/covers/catalog/cultural-values-lens.webp",
    alt: "Four colleagues of different ages and backgrounds write on cards about the values they grew up with.",
  },
  "equity-centered-leadership": {
    src: "/images/covers/catalog/owner-P829.webp",
    alt: "A supervisor hands a marker to a younger colleague to lead part of a team meeting while two colleagues look on.",
  },
  "cultural-intelligence-african-american": {
    src: "/images/covers/catalog/season-P45.webp",
    alt: "Three Black Minnesotans of different generations review printed pages together at an office desk in Saint Paul.",
  },
  "anti-racism-resource": {
    src: "/images/covers/catalog/season-P640.webp",
    alt: "Four staff of different ages and backgrounds mark up printed packets at a table.",
  },
  "gc-sustaining-the-work": {
    src: "/images/covers/catalog/season-P851.webp",
    alt: "Five colleagues of different ages and backgrounds listen to one another around a round table.",
  },
  "sm-your-own-load": {
    src: "/images/covers/catalog/season-P851.webp",
    alt: "Five colleagues of different ages and backgrounds listen to one another around a round table.",
  },
  "language-access-as-a-design": {
    src: "/images/covers/catalog/season-P912.webp",
    alt: "People wait in a human-services lobby: a man with a notice, a grandmother with a stroller and a receptionist at the desk.",
  },
  "sourcing-and-outreach": {
    src: "/images/covers/catalog/season-P948.webp",
    alt: "A recruiter hands a job flyer to a man in his 50s at an outdoor community resource fair while a younger woman reads another flyer.",
  },
  "brain-injury-and-complex-disability": {
    src: "/images/covers/catalog/season-P741.webp",
    alt: "A man in his 60s talks with a support worker across a kitchen table, a notebook open in front of him.",
  },
};

/**
 * Owner rule, December 1, 2026: a photo that shows people must match the course topic and any group the course
 * names, and the same photo is not repeated across courses. Each course listed here had a cover that broke that rule
 * (a different group than the one named, no visible link to the topic, a photo shared with other courses, or part of
 * a pattern of Black people shown only in wheelchairs). It now shows a different photo from the library that fits
 * it, or a plain title card until a matched photo is made. These entries take precedence over the replacements above.
 */
const photoMatchCorrections: Readonly<Record<string, { src: string; alt: string }>> = {
  "dc-t12-psychological-safety-for-team-members": { src: "/images/covers/title-cards/dc-t12-psychological-safety-for-team-members.png", alt: "Psychological safety for team members" },
  "dc-t75-handoffs-that-work": { src: "/images/covers/title-cards/dc-t75-handoffs-that-work.png", alt: "Handoffs that work" },
  "accessibility-as-leadership-responsibility": { src: "/images/covers/title-cards/accessibility-as-leadership-responsibility.png", alt: "Accessibility as Leadership Responsibility" },
  "cpn-01-understanding-organizational-culture": { src: "/images/covers/title-cards/cpn-01-understanding-organizational-culture.png", alt: "Understanding Organizational Culture" },
  "cpn-02-how-culture-shapes-systems": { src: "/images/covers/title-cards/cpn-02-how-culture-shapes-systems.png", alt: "How Culture Shapes Systems" },
  "cpn-03-okun-framework-reflective-tool": { src: "/images/covers/title-cards/cpn-03-okun-framework-reflective-tool.png", alt: "Tema Okun's Framework as a Reflective Tool" },
  "cpn-04-accessibility-disability-justice-culture": { src: "/images/covers/title-cards/cpn-04-accessibility-disability-justice-culture.png", alt: "Accessibility, Disability Justice, and Organizational Culture" },
  "cpn-05-building-cultures-of-belonging": { src: "/images/covers/title-cards/cpn-05-building-cultures-of-belonging.png", alt: "Building Cultures of Belonging" },
  "cpn-06-awareness-to-action": { src: "/images/covers/title-cards/cpn-06-awareness-to-action.png", alt: "Moving From Awareness to Action" },
  "cq-anglo": { src: "/images/covers/minimization-in-dhs-work.jpg", alt: "Seven colleagues sit around a boardroom table as one man speaks." },
  "cq-confucian-asia": { src: "/images/covers/title-cards/cq-confucian-asia.png", alt: "When a pause or a quick yes leaves you unsure what was agreed" },
  "cq-nordic-europe": { src: "/images/covers/title-cards/cq-nordic-europe.png", alt: "When a short message or a firm \u201cno thanks\u201d is hard to read" },
  "cultural-intelligence-arabic": { src: "/images/covers/title-cards/cultural-intelligence-arabic.png", alt: "Arabic-speaking Minnesota" },
  "cultural-intelligence-ecuadorian": { src: "/images/covers/title-cards/cultural-intelligence-ecuadorian.png", alt: "Ecuadorian Minnesota" },
  "cultural-intelligence-european-american": { src: "/images/covers/title-cards/cultural-intelligence-european-american.png", alt: "European America in Minnesota \u2014 historic cultures, not a \u2018white\u2019 mash" },
  "cultural-intelligence-hmong": { src: "/images/covers/title-cards/cultural-intelligence-hmong.png", alt: "Hmong Minnesota" },
  "cultural-intelligence-rural": { src: "/images/covers/title-cards/cultural-intelligence-rural.png", alt: "Rural Minnesota (place, not a race)" },
  "cultural-intelligence-ukrainian": { src: "/images/covers/title-cards/cultural-intelligence-ukrainian.png", alt: "Ukrainian Minnesota" },
  "cv-decisions-and-services": { src: "/images/covers/title-cards/cv-decisions-and-services.png", alt: "Cultural Values in Decisions, Services, and Team Practice" },
  "dc-i1-what-is-culture": { src: "/images/covers/title-cards/dc-i1-what-is-culture.png", alt: "What is culture?" },
  "dc-i10-why-intercultural-skill-matters-in-public-servic": { src: "/images/covers/title-cards/dc-i10-why-intercultural-skill-matters-in-public-servic.png", alt: "Why intercultural skill matters in public service" },
  "dc-i100-reflecting-on-your-intercultural-growth": { src: "/images/covers/catalog/plain-no-people.webp", alt: "A closed notebook, pen and glass of water rest on a windowsill overlooking green trees." },
  "dc-i11-how-intercultural-development-works": { src: "/images/covers/title-cards/dc-i11-how-intercultural-development-works.png", alt: "How intercultural development works" },
  "dc-i12-the-intercultural-development-continuum": { src: "/images/covers/title-cards/dc-i12-the-intercultural-development-continuum.png", alt: "The Intercultural Development Continuum" },
  "dc-i13-denial-not-noticing-difference": { src: "/images/covers/title-cards/dc-i13-denial-not-noticing-difference.png", alt: "Denial: not noticing difference" },
  "dc-i14-polarization-us-and-them": { src: "/images/covers/title-cards/dc-i14-polarization-us-and-them.png", alt: "Polarization: us and them" },
  "dc-i15-minimization-focusing-on-what-we-share": { src: "/images/covers/title-cards/dc-i15-minimization-focusing-on-what-we-share.png", alt: "Minimization: focusing on what we share" },
  "dc-i16-acceptance-curiosity-about-difference": { src: "/images/covers/title-cards/dc-i16-acceptance-curiosity-about-difference.png", alt: "Acceptance: curiosity about difference" },
  "dc-i17-adaptation-shifting-perspective-and-behavior": { src: "/images/covers/title-cards/dc-i17-adaptation-shifting-perspective-and-behavior.png", alt: "Adaptation: shifting perspective and behavior" },
  "dc-i18-cultural-disengagement": { src: "/images/covers/title-cards/dc-i18-cultural-disengagement.png", alt: "Cultural disengagement" },
  "dc-i19-your-intercultural-development-plan": { src: "/images/covers/title-cards/dc-i19-your-intercultural-development-plan.png", alt: "Your intercultural development plan" },
  "dc-i2-the-cultural-iceberg": { src: "/images/covers/title-cards/dc-i2-the-cultural-iceberg.png", alt: "The cultural iceberg" },
  "dc-i20-leading-teams-at-different-points-of-development": { src: "/images/covers/title-cards/dc-i20-leading-teams-at-different-points-of-development.png", alt: "Leading teams at different points of development" },
  "dc-i21-cultural-intelligence-cq-in-depth": { src: "/images/covers/title-cards/dc-i21-cultural-intelligence-cq-in-depth.png", alt: "Cultural intelligence in depth" },
  "dc-i22-cq-drive-motivation-across-cultures": { src: "/images/covers/title-cards/dc-i22-cq-drive-motivation-across-cultures.png", alt: "Curiosity and motivation across cultures" },
  "dc-i23-cq-knowledge-understanding-cultural-systems": { src: "/images/covers/title-cards/dc-i23-cq-knowledge-understanding-cultural-systems.png", alt: "Understanding cultural systems" },
  "dc-i24-cq-strategy-planning-for-cross-cultural-interact": { src: "/images/covers/title-cards/dc-i24-cq-strategy-planning-for-cross-cultural-interact.png", alt: "Planning for cross-cultural interactions" },
  "dc-i25-cq-action-adapting-behavior": { src: "/images/covers/title-cards/dc-i25-cq-action-adapting-behavior.png", alt: "Adapting communication and behavior" },
  "dc-i27-cultural-humility-vs-cultural-competence": { src: "/images/covers/title-cards/dc-i27-cultural-humility-vs-cultural-competence.png", alt: "Cultural humility vs. cultural competence" },
  "dc-i28-curiosity-as-a-professional-skill": { src: "/images/covers/ipe-38-sustaining-voluntary-learning.webp", alt: "A man smiles thoughtfully while reading on a tablet at his desk." },
  "dc-i29-managing-discomfort-with-difference": { src: "/images/covers/title-cards/dc-i29-managing-discomfort-with-difference.png", alt: "Managing discomfort with difference" },
  "dc-i3-culture-is-learned-shared-and-changing": { src: "/images/covers/title-cards/dc-i3-culture-is-learned-shared-and-changing.png", alt: "Culture is learned, shared, and changing" },
  "dc-i30-culturally-intelligent-leadership": { src: "/images/covers/title-cards/dc-i30-culturally-intelligent-leadership.png", alt: "Culturally intelligent leadership" },
  "dc-i31-foundations-of-intercultural-communication": { src: "/images/covers/title-cards/dc-i31-foundations-of-intercultural-communication.png", alt: "Foundations of intercultural communication" },
  "dc-i32-high-context-and-low-context-communication": { src: "/images/covers/title-cards/dc-i32-high-context-and-low-context-communication.png", alt: "High-context and low-context communication" },
  "dc-i33-direct-and-indirect-communication": { src: "/images/covers/title-cards/dc-i33-direct-and-indirect-communication.png", alt: "Direct and indirect communication" },
  "dc-i34-nonverbal-communication-across-cultures": { src: "/images/covers/title-cards/dc-i34-nonverbal-communication-across-cultures.png", alt: "Nonverbal communication across cultures" },
  "dc-i35-silence-pace-and-turn-taking": { src: "/images/covers/title-cards/dc-i35-silence-pace-and-turn-taking.png", alt: "Silence, pace, and turn-taking" },
  "dc-i36-saying-no-and-disagreeing-across-cultures": { src: "/images/covers/title-cards/dc-i36-saying-no-and-disagreeing-across-cultures.png", alt: "Saying no and disagreeing across cultures" },
  "dc-i37-politeness-formality-and-titles": { src: "/images/covers/title-cards/dc-i37-politeness-formality-and-titles.png", alt: "Politeness, formality, and titles" },
  "dc-i38-storytelling-and-relationship-first-communicatio": { src: "/images/covers/title-cards/dc-i38-storytelling-and-relationship-first-communicatio.png", alt: "Storytelling and relationship-first communication" },
  "dc-i39-intercultural-writing-for-public-audiences": { src: "/images/covers/title-cards/dc-i39-intercultural-writing-for-public-audiences.png", alt: "Intercultural writing for public audiences" },
  "dc-i4-your-own-cultural-identity": { src: "/images/covers/title-cards/dc-i4-your-own-cultural-identity.png", alt: "Your own cultural identity" },
  "dc-i40-repairing-intercultural-misunderstandings": { src: "/images/covers/title-cards/dc-i40-repairing-intercultural-misunderstandings.png", alt: "Repairing intercultural misunderstandings" },
  "dc-i41-using-cultural-frameworks-responsibly": { src: "/images/covers/title-cards/dc-i41-using-cultural-frameworks-responsibly.png", alt: "Using cultural frameworks responsibly" },
  "dc-i42-individualism-and-collectivism": { src: "/images/covers/title-cards/dc-i42-individualism-and-collectivism.png", alt: "Individualism and collectivism" },
  "dc-i43-power-distance-and-hierarchy": { src: "/images/covers/title-cards/dc-i43-power-distance-and-hierarchy.png", alt: "Power distance and hierarchy" },
  "dc-i44-uncertainty-and-risk-across-cultures": { src: "/images/covers/title-cards/dc-i44-uncertainty-and-risk-across-cultures.png", alt: "Uncertainty and risk across cultures" },
  "dc-i45-time-orientation": { src: "/images/covers/title-cards/dc-i45-time-orientation.png", alt: "Time orientation" },
  "dc-i46-task-and-relationship-orientation": { src: "/images/covers/title-cards/dc-i46-task-and-relationship-orientation.png", alt: "Task and relationship orientation" },
  "dc-i47-honor-face-and-dignity": { src: "/images/covers/title-cards/dc-i47-honor-face-and-dignity.png", alt: "Honor, face, and dignity" },
  "dc-i48-limits-and-critiques-of-cultural-frameworks": { src: "/images/covers/title-cards/dc-i48-limits-and-critiques-of-cultural-frameworks.png", alt: "Limits and critiques of cultural frameworks" },
  "dc-i5-workplace-culture-as-a-culture": { src: "/images/covers/title-cards/dc-i5-workplace-culture-as-a-culture.png", alt: "Workplace culture as a culture" },
  "dc-i51-cross-cultural-views-of-disability": { src: "/images/covers/title-cards/dc-i51-cross-cultural-views-of-disability.png", alt: "Cross-cultural views of disability" },
  "dc-i53-deaf-culture-as-a-cultural-and-linguistic-commun": { src: "/images/covers/title-cards/dc-i53-deaf-culture-as-a-cultural-and-linguistic-commun.png", alt: "Deaf culture as a cultural and linguistic community" },
  "dc-i59-culturally-responsive-person-centered-planning-i": { src: "/images/covers/title-cards/dc-i59-culturally-responsive-person-centered-planning-i.png", alt: "Culturally responsive person-centered planning in depth" },
  "dc-i6-professional-cultures-in-human-services": { src: "/images/covers/title-cards/dc-i6-professional-cultures-in-human-services.png", alt: "Professional cultures in human services" },
  "dc-i7-what-intercultural-competence-means": { src: "/images/covers/title-cards/dc-i7-what-intercultural-competence-means.png", alt: "What intercultural competence means" },
  "dc-i71-how-culture-shapes-conflict": { src: "/images/covers/title-cards/dc-i71-how-culture-shapes-conflict.png", alt: "How culture shapes conflict" },
  "dc-i72-intercultural-conflict-styles": { src: "/images/covers/title-cards/dc-i72-intercultural-conflict-styles.png", alt: "Intercultural conflict styles" },
  "dc-i73-direct-and-indirect-approaches-to-conflict": { src: "/images/covers/title-cards/dc-i73-direct-and-indirect-approaches-to-conflict.png", alt: "Direct and indirect approaches to conflict" },
  "dc-i74-emotional-expression-and-restraint": { src: "/images/covers/title-cards/dc-i74-emotional-expression-and-restraint.png", alt: "Emotional expression and restraint" },
  "dc-i75-third-parties-and-mediators-across-cultures": { src: "/images/covers/title-cards/dc-i75-third-parties-and-mediators-across-cultures.png", alt: "Third parties and mediators across cultures" },
  "dc-i76-intercultural-negotiation": { src: "/images/covers/title-cards/dc-i76-intercultural-negotiation.png", alt: "Intercultural negotiation" },
  "dc-i78-apology-and-repair-across-cultures": { src: "/images/covers/title-cards/dc-i78-apology-and-repair-across-cultures.png", alt: "Apology and repair across cultures" },
  "dc-i79-facilitating-intercultural-dialogue": { src: "/images/covers/idi-integration.webp", alt: "Five colleagues discuss ideas around a table as one man speaks." },
  "dc-i8-generalizations-vs-stereotypes": { src: "/images/covers/title-cards/dc-i8-generalizations-vs-stereotypes.png", alt: "Generalizations vs. stereotypes" },
  "dc-i80-mediating-intercultural-conflict-on-teams": { src: "/images/covers/title-cards/dc-i80-mediating-intercultural-conflict-on-teams.png", alt: "Mediating intercultural conflict on teams" },
  "dc-i9-culture-power-and-privilege": { src: "/images/covers/title-cards/dc-i9-culture-power-and-privilege.png", alt: "Culture, influence and whose default becomes the rule" },
  "dc-i91-an-intercultural-lens-for-policy": { src: "/images/covers/title-cards/dc-i91-an-intercultural-lens-for-policy.png", alt: "An intercultural lens for policy" },
  "dc-i92-intercultural-design-of-programs-and-services": { src: "/images/covers/french-speaking-minnesota.webp", alt: "A staff member and a resident point to a map together at a service counter." },
  "dc-i94-cultural-adaptation-of-training-and-resources": { src: "/images/covers/title-cards/dc-i94-cultural-adaptation-of-training-and-resources.png", alt: "Cultural adaptation of training and resources" },
  "dc-i95-intercultural-skills-for-data-and-research": { src: "/images/covers/title-cards/dc-i95-intercultural-skills-for-data-and-research.png", alt: "Intercultural skills for data and research" },
  "dc-i96-intercultural-partnership-with-communities": { src: "/images/covers/sourcing-outreach.jpg", alt: "A woman at an outdoor outreach table hands a flyer to a community member." },
  "dc-i97-intercultural-skills-on-multicultural-teams": { src: "/images/covers/title-cards/dc-i97-intercultural-skills-on-multicultural-teams.png", alt: "Intercultural skills on multicultural teams" },
  "dc-i98-intercultural-coaching-for-supervisors": { src: "/images/covers/title-cards/dc-i98-intercultural-coaching-for-supervisors.png", alt: "Intercultural coaching for supervisors" },
  "dc-i99-building-an-intercultural-learning-culture": { src: "/images/covers/title-cards/dc-i99-building-an-intercultural-learning-culture.png", alt: "Building an intercultural learning culture" },
  "dc-l10-equity-leadership-self-assessment-and-growth-pla": { src: "/images/covers/title-cards/dc-l10-equity-leadership-self-assessment-and-growth-pla.png", alt: "Equity leadership self-assessment and growth plan" },
  "dc-l100-sustaining-equity-work-when-resources-are-tight": { src: "/images/covers/title-cards/dc-l100-sustaining-equity-work-when-resources-are-tight.png", alt: "Sustaining equity work when resources are tight" },
  "dc-l11-the-olmstead-decision-and-minnesota-s-olmstead-p": { src: "/images/covers/title-cards/dc-l11-the-olmstead-decision-and-minnesota-s-olmstead-p.png", alt: "The Olmstead decision and Minnesota's Olmstead Plan for leaders" },
  "dc-l12-leading-toward-the-most-integrated-setting": { src: "/images/covers/title-cards/dc-l12-leading-toward-the-most-integrated-setting.png", alt: "Leading toward the most integrated setting" },
  "dc-l16-informed-choice-as-a-leadership-responsibility": { src: "/images/covers/title-cards/dc-l16-informed-choice-as-a-leadership-responsibility.png", alt: "Informed choice as a leadership responsibility" },
  "dc-l18-positive-supports-and-reducing-restrictive-pract": { src: "/images/covers/title-cards/dc-l18-positive-supports-and-reducing-restrictive-pract.png", alt: "Positive supports and reducing restrictive practices" },
  "dc-l2-from-commitment-to-practice-building-equity-into": { src: "/images/covers/title-cards/dc-l2-from-commitment-to-practice-building-equity-into.png", alt: "From commitment to practice: building equity into team goals" },
  "dc-l21-applying-an-equity-analysis-to-policy-changes": { src: "/images/covers/equity-analysis-toolkit.jpg", alt: "A man in a suit highlights passages in a policy document at his desk." },
  "dc-l23-equity-in-rate-setting-and-budget-decisions": { src: "/images/covers/title-cards/dc-l23-equity-in-rate-setting-and-budget-decisions.png", alt: "Equity in rate setting and budget decisions" },
  "dc-l24-unintended-consequences-anticipating-harm-in-pol": { src: "/images/covers/title-cards/dc-l24-unintended-consequences-anticipating-harm-in-pol.png", alt: "Unintended consequences: anticipating harm in policy rollouts" },
  "dc-l25-equity-in-legislative-proposals-and-fiscal-notes": { src: "/images/covers/title-cards/dc-l25-equity-in-legislative-proposals-and-fiscal-notes.png", alt: "Equity in legislative proposals and fiscal notes" },
  "dc-l26-equity-in-grants-and-contracting": { src: "/images/covers/title-cards/dc-l26-equity-in-grants-and-contracting.png", alt: "Equity in grants and contracting" },
  "dc-l28-equity-in-provider-networks-and-workforce-shorta": { src: "/images/covers/title-cards/dc-l28-equity-in-provider-networks-and-workforce-shorta.png", alt: "Equity in provider networks and workforce shortages" },
  "dc-l29-equity-in-transitions-and-implementation-timelin": { src: "/images/covers/title-cards/dc-l29-equity-in-transitions-and-implementation-timelin.png", alt: "Equity in transitions and implementation timelines" },
  "dc-l3-executive-order-23-12-in-plain-language": { src: "/images/covers/title-cards/dc-l3-executive-order-23-12-in-plain-language.png", alt: "Executive Order 23-12 in plain language" },
  "dc-l30-writing-equity-impact-statements-leaders-can-sta": { src: "/images/covers/title-cards/dc-l30-writing-equity-impact-statements-leaders-can-sta.png", alt: "Writing equity impact statements leaders can stand behind" },
  "dc-l32-reading-disparity-data-as-a-leader": { src: "/images/covers/title-cards/dc-l32-reading-disparity-data-as-a-leader.png", alt: "Reading disparity data as a leader" },
  "dc-l33-asking-better-questions-of-your-data": { src: "/images/covers/title-cards/dc-l33-asking-better-questions-of-your-data.png", alt: "Asking better questions of your data" },
  "dc-l34-disaggregated-data-why-averages-hide-inequity": { src: "/images/covers/title-cards/dc-l34-disaggregated-data-why-averages-hide-inequity.png", alt: "Disaggregated data: why averages hide inequity" },
  "dc-l35-data-equity-and-responsible-use-of-demographic-d": { src: "/images/covers/title-cards/dc-l35-data-equity-and-responsible-use-of-demographic-d.png", alt: "Data equity and responsible use of demographic data" },
  "dc-l37-setting-equity-measures-and-targets": { src: "/images/covers/title-cards/dc-l37-setting-equity-measures-and-targets.png", alt: "Setting equity measures and targets" },
  "dc-l38-equity-in-program-evaluation": { src: "/images/covers/title-cards/dc-l38-equity-in-program-evaluation.png", alt: "Equity in program evaluation" },
  "dc-l39-communicating-disparity-findings-with-care": { src: "/images/covers/title-cards/dc-l39-communicating-disparity-findings-with-care.png", alt: "Communicating disparity findings with care" },
  "dc-l4-leading-deia-as-systems-change-not-a-one-time-ev": { src: "/images/covers/title-cards/dc-l4-leading-deia-as-systems-change-not-a-one-time-ev.png", alt: "Leading People, Access and Culture as systems change, not a one-time event" },
  "dc-l40-equity-dashboards-from-display-to-decisions": { src: "/images/covers/title-cards/dc-l40-equity-dashboards-from-display-to-decisions.png", alt: "Equity dashboards: from display to decisions" },
  "dc-l44-centering-people-with-disabilities-in-decision-m": { src: "/images/covers/title-cards/dc-l44-centering-people-with-disabilities-in-decision-m.png", alt: "Centering people with disabilities in decision-making" },
  "dc-l5-equity-informed-decision-making-under-time-press": { src: "/images/covers/title-cards/dc-l5-equity-informed-decision-making-under-time-press.png", alt: "Equity-informed decision-making under time pressure" },
  "dc-l51-affirmative-action-in-state-employment": { src: "/images/covers/title-cards/dc-l51-affirmative-action-in-state-employment.png", alt: "Affirmative action in state employment" },
  "dc-l53-reducing-bias-in-hiring-and-selection": { src: "/images/covers/title-cards/dc-l53-reducing-bias-in-hiring-and-selection.png", alt: "Reducing bias in hiring and selection" },
  "dc-l54-inclusive-interview-panels-and-structured-interv": { src: "/images/covers/title-cards/dc-l54-inclusive-interview-panels-and-structured-interv.png", alt: "Inclusive interview panels and structured interviews" },
  "dc-l55-inclusive-onboarding-for-new-employees": { src: "/images/covers/title-cards/dc-l55-inclusive-onboarding-for-new-employees.png", alt: "Inclusive onboarding for new employees" },
  "dc-l57-equitable-access-to-stretch-assignments-and-prom": { src: "/images/covers/title-cards/dc-l57-equitable-access-to-stretch-assignments-and-prom.png", alt: "Equitable access to stretch assignments and promotion" },
  "dc-l58-fair-and-bias-aware-performance-reviews": { src: "/images/covers/title-cards/dc-l58-fair-and-bias-aware-performance-reviews.png", alt: "Fair and bias-aware performance reviews" },
  "dc-l59-mentoring-and-sponsorship-across-difference": { src: "/images/courses/equity-vs-equality/l4-b.webp", alt: "An older woman and a younger man review a document together at a table." },
  "dc-l6-accountability-without-blame-tracking-equity-com": { src: "/images/covers/title-cards/dc-l6-accountability-without-blame-tracking-equity-com.png", alt: "Accountability without blame: tracking equity commitments" },
  "dc-l60-employee-resource-groups-and-leaders-role": { src: "/images/covers/title-cards/dc-l60-employee-resource-groups-and-leaders-role.png", alt: "Employee resource groups and leaders' role" },
  "dc-l68-supporting-employees-with-non-apparent-disabilit": { src: "/images/covers/di-conflict-neurodiversity.webp", alt: "A man and a woman talk in armchairs in a quiet, comfortable room." },
  "dc-l7-modeling-inclusive-leadership-behavior": { src: "/images/covers/title-cards/dc-l7-modeling-inclusive-leadership-behavior.png", alt: "Modeling inclusive leadership behavior" },
  "dc-l71-leaders-duties-under-the-respectful-workplace-po": { src: "/images/covers/title-cards/dc-l71-leaders-duties-under-the-respectful-workplace-po.png", alt: "Leaders' duties under the Respectful Workplace Policy" },
  "dc-l72-responding-to-discrimination-and-harassment-repo": { src: "/images/covers/title-cards/dc-l72-responding-to-discrimination-and-harassment-repo.png", alt: "Responding to discrimination and harassment reports" },
  "dc-l73-preventing-retaliation": { src: "/images/covers/title-cards/dc-l73-preventing-retaliation.png", alt: "Preventing retaliation" },
  "dc-l74-building-psychological-safety-on-teams": { src: "/images/covers/title-cards/dc-l74-building-psychological-safety-on-teams.png", alt: "Building psychological safety on teams" },
  "dc-l75-leading-through-conflict-across-difference": { src: "/images/covers/title-cards/dc-l75-leading-through-conflict-across-difference.png", alt: "Leading through conflict across difference" },
  "dc-l76-responding-when-someone-says-that-was-harmful": { src: "/images/covers/title-cards/dc-l76-responding-when-someone-says-that-was-harmful.png", alt: "Responding when someone says \"that was harmful\"" },
  "dc-l77-addressing-microaggressions-as-a-leader": { src: "/images/covers/title-cards/dc-l77-addressing-microaggressions-as-a-leader.png", alt: "Addressing microaggressions as a leader" },
  "dc-l78-restorative-approaches-to-workplace-harm": { src: "/images/covers/title-cards/dc-l78-restorative-approaches-to-workplace-harm.png", alt: "Restorative approaches to workplace harm" },
  "dc-l79-facilitating-difficult-conversations-about-race": { src: "/images/covers/title-cards/dc-l79-facilitating-difficult-conversations-about-race.png", alt: "Facilitating difficult conversations about race and equity" },
  "dc-l8-using-your-influence-equity-at-the-management-ta": { src: "/images/covers/stock-people-06.jpg", alt: "A senior leader speaks at a meeting table as colleagues listen." },
  "dc-l80-understanding-and-responding-to-resistance-to-eq": { src: "/images/covers/title-cards/dc-l80-understanding-and-responding-to-resistance-to-eq.png", alt: "Understanding and responding to resistance to equity work" },
  "dc-l81-intercultural-development-for-leaders": { src: "/images/covers/title-cards/dc-l81-intercultural-development-for-leaders.png", alt: "Intercultural development for leaders" },
  "dc-l82-cultural-intelligence-cq-for-leaders": { src: "/images/covers/title-cards/dc-l82-cultural-intelligence-cq-for-leaders.png", alt: "Cultural intelligence for leaders" },
  "dc-l84-linguistic-equity-and-communication-bias": { src: "/images/covers/title-cards/dc-l84-linguistic-equity-and-communication-bias.png", alt: "Linguistic equity and communication bias" },
  "dc-l9-leading-with-values-when-guidance-shifts": { src: "/images/covers/title-cards/dc-l9-leading-with-values-when-guidance-shifts.png", alt: "Leading with values when guidance shifts" },
  "dc-l91-leading-equity-through-organizational-change": { src: "/images/covers/title-cards/dc-l91-leading-equity-through-organizational-change.png", alt: "Leading equity through organizational change" },
  "dc-l92-preventing-burnout-and-moral-distress": { src: "/images/covers/title-cards/dc-l92-preventing-burnout-and-moral-distress.png", alt: "Preventing burnout and moral distress" },
  "dc-l93-trauma-informed-leadership": { src: "/images/covers/title-cards/dc-l93-trauma-informed-leadership.png", alt: "Trauma-informed leadership" },
  "dc-l95-plain-language-as-an-equity-practice": { src: "/images/covers/title-cards/dc-l95-plain-language-as-an-equity-practice.png", alt: "Plain language as an equity practice" },
  "dc-l96-language-access-as-a-leadership-responsibility": { src: "/images/covers/title-cards/dc-l96-language-access-as-a-leadership-responsibility.png", alt: "Language access as a leadership responsibility" },
  "dc-l98-coaching-staff-on-equity-skills": { src: "/images/covers/title-cards/dc-l98-coaching-staff-on-equity-skills.png", alt: "Coaching staff on equity skills" },
  "dc-l99-sharing-equity-stories-and-progress": { src: "/images/covers/title-cards/dc-l99-sharing-equity-stories-and-progress.png", alt: "Sharing equity stories and progress" },
  "dc-s10-where-to-get-help-with-equity-questions": { src: "/images/covers/title-cards/dc-s10-where-to-get-help-with-equity-questions.png", alt: "Where to get help with equity questions" },
  "dc-s100-caring-for-yourself-while-doing-equity-work": { src: "/images/covers/title-cards/dc-s100-caring-for-yourself-while-doing-equity-work.png", alt: "Caring for yourself while doing equity work" },
  "dc-s11-disability-history-in-minnesota-and-the-u-s": { src: "/images/covers/title-cards/dc-s11-disability-history-in-minnesota-and-the-u-s.png", alt: "Disability history in Minnesota and the U.S." },
  "dc-s21-person-centered-practices-in-minnesota": { src: "/images/courses/equity-vs-equality/l4-a.webp", alt: "A young man with Down syndrome and three colleagues arrange sticky notes on a table during a planning session." },
  "dc-s25-employment-first-for-staff": { src: "/images/covers/title-cards/dc-s25-employment-first-for-staff.png", alt: "Employment First for staff" },
  "dc-s27-dignity-of-risk": { src: "/images/covers/title-cards/dc-s27-dignity-of-risk.png", alt: "Dignity of risk" },
  "dc-s28-supported-decision-making-basics": { src: "/images/covers/title-cards/dc-s28-supported-decision-making-basics.png", alt: "Supported decision-making basics" },
  "dc-s3-equity-vs-equality": { src: "/images/covers/title-cards/dc-s3-equity-vs-equality.png", alt: "Equity vs. equality" },
  "dc-s31-cultural-humility-in-public-service": { src: "/images/covers/title-cards/dc-s31-cultural-humility-in-public-service.png", alt: "Cultural humility in public service" },
  "dc-s51-language-access-rights-and-duties": { src: "/images/covers/title-cards/dc-s51-language-access-rights-and-duties.png", alt: "Language access rights and duties" },
  "dc-s54-writing-for-translation": { src: "/images/covers/title-cards/dc-s54-writing-for-translation.png", alt: "Writing for translation" },
  "dc-s55-plain-language-basics": { src: "/images/courses/equity-vs-equality/l1-b.webp", alt: "An older woman reads on her smartphone at a kitchen table beside an envelope." },
  "dc-s56-plain-language-for-policy-and-bulletins": { src: "/images/covers/title-cards/dc-s56-plain-language-for-policy-and-bulletins.png", alt: "Plain language for policy and bulletins" },
  "dc-s58-explaining-acronyms-and-program-terms": { src: "/images/covers/bosnian-minnesota.webp", alt: "A staff member explains a folder of information to a man at a service counter." },
  "dc-s60-linguistic-bias-at-work": { src: "/images/covers/title-cards/dc-s60-linguistic-bias-at-work.png", alt: "Linguistic bias at work" },
  "dc-s71-understanding-implicit-bias": { src: "/images/covers/title-cards/dc-s71-understanding-implicit-bias.png", alt: "Checking assumptions before they become decisions" },
  "dc-s72-bias-in-everyday-decisions": { src: "/images/covers/title-cards/dc-s72-bias-in-everyday-decisions.png", alt: "Bias in everyday decisions" },
  "dc-s75-when-you-ve-caused-harm-apologizing-well": { src: "/images/covers/title-cards/dc-s75-when-you-ve-caused-harm-apologizing-well.png", alt: "When you've caused harm: apologizing well" },
  "dc-s76-inclusive-meetings": { src: "/images/covers/title-cards/dc-s76-inclusive-meetings.png", alt: "Inclusive meetings" },
  "dc-s77-inclusive-language-at-work": { src: "/images/covers/title-cards/dc-s77-inclusive-language-at-work.png", alt: "Inclusive language at work" },
  "dc-s79-religious-and-cultural-inclusion-at-work": { src: "/images/courses/equity-vs-equality/l6-a.webp", alt: "A woman wearing a hijab takes notes at her desk beside a laptop." },
  "dc-s80-belonging-on-hybrid-teams": { src: "/images/covers/title-cards/dc-s80-belonging-on-hybrid-teams.png", alt: "Belonging on hybrid teams" },
  "dc-s81-the-respectful-workplace-policy-for-staff": { src: "/images/covers/title-cards/dc-s81-the-respectful-workplace-policy-for-staff.png", alt: "The Respectful Workplace Policy for staff" },
  "dc-s82-discrimination-harassment-and-retaliation-know-y": { src: "/images/covers/title-cards/dc-s82-discrimination-harassment-and-retaliation-know-y.png", alt: "Discrimination, harassment, and retaliation: know your rights" },
  "dc-s83-requesting-a-reasonable-accommodation": { src: "/images/covers/stay-exit-interviews.jpg", alt: "Two women meet one-on-one at a round table as one takes notes." },
  "dc-s85-navigating-conflict-across-difference": { src: "/images/covers/title-cards/dc-s85-navigating-conflict-across-difference.png", alt: "Navigating conflict across difference" },
  "dc-s86-giving-and-receiving-feedback-across-cultures": { src: "/images/covers/title-cards/dc-s86-giving-and-receiving-feedback-across-cultures.png", alt: "Giving and receiving feedback across cultures" },
  "dc-s87-intercultural-development-for-staff": { src: "/images/covers/title-cards/dc-s87-intercultural-development-for-staff.png", alt: "Intercultural development for staff" },
  "dc-s88-cultural-intelligence-cq-in-daily-work": { src: "/images/covers/title-cards/dc-s88-cultural-intelligence-cq-in-daily-work.png", alt: "Cultural intelligence in daily work" },
  "dc-s91-using-an-equity-lens-in-your-work": { src: "/images/covers/title-cards/dc-s91-using-an-equity-lens-in-your-work.png", alt: "Using an equity lens in your work" },
  "dc-s92-equity-in-policy-writing-and-guidance": { src: "/images/covers/stock-people-13.jpg", alt: "Two people point to passages in a printed document." },
  "dc-s93-equity-in-data-analysis": { src: "/images/covers/title-cards/dc-s93-equity-in-data-analysis.png", alt: "Equity in data analysis" },
  "dc-s94-understanding-disparities-in-hcbs-access": { src: "/images/covers/dsd-minnesota-service-system.jpg", alt: "Several people wait in chairs in a public service lobby while a receptionist works at the desk." },
  "dc-s96-equity-in-provider-and-lead-agency-communication": { src: "/images/covers/title-cards/dc-s96-equity-in-provider-and-lead-agency-communication.png", alt: "Equity in provider and lead agency communication" },
  "dc-s97-equity-in-training-design": { src: "/images/covers/stock-people-08.jpg", alt: "Attendees at a long conference table watch a presenter at the front of the room." },
  "dc-s98-trauma-informed-practice-for-staff": { src: "/images/covers/di-de-escalation.webp", alt: "A staff member listens calmly to a man in a quiet room with tissues and water on the table." },
  "dc-t1-what-makes-a-dsd-team-inclusive": { src: "/images/covers/title-cards/dc-t1-what-makes-a-dsd-team-inclusive.png", alt: "What makes a DSD team inclusive" },
  "dc-t100-keeping-culture-strong-through-turnover-and-chan": { src: "/images/covers/title-cards/dc-t100-keeping-culture-strong-through-turnover-and-chan.png", alt: "Keeping culture strong through turnover and change" },
  "dc-t11-building-trust-on-a-team": { src: "/images/covers/title-cards/dc-t11-building-trust-on-a-team.png", alt: "Building trust on a team" },
  "dc-t13-creating-psychological-safety-as-a-leader": { src: "/images/covers/title-cards/dc-t13-creating-psychological-safety-as-a-leader.png", alt: "Creating psychological safety as a leader" },
  "dc-t14-welcoming-new-team-members": { src: "/images/covers/intercultural-competence-no-score.jpg", alt: "Four colleagues chat and laugh over coffee in an office hallway." },
  "dc-t15-including-quieter-voices": { src: "/images/covers/title-cards/dc-t15-including-quieter-voices.png", alt: "Including quieter voices" },
  "dc-t19-rebuilding-trust-after-a-setback": { src: "/images/covers/title-cards/dc-t19-rebuilding-trust-after-a-setback.png", alt: "Rebuilding trust after a setback" },
  "dc-t2-culture-is-what-we-do-every-day": { src: "/images/covers/title-cards/dc-t2-culture-is-what-we-do-every-day.png", alt: "Culture is what we do every day" },
  "dc-t20-trust-during-uncertainty-and-change": { src: "/images/covers/title-cards/dc-t20-trust-during-uncertainty-and-change.png", alt: "Trust during uncertainty and change" },
  "dc-t21-how-teams-form-and-grow": { src: "/images/covers/title-cards/dc-t21-how-teams-form-and-grow.png", alt: "How teams form and grow" },
  "dc-t22-launching-a-new-team-or-workgroup": { src: "/images/covers/stock-people-12.jpg", alt: "Four colleagues stack their hands together in a team huddle." },
  "dc-t23-writing-a-team-agreement": { src: "/images/covers/title-cards/dc-t23-writing-a-team-agreement.png", alt: "Writing a team agreement" },
  "dc-t24-clarifying-roles-and-responsibilities": { src: "/images/covers/title-cards/dc-t24-clarifying-roles-and-responsibilities.png", alt: "Clarifying roles and responsibilities" },
  "dc-t25-fair-distribution-of-work": { src: "/images/covers/disability-and-language.jpg", alt: "Two colleagues sit across a desk with two stacks of paperwork between them." },
  "dc-t26-recognizing-hidden-and-invisible-work": { src: "/images/covers/title-cards/dc-t26-recognizing-hidden-and-invisible-work.png", alt: "Recognizing hidden and invisible work" },
  "dc-t27-strengths-based-teams": { src: "/images/covers/title-cards/dc-t27-strengths-based-teams.png", alt: "Strengths-based teams" },
  "dc-t28-inclusive-goal-setting": { src: "/images/covers/title-cards/dc-t28-inclusive-goal-setting.png", alt: "Inclusive goal setting" },
  "dc-t29-team-charters-for-cross-unit-projects": { src: "/images/covers/title-cards/dc-t29-team-charters-for-cross-unit-projects.png", alt: "Team charters for cross-unit projects" },
  "dc-t3-belonging-at-work-what-it-is-and-why-it-matters": { src: "/images/courses/equity-vs-equality/l6-b.webp", alt: "Five colleagues walk and talk together down a bright hallway, one using a power wheelchair." },
  "dc-t30-closing-out-a-project-well": { src: "/images/covers/title-cards/dc-t30-closing-out-a-project-well.png", alt: "Closing out a project well" },
  "dc-t31-communication-styles-at-work": { src: "/images/courses/equity-vs-equality/l3-b.webp", alt: "Three colleagues talk at a round table, two of them gesturing with their hands." },
  "dc-t32-listening-to-understand": { src: "/images/covers/brain-injury.jpg", alt: "A woman and an older man listen to each other over coffee at a wooden table." },
  "dc-t33-cultural-differences-in-team-communication": { src: "/images/covers/title-cards/dc-t33-cultural-differences-in-team-communication.png", alt: "Cultural differences in team communication" },
  "dc-t34-clear-and-kind-written-communication": { src: "/images/covers/title-cards/dc-t34-clear-and-kind-written-communication.png", alt: "Clear and kind written communication" },
  "dc-t35-tone-in-digital-messages": { src: "/images/covers/viewpoint-wellbeing-surveys.jpg", alt: "A man types on a laptop at his cubicle desk." },
  "dc-t38-checking-assumptions-before-you-react": { src: "/images/covers/title-cards/dc-t38-checking-assumptions-before-you-react.png", alt: "Checking assumptions before you react" },
  "dc-t39-sharing-difficult-news-with-a-team": { src: "/images/covers/title-cards/dc-t39-sharing-difficult-news-with-a-team.png", alt: "Sharing difficult news with a team" },
  "dc-t4-respectful-workplace-policy-in-team-life": { src: "/images/covers/title-cards/dc-t4-respectful-workplace-policy-in-team-life.png", alt: "Respectful Workplace Policy in team life" },
  "dc-t40-asking-for-and-offering-help": { src: "/images/courses/equity-analysis-toolkit/cover.webp", alt: "Three women gather around a laptop as one leans in to help." },
  "dc-t41-planning-inclusive-meetings": { src: "/images/covers/title-cards/dc-t41-planning-inclusive-meetings.png", alt: "Planning inclusive meetings" },
  "dc-t42-facilitating-meetings-where-everyone-contributes": { src: "/images/covers/title-cards/dc-t42-facilitating-meetings-where-everyone-contributes.png", alt: "Facilitating meetings where everyone contributes" },
  "dc-t43-accessible-meetings-for-all-abilities": { src: "/images/covers/title-cards/dc-t43-accessible-meetings-for-all-abilities.png", alt: "Accessible meetings for all abilities" },
  "dc-t44-rotating-meeting-roles": { src: "/images/covers/title-cards/dc-t44-rotating-meeting-roles.png", alt: "Rotating meeting roles" },
  "dc-t45-making-decisions-together": { src: "/images/covers/cq-eritrean-minnesota.webp", alt: "Four colleagues sort colored cards together on a table." },
  "dc-t46-being-clear-about-how-a-decision-will-be-made": { src: "/images/covers/title-cards/dc-t46-being-clear-about-how-a-decision-will-be-made.png", alt: "Being clear about how a decision will be made" },
  "dc-t47-disagreeing-well-in-meetings": { src: "/images/covers/title-cards/dc-t47-disagreeing-well-in-meetings.png", alt: "Disagreeing well in meetings" },
  "dc-t48-avoiding-groupthink": { src: "/images/covers/title-cards/dc-t48-avoiding-groupthink.png", alt: "Avoiding groupthink" },
  "dc-t49-following-up-so-meetings-lead-to-action": { src: "/images/covers/title-cards/dc-t49-following-up-so-meetings-lead-to-action.png", alt: "Following up so meetings lead to action" },
  "dc-t5-naming-your-team-s-unwritten-rules": { src: "/images/covers/title-cards/dc-t5-naming-your-team-s-unwritten-rules.png", alt: "Naming your team's unwritten rules" },
  "dc-t50-fewer-better-meetings": { src: "/images/covers/title-cards/dc-t50-fewer-better-meetings.png", alt: "Fewer, better meetings" },
  "dc-t51-working-well-on-a-hybrid-team": { src: "/images/covers/title-cards/dc-t51-working-well-on-a-hybrid-team.png", alt: "Working well on a hybrid team" },
  "dc-t52-telework-at-the-state-of-minnesota": { src: "/images/covers/title-cards/dc-t52-telework-at-the-state-of-minnesota.png", alt: "Telework at the State of Minnesota" },
  "dc-t53-leading-hybrid-teams-fairly": { src: "/images/covers/title-cards/dc-t53-leading-hybrid-teams-fairly.png", alt: "Leading hybrid teams fairly" },
  "dc-t54-hybrid-meeting-practices": { src: "/images/covers/title-cards/dc-t54-hybrid-meeting-practices.png", alt: "Hybrid meeting practices" },
  "dc-t55-building-connection-on-a-hybrid-team": { src: "/images/covers/title-cards/dc-t55-building-connection-on-a-hybrid-team.png", alt: "Building connection on a hybrid team" },
  "dc-t56-team-norms-for-chat-email-and-response-times": { src: "/images/covers/title-cards/dc-t56-team-norms-for-chat-email-and-response-times.png", alt: "Team norms for chat, email, and response times" },
  "dc-t57-onboarding-new-employees-on-hybrid-teams": { src: "/images/covers/title-cards/dc-t57-onboarding-new-employees-on-hybrid-teams.png", alt: "Onboarding new employees on hybrid teams" },
  "dc-t58-visibility-and-fairness-in-hybrid-work": { src: "/images/covers/title-cards/dc-t58-visibility-and-fairness-in-hybrid-work.png", alt: "Visibility and fairness in hybrid work" },
  "dc-t59-accessibility-in-microsoft-teams": { src: "/images/covers/title-cards/dc-t59-accessibility-in-microsoft-teams.png", alt: "Accessibility in Microsoft Teams" },
  "dc-t6-team-values-that-guide-real-decisions": { src: "/images/covers/title-cards/dc-t6-team-values-that-guide-real-decisions.png", alt: "Team values that guide real decisions" },
  "dc-t60-respecting-boundaries-and-time": { src: "/images/covers/title-cards/dc-t60-respecting-boundaries-and-time.png", alt: "Respecting boundaries and time" },
  "dc-t61-healthy-conflict-on-teams": { src: "/images/covers/title-cards/dc-t61-healthy-conflict-on-teams.png", alt: "Healthy conflict on teams" },
  "dc-t62-early-conversations-before-conflict-grows": { src: "/images/covers/title-cards/dc-t62-early-conversations-before-conflict-grows.png", alt: "Early conversations before conflict grows" },
  "dc-t63-peer-to-peer-feedback": { src: "/images/covers/russian-speaking-minnesota.webp", alt: "A woman explains a document to a colleague at his desk." },
  "dc-t64-feedback-across-power-differences": { src: "/images/covers/humility-vs-checklist.jpg", alt: "A woman and a man have a serious face-to-face conversation at a desk." },
  "dc-t65-separating-intent-and-impact": { src: "/images/covers/title-cards/dc-t65-separating-intent-and-impact.png", alt: "Separating intent and impact" },
  "dc-t66-supporting-a-team-after-a-harmful-incident": { src: "/images/covers/title-cards/dc-t66-supporting-a-team-after-a-harmful-incident.png", alt: "Supporting a team after a harmful incident" },
  "dc-t67-team-repair-conversations": { src: "/images/covers/title-cards/dc-t67-team-repair-conversations.png", alt: "Team repair conversations" },
  "dc-t68-when-to-seek-outside-help": { src: "/images/covers/title-cards/dc-t68-when-to-seek-outside-help.png", alt: "When to seek outside help" },
  "dc-t69-conflict-between-teams-and-units": { src: "/images/covers/title-cards/dc-t69-conflict-between-teams-and-units.png", alt: "Conflict between teams and units" },
  "dc-t7-everyone-shapes-culture-not-just-leaders": { src: "/images/covers/title-cards/dc-t7-everyone-shapes-culture-not-just-leaders.png", alt: "Everyone shapes culture, not just leaders" },
  "dc-t70-gossip-cliques-and-exclusion": { src: "/images/covers/title-cards/dc-t70-gossip-cliques-and-exclusion.png", alt: "Gossip, cliques, and exclusion" },
  "dc-t73-breaking-down-silos": { src: "/images/covers/dsd-service-coordination.jpg", alt: "Four colleagues holding folders talk in a glass-walled office corridor." },
  "dc-t74-shared-ownership-of-cross-unit-work": { src: "/images/covers/title-cards/dc-t74-shared-ownership-of-cross-unit-work.png", alt: "Shared ownership of cross-unit work" },
  "dc-t76-cross-unit-communication-habits": { src: "/images/covers/title-cards/dc-t76-cross-unit-communication-habits.png", alt: "Cross-unit communication habits" },
  "dc-t77-coordinating-policy-changes-across-units": { src: "/images/covers/title-cards/dc-t77-coordinating-policy-changes-across-units.png", alt: "Coordinating policy changes across units" },
  "dc-t78-communities-of-practice-at-dsd": { src: "/images/covers/colombian-minnesota.webp", alt: "Four people share ideas around a library table with laptops and notes." },
  "dc-t79-working-with-shared-services": { src: "/images/covers/title-cards/dc-t79-working-with-shared-services.png", alt: "Working with shared services" },
  "dc-t8-leaders-as-culture-carriers": { src: "/images/covers/title-cards/dc-t8-leaders-as-culture-carriers.png", alt: "Leaders as culture carriers" },
  "dc-t80-resolving-cross-unit-priority-conflicts": { src: "/images/covers/title-cards/dc-t80-resolving-cross-unit-priority-conflicts.png", alt: "Resolving cross-unit priority conflicts" },
  "dc-t81-interagency-collaboration-basics": { src: "/images/covers/dsd-early-adversity-resilience.jpg", alt: "Three professionals greet each other with a handshake outside a building." },
  "dc-t83-partnering-with-counties-and-lead-agencies": { src: "/images/covers/title-cards/dc-t83-partnering-with-counties-and-lead-agencies.png", alt: "Partnering with counties and lead agencies" },
  "dc-t85-working-with-providers-as-partners": { src: "/images/covers/title-cards/dc-t85-working-with-providers-as-partners.png", alt: "Working with providers as partners" },
  "dc-t88-managing-power-differences-in-partnerships": { src: "/images/covers/title-cards/dc-t88-managing-power-differences-in-partnerships.png", alt: "Managing power differences in partnerships" },
  "dc-t89-joint-workgroups-and-task-forces": { src: "/images/covers/title-cards/dc-t89-joint-workgroups-and-task-forces.png", alt: "Joint workgroups and task forces" },
  "dc-t9-assessing-your-team-s-culture": { src: "/images/covers/title-cards/dc-t9-assessing-your-team-s-culture.png", alt: "Assessing your team's culture" },
  "dc-t90-keeping-partners-informed-and-closing-the-loop": { src: "/images/covers/title-cards/dc-t90-keeping-partners-informed-and-closing-the-loop.png", alt: "Keeping partners informed and closing the loop" },
  "dc-t91-recognition-that-is-fair-and-meaningful": { src: "/images/covers/title-cards/dc-t91-recognition-that-is-fair-and-meaningful.png", alt: "Recognition that is fair and meaningful" },
  "dc-t93-employee-resource-groups-at-the-state-of-minneso": { src: "/images/covers/title-cards/dc-t93-employee-resource-groups-at-the-state-of-minneso.png", alt: "Employee resource groups at the State of Minnesota" },
  "dc-t94-mentoring-and-peer-learning": { src: "/images/covers/title-cards/dc-t94-mentoring-and-peer-learning.png", alt: "Mentoring and peer learning" },
  "dc-t95-career-growth-conversations": { src: "/images/covers/cq-sudanese-south-sudanese-minnesota.webp", alt: "A woman takes notes as a young man talks with her across a desk." },
  "dc-t96-team-wellbeing-and-sustainable-workloads": { src: "/images/covers/title-cards/dc-t96-team-wellbeing-and-sustainable-workloads.png", alt: "Team wellbeing and sustainable workloads" },
  "dc-t97-supporting-each-other-through-hard-work": { src: "/images/covers/title-cards/dc-t97-supporting-each-other-through-hard-work.png", alt: "Supporting each other through hard work" },
  "dc-t98-using-engagement-survey-results-with-your-team": { src: "/images/covers/title-cards/dc-t98-using-engagement-survey-results-with-your-team.png", alt: "Using engagement survey results with your team" },
  "dc-t99-measuring-team-culture-over-time": { src: "/images/covers/title-cards/dc-t99-measuring-team-culture-over-time.png", alt: "Measuring team culture over time" },
  "di-inclusive-policy-procurement-technology": { src: "/images/courses/equity-vs-equality/l2-b.webp", alt: "A man wearing headphones and dark glasses reads a braille display connected to a laptop." },
  "di-leadership-case-for-inclusion": { src: "/images/covers/title-cards/di-leadership-case-for-inclusion.png", alt: "The Leadership Case for Disability Inclusion" },
  "di-measuring-culture-and-sustained-progress": { src: "/images/covers/title-cards/di-measuring-culture-and-sustained-progress.png", alt: "Measuring Culture and Sustained Progress" },
  "di-models-and-perspectives": { src: "/images/covers/title-cards/di-models-and-perspectives.png", alt: "Disability Models and Perspectives" },
  "dsd-positive-supports": { src: "/images/covers/title-cards/dsd-positive-supports.png", alt: "Positive Supports and Reducing Restrictive Practices" },
  "ei-conversations-and-leadership": { src: "/images/covers/title-cards/ei-conversations-and-leadership.png", alt: "Emotional Intelligence in Conversations, Teams, and Leadership" },
  "ei-understanding-emotions": { src: "/images/covers/title-cards/ei-understanding-emotions.png", alt: "Emotional Intelligence: Understanding Emotions and Choosing a Response" },
  "family-and-natural-support-systems": { src: "/images/covers/family-natural-supports.jpg", alt: "Three adults talk warmly over coffee at a kitchen table." },
  "gc-accessibility-barrier-remediation": { src: "/images/covers/title-cards/gc-accessibility-barrier-remediation.png", alt: "When an Accessibility Barrier Is Reported: Triage, Remediation and Equally Effective Access" },
  "gc-accessibility-program-governance": { src: "/images/covers/vietnamese-minnesota.webp", alt: "A staff member with a tablet checks accessibility signs beside an elevator." },
  "gc-accountability-public-service": { src: "/images/covers/title-cards/gc-accountability-public-service.png", alt: "Personal Accountability in Public Service" },
  "gc-advising-decision-makers": { src: "/images/covers/title-cards/gc-advising-decision-makers.png", alt: "Advising the Person Who Decides" },
  "gc-civil-rights-federally-funded-programs": { src: "/images/covers/title-cards/gc-civil-rights-federally-funded-programs.png", alt: "Civil Rights in Federally Funded Programs: Title VI, Section 504 and Section 1557" },
  "gc-classification-pay-equity": { src: "/images/covers/title-cards/gc-classification-pay-equity.png", alt: "Classification, Pay and Unrecognized Work" },
  "gc-coaching-conversations": { src: "/images/covers/title-cards/gc-coaching-conversations.png", alt: "Coaching Conversations That Help People Grow" },
  "gc-delegation-and-development": { src: "/images/covers/title-cards/gc-delegation-and-development.png", alt: "Delegating Well and Growing Your Team" },
  "gc-disability-employment-goals": { src: "/images/covers/title-cards/gc-disability-employment-goals.png", alt: "Employing and Keeping People With Disabilities in State Service" },
  "gc-faith-in-minnesota": { src: "/images/covers/title-cards/gc-faith-in-minnesota.png", alt: "Faith and Religious Life in Minnesota" },
  "gc-guardianship-supported-decisions": { src: "/images/covers/title-cards/gc-guardianship-supported-decisions.png", alt: "Guardianship, Supported Decision-Making and Less Restrictive Alternatives" },
  "gc-integration-mandate-practice": { src: "/images/covers/title-cards/gc-integration-mandate-practice.png", alt: "The Integration Mandate in Practice: Olmstead and the HCBS Settings Rule" },
  "gc-knowledge-and-continuity": { src: "/images/courses/equity-vs-equality/l1-a.webp", alt: "A woman holding a paper and an older man holding a tablet review work together at a desk." },
  "gc-leading-culture-at-scale": { src: "/images/covers/title-cards/gc-leading-culture-at-scale.png", alt: "Leading Culture Across a Division" },
  "gc-leading-with-purpose": { src: "/images/covers/title-cards/gc-leading-with-purpose.png", alt: "Leading With Purpose and Values" },
  "gc-leading-without-authority": { src: "/images/covers/title-cards/gc-leading-without-authority.png", alt: "Leading Without Formal Authority" },
  "gc-role-design-qualifications": { src: "/images/covers/title-cards/gc-role-design-qualifications.png", alt: "Role Design and Minimum Qualifications That Measure the Job" },
  "gc-setting-direction": { src: "/images/covers/title-cards/gc-setting-direction.png", alt: "Setting Direction and Priorities With an Equity Lens" },
  "gc-sustaining-the-work": { src: "/images/covers/gc-sustaining-the-work.webp", alt: "Five colleagues listen to one another around a round table with notebooks and plants." },
  "gc-systems-thinking": { src: "/images/covers/title-cards/gc-systems-thinking.png", alt: "Systems Thinking for Human Services Leaders" },
  "gc-workforce-change-equity": { src: "/images/covers/title-cards/gc-workforce-change-equity.png", alt: "Reorganizations, Reassignments and Layoffs With an Equity Lens" },
  "ipe-02-disability-culture-justice": { src: "/images/covers/title-cards/ipe-02-disability-culture-justice.png", alt: "Disability culture and disability justice" },
  "ipe-16-digital-equity-technology": { src: "/images/covers/ipe-16-digital-equity-technology.webp", alt: "A man uses the tactile keypad of an accessible self-service kiosk with headphones attached." },
  "ipe-23-lgbtqia2s-inclusion-privacy": { src: "/images/covers/title-cards/ipe-23-lgbtqia2s-inclusion-privacy.png", alt: "LGBTQIA2S+ Inclusion and Privacy" },
  "ipe-24-religion-spirituality-practice": { src: "/images/covers/title-cards/ipe-24-religion-spirituality-practice.png", alt: "Religion, Spirituality, and Cultural Practice" },
  "lgbtq-inclusion-in-disability-services": { src: "/images/covers/title-cards/lgbtq-inclusion-in-disability-services.png", alt: "LGBTQ+ Inclusion in Disability Services" },
  "sm-backing-your-supervisors": { src: "/images/covers/title-cards/sm-backing-your-supervisors.png", alt: "Backing Your Supervisors: Conversation Guides" },
  "sm-calibration": { src: "/images/covers/title-cards/sm-calibration.png", alt: "Consistency Across Ratings, Discipline and Pay" },
  "sm-corrective-action": { src: "/images/covers/dsd-communication-methods.jpg", alt: "Three people hold a serious meeting at a table with tablets in front of them." },
  "sm-deaf-deafblind-hoh": { src: "/images/covers/title-cards/sm-deaf-deafblind-hoh.png", alt: "Supervising With Deaf, DeafBlind and Hard of Hearing Colleagues" },
  "sm-fair-oversight": { src: "/images/covers/title-cards/sm-fair-oversight.png", alt: "Fair Oversight in Program Integrity" },
  "sm-first-week": { src: "/images/covers/puerto-rican-minnesota.webp", alt: "A smiling man carries folders down an office hallway." },
  "sm-senior-leader-sessions": { src: "/images/covers/title-cards/sm-senior-leader-sessions.png", alt: "Senior Leader Decision Sessions" },
  "somali-minnesota-brief": { src: "/images/covers/somali-minnesota-brief.jpg", alt: "Two Somali Minnesotan men talk over coffee in a neighborhood caf\u00e9." },
  "working-with-an-interpreter": { src: "/images/courses/equity-vs-equality/l3-a.webp", alt: "A woman speaks while a man beside her listens and a staff member takes notes." },
};

/** The cover a course shows after every presentation-only correction, if any. */
export function correctedCourseCover(id: string): { src: string; alt: string } | undefined {
  return photoMatchCorrections[id] ?? coverOverrides[id];
}

export const PHOTO_MATCH_CORRECTIONS = photoMatchCorrections;

export function withCourseCover(pack: CoursePack): CoursePack {
  const replacement = correctedCourseCover(pack.course.id);
  return replacement
    ? { ...pack, course: { ...pack.course, coverImage: replacement.src, coverAlt: replacement.alt } }
    : pack;
}
