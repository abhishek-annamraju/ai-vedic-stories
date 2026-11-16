import type { Lang } from "./i18n";
import { NAME_MAX, NAME_MIN } from "./account";

/**
 * Grandpa's account messages in Telugu. The server and the name check speak English; the page shows the
 * reader's language. Unknown messages are shown as they are.
 */
const TE: Record<string, string> = {
  "Grandpa can’t find that story name. Check the spelling, or make a new one!": "ఆ కథల పేరు తాతయ్యకు దొరకలేదు. స్పెల్లింగ్ ఒకసారి చూడు, లేదంటే కొత్త పేరు పెట్టుకో!",
  "Grandpa’s notebook is stuck. Please try again.": "తాతయ్య పుస్తకం ఇరుక్కుపోయింది. ఇంకోసారి ప్రయత్నించు.",
  "Grandpa couldn’t reach his notebook. Try again!": "తాతయ్య తన పుస్తకం దగ్గరికి వెళ్ళలేకపోయాడు. మళ్ళీ ప్రయత్నించు!",
  "Let’s pick a different name.": "వేరే పేరు పెట్టుకుందాం.",
  "Saving progress isn’t switched on yet. Your lotuses are still saved on this device.": "ఇంకా దాచిపెట్టే ఏర్పాటు మొదలవలేదు. నీ తామర పువ్వులు ఈ ఫోన్‌లో మాత్రం భద్రంగా ఉన్నాయి.",
  "Someone already has that name. Try another one!": "ఆ పేరు ఇంకొకరికి ఉంది. వేరేది ప్రయత్నించు!",
  "That looks like a phone number or secret — pick a fun name instead!": "అది ఫోన్ నంబర్ లాగానో, రహస్యం లాగానో ఉంది — సరదా పేరు పెట్టుకో!",
  "That looks like a real person’s name — pick a fun story name instead!": "అది నిజమైన మనిషి పేరులా ఉంది — సరదా కథల పేరు పెట్టుకో!",
  "Type your story name.": "నీ కథల పేరు టైప్ చెయ్యి.",
  "Use one word: just letters (a small number at the end is OK).": "ఒక్క మాటే: ఇంగ్లీష్ అక్షరాలు మాత్రమే (చివర్లో చిన్న నంబర్ పర్లేదు).",
  "Whoa, slow down! Try again in a minute.": "అబ్బో, కొంచెం నెమ్మది! ఒక్క నిమిషం ఆగి మళ్ళీ ప్రయత్నించు.",
  [`Keep it to ${NAME_MAX} letters or fewer.`]: `${NAME_MAX} అక్షరాల లోపే ఉండాలి.`,
  [`Make it at least ${NAME_MIN} letters long.`]: `కనీసం ${NAME_MIN} అక్షరాలు ఉండాలి.`,
};

export function accountMessage(message: string, lang: Lang) {
  return lang === "te" ? (TE[message] ?? message) : message;
}

export const ACCOUNT_MESSAGES_TE = TE;
