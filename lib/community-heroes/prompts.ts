// Generated copy of scripts/community-hero-prompts.mjs (keep identical apart from types).
// Hero image prompts for the 42 Minnesota Communities briefs.
// Slugs match https://dsd.peopleaccessculture.com/minnesota-communities/<slug>

// Office settings rotate so the set doesn't look repetitive.
const SETTINGS = [
  "gathered and talking in a bright modern office lobby with a reception desk",
  "chatting while waiting by a modern elevator bank",
  "sharing lunch at a table in a modern office cafeteria",
  "in a working meeting around a table in a modern conference room",
  "relaxing and talking in a modern staff lounge with soft seating",
  "talking together in a private office, one seated at a desk and others standing nearby",
];

// Applied to every image.
const STYLE = [
  "Hyper-realistic editorial photograph, indistinguishable from a real photo taken by a professional photographer.",
  "Modern Minnesota state government office, 2020s, clean contemporary interior.",
  "Background is a plain solid painted interior wall. No windows anywhere in the frame, no outdoor or forest views, no mist or fog.",
  "Natural, candid, warm expressions; people genuinely interacting, not posing for the camera.",
  "Contemporary professional and business-casual clothing. Cultural or religious dress only where it is everyday and natural, never costume.",
  "Respectful, dignified, realistic portrayal with natural skin texture and real facial features. No caricature, no exaggeration, no stereotypes.",
  "Mix of ages from mid-20s to 60s and of genders.",
  "Shot on a full-frame camera, 35mm lens, soft even office lighting, shallow depth of field, 16:9 wide composition with space at the top for a page title.",
  "No readable text, signs, logos, name badges with words, or screens showing content. Not depicting any real, identifiable person.",
].join(" ");

// Who appears in each image. Written to show real variety within each community.
export const COMMUNITIES: [string, string, string][] = [
  ["african-american", "African American and Black Minnesotans", "four African American and Black adults with a range of skin tones and hairstyles, including natural hair, locs and short cuts"],
  ["latino", "Latino and Spanish-speaking Minnesotans", "four Latino adults of varied Mexican, Central American, Caribbean and South American ancestry, with a natural range of skin tones from light to dark"],
  ["hmong", "Hmong Minnesotans", "four Hmong American adults, including an elder and young professionals"],
  ["somali", "Somali Minnesotans", "four Somali American adults; two women wearing colorful everyday hijab with professional clothing, two men in business casual"],
  ["karen", "Karen Minnesotans", "four Karen American adults of Southeast Asian (Burmese-Thai border) heritage; one wears a traditional woven Karen top as everyday wear"],
  ["oromo", "Oromo Minnesotans", "four Oromo American adults of East African heritage; one woman wears a light headscarf"],
  ["vietnamese", "Vietnamese Minnesotans", "four Vietnamese American adults including an older man and younger colleagues"],
  ["khmer", "Cambodian (Khmer) Minnesotans", "four Cambodian (Khmer) American adults"],
  ["lao", "Lao Minnesotans", "four Lao American adults"],
  ["arabic-speaking", "Arabic-speaking Minnesotans", "four Arab American adults of varied Middle Eastern and North African heritage; one woman wears a hijab, one does not"],
  ["american", "American culture", "five Americans of clearly different backgrounds: Black, white, Latino, Asian American and Native American colleagues"],
  ["minnesota", "Minnesota culture", "five Minnesotans who reflect the state today: Scandinavian American, Somali American, Hmong American, Black and Latino colleagues"],
  ["european-american", "European American Minnesota", "four European American adults of Scandinavian, German and Irish heritage with varied hair colors and builds"],
  ["alaska-native", "Alaska Native people in Minnesota", "three Alaska Native adults of Yup'ik and Inupiaq heritage in contemporary professional clothing; one wears subtle beaded earrings"],
  ["amharic", "Amharic-speaking Minnesota", "four Ethiopian and Eritrean American adults; one woman wears a white netela shawl over professional clothes"],
  ["bosnian", "Bosnian Minnesota", "four Bosnian American adults of Southeast European heritage; one woman wears a headscarf, others do not"],
  ["burmese", "Burmese Minnesota", "four Burmese American adults; one man wears a longyi as everyday wear"],
  ["chinese", "Chinese Minnesota", "four Chinese American adults, from a recent graduate to a senior manager"],
  ["colombian", "Colombian Minnesota", "four Colombian American adults, including Afro-Colombian and mestizo colleagues"],
  ["cuban", "Cuban Minnesota", "four Cuban American adults, including Afro-Cuban and white Cuban colleagues"],
  ["deaf-deafblind-hard-of-hearing", "Deaf, DeafBlind, and hard of hearing Minnesotans", "a racially diverse group of four colleagues having a lively conversation in American Sign Language; one person is DeafBlind and communicates with a colleague using tactile signing with hands touching; one wears a visible hearing aid"],
  ["ecuadorian", "Ecuadorian Minnesota", "four Ecuadorian American adults, including one woman of Kichwa Indigenous heritage with a long braid"],
  ["ethiopian", "Ethiopian Minnesota", "four Ethiopian American adults with varied skin tones"],
  ["filipino", "Filipino Minnesota", "four Filipino American adults, including a nurse in scrubs visiting colleagues"],
  ["french", "French-speaking Minnesota", "four French-speaking Minnesotans, mostly of West and Central African heritage (Congolese, Cameroonian, Ivorian) plus one Haitian American"],
  ["guatemalan", "Guatemalan Minnesota", "four Guatemalan American adults, including one woman of Maya heritage wearing a woven huipil blouse as everyday wear"],
  ["indian", "Indian (Asian Indian) Minnesota", "four Indian American adults from different regions of India with varied skin tones; one woman wears a kurta"],
  ["japanese", "Japanese Minnesota", "four Japanese American adults of different generations"],
  ["kenyan", "Kenyan Minnesota", "four Kenyan American adults"],
  ["korean", "Korean Minnesota", "four Korean American adults"],
  ["lebanese", "Lebanese Minnesota", "four Lebanese American adults of Mediterranean heritage"],
  ["liberian", "Liberian Minnesota", "four Liberian American adults; one woman wears a fitted dress in a bright African print"],
  ["mexican", "Mexican Minnesota", "four Mexican American adults with a natural range of skin tones, including one of Indigenous Mexican heritage"],
  ["native-american", "Native American Minnesotans", "four Native American adults of Ojibwe and Dakota heritage in contemporary professional clothing; one man has long braided hair, one woman wears subtle beaded earrings"],
  ["nigerian", "Nigerian Minnesota", "four Nigerian American adults; one woman wears a gele head wrap with a professional dress"],
  ["puerto-rican", "Puerto Rican Minnesota", "four Puerto Rican adults, including Afro-Puerto Rican and light-skinned colleagues"],
  ["rural", "Rural and Greater Minnesota (place, not a race)", "a diverse group of five staff in a small-town county human services office in Greater Minnesota: white, Latino, Somali American, Hmong American and Native American colleagues"],
  ["russian-speaking", "Russian-speaking Minnesotans", "four Russian-speaking Minnesotans of Russian, Ukrainian, Kazakh and Uzbek heritage, reflecting varied Slavic and Central Asian features"],
  ["salvadoran", "Salvadoran Minnesota", "four Salvadoran American adults"],
  ["thai", "Thai Minnesota", "four Thai American adults"],
  ["tribal-nations", "Tribal Nations of Minnesota", "four Native American professionals from Minnesota's Ojibwe and Dakota nations meeting as tribal government and agency staff, in contemporary professional clothing; one elder woman wears a ribbon skirt"],
  ["ukrainian", "Ukrainian Minnesota", "four Ukrainian American adults, including a recently arrived younger woman and an older man"],
];

// A few groups also include a colleague with a visible disability, since this is a disability services site.
const DISABILITY_NOTE: Record<string, string> = {
  "african-american": "One person uses a wheelchair.",
  "hmong": "One person uses a forearm crutch.",
  "minnesota": "One person uses a wheelchair.",
  "mexican": "One person uses a white cane.",
  "korean": "One person uses a wheelchair.",
  "european-american": "One person has a visible hearing aid.",
  "rural": "One person uses a wheelchair.",
};

export function buildPrompt(slug: string) {
  const i = COMMUNITIES.findIndex(([s]) => s === slug);
  if (i < 0) throw new Error(`Unknown community: ${slug}`);
  const [, , people] = COMMUNITIES[i];
  const setting = SETTINGS[i % SETTINGS.length];
  return `${people[0].toUpperCase()}${people.slice(1)}, ${setting}. ${DISABILITY_NOTE[slug] ?? ""} ${STYLE}`.replace(/\s+/g, " ").trim();
}

export function altText(slug: string) {
  const i = COMMUNITIES.findIndex(([s]) => s === slug);
  const [, , people] = COMMUNITIES[i];
  const setting = SETTINGS[i % SETTINGS.length];
  const who = people.split(";")[0];
  return `${who[0].toUpperCase()}${who.slice(1)}, ${setting}.`;
}
