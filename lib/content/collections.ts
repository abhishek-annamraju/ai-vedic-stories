import type { Collection } from "./types";

/** Every scroll on the gurukul shelf. New collections get added here as their stories arrive. */
export const COLLECTIONS: Collection[] = [
  {
    slug: "ashtavakra",
    title: "Ashtavakra Gita",
    subtitle: "The boy sage and the wise king",
    blurb: "Meet a boy with eight bends who out-thinks a whole royal court — and then teaches a king who he really is.",
    te: {
      title: "అష్టావక్ర గీత",
      subtitle: "బాల ఋషి, తెలివైన రాజు",
      blurb: "ఎనిమిది వంకరలున్న ఒక పిల్లవాడు రాజసభ మొత్తాన్నీ తెలివిలో ఓడిస్తాడు — తర్వాత ఒక రాజుకు, అసలు అతను ఎవరో నేర్పిస్తాడు.",
    },
    available: true,
    href: "/me#path",
  },
  {
    slug: "upanishads",
    title: "Stories from the Upanishads",
    subtitle: "Seekers, teachers and the biggest questions",
    blurb: "A boy who visits Death, a pinch of salt that vanishes in water, a tiny seed that holds a whole banyan tree — the oldest question-and-answer stories of India.",
    available: true,
    href: "/me#upanishads",
    te: {
      title: "ఉపనిషత్తుల కథలు",
      subtitle: "వెతికేవాళ్ళు, గురువులు, అతిపెద్ద ప్రశ్నలు",
      blurb: "యముడి ఇంటికి వెళ్ళిన ఒక పిల్లవాడు, నీళ్ళలో కనిపించకుండా కరిగిపోయే చిటికెడు ఉప్పు, మొత్తం మర్రిచెట్టును తనలో దాచుకున్న ఒక చిన్న విత్తనం — మన దేశంలోని అతి పాత ప్రశ్న-జవాబు కథలు.",
    },
  },
];
