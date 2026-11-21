/**
 * The planned order for retelling the Upanishad stories, one at a time — copied from
 * content/upanishads/research/04-retelling-order-misattributions-caveats.md (section 1). These are titles only:
 * the stories themselves are added as markdown retellings, like the Ashtavakra stories.
 */
export interface PlannedStory {
  n: number;
  title: string;
  source: string;
  /** The same in Telugu. */
  te: { title: string; source: string };
}

export const UPANISHAD_PLAN: PlannedStory[] = [
  { n: 1, title: "Uddalaka and the clay: “know one, know all”", source: "Chandogya 6.1", te: { title: "ఉద్దాలకుడు, మట్టి ముద్ద: “ఒక్కటి తెలిస్తే అన్నీ తెలిసినట్టే”", source: "ఛాందోగ్య 6.1" } },
  { n: 2, title: "The banyan seed", source: "Chandogya 6.12", te: { title: "మర్రి విత్తనం", source: "ఛాందోగ్య 6.12" } },
  { n: 3, title: "Salt in water", source: "Chandogya 6.13", te: { title: "నీళ్ళలో ఉప్పు", source: "ఛాందోగ్య 6.13" } },
  { n: 4, title: "Nachiketa and Yama", source: "Katha 1", te: { title: "నచికేతుడు, యముడు", source: "కఠ 1" } },
  { n: 5, title: "The chariot", source: "Katha 1.3", te: { title: "రథం", source: "కఠ 1.3" } },
  { n: 6, title: "Satyakama’s truth", source: "Chandogya 4.4", te: { title: "సత్యకాముడి నిజాయితీ", source: "ఛాందోగ్య 4.4" } },
  { n: 7, title: "Satyakama’s teachers in nature", source: "Chandogya 4.5–4.9", te: { title: "ప్రకృతిలో సత్యకాముడి గురువులు", source: "ఛాందోగ్య 4.5–4.9" } },
  { n: 8, title: "The Yaksha and the blade of grass", source: "Kena 3–4", te: { title: "యక్షుడు, గడ్డిపోచ", source: "కేన 3–4" } },
  { n: 9, title: "Bhrigu and the five layers", source: "Taittiriya 3", te: { title: "భృగువు, ఐదు పొరలు", source: "తైత్తిరీయ 3" } },
  { n: 10, title: "The senses’ contest", source: "Chandogya 5.1 / Prashna 2", te: { title: "ఇంద్రియాల పోటీ", source: "ఛాందోగ్య 5.1 / ప్రశ్న 2" } },
  { n: 11, title: "Indra and Virochana", source: "Chandogya 8.7–8.12", te: { title: "ఇంద్రుడు, విరోచనుడు", source: "ఛాందోగ్య 8.7–8.12" } },
  { n: 12, title: "The three Da’s", source: "Brihadaranyaka 5.2", te: { title: "మూడు “ద”లు", source: "బృహదారణ్యక 5.2" } },
  {
    n: 13,
    title: "The rest of Chandogya 6: honey, rivers, the tree, Gandhara, fasting",
    source: "Chandogya 6.7–6.16",
    te: { title: "ఛాందోగ్యం 6లో మిగతావి: తేనె, నదులు, చెట్టు, గాంధారం, ఉపవాసం", source: "ఛాందోగ్య 6.7–6.16" },
  },
  { n: 14, title: "Sukesha will not lie", source: "Prashna 6.1", te: { title: "సుకేశుడు అబద్ధం చెప్పడు", source: "ప్రశ్న 6.1" } },
  { n: 15, title: "Upakosala and the fires", source: "Chandogya 4.10–4.15", te: { title: "ఉపకోసలుడు, అగ్నులు", source: "ఛాందోగ్య 4.10–4.15" } },
  { n: 16, title: "Maitreyi", source: "Brihadaranyaka 2.4 / 4.5", te: { title: "మైత్రేయి", source: "బృహదారణ్యక 2.4 / 4.5" } },
  { n: 17, title: "Balaki and Ajatashatru", source: "Brihadaranyaka 2.1", te: { title: "బాలాకి, అజాతశత్రువు", source: "బృహదారణ్యక 2.1" } },
  { n: 18, title: "Ushasti and the beans", source: "Chandogya 1.10–1.11", te: { title: "ఉషస్తి, గుగ్గిళ్ళు", source: "ఛాందోగ్య 1.10–1.11" } },
  { n: 19, title: "Narada and Sanatkumara", source: "Chandogya 7", te: { title: "నారదుడు, సనత్కుమారుడు", source: "ఛాందోగ్య 7" } },
  { n: 20, title: "Ashvapati’s universal Self", source: "Chandogya 5.11–5.24", te: { title: "అశ్వపతి చెప్పిన విశ్వాత్మ", source: "ఛాందోగ్య 5.11–5.24" } },
  { n: 21, title: "The contest at Janaka’s court (in several parts)", source: "Brihadaranyaka 3", te: { title: "జనకుడి సభలో పోటీ (కొన్ని భాగాలుగా)", source: "బృహదారణ్యక 3" } },
  { n: 22, title: "A person’s light", source: "Brihadaranyaka 4.3", te: { title: "మనిషికి వెలుగు", source: "బృహదారణ్యక 4.3" } },
  { n: 23, title: "The food that ran away", source: "Aitareya 1.3", te: { title: "పారిపోయిన అన్నం", source: "ఐతరేయ 1.3" } },
  { n: 24, title: "Raikva and Janashruti", source: "Chandogya 4.1–4.3", te: { title: "రైక్వుడు, జానశ్రుతి", source: "ఛాందోగ్య 4.1–4.3" } },
  { n: 25, title: "Jaivali’s five fires, and Chitra’s riddle", source: "Chandogya 5.3 / Kaushitaki 1", te: { title: "జైవలి ఐదు అగ్నులు, చిత్రుడి పొడుపు కథ", source: "ఛాందోగ్య 5.3 / కౌషీతకి 1" } },
  { n: 26, title: "Shuka and Janaka", source: "Maha 2", te: { title: "శుకుడు, జనకుడు", source: "మహా 2" } },
  { n: 27, title: "Annapurna; Paingala; the Muktika scene", source: "Minor Upanishads", te: { title: "అన్నపూర్ణ; పైంగళ; ముక్తిక సన్నివేశం", source: "చిన్న ఉపనిషత్తులు" } },
  {
    n: 28,
    title: "Advanced: Pratardana, Brihadratha, Kali-santarana, Gopala-tapani",
    source: "Kaushitaki 3, Maitri 1, minor texts",
    te: { title: "పెద్దవాళ్ళకు: ప్రతర్దనుడు, బృహద్రథుడు, కలిసంతరణ, గోపాలతాపని", source: "కౌషీతకి 3, మైత్రి 1, చిన్న ఉపనిషత్తులు" },
  },
];
