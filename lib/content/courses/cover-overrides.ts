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
  "dc-t12-psychological-safety-for-team-members": { src: "/images/covers/generated/dc-t12-psychological-safety-for-team-members.jpg", alt: "A man leans over a desk to talk with a smiling young Asian woman at her computer in a plant-filled office." },
  "dc-t75-handoffs-that-work": { src: "/images/covers/generated/dc-t75-handoffs-that-work.jpg", alt: "A Black woman with a shoulder bag holds out a document as a man writes at his desk by a window at dusk." },
  "accessibility-as-leadership-responsibility": { src: "/images/covers/generated/accessibility-as-leadership-responsibility.jpg", alt: "A Black woman leader stands at a conference table and gestures toward a tabletop microphone as colleagues with laptops listen." },
  "cpn-01-understanding-organizational-culture": { src: "/images/covers/generated/cpn-01-understanding-organizational-culture.jpg", alt: "Seen over a new employee's shoulder, a smiling manager sits among her staff at a long shared table while colleagues chat and water plants." },
  "cpn-02-how-culture-shapes-systems": { src: "/images/covers/generated/cpn-02-how-culture-shapes-systems.jpg", alt: "An older Black man in a flat cap points toward a highway below old houses as an Asian American woman and white man watch." },
  "cpn-03-okun-framework-reflective-tool": { src: "/images/covers/generated/cpn-03-okun-framework-reflective-tool.jpg", alt: "An Asian American woman in glasses takes notes from a book full of sticky notes while a bearded man holding a mug looks up, thinking." },
  "cpn-04-accessibility-disability-justice-culture": { src: "/images/covers/generated/cpn-04-accessibility-disability-justice-culture.jpg", alt: "A woman with dark glasses and a white cane sits in a meeting room as colleagues adjust a window shade and lamp." },
  "cpn-05-building-cultures-of-belonging": { src: "/images/covers/generated/cpn-05-building-cultures-of-belonging.jpg", alt: "Coworkers of several backgrounds laugh together while sharing homemade lunch dishes around a table in an office break room." },
  "cpn-06-awareness-to-action": { src: "/images/covers/generated/cpn-06-awareness-to-action.jpg", alt: "In a worn apartment hallway, a man on a ladder fixes a ceiling light as an older woman steadies it and two women watch." },
  "cq-anglo": { src: "/images/covers/minimization-in-dhs-work.jpg", alt: "Seven colleagues sit around a boardroom table as one man speaks." },
  "cq-confucian-asia": { src: "/images/covers/generated/cq-confucian-asia.jpg", alt: "An Asian American man rests his hand on his chin, thinking, as a young white woman with paperwork talks with him in his living room." },
  "cq-nordic-europe": { src: "/images/covers/generated/cq-nordic-europe.jpg", alt: "An older white farmer in a plaid shirt raises a hand to decline as a woman with a folder visits his kitchen table." },
  "cultural-intelligence-arabic": { src: "/images/covers/generated/cultural-intelligence-arabic.jpg", alt: "A woman in a hijab, a young woman in glasses and a man talk over small glasses of tea by a snowy window." },
  "cultural-intelligence-ecuadorian": { src: "/images/covers/generated/cultural-intelligence-ecuadorian.jpg", alt: "At a summer park picnic, an older woman in an embroidered blouse and white hat serves food while families relax and young men play volleyball." },
  "cultural-intelligence-european-american": { src: "/images/covers/generated/cultural-intelligence-european-american.jpg", alt: "An older woman lifts a woven blanket from her rosemaling-painted trunk as a Black case manager kneels beside her and her son brings coffee." },
  "cultural-intelligence-hmong": { src: "/images/covers/generated/cultural-intelligence-hmong.jpg", alt: "An older Hmong American man reviews papers at his kitchen table as a younger woman points to a page and another woman listens." },
  "cultural-intelligence-rural": { src: "/images/covers/generated/cultural-intelligence-rural.jpg", alt: "A woman in a hijab shares coffee with an older man and woman at a farmhouse table near a wood stove, a barn outside." },
  "cultural-intelligence-ukrainian": { src: "/images/covers/generated/cultural-intelligence-ukrainian.jpg", alt: "An older woman leans over a kitchen table as a woman in a scarf points to papers in a folder and a man takes notes." },
  "cv-decisions-and-services": { src: "/images/covers/generated/cv-decisions-and-services.jpg", alt: "An older Asian woman sits with several family members and a Black woman in a circle of armchairs in a hospital family lounge." },
  "dc-i1-what-is-culture": { src: "/images/covers/generated/dc-i1-what-is-culture.jpg", alt: "An older Asian woman unloads green onions at a busy grocery checkout as a Black cashier bags flatbreads and shoppers of many backgrounds wait." },
  "dc-i10-why-intercultural-skill-matters-in-public-servic": { src: "/images/covers/generated/dc-i10-why-intercultural-skill-matters-in-public-servic.jpg", alt: "An Asian American staff member talks with a young Black man and an older Black woman in a head wrap across a table of forms." },
  "dc-i100-reflecting-on-your-intercultural-growth": { src: "/images/covers/catalog/plain-no-people.webp", alt: "A closed notebook, pen and glass of water rest on a windowsill overlooking green trees." },
  "dc-i11-how-intercultural-development-works": { src: "/images/covers/generated/dc-i11-how-intercultural-development-works.jpg", alt: "An Asian American woman, a Black man and an older white man laugh as they roll filled pastries together in a teaching kitchen." },
  "dc-i12-the-intercultural-development-continuum": { src: "/images/covers/generated/dc-i12-the-intercultural-development-continuum.jpg", alt: "Staff stand spread out along a rope laid across a gym floor during a training exercise as a facilitator walks the line." },
  "dc-i13-denial-not-noticing-difference": { src: "/images/covers/generated/dc-i13-denial-not-noticing-difference.jpg", alt: "A Black woman holding a paper and a Black man in a knit cap talk as they walk through a glass skyway above snowy streets." },
  "dc-i14-polarization-us-and-them": { src: "/images/covers/generated/dc-i14-polarization-us-and-them.jpg", alt: "A Black man and an older Black woman sit across a café table with coffee mugs, talking seriously." },
  "dc-i15-minimization-focusing-on-what-we-share": { src: "/images/covers/generated/dc-i15-minimization-focusing-on-what-we-share.jpg", alt: "A white man and a South Asian woman laugh over their phones while eating lunch from trays in a busy cafeteria." },
  "dc-i16-acceptance-curiosity-about-difference": { src: "/images/covers/generated/dc-i16-acceptance-curiosity-about-difference.jpg", alt: "At an office potluck, a South Asian woman in a patterned tunic explains a dish to a bearded coworker as others serve themselves." },
  "dc-i17-adaptation-shifting-perspective-and-behavior": { src: "/images/covers/generated/dc-i17-adaptation-shifting-perspective-and-behavior.jpg", alt: "A smiling South Asian woman stands barefoot in her doorway as a white man carrying a laptop bends to take off his shoes." },
  "dc-i18-cultural-disengagement": { src: "/images/covers/generated/dc-i18-cultural-disengagement.jpg", alt: "A Black woman looks down at an old photograph while a white man sits across from her with tea in a quiet living room." },
  "dc-i19-your-intercultural-development-plan": { src: "/images/covers/generated/dc-i19-your-intercultural-development-plan.jpg", alt: "A Black woman with braids and a white man write in notebooks over coffee at a café window facing a snowy street." },
  "dc-i2-the-cultural-iceberg": { src: "/images/covers/generated/dc-i2-the-cultural-iceberg.jpg", alt: "A Black woman points to an iceberg drawn on a flip chart as older colleagues around a U-shaped table listen and one raises a hand." },
  "dc-i20-leading-teams-at-different-points-of-development": { src: "/images/covers/generated/dc-i20-leading-teams-at-different-points-of-development.jpg", alt: "A diverse staff team talks over lunch around a long meeting-room table, with a Black woman seated at the far end." },
  "dc-i21-cultural-intelligence-cq-in-depth": { src: "/images/covers/generated/dc-i21-cultural-intelligence-cq-in-depth.jpg", alt: "An Asian American woman and an older white woman with a clipboard crouch by garden rows as an older man in a straw hat watches." },
  "dc-i22-cq-drive-motivation-across-cultures": { src: "/images/covers/generated/dc-i22-cq-drive-motivation-across-cultures.jpg", alt: "An older white woman and an Asian American woman laugh together at the front of a classroom as seated adults smile." },
  "dc-i23-cq-knowledge-understanding-cultural-systems": { src: "/images/covers/generated/dc-i23-cq-knowledge-understanding-cultural-systems.jpg", alt: "At an outdoor community festival, two staff members at a resource table talk with families holding papers and young children." },
  "dc-i24-cq-strategy-planning-for-cross-cultural-interact": { src: "/images/covers/generated/dc-i24-cq-strategy-planning-for-cross-cultural-interact.jpg", alt: "A man in navy scrubs listens to a woman in a hijab in a clinic exam room as two people walk down the hall." },
  "dc-i25-cq-action-adapting-behavior": { src: "/images/covers/generated/dc-i25-cq-action-adapting-behavior.jpg", alt: "An Asian man crouches to talk at eye level with an older Asian woman on a bench as a Black woman beside her listens." },
  "dc-i27-cultural-humility-vs-cultural-competence": { src: "/images/covers/generated/dc-i27-cultural-humility-vs-cultural-competence.jpg", alt: "A young woman in a navy hijab talks with an older man who takes notes at a small table in a clinic exam room." },
  "dc-i28-curiosity-as-a-professional-skill": { src: "/images/covers/ipe-38-sustaining-voluntary-learning.webp", alt: "A man smiles thoughtfully while reading on a tablet at his desk." },
  "dc-i29-managing-discomfort-with-difference": { src: "/images/covers/generated/dc-i29-managing-discomfort-with-difference.jpg", alt: "A woman rests her chin on her hand, deep in thought, as an older Black man smiles beside her in a busy staff meeting room." },
  "dc-i3-culture-is-learned-shared-and-changing": { src: "/images/covers/generated/dc-i3-culture-is-learned-shared-and-changing.jpg", alt: "Coworkers clap and laugh as a Black woman in a patterned dress dances with two colleagues in a bright office atrium." },
  "dc-i30-culturally-intelligent-leadership": { src: "/images/covers/generated/dc-i30-culturally-intelligent-leadership.jpg", alt: "An older Black man in a suit greets two women colleagues with an open-handed gesture in an office hallway beside cubicles." },
  "dc-i31-foundations-of-intercultural-communication": { src: "/images/covers/generated/dc-i31-foundations-of-intercultural-communication.jpg", alt: "An older Black man leans on a service counter to talk through a glass window with a woman staff member at a front desk." },
  "dc-i32-high-context-and-low-context-communication": { src: "/images/covers/generated/dc-i32-high-context-and-low-context-communication.jpg", alt: "Older Asian women and a young man do needlework together at a table with spools of thread and an embroidered story cloth of village scenes." },
  "dc-i33-direct-and-indirect-communication": { src: "/images/covers/generated/dc-i33-direct-and-indirect-communication.jpg", alt: "An Asian American man holding papers and a white woman standing at a copier talk in an office supply room." },
  "dc-i34-nonverbal-communication-across-cultures": { src: "/images/covers/generated/dc-i34-nonverbal-communication-across-cultures.jpg", alt: "At a wood-paneled reception, guests greet one another in different ways, including a hug, a handshake and a hand over the heart." },
  "dc-i35-silence-pace-and-turn-taking": { src: "/images/covers/generated/dc-i35-silence-pace-and-turn-taking.jpg", alt: "A Black man rests his chin on his hand in thought while a woman holding a mug waits quietly across a small table of folders." },
  "dc-i36-saying-no-and-disagreeing-across-cultures": { src: "/images/covers/generated/dc-i36-saying-no-and-disagreeing-across-cultures.jpg", alt: "A seated Black man raises a hand to decline as a woman in a blazer holds out a folder beside his desk of paperwork." },
  "dc-i37-politeness-formality-and-titles": { src: "/images/covers/generated/dc-i37-politeness-formality-and-titles.jpg", alt: "A smiling woman greets an older Black man with a two-handed handshake as a line of older adults files into a community hall." },
  "dc-i38-storytelling-and-relationship-first-communicatio": { src: "/images/covers/generated/dc-i38-storytelling-and-relationship-first-communicatio.jpg", alt: "An older white man gestures as he tells a story to a young Black woman who listens beside him on a front porch." },
  "dc-i39-intercultural-writing-for-public-audiences": { src: "/images/covers/generated/dc-i39-intercultural-writing-for-public-audiences.jpg", alt: "A woman in a hijab points to a page held by an Asian man as a Black man listens in a toddler room." },
  "dc-i4-your-own-cultural-identity": { src: "/images/covers/generated/dc-i4-your-own-cultural-identity.jpg", alt: "An Asian American man shows a woven bag as a woman holds up a framed family photo, sharing personal objects at a meeting table." },
  "dc-i40-repairing-intercultural-misunderstandings": { src: "/images/covers/generated/dc-i40-repairing-intercultural-misunderstandings.jpg", alt: "An older white man in a blazer gestures openly as he talks with a young Black woman holding a laptop in a stairwell." },
  "dc-i41-using-cultural-frameworks-responsibly": { src: "/images/covers/generated/dc-i41-using-cultural-frameworks-responsibly.jpg", alt: "Colleagues read and discuss open books around a table as a woman in a green sweater makes a point." },
  "dc-i42-individualism-and-collectivism": { src: "/images/covers/generated/dc-i42-individualism-and-collectivism.jpg", alt: "A large Karen American family gathers around long tables of shared dishes as an older woman speaks and relatives of all ages listen." },
  "dc-i43-power-distance-and-hierarchy": { src: "/images/covers/generated/dc-i43-power-distance-and-hierarchy.jpg", alt: "In a wood-paneled hearing room, an Asian American woman and a white woman stand before an older Black man seated at a raised dais." },
  "dc-i44-uncertainty-and-risk-across-cultures": { src: "/images/covers/generated/dc-i44-uncertainty-and-risk-across-cultures.jpg", alt: "Coworkers in winter parkas react differently at a frozen lake shore as their team lead carefully tests the ice with a long chisel." },
  "dc-i45-time-orientation": { src: "/images/covers/generated/dc-i45-time-orientation.jpg", alt: "A young Black man shakes hands with an older farmer in overalls on a gravel lane as a woman in a doorway checks her watch." },
  "dc-i46-task-and-relationship-orientation": { src: "/images/covers/generated/dc-i46-task-and-relationship-orientation.jpg", alt: "On brick building steps, a young man laughs with an older Black man in a white cap as a woman with a folder smiles nearby." },
  "dc-i47-honor-face-and-dignity": { src: "/images/covers/generated/dc-i47-honor-face-and-dignity.jpg", alt: "An older Asian woman with a tote bag looks over vegetables in wooden crates at a food shelf as a man walks beside her." },
  "dc-i48-limits-and-critiques-of-cultural-frameworks": { src: "/images/covers/generated/dc-i48-limits-and-critiques-of-cultural-frameworks.jpg", alt: "A man holds up a diagram for colleagues taking notes at a training-room table as an Asian American woman reaches toward it." },
  "dc-i5-workplace-culture-as-a-culture": { src: "/images/covers/generated/dc-i5-workplace-culture-as-a-culture.jpg", alt: "An older woman in a plaid shirt gestures toward a shelf of mugs as a smiling young Black man holds a cup." },
  "dc-i51-cross-cultural-views-of-disability": { src: "/images/covers/generated/dc-i51-cross-cultural-views-of-disability.jpg", alt: "A young man with Down syndrome in traditional Hmong clothing laughs as he holds a cloth ball at a crowded New Year celebration." },
  "dc-i53-deaf-culture-as-a-cultural-and-linguistic-commun": { src: "/images/covers/generated/dc-i53-deaf-culture-as-a-cultural-and-linguistic-commun.jpg", alt: "Four Deaf adults sign and laugh together, barefoot on the wooden floor of a dance studio beside a large speaker." },
  "dc-i59-culturally-responsive-person-centered-planning-i": { src: "/images/covers/generated/dc-i59-culturally-responsive-person-centered-planning-i.jpg", alt: "A Black man arranges photo cards on a coffee table beside a woman on the sofa as a staff member leans in, listening." },
  "dc-i6-professional-cultures-in-human-services": { src: "/images/covers/generated/dc-i6-professional-cultures-in-human-services.jpg", alt: "Four professionals, one in medical scrubs, discuss a case around a conference table with notebooks and a monitor." },
  "dc-i7-what-intercultural-competence-means": { src: "/images/covers/generated/dc-i7-what-intercultural-competence-means.jpg", alt: "On a snowy train platform, a woman in a headscarf shows a family with two teens how to use a fare reader." },
  "dc-i71-how-culture-shapes-conflict": { src: "/images/covers/generated/dc-i71-how-culture-shapes-conflict.jpg", alt: "A Black woman gestures as she speaks earnestly to a Black man across an office table with binders and a laptop." },
  "dc-i72-intercultural-conflict-styles": { src: "/images/covers/generated/dc-i72-intercultural-conflict-styles.jpg", alt: "In an empty auditorium of folding chairs, a woman gestures as she talks while an Asian man stands apart, listening quietly." },
  "dc-i73-direct-and-indirect-approaches-to-conflict": { src: "/images/covers/generated/dc-i73-direct-and-indirect-approaches-to-conflict.jpg", alt: "A white man speaks as a South Asian woman looks down at her coffee at an outdoor café table." },
  "dc-i74-emotional-expression-and-restraint": { src: "/images/covers/generated/dc-i74-emotional-expression-and-restraint.jpg", alt: "A South Asian woman sits with clasped hands on a courtyard bench while a man on the same bench leans forward quietly." },
  "dc-i75-third-parties-and-mediators-across-cultures": { src: "/images/covers/generated/dc-i75-third-parties-and-mediators-across-cultures.jpg", alt: "A Black woman staff member welcomes an older Black man in a kufi and his family into a meeting room with a round table." },
  "dc-i76-intercultural-negotiation": { src: "/images/covers/generated/dc-i76-intercultural-negotiation.jpg", alt: "In a coffee roastery, a Black man in an apron offers cups of coffee to a woman and an older man reviewing papers." },
  "dc-i78-apology-and-repair-across-cultures": { src: "/images/covers/generated/dc-i78-apology-and-repair-across-cultures.jpg", alt: "An Asian American man with a hand on his chest speaks to a Black woman who listens in an empty child care classroom." },
  "dc-i79-facilitating-intercultural-dialogue": { src: "/images/covers/idi-integration.webp", alt: "Five colleagues discuss ideas around a table as one man speaks." },
  "dc-i8-generalizations-vs-stereotypes": { src: "/images/covers/generated/dc-i8-generalizations-vs-stereotypes.jpg", alt: "Two women in hijabs, a Black man in a blazer and a white woman walk and talk along a riverside path past old stone ruins." },
  "dc-i80-mediating-intercultural-conflict-on-teams": { src: "/images/covers/generated/dc-i80-mediating-intercultural-conflict-on-teams.jpg", alt: "An older woman speaks while an Asian American woman and a bearded man listen across a round meeting table with glasses of water." },
  "dc-i9-culture-power-and-privilege": { src: "/images/covers/generated/dc-i9-culture-power-and-privilege.jpg", alt: "Women in modest full-coverage swimwear and head coverings hold hands as they wade into an outdoor pool while a smiling instructor guides them." },
  "dc-i91-an-intercultural-lens-for-policy": { src: "/images/covers/generated/dc-i91-an-intercultural-lens-for-policy.jpg", alt: "An Asian American woman and an older woman in glasses review documents together at a desk stacked with papers and binders." },
  "dc-i92-intercultural-design-of-programs-and-services": { src: "/images/covers/french-speaking-minnesota.webp", alt: "A staff member and a resident point to a map together at a service counter." },
  "dc-i94-cultural-adaptation-of-training-and-resources": { src: "/images/covers/generated/dc-i94-cultural-adaptation-of-training-and-resources.jpg", alt: "Women in hijabs practice guiding one another to sit and stand by hospital beds in a training room with a walker and wheelchair." },
  "dc-i95-intercultural-skills-for-data-and-research": { src: "/images/covers/generated/dc-i95-intercultural-skills-for-data-and-research.jpg", alt: "An older Black man points to photos hung on a clothesline between trees as an Asian American woman listens in an apartment courtyard." },
  "dc-i96-intercultural-partnership-with-communities": { src: "/images/covers/sourcing-outreach.jpg", alt: "A woman at an outdoor outreach table hands a flyer to a community member." },
  "dc-i97-intercultural-skills-on-multicultural-teams": { src: "/images/covers/generated/dc-i97-intercultural-skills-on-multicultural-teams.jpg", alt: "A woman in a hijab points at a laptop screen while four colleagues at a meeting table lean in to look." },
  "dc-i98-intercultural-coaching-for-supervisors": { src: "/images/covers/generated/dc-i98-intercultural-coaching-for-supervisors.jpg", alt: "A gray-haired man with coffee listens as a woman in a patterned hijab speaks with open hands at a quiet café table." },
  "dc-i99-building-an-intercultural-learning-culture": { src: "/images/covers/generated/dc-i99-building-an-intercultural-learning-culture.jpg", alt: "Coworkers share sandwiches and take notes around a kitchen island in an office break room, where an older Black man writes in a notebook." },
  "dc-l10-equity-leadership-self-assessment-and-growth-pla": { src: "/images/covers/generated/dc-l10-equity-leadership-self-assessment-and-growth-pla.jpg", alt: "A woman pauses while writing in a notebook as a bearded Black man holds a coffee mug beside her at a snowy café window." },
  "dc-l100-sustaining-equity-work-when-resources-are-tight": { src: "/images/covers/generated/dc-l100-sustaining-equity-work-when-resources-are-tight.jpg", alt: "A man sets a portable ramp at the doorway of a bare room as a woman in a hijab arranges chairs and a visitor arrives." },
  "dc-l11-the-olmstead-decision-and-minnesota-s-olmstead-p": { src: "/images/covers/generated/dc-l11-the-olmstead-decision-and-minnesota-s-olmstead-p.jpg", alt: "A smiling woman who uses a power wheelchair talks with a Black man holding a notebook in her apartment kitchen." },
  "dc-l12-leading-toward-the-most-integrated-setting": { src: "/images/covers/generated/dc-l12-leading-toward-the-most-integrated-setting.jpg", alt: "A woman shapes a clay bowl by touch in a community pottery class, her guide dog in harness resting at her feet." },
  "dc-l16-informed-choice-as-a-leadership-responsibility": { src: "/images/covers/generated/dc-l16-informed-choice-as-a-leadership-responsibility.jpg", alt: "An older man reads a brochure in his armchair, his walker beside him, as a Black woman with braids explains options from the sofa." },
  "dc-l18-positive-supports-and-reducing-restrictive-pract": { src: "/images/covers/generated/dc-l18-positive-supports-and-reducing-restrictive-pract.jpg", alt: "A young man with Down syndrome holds up two shirts to choose between as a smiling support worker walks into his bedroom." },
  "dc-l2-from-commitment-to-practice-building-equity-into": { src: "/images/covers/generated/dc-l2-from-commitment-to-practice-building-equity-into.jpg", alt: "Six smiling coworkers of different ages and backgrounds stack their hands together under an outdoor pavilion." },
  "dc-l21-applying-an-equity-analysis-to-policy-changes": { src: "/images/covers/equity-analysis-toolkit.jpg", alt: "A man in a suit highlights passages in a policy document at his desk." },
  "dc-l23-equity-in-rate-setting-and-budget-decisions": { src: "/images/covers/generated/dc-l23-equity-in-rate-setting-and-budget-decisions.jpg", alt: "An older white man and a young Black woman highlight rows on spreadsheets at a table stacked with binders and a calculator." },
  "dc-l24-unintended-consequences-anticipating-harm-in-pol": { src: "/images/covers/generated/dc-l24-unintended-consequences-anticipating-harm-in-pol.jpg", alt: "A woman in a hijab takes notes as an older Asian man in a cap points to a form on his clipboard in a lobby." },
  "dc-l25-equity-in-legislative-proposals-and-fiscal-notes": { src: "/images/covers/generated/dc-l25-equity-in-legislative-proposals-and-fiscal-notes.jpg", alt: "An Asian American man holding a folder listens as an older white woman gestures while they talk in an arched marble hallway." },
  "dc-l26-equity-in-grants-and-contracting": { src: "/images/covers/generated/dc-l26-equity-in-grants-and-contracting.jpg", alt: "A woman and an Asian man in glasses review papers across a folding table in a community hall where other small groups meet." },
  "dc-l28-equity-in-provider-networks-and-workforce-shorta": { src: "/images/covers/generated/dc-l28-equity-in-provider-networks-and-workforce-shorta.jpg", alt: "A woman points a pen at a large blank map spread on a table while a Black man holding a box of pushpins looks on." },
  "dc-l29-equity-in-transitions-and-implementation-timelin": { src: "/images/covers/generated/dc-l29-equity-in-transitions-and-implementation-timelin.jpg", alt: "In a library, a young Black man in a dark jacket talks across a table with a woman in glasses who gestures as she speaks." },
  "dc-l3-executive-order-23-12-in-plain-language": { src: "/images/covers/generated/dc-l3-executive-order-23-12-in-plain-language.jpg", alt: "A woman with a long braid hands out papers to people seated around a meeting table, where an older Black man gestures as he speaks." },
  "dc-l30-writing-equity-impact-statements-leaders-can-sta": { src: "/images/covers/generated/dc-l30-writing-equity-impact-statements-leaders-can-sta.jpg", alt: "A smiling woman with gray hair writes on papers at a desk while a younger man leans over her shoulder, a laptop and binders nearby." },
  "dc-l32-reading-disparity-data-as-a-leader": { src: "/images/covers/generated/dc-l32-reading-disparity-data-as-a-leader.jpg", alt: "At dusk, a young woman marks a paper bar chart under a desk lamp while a man in glasses reviews pages." },
  "dc-l33-asking-better-questions-of-your-data": { src: "/images/covers/generated/dc-l33-asking-better-questions-of-your-data.jpg", alt: "A woman points at stacks of colorful building blocks on a table while a bearded Black man watches thoughtfully, his chin in his hand." },
  "dc-l34-disaggregated-data-why-averages-hide-inequity": { src: "/images/covers/generated/dc-l34-disaggregated-data-why-averages-hide-inequity.jpg", alt: "An Asian woman points to a paper bar chart pinned to the wall as a man in a blue shirt listens with folded arms." },
  "dc-l35-data-equity-and-responsible-use-of-demographic-d": { src: "/images/covers/generated/dc-l35-data-equity-and-responsible-use-of-demographic-d.jpg", alt: "An Asian woman, an older Black man in a white kufi and another woman sort colorful wooden peg figures into groups on a table." },
  "dc-l37-setting-equity-measures-and-targets": { src: "/images/covers/generated/dc-l37-setting-equity-measures-and-targets.jpg", alt: "A Black woman with braids holds a notebook and talks with a man who shows a bar chart on a tablet beside an office window." },
  "dc-l38-equity-in-program-evaluation": { src: "/images/covers/generated/dc-l38-equity-in-program-evaluation.jpg", alt: "People talk around a table with mugs and a water pitcher, including a Black woman in a patterned scarf and a Black man taking notes." },
  "dc-l39-communicating-disparity-findings-with-care": { src: "/images/covers/generated/dc-l39-communicating-disparity-findings-with-care.jpg", alt: "In a carpeted room, a Black woman holding a blank board talks with older women in colorful headscarves and men in white shawls." },
  "dc-l4-leading-deia-as-systems-change-not-a-one-time-ev": { src: "/images/covers/generated/dc-l4-leading-deia-as-systems-change-not-a-one-time-ev.jpg", alt: "An older woman, an Asian man, a Black woman and a younger man sew a colorful patchwork quilt stretched on a wooden frame." },
  "dc-l40-equity-dashboards-from-display-to-decisions": { src: "/images/covers/generated/dc-l40-equity-dashboards-from-display-to-decisions.jpg", alt: "An Asian woman points out a window at a snowy street as a Black man and an older woman carrying a tote bag look on." },
  "dc-l44-centering-people-with-disabilities-in-decision-m": { src: "/images/covers/generated/dc-l44-centering-people-with-disabilities-in-decision-m.jpg", alt: "A woman with a prosthetic arm speaks at a library table as a woman with Down syndrome and an older man with a cane listen." },
  "dc-l5-equity-informed-decision-making-under-time-press": { src: "/images/covers/generated/dc-l5-equity-informed-decision-making-under-time-press.jpg", alt: "Beside a sandbag line along a rising river, an emergency manager checks his watch as a Black social worker points toward nearby homes." },
  "dc-l51-affirmative-action-in-state-employment": { src: "/images/covers/generated/dc-l51-affirmative-action-in-state-employment.jpg", alt: "A smiling Black woman in a blazer and a man in a tie talk with a young man seated across a conference table." },
  "dc-l53-reducing-bias-in-hiring-and-selection": { src: "/images/covers/generated/dc-l53-reducing-bias-in-hiring-and-selection.jpg", alt: "Adults in aprons build small wooden stools at workbenches in a woodshop while a woman and a man in a suit watch." },
  "dc-l54-inclusive-interview-panels-and-structured-interv": { src: "/images/covers/generated/dc-l54-inclusive-interview-panels-and-structured-interv.jpg", alt: "A Black woman, a bearded man taking notes and an older man sit across a table from a young Black man." },
  "dc-l55-inclusive-onboarding-for-new-employees": { src: "/images/covers/generated/dc-l55-inclusive-onboarding-for-new-employees.jpg", alt: "An Asian woman who wears a hearing aid listens as an older coworker holding a folder talks with her at an office desk." },
  "dc-l57-equitable-access-to-stretch-assignments-and-prom": { src: "/images/covers/generated/dc-l57-equitable-access-to-stretch-assignments-and-prom.jpg", alt: "An older woman in glasses and a younger Asian woman smile as they talk over a laptop at a small table beside potted plants." },
  "dc-l58-fair-and-bias-aware-performance-reviews": { src: "/images/covers/generated/dc-l58-fair-and-bias-aware-performance-reviews.jpg", alt: "A Black supervisor watches from a few steps back as a young worker crouches and explains something to an older man in a clinic." },
  "dc-l59-mentoring-and-sponsorship-across-difference": { src: "/images/courses/equity-vs-equality/l4-b.webp", alt: "An older woman and a younger man review a document together at a table." },
  "dc-l6-accountability-without-blame-tracking-equity-com": { src: "/images/covers/generated/dc-l6-accountability-without-blame-tracking-equity-com.jpg", alt: "An Asian man and a young woman review a sheet of colored dots together at a small round table by a window." },
  "dc-l60-employee-resource-groups-and-leaders-role": { src: "/images/covers/generated/dc-l60-employee-resource-groups-and-leaders-role.jpg", alt: "Coworkers, including a woman in a hijab, chat over lunch trays and coffee at long tables in a sunny break room." },
  "dc-l68-supporting-employees-with-non-apparent-disabilit": { src: "/images/covers/di-conflict-neurodiversity.webp", alt: "A man and a woman talk in armchairs in a quiet, comfortable room." },
  "dc-l7-modeling-inclusive-leadership-behavior": { src: "/images/covers/generated/dc-l7-modeling-inclusive-leadership-behavior.jpg", alt: "An Asian man in a blue shirt hands a presentation clicker to a smiling young woman in a training room with rows of empty chairs." },
  "dc-l71-leaders-duties-under-the-respectful-workplace-po": { src: "/images/covers/generated/dc-l71-leaders-duties-under-the-respectful-workplace-po.jpg", alt: "In a break room, an older Black man talks with a young man while a woman in a hijab holds a table tennis paddle." },
  "dc-l72-responding-to-discrimination-and-harassment-repo": { src: "/images/covers/generated/dc-l72-responding-to-discrimination-and-harassment-repo.jpg", alt: "A Black woman holding a clipboard walks with an older man who points down a warehouse aisle lined with stacked boxes." },
  "dc-l73-preventing-retaliation": { src: "/images/covers/generated/dc-l73-preventing-retaliation.jpg", alt: "A woman with a legal pad listens as an older Black man speaks and gestures across a small round table in a book-lined office." },
  "dc-l74-building-psychological-safety-on-teams": { src: "/images/covers/generated/dc-l74-building-psychological-safety-on-teams.jpg", alt: "Coworkers stand and talk around desks with laptops as a woman holding a mug speaks and a Black man in a blue shirt smiles." },
  "dc-l75-leading-through-conflict-across-difference": { src: "/images/covers/generated/dc-l75-leading-through-conflict-across-difference.jpg", alt: "An older Black man with a hand on his chest speaks as a woman with long braids reaches toward him and a younger woman listens." },
  "dc-l76-responding-when-someone-says-that-was-harmful": { src: "/images/covers/generated/dc-l76-responding-when-someone-says-that-was-harmful.jpg", alt: "A young woman gestures as she talks with an Asian man holding a notebook by a window while coworkers walk in the hallway behind." },
  "dc-l77-addressing-microaggressions-as-a-leader": { src: "/images/covers/generated/dc-l77-addressing-microaggressions-as-a-leader.jpg", alt: "On a city rooftop terrace, a man gestures as he talks with a woman and a young Black man while coworkers hold mugs nearby." },
  "dc-l78-restorative-approaches-to-workplace-harm": { src: "/images/covers/generated/dc-l78-restorative-approaches-to-workplace-harm.jpg", alt: "A young woman, an older Asian man and a Black woman sit in wooden chairs around a low table before a window onto snowy woods." },
  "dc-l79-facilitating-difficult-conversations-about-race": { src: "/images/covers/generated/dc-l79-facilitating-difficult-conversations-about-race.jpg", alt: "A Black woman talks with four coworkers, including a bearded man in a knit cap, in a gallery of framed black-and-white family photographs." },
  "dc-l8-using-your-influence-equity-at-the-management-ta": { src: "/images/covers/stock-people-06.jpg", alt: "A senior leader speaks at a meeting table as colleagues listen." },
  "dc-l80-understanding-and-responding-to-resistance-to-eq": { src: "/images/covers/generated/dc-l80-understanding-and-responding-to-resistance-to-eq.jpg", alt: "A Black man with crossed arms and a woman with clasped hands talk intently over coffee cups at a cafeteria table." },
  "dc-l81-intercultural-development-for-leaders": { src: "/images/covers/generated/dc-l81-intercultural-development-for-leaders.jpg", alt: "A woman and a Black man holding notebooks talk on a wooden bench beside a lake lined with autumn birch trees." },
  "dc-l82-cultural-intelligence-cq-for-leaders": { src: "/images/covers/generated/dc-l82-cultural-intelligence-cq-for-leaders.jpg", alt: "In a parked car on a snowy day, a young Black woman helps an older man in glasses read a sheet of paper." },
  "dc-l84-linguistic-equity-and-communication-bias": { src: "/images/covers/generated/dc-l84-linguistic-equity-and-communication-bias.jpg", alt: "In a call center, a Black woman with braids and an older man, both wearing headsets, talk across their cubicles as coworkers take calls." },
  "dc-l9-leading-with-values-when-guidance-shifts": { src: "/images/covers/generated/dc-l9-leading-with-values-when-guidance-shifts.jpg", alt: "An Asian man gestures as he leads a discussion with several women around a conference table, one of them holding papers." },
  "dc-l91-leading-equity-through-organizational-change": { src: "/images/covers/generated/dc-l91-leading-equity-through-organizational-change.jpg", alt: "Amid moving boxes and taken-apart desks, a young Black woman holding a tablet talks with an older man in a plaid shirt." },
  "dc-l92-preventing-burnout-and-moral-distress": { src: "/images/covers/generated/dc-l92-preventing-burnout-and-moral-distress.jpg", alt: "A weary man rubs his brow at a desk piled with folders while a coworker holding a mug sits beside him, looking concerned." },
  "dc-l93-trauma-informed-leadership": { src: "/images/covers/generated/dc-l93-trauma-informed-leadership.jpg", alt: "In a bright atrium full of potted trees, a man in glasses and a woman in a hijab sit on a bench talking over coffee." },
  "dc-l95-plain-language-as-an-equity-practice": { src: "/images/covers/generated/dc-l95-plain-language-as-an-equity-practice.jpg", alt: "At a pharmacy counter, a woman holds up a small white pill as she explains it to two older Asian men." },
  "dc-l96-language-access-as-a-leadership-responsibility": { src: "/images/covers/generated/dc-l96-language-access-as-a-leadership-responsibility.jpg", alt: "In a waiting area, a young Black man with a lanyard talks with three women, one an older woman in a headscarf." },
  "dc-l98-coaching-staff-on-equity-skills": { src: "/images/covers/generated/dc-l98-coaching-staff-on-equity-skills.jpg", alt: "On a black-box theater stage, a woman laughs as an Asian man gestures and a young man with curly hair smiles." },
  "dc-l99-sharing-equity-stories-and-progress": { src: "/images/covers/generated/dc-l99-sharing-equity-stories-and-progress.jpg", alt: "In a podcast studio, a young man and a smiling Black woman in an orange sweater wear headphones and speak into microphones." },
  "dc-s10-where-to-get-help-with-equity-questions": { src: "/images/covers/generated/dc-s10-where-to-get-help-with-equity-questions.jpg", alt: "A woman in glasses gestures as she talks with a Black man holding folders in a records room stacked with bound papers." },
  "dc-s100-caring-for-yourself-while-doing-equity-work": { src: "/images/covers/generated/dc-s100-caring-for-yourself-while-doing-equity-work.jpg", alt: "In a community garden full of sunflowers, a smiling young Black woman kneels by tomato plants while an older man waters with a hose." },
  "dc-s11-disability-history-in-minnesota-and-the-u-s": { src: "/images/covers/generated/dc-s11-disability-history-in-minnesota-and-the-u-s.jpg", alt: "A Black man who uses a prosthetic arm lays out black-and-white photographs on an archive table beside an older woman in white gloves." },
  "dc-s21-person-centered-practices-in-minnesota": { src: "/images/courses/equity-vs-equality/l4-a.webp", alt: "A young man with Down syndrome and three colleagues arrange sticky notes on a table during a planning session." },
  "dc-s25-employment-first-for-staff": { src: "/images/covers/generated/dc-s25-employment-first-for-staff.jpg", alt: "A Black man wearing noise-cancelling headphones repairs a bicycle wheel in a workshop as a smiling woman in a headwrap looks on." },
  "dc-s27-dignity-of-risk": { src: "/images/covers/generated/dc-s27-dignity-of-risk.jpg", alt: "A young woman with Down syndrome in a blue helmet climbs an indoor rock wall while a man holds her rope and a woman cheers." },
  "dc-s28-supported-decision-making-basics": { src: "/images/covers/generated/dc-s28-supported-decision-making-basics.jpg", alt: "A man holding a notebook talks with an Asian woman and another woman around a round table on a backyard deck." },
  "dc-s3-equity-vs-equality": { src: "/images/covers/generated/dc-s3-equity-vs-equality.jpg", alt: "At a ball field fence, a man carries a wooden crate as a woman and a child stand on crates to watch the game." },
  "dc-s31-cultural-humility-in-public-service": { src: "/images/covers/generated/dc-s31-cultural-humility-in-public-service.jpg", alt: "A smiling Asian woman kneels on a rug to share a platter of rice and meat with women in hijabs seated on the floor." },
  "dc-s51-language-access-rights-and-duties": { src: "/images/covers/generated/dc-s51-language-access-rights-and-duties.jpg", alt: "A man in a blue shirt and a woman sit across a table from an older Asian man and woman, a conference phone between them." },
  "dc-s54-writing-for-translation": { src: "/images/covers/generated/dc-s54-writing-for-translation.jpg", alt: "On a window seat above a river, a translator reads a page aloud while a young writer with a pencil behind his ear listens closely." },
  "dc-s55-plain-language-basics": { src: "/images/courses/equity-vs-equality/l1-b.webp", alt: "An older woman reads on her smartphone at a kitchen table beside an envelope." },
  "dc-s56-plain-language-for-policy-and-bulletins": { src: "/images/covers/generated/dc-s56-plain-language-for-policy-and-bulletins.jpg", alt: "A Black woman marks a printed document with a red pen as a man in a blue shirt leans in to review it with her." },
  "dc-s58-explaining-acronyms-and-program-terms": { src: "/images/covers/bosnian-minnesota.webp", alt: "A staff member explains a folder of information to a man at a service counter." },
  "dc-s60-linguistic-bias-at-work": { src: "/images/covers/generated/dc-s60-linguistic-bias-at-work.jpg", alt: "A Black director speaks with open hands in a daylit stairwell as attentive staff seated on the steps listen and smile." },
  "dc-s71-understanding-implicit-bias": { src: "/images/covers/generated/dc-s71-understanding-implicit-bias.jpg", alt: "Two men and a Black woman gesture during a tense conversation in a bare white room with a potted plant." },
  "dc-s72-bias-in-everyday-decisions": { src: "/images/covers/generated/dc-s72-bias-in-everyday-decisions.jpg", alt: "In a gym where people play basketball, an Asian woman points toward the court as she sits on the bleachers with two coworkers." },
  "dc-s75-when-you-ve-caused-harm-apologizing-well": { src: "/images/covers/generated/dc-s75-when-you-ve-caused-harm-apologizing-well.jpg", alt: "In a break room, an older woman with a hand on her chest speaks to a young woman in a hoodie holding a food container." },
  "dc-s76-inclusive-meetings": { src: "/images/covers/generated/dc-s76-inclusive-meetings.jpg", alt: "Coworkers sit in a circle of chairs as a man gestures while speaking with a young Asian woman beside a wall screen." },
  "dc-s77-inclusive-language-at-work": { src: "/images/covers/generated/dc-s77-inclusive-language-at-work.jpg", alt: "Four people share burgers in a diner booth as a young person with a hand on their chest talks with an older Black man." },
  "dc-s79-religious-and-cultural-inclusion-at-work": { src: "/images/courses/equity-vs-equality/l6-a.webp", alt: "A woman wearing a hijab takes notes at her desk beside a laptop." },
  "dc-s80-belonging-on-hybrid-teams": { src: "/images/covers/generated/dc-s80-belonging-on-hybrid-teams.jpg", alt: "An Asian woman speaks to coworkers, including an older Black man, gathered in armchairs around a coffee table with a small speaker." },
  "dc-s81-the-respectful-workplace-policy-for-staff": { src: "/images/covers/generated/dc-s81-the-respectful-workplace-policy-for-staff.jpg", alt: "In a concrete stairwell, a woman rests a hand on the shoulder of a young Black woman holding a folder as they walk together." },
  "dc-s82-discrimination-harassment-and-retaliation-know-y": { src: "/images/covers/generated/dc-s82-discrimination-harassment-and-retaliation-know-y.jpg", alt: "Coworkers holding coffee mugs stand and sit around a break room table, listening with serious expressions." },
  "dc-s83-requesting-a-reasonable-accommodation": { src: "/images/covers/stay-exit-interviews.jpg", alt: "Two women meet one-on-one at a round table as one takes notes." },
  "dc-s85-navigating-conflict-across-difference": { src: "/images/covers/generated/dc-s85-navigating-conflict-across-difference.jpg", alt: "Under an arched wooden shelter set with folding chairs, a bearded man and a red-haired woman talk while another man holds stacked chairs." },
  "dc-s86-giving-and-receiving-feedback-across-cultures": { src: "/images/covers/generated/dc-s86-giving-and-receiving-feedback-across-cultures.jpg", alt: "In a dental exam room, an Asian woman in blue scrubs talks with a young Black man in green scrubs who listens thoughtfully." },
  "dc-s87-intercultural-development-for-staff": { src: "/images/covers/generated/dc-s87-intercultural-development-for-staff.jpg", alt: "By a cabin wood stove, a woman in a hijab laughs as an older man helps with her snowy boot and another man pours drinks." },
  "dc-s88-cultural-intelligence-cq-in-daily-work": { src: "/images/covers/generated/dc-s88-cultural-intelligence-cq-in-daily-work.jpg", alt: "In a dairy barn lined with cows, a Black woman, a young man and an older man in overalls talk beside a laptop." },
  "dc-s91-using-an-equity-lens-in-your-work": { src: "/images/covers/generated/dc-s91-using-an-equity-lens-in-your-work.jpg", alt: "A Black man and a woman review a printed page together at a counter in an empty training room." },
  "dc-s92-equity-in-policy-writing-and-guidance": { src: "/images/covers/stock-people-13.jpg", alt: "Two people point to passages in a printed document." },
  "dc-s93-equity-in-data-analysis": { src: "/images/covers/generated/dc-s93-equity-in-data-analysis.jpg", alt: "In a shelter hall full of cots, a woman kneels beside an older man wrapped in a blanket as a Black man holds a clipboard." },
  "dc-s94-understanding-disparities-in-hcbs-access": { src: "/images/covers/dsd-minnesota-service-system.jpg", alt: "Several people wait in chairs in a public service lobby while a receptionist works at the desk." },
  "dc-s96-equity-in-provider-and-lead-agency-communication": { src: "/images/covers/generated/dc-s96-equity-in-provider-and-lead-agency-communication.jpg", alt: "A Black man in a blue shirt and a woman review binders of documents together at a desk beside a desk phone." },
  "dc-s97-equity-in-training-design": { src: "/images/covers/stock-people-08.jpg", alt: "Attendees at a long conference table watch a presenter at the front of the room." },
  "dc-s98-trauma-informed-practice-for-staff": { src: "/images/covers/di-de-escalation.webp", alt: "A staff member listens calmly to a man in a quiet room with tissues and water on the table." },
  "dc-t1-what-makes-a-dsd-team-inclusive": { src: "/images/covers/generated/dc-t1-what-makes-a-dsd-team-inclusive.jpg", alt: "Coworkers sit in a circle of chairs in a training room with coffee and pastries as a Black woman with curly hair speaks." },
  "dc-t100-keeping-culture-strong-through-turnover-and-chan": { src: "/images/covers/generated/dc-t100-keeping-culture-strong-through-turnover-and-chan.jpg", alt: "Outside a brick building, a woman in a headscarf, an older woman and a Black man with a shovel plant a young tree." },
  "dc-t11-building-trust-on-a-team": { src: "/images/covers/generated/dc-t11-building-trust-on-a-team.jpg", alt: "A man in a blue shirt hands a folder to a smiling Asian woman at her cubicle in a sunny open office." },
  "dc-t13-creating-psychological-safety-as-a-leader": { src: "/images/covers/generated/dc-t13-creating-psychological-safety-as-a-leader.jpg", alt: "An Asian woman leans on a conference table to speak as a man in a plaid shirt gestures and coworkers with laptops listen." },
  "dc-t14-welcoming-new-team-members": { src: "/images/covers/intercultural-competence-no-score.jpg", alt: "Four colleagues chat and laugh over coffee in an office hallway." },
  "dc-t15-including-quieter-voices": { src: "/images/covers/generated/dc-t15-including-quieter-voices.jpg", alt: "An older Black woman reads from a handwritten page at the head of a conference table as coworkers with coffee cups listen." },
  "dc-t19-rebuilding-trust-after-a-setback": { src: "/images/covers/generated/dc-t19-rebuilding-trust-after-a-setback.jpg", alt: "A Black man leans over a table to hand a paper to an older Black woman who rests her head in her hand." },
  "dc-t2-culture-is-what-we-do-every-day": { src: "/images/covers/generated/dc-t2-culture-is-what-we-do-every-day.jpg", alt: "Coworkers chat in an office kitchen as an older man pours coffee for a Black woman, lunch bags on the counter." },
  "dc-t20-trust-during-uncertainty-and-change": { src: "/images/covers/generated/dc-t20-trust-during-uncertainty-and-change.jpg", alt: "A Black woman in a navy suit faces a room of seated staff as a Black man stands and raises his hand to speak." },
  "dc-t21-how-teams-form-and-grow": { src: "/images/covers/generated/dc-t21-how-teams-form-and-grow.jpg", alt: "Coworkers laugh and share sandwiches at a picnic table under trees outside a large stone building." },
  "dc-t22-launching-a-new-team-or-workgroup": { src: "/images/covers/stock-people-12.jpg", alt: "Four colleagues stack their hands together in a team huddle." },
  "dc-t23-writing-a-team-agreement": { src: "/images/covers/generated/dc-t23-writing-a-team-agreement.jpg", alt: "A woman at a blank flip chart leads a meeting as a man in a blue shirt gestures and coworkers listen around a conference table." },
  "dc-t24-clarifying-roles-and-responsibilities": { src: "/images/covers/generated/dc-t24-clarifying-roles-and-responsibilities.jpg", alt: "A man points at a hand-drawn flowchart on a whiteboard as a woman holding a red marker looks on." },
  "dc-t25-fair-distribution-of-work": { src: "/images/covers/disability-and-language.jpg", alt: "Two colleagues sit across a desk with two stacks of paperwork between them." },
  "dc-t26-recognizing-hidden-and-invisible-work": { src: "/images/covers/generated/dc-t26-recognizing-hidden-and-invisible-work.jpg", alt: "In an office copy room, a Black woman holding a binder smiles at a coworker who stands with a hand on his chest." },
  "dc-t27-strengths-based-teams": { src: "/images/covers/generated/dc-t27-strengths-based-teams.jpg", alt: "In a gym, a Black woman holding a folder directs volunteers spreading white cloths over tables while a man carries a folding chair." },
  "dc-t28-inclusive-goal-setting": { src: "/images/covers/generated/dc-t28-inclusive-goal-setting.jpg", alt: "A group in knit hats, including a woman in a hijab and a Black man, stack beach stones into a cairn on a pebbly lakeshore." },
  "dc-t29-team-charters-for-cross-unit-projects": { src: "/images/covers/generated/dc-t29-team-charters-for-cross-unit-projects.jpg", alt: "An Asian woman and an older woman shake hands across a round table in a bright atrium as colleagues holding folders look on." },
  "dc-t3-belonging-at-work-what-it-is-and-why-it-matters": { src: "/images/courses/equity-vs-equality/l6-b.webp", alt: "Five colleagues walk and talk together down a bright hallway, one using a power wheelchair." },
  "dc-t30-closing-out-a-project-well": { src: "/images/covers/generated/dc-t30-closing-out-a-project-well.jpg", alt: "Coworkers applaud as a young Asian woman hands a potted succulent to a smiling older woman beside stacked moving boxes." },
  "dc-t31-communication-styles-at-work": { src: "/images/courses/equity-vs-equality/l3-b.webp", alt: "Three colleagues talk at a round table, two of them gesturing with their hands." },
  "dc-t32-listening-to-understand": { src: "/images/covers/brain-injury.jpg", alt: "A woman and an older man listen to each other over coffee at a wooden table." },
  "dc-t33-cultural-differences-in-team-communication": { src: "/images/covers/generated/dc-t33-cultural-differences-in-team-communication.jpg", alt: "An older woman hands a paper over a cubicle wall to a smiling young Asian woman at a desk with family photos." },
  "dc-t34-clear-and-kind-written-communication": { src: "/images/covers/generated/dc-t34-clear-and-kind-written-communication.jpg", alt: "An older man on his front steps smiles with relief over a letter, hand on his chest, as his wife leans in." },
  "dc-t35-tone-in-digital-messages": { src: "/images/covers/viewpoint-wellbeing-surveys.jpg", alt: "A man types on a laptop at his cubicle desk." },
  "dc-t38-checking-assumptions-before-you-react": { src: "/images/covers/generated/dc-t38-checking-assumptions-before-you-react.jpg", alt: "A man holding folders and a woman in a blue hijab and gray blazer talk face to face by office elevators." },
  "dc-t39-sharing-difficult-news-with-a-team": { src: "/images/covers/generated/dc-t39-sharing-difficult-news-with-a-team.jpg", alt: "A woman in a hijab sits at the head of a conference table speaking to colleagues in suits, a city skyline behind her." },
  "dc-t4-respectful-workplace-policy-in-team-life": { src: "/images/covers/generated/dc-t4-respectful-workplace-policy-in-team-life.jpg", alt: "In a barn lined with hay bales, a woman in a hijab prays on a prayer rug while three coworkers talk near the open door." },
  "dc-t40-asking-for-and-offering-help": { src: "/images/courses/equity-analysis-toolkit/cover.webp", alt: "Three women gather around a laptop as one leans in to help." },
  "dc-t41-planning-inclusive-meetings": { src: "/images/covers/generated/dc-t41-planning-inclusive-meetings.jpg", alt: "A woman arranges wooden folding chairs in a circle while a man sets water pitchers on a side table in a sunlit meeting room." },
  "dc-t42-facilitating-meetings-where-everyone-contributes": { src: "/images/covers/generated/dc-t42-facilitating-meetings-where-everyone-contributes.jpg", alt: "A diverse group of colleagues, some holding clipboards, stand in a circle talking in a city plaza near a fountain and pigeons." },
  "dc-t43-accessible-meetings-for-all-abilities": { src: "/images/covers/generated/dc-t43-accessible-meetings-for-all-abilities.jpg", alt: "An older Asian man who wears a behind-the-ear hearing aid speaks at a community meeting as a woman and other attendees listen." },
  "dc-t44-rotating-meeting-roles": { src: "/images/covers/generated/dc-t44-rotating-meeting-roles.jpg", alt: "A standing man passes an item to a smiling woman at a conference table as two seated colleagues look on." },
  "dc-t45-making-decisions-together": { src: "/images/covers/cq-eritrean-minnesota.webp", alt: "Four colleagues sort colored cards together on a table." },
  "dc-t46-being-clear-about-how-a-decision-will-be-made": { src: "/images/covers/generated/dc-t46-being-clear-about-how-a-decision-will-be-made.jpg", alt: "A man draws a diagram of circles and arrows on a glass wall as three colleagues at a conference table watch." },
  "dc-t47-disagreeing-well-in-meetings": { src: "/images/covers/generated/dc-t47-disagreeing-well-in-meetings.jpg", alt: "Two women and two men face each other across a conference table in a serious discussion, one woman leaning forward to make a point." },
  "dc-t48-avoiding-groupthink": { src: "/images/covers/generated/dc-t48-avoiding-groupthink.jpg", alt: "Five colleagues walk along a riverside trail with a city skyline behind them as one man points ahead." },
  "dc-t49-following-up-so-meetings-lead-to-action": { src: "/images/covers/generated/dc-t49-following-up-so-meetings-lead-to-action.jpg", alt: "A woman at a laptop and a Black man writing in a notebook work side by side at a conference table before a blank whiteboard." },
  "dc-t5-naming-your-team-s-unwritten-rules": { src: "/images/covers/generated/dc-t5-naming-your-team-s-unwritten-rules.jpg", alt: "A woman lays out blank cards on a table while a man holds up two cards and two colleagues watch." },
  "dc-t50-fewer-better-meetings": { src: "/images/covers/generated/dc-t50-fewer-better-meetings.jpg", alt: "Four colleagues holding notebooks and a tablet stand talking around a table by a tall window in an office." },
  "dc-t51-working-well-on-a-hybrid-team": { src: "/images/covers/generated/dc-t51-working-well-on-a-hybrid-team.jpg", alt: "A Black woman wearing headphones gestures as she talks with an older man on a laptop video call at her home desk." },
  "dc-t52-telework-at-the-state-of-minnesota": { src: "/images/covers/generated/dc-t52-telework-at-the-state-of-minnesota.jpg", alt: "A man in a headset talks on a call in a wood-paneled home office as a dog sleeps nearby and snow lies outside." },
  "dc-t53-leading-hybrid-teams-fairly": { src: "/images/covers/generated/dc-t53-leading-hybrid-teams-fairly.jpg", alt: "A woman with a backpack and a Black man holding a water bottle talk beside a park playground where children play." },
  "dc-t54-hybrid-meeting-practices": { src: "/images/covers/generated/dc-t54-hybrid-meeting-practices.jpg", alt: "In a conference room, a man stands beside a screen showing four remote colleagues on video while four people sit at a table with microphones." },
  "dc-t55-building-connection-on-a-hybrid-team": { src: "/images/covers/generated/dc-t55-building-connection-on-a-hybrid-team.jpg", alt: "Coworkers share breakfast in an office kitchen as a man flips pancakes on a griddle and a woman in a hijab pours orange juice." },
  "dc-t56-team-norms-for-chat-email-and-response-times": { src: "/images/covers/generated/dc-t56-team-norms-for-chat-email-and-response-times.jpg", alt: "Four colleagues laugh and talk around a table in a bright office lounge, their phones resting on the tabletop." },
  "dc-t57-onboarding-new-employees-on-hybrid-teams": { src: "/images/covers/generated/dc-t57-onboarding-new-employees-on-hybrid-teams.jpg", alt: "A woman in a winter coat shakes hands with a smiling young man in a knit hat and backpack at a snowy office entrance." },
  "dc-t58-visibility-and-fairness-in-hybrid-work": { src: "/images/covers/generated/dc-t58-visibility-and-fairness-in-hybrid-work.jpg", alt: "A young man and an older woman holding an open binder talk across a low table with two laptops in an office lounge." },
  "dc-t59-accessibility-in-microsoft-teams": { src: "/images/covers/generated/dc-t59-accessibility-in-microsoft-teams.jpg", alt: "A laughing woman with an earbud reads a refreshable braille display in front of an open laptop, a folded white cane on her desk." },
  "dc-t6-team-values-that-guide-real-decisions": { src: "/images/covers/generated/dc-t6-team-values-that-guide-real-decisions.jpg", alt: "A woman speaks while a man listens beside her at a table, each with a tall stack of bound papers." },
  "dc-t60-respecting-boundaries-and-time": { src: "/images/covers/generated/dc-t60-respecting-boundaries-and-time.jpg", alt: "A woman in a coat with a shoulder bag pauses to talk with a man holding a folder in an office at sunset." },
  "dc-t61-healthy-conflict-on-teams": { src: "/images/covers/generated/dc-t61-healthy-conflict-on-teams.jpg", alt: "Colleagues sit on sofas around a plant-filled room as a woman and a man talk animatedly in chairs at the center." },
  "dc-t62-early-conversations-before-conflict-grows": { src: "/images/covers/generated/dc-t62-early-conversations-before-conflict-grows.jpg", alt: "A woman and a man walk side by side, talking, through a sunlit level of a parking garage." },
  "dc-t63-peer-to-peer-feedback": { src: "/images/covers/russian-speaking-minnesota.webp", alt: "A woman explains a document to a colleague at his desk." },
  "dc-t64-feedback-across-power-differences": { src: "/images/covers/humility-vs-checklist.jpg", alt: "A woman and a man have a serious face-to-face conversation at a desk." },
  "dc-t65-separating-intent-and-impact": { src: "/images/covers/generated/dc-t65-separating-intent-and-impact.jpg", alt: "In a brick hall with arched windows, a man with his hand on his chest speaks to a woman who stands with crossed arms." },
  "dc-t66-supporting-a-team-after-a-harmful-incident": { src: "/images/covers/generated/dc-t66-supporting-a-team-after-a-harmful-incident.jpg", alt: "A Black man listens as a Black woman speaks with open hands, the two seated in a quiet office with a tissue box nearby." },
  "dc-t67-team-repair-conversations": { src: "/images/covers/generated/dc-t67-team-repair-conversations.jpg", alt: "In a bicycle repair shop, an older woman in an apron and a man holding a wrench talk over a bike as coworkers work nearby." },
  "dc-t68-when-to-seek-outside-help": { src: "/images/covers/generated/dc-t68-when-to-seek-outside-help.jpg", alt: "An older Black woman gestures as she talks with a man taking notes on a yellow legal pad at a round table." },
  "dc-t69-conflict-between-teams-and-units": { src: "/images/covers/generated/dc-t69-conflict-between-teams-and-units.jpg", alt: "Six colleagues lean over a large floor plan spread across a conference table with laptops and binders." },
  "dc-t7-everyone-shapes-culture-not-just-leaders": { src: "/images/covers/generated/dc-t7-everyone-shapes-culture-not-just-leaders.jpg", alt: "At a front desk, a young Black man greets an older woman visitor with a handshake as a smiling colleague holding folders looks on." },
  "dc-t70-gossip-cliques-and-exclusion": { src: "/images/covers/generated/dc-t70-gossip-cliques-and-exclusion.jpg", alt: "Coworkers eat lunch at long tables in a busy break room as a man stands chatting with one group." },
  "dc-t73-breaking-down-silos": { src: "/images/covers/dsd-service-coordination.jpg", alt: "Four colleagues holding folders talk in a glass-walled office corridor." },
  "dc-t74-shared-ownership-of-cross-unit-work": { src: "/images/covers/generated/dc-t74-shared-ownership-of-cross-unit-work.jpg", alt: "A Black woman and a man laugh together as they review papers side by side at a shared cubicle desk." },
  "dc-t76-cross-unit-communication-habits": { src: "/images/covers/generated/dc-t76-cross-unit-communication-habits.jpg", alt: "A Black woman holding a tablet and a man wearing an ID badge talk as they walk down a glass-walled office hallway." },
  "dc-t77-coordinating-policy-changes-across-units": { src: "/images/covers/generated/dc-t77-coordinating-policy-changes-across-units.jpg", alt: "Five colleagues fit together pieces of a large, colorful jigsaw puzzle on a wooden table in a stone-walled lodge." },
  "dc-t78-communities-of-practice-at-dsd": { src: "/images/covers/colombian-minnesota.webp", alt: "Four people share ideas around a library table with laptops and notes." },
  "dc-t79-working-with-shared-services": { src: "/images/covers/generated/dc-t79-working-with-shared-services.jpg", alt: "A man in a winter coat and a Black worker in an orange safety jacket holding a snow shovel share coffee on a snowy sidewalk." },
  "dc-t8-leaders-as-culture-carriers": { src: "/images/covers/generated/dc-t8-leaders-as-culture-carriers.jpg", alt: "In a busy cubicle office, a smiling woman hands a small box to a seated man at his desk." },
  "dc-t80-resolving-cross-unit-priority-conflicts": { src: "/images/covers/generated/dc-t80-resolving-cross-unit-priority-conflicts.jpg", alt: "Two women lean over printed bar charts spread on a table, each pointing to the data." },
  "dc-t81-interagency-collaboration-basics": { src: "/images/covers/dsd-early-adversity-resilience.jpg", alt: "Three professionals greet each other with a handshake outside a building." },
  "dc-t83-partnering-with-counties-and-lead-agencies": { src: "/images/covers/generated/dc-t83-partnering-with-counties-and-lead-agencies.jpg", alt: "In a homey sitting room with geraniums on the windowsill, a man and a woman greet an older couple with handshakes." },
  "dc-t85-working-with-providers-as-partners": { src: "/images/covers/generated/dc-t85-working-with-providers-as-partners.jpg", alt: "An older Asian woman in a cardigan speaks as a Black woman and a bearded man listen closely in a living room." },
  "dc-t88-managing-power-differences-in-partnerships": { src: "/images/covers/generated/dc-t88-managing-power-differences-in-partnerships.jpg", alt: "A woman in a hijab speaks with open hands across a sunlit table to a man who listens with his hand on his chin." },
  "dc-t89-joint-workgroups-and-task-forces": { src: "/images/covers/generated/dc-t89-joint-workgroups-and-task-forces.jpg", alt: "Six colleagues, including a woman in scrubs, gather around a white architectural model of a building complex on a worktable." },
  "dc-t9-assessing-your-team-s-culture": { src: "/images/covers/generated/dc-t9-assessing-your-team-s-culture.jpg", alt: "A young man and an older woman study rows of small cards laid out on a long meeting table." },
  "dc-t90-keeping-partners-informed-and-closing-the-loop": { src: "/images/covers/generated/dc-t90-keeping-partners-informed-and-closing-the-loop.jpg", alt: "A woman holds out a sheet of paper to a smiling baker standing behind trays of conchas in a bakery." },
  "dc-t91-recognition-that-is-fair-and-meaningful": { src: "/images/covers/generated/dc-t91-recognition-that-is-fair-and-meaningful.jpg", alt: "Beneath a whale skeleton in a museum hall, colleagues at banquet tables applaud a Black woman and a man standing at the front." },
  "dc-t93-employee-resource-groups-at-the-state-of-minneso": { src: "/images/covers/generated/dc-t93-employee-resource-groups-at-the-state-of-minneso.jpg", alt: "Staff browse and chat at tables lined with blank cards and papers in a bright, columned hall." },
  "dc-t94-mentoring-and-peer-learning": { src: "/images/covers/generated/dc-t94-mentoring-and-peer-learning.jpg", alt: "In a glass booth above a conference hall, an older Black woman and a young Asian man face each other, gesturing with raised index fingers." },
  "dc-t95-career-growth-conversations": { src: "/images/covers/cq-sudanese-south-sudanese-minnesota.webp", alt: "A woman takes notes as a young man talks with her across a desk." },
  "dc-t96-team-wellbeing-and-sustainable-workloads": { src: "/images/covers/generated/dc-t96-team-wellbeing-and-sustainable-workloads.jpg", alt: "Four coworkers stand on mats and stretch their arms overhead in a bright, plant-filled room." },
  "dc-t97-supporting-each-other-through-hard-work": { src: "/images/covers/generated/dc-t97-supporting-each-other-through-hard-work.jpg", alt: "Two men sitting beside a woman on a couch comfort her as she covers her face with her hand in a dim lounge." },
  "dc-t98-using-engagement-survey-results-with-your-team": { src: "/images/covers/generated/dc-t98-using-engagement-survey-results-with-your-team.jpg", alt: "A woman drops a marble into one of three glass jars as three colleagues look on beside a sunny window." },
  "dc-t99-measuring-team-culture-over-time": { src: "/images/covers/generated/dc-t99-measuring-team-culture-over-time.jpg", alt: "A woman gestures toward a stack of reports while a Black man traces a line chart on printed pages at a table." },
  "di-inclusive-policy-procurement-technology": { src: "/images/courses/equity-vs-equality/l2-b.webp", alt: "A man wearing headphones and dark glasses reads a braille display connected to a laptop." },
  "di-leadership-case-for-inclusion": { src: "/images/covers/generated/di-leadership-case-for-inclusion.jpg", alt: "A Black man with a guide dog resting at his feet gestures as he speaks with three colleagues in a high-rise conference room." },
  "di-measuring-culture-and-sustained-progress": { src: "/images/covers/generated/di-measuring-culture-and-sustained-progress.jpg", alt: "An older Asian man in dark glasses walks with a yellow Labrador guide dog across a concrete walkway as a smiling woman follows." },
  "di-models-and-perspectives": { src: "/images/covers/generated/di-models-and-perspectives.jpg", alt: "A Black woman and an Asian woman sign to each other in a hallway while workers fit a glass panel nearby." },
  "dsd-positive-supports": { src: "/images/covers/generated/dsd-positive-supports.jpg", alt: "A young Black man wearing over-ear headphones arranges blank cards on a board at a kitchen table as a smiling woman sits beside him." },
  "ei-conversations-and-leadership": { src: "/images/covers/generated/ei-conversations-and-leadership.jpg", alt: "A woman in a headscarf raises a hand as she speaks to a man listening intently in a cluttered office." },
  "ei-understanding-emotions": { src: "/images/covers/generated/ei-understanding-emotions.jpg", alt: "A woman with a tense expression rests her hand on her desk phone as an older colleague leans in to check on her." },
  "family-and-natural-support-systems": { src: "/images/covers/family-natural-supports.jpg", alt: "Three adults talk warmly over coffee at a kitchen table." },
  "gc-accessibility-barrier-remediation": { src: "/images/covers/generated/gc-accessibility-barrier-remediation.jpg", alt: "A woman in glasses holds a handheld video magnifier as a Black man gestures toward glass doors where a worker applies orange contrast strips." },
  "gc-accessibility-program-governance": { src: "/images/covers/vietnamese-minnesota.webp", alt: "A staff member with a tablet checks accessibility signs beside an elevator." },
  "gc-accountability-public-service": { src: "/images/covers/generated/gc-accountability-public-service.jpg", alt: "A Black woman in a winter coat and lanyard holds a folder as she talks with an older man seated at his office desk." },
  "gc-advising-decision-makers": { src: "/images/covers/generated/gc-advising-decision-makers.jpg", alt: "A man points to papers on a small round table as a woman listens thoughtfully, pen to her chin, in a book-lined office." },
  "gc-civil-rights-federally-funded-programs": { src: "/images/covers/generated/gc-civil-rights-federally-funded-programs.jpg", alt: "A Black woman with a lanyard crouches to check a low door button at a lobby entrance as a man leans over a counter." },
  "gc-classification-pay-equity": { src: "/images/covers/generated/gc-classification-pay-equity.jpg", alt: "A woman points to highlighted text in a document as a man in glasses reviews a thick binder across the desk." },
  "gc-coaching-conversations": { src: "/images/covers/generated/gc-coaching-conversations.jpg", alt: "A Black supervisor sits relaxed on a museum bench as a young Latina caseworker considers his question beside a large abstract painting." },
  "gc-delegation-and-development": { src: "/images/covers/generated/gc-delegation-and-development.jpg", alt: "In a file room lined with shelves of folders, a woman gestures as she explains something to a man holding a thick folder." },
  "gc-disability-employment-goals": { src: "/images/covers/generated/gc-disability-employment-goals.jpg", alt: "A smiling man wearing over-ear headphones sits at his cubicle desk as a Black woman crouches beside him to talk." },
  "gc-faith-in-minnesota": { src: "/images/covers/generated/gc-faith-in-minnesota.jpg", alt: "A woman in a hijab, a man in a turban, a man in a kippah and a clergyman in a collar talk at a table." },
  "gc-guardianship-supported-decisions": { src: "/images/covers/generated/gc-guardianship-supported-decisions.jpg", alt: "An older woman with Down syndrome looks through photos of homes at a kitchen table as a younger Asian woman sits beside her." },
  "gc-integration-mandate-practice": { src: "/images/covers/generated/gc-integration-mandate-practice.jpg", alt: "Seen in a salon mirror, a laughing woman gets her hair cut beside her forearm crutches while her support worker waits behind her." },
  "gc-knowledge-and-continuity": { src: "/images/courses/equity-vs-equality/l1-a.webp", alt: "A woman holding a paper and an older man holding a tablet review work together at a desk." },
  "gc-leading-culture-at-scale": { src: "/images/covers/generated/gc-leading-culture-at-scale.jpg", alt: "A large crowd of staff talk at round tables in a spacious brick hall with tall arched windows." },
  "gc-leading-with-purpose": { src: "/images/covers/generated/gc-leading-with-purpose.jpg", alt: "An older man and a Black woman holding a tablet walk together along a riverside path in autumn." },
  "gc-leading-without-authority": { src: "/images/covers/generated/gc-leading-without-authority.jpg", alt: "A Black woman with a lanyard sketches a diagram on paper for an older man in glasses at a counter in a busy lobby." },
  "gc-role-design-qualifications": { src: "/images/covers/generated/gc-role-design-qualifications.jpg", alt: "A woman writes notes while a man rests his chin on his hand, reading at a desk in a small office with binders." },
  "gc-setting-direction": { src: "/images/covers/generated/gc-setting-direction.jpg", alt: "Colleagues holding coffee gather to talk among office cubicles as a young Black man raises his hand to speak." },
  "gc-sustaining-the-work": { src: "/images/covers/gc-sustaining-the-work.webp", alt: "Five colleagues listen to one another around a round table with notebooks and plants." },
  "gc-systems-thinking": { src: "/images/covers/generated/gc-systems-thinking.jpg", alt: "A woman in a hijab draws arrows between sticky notes on a paper-covered wall while coworkers sort notes at tables nearby." },
  "gc-workforce-change-equity": { src: "/images/covers/generated/gc-workforce-change-equity.jpg", alt: "An Asian man who uses a forearm crutch talks with a Black woman as two workers set up a standing desk and kneeling chair." },
  "ipe-02-disability-culture-justice": { src: "/images/covers/generated/ipe-02-disability-culture-justice.jpg", alt: "A young woman with Down syndrome speaks at a meeting table as an Asian man using forearm crutches and a woman in a wheelchair listen." },
  "ipe-16-digital-equity-technology": { src: "/images/covers/ipe-16-digital-equity-technology.webp", alt: "A man uses the tactile keypad of an accessible self-service kiosk with headphones attached." },
  "ipe-23-lgbtqia2s-inclusion-privacy": { src: "/images/covers/generated/ipe-23-lgbtqia2s-inclusion-privacy.jpg", alt: "A person with long hair in a plaid shirt fills out a form as a gray-haired person points to a line on it." },
  "ipe-24-religion-spirituality-practice": { src: "/images/covers/generated/ipe-24-religion-spirituality-practice.jpg", alt: "Ethiopian Orthodox worshippers in white shawls gather outdoors as a priest holds an ornate cross near a table of injera under a red umbrella." },
  "lgbtq-inclusion-in-disability-services": { src: "/images/covers/generated/lgbtq-inclusion-in-disability-services.jpg", alt: "A woman in a manual wheelchair holds a bouquet tied with a rainbow ribbon and clasps hands with her kneeling girlfriend in a flower shop." },
  "sm-backing-your-supervisors": { src: "/images/covers/generated/sm-backing-your-supervisors.jpg", alt: "An older Black man leans in to talk with a thoughtful woman seated at a cluttered office desk with a phone and open notebook." },
  "sm-calibration": { src: "/images/covers/generated/sm-calibration.jpg", alt: "Three colleagues review rows of documents laid out across a conference table as one man points to a page." },
  "sm-corrective-action": { src: "/images/covers/dsd-communication-methods.jpg", alt: "Three people hold a serious meeting at a table with tablets in front of them." },
  "sm-deaf-deafblind-hoh": { src: "/images/covers/generated/sm-deaf-deafblind-hoh.jpg", alt: "A Deaf employee signs hello to a supervisor as a DeafBlind colleague stands with a white cane and a coworker wearing a hearing aid laughs." },
  "sm-fair-oversight": { src: "/images/covers/generated/sm-fair-oversight.jpg", alt: "A man holding a folder and a woman talk as they walk through a dining room where older adults sit at round tables." },
  "sm-first-week": { src: "/images/covers/puerto-rican-minnesota.webp", alt: "A smiling man carries folders down an office hallway." },
  "sm-senior-leader-sessions": { src: "/images/covers/generated/sm-senior-leader-sessions.jpg", alt: "Five leaders, including a man in a kufi, sit in leather chairs by a stone fireplace in a log lodge as a Black woman speaks." },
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
