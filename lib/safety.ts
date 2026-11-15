/**
 * Child-safety guards for Ask Grandpa. Pure functions, unit-tested, used on BOTH sides:
 *  - in the browser, so personal details are caught before they're even sent, and
 *  - on the server, before anything reaches the model and again on the model's reply.
 *
 * Deliberately cautious: for a children's app it is better to gently refuse a harmless message than to
 * let a phone number, address or name leave the device.
 */

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
// Any run of 7+ digits, allowing spaces, dots, dashes or brackets between them (phone numbers, IDs).
const LONG_NUMBER = /(?:\+?\d[\s().-]*){7,}/;
const URL = /\b(?:https?:\/\/|www\.)\S+|\b[a-z0-9-]+\.(?:com|net|org|in|io|co|app|me|info)\b/i;
const HANDLE = /(?:^|\s)@[A-Za-z0-9_.]{3,}/;
const SELF_IDENTIFYING = [
  /\bmy\s+(?:full\s+|real\s+|first\s+|last\s+|sur)?name\s+(?:is|was|=)/i,
  /\b(?:i\s+am|i'm|im)\s+called\b/i,
  /\bcall\s+me\s+[A-Z]/,
  /\b(?:my|our)\s+(?:home\s+)?address\b/i,
  /\bi\s+(?:live|stay)\s+(?:in|at|on|near)\b/i,
  /\bmy\s+(?:school|class\s+teacher|teacher'?s\s+name|phone|mobile|number|email|password|birthday|date\s+of\s+birth|house|flat|street|city|town|village|pin\s*code|zip)\b/i,
  /\b(?:i\s+am|i'm|im)\s+\d{1,2}\s*(?:years?|yrs?)?(?:\s+old)?\b/i,
  /\bmy\s+(?:mom|mum|mother|dad|father|papa|mama|amma|appa|brother|sister|friend)'?s?\s+(?:name|number|phone|email)\b/i,
  /\bpassword\b/i,
];
const STREET = /\b\d+[,\s]+[A-Za-z][A-Za-z\s]{1,30}\s(?:street|st|road|rd|avenue|ave|lane|ln|nagar|colony|marg|sector|block)\b/i;

export type PersonalInfoKind = "email" | "number" | "link" | "handle" | "self" | "address";

/** Returns what kind of personal detail the text seems to contain, or null if none. */
export function detectPersonalInfo(text: string): PersonalInfoKind | null {
  if (!text) return null;
  if (EMAIL.test(text)) return "email";
  if (LONG_NUMBER.test(text)) return "number";
  if (URL.test(text)) return "link";
  if (HANDLE.test(text)) return "handle";
  if (STREET.test(text)) return "address";
  if (SELF_IDENTIFYING.some((re) => re.test(text))) return "self";
  return null;
}

/** Words that should never appear in a reply to a child. The model is instructed carefully; this is a backstop. */
const NEVER_SAY = [
  /\bf+u+c+k/i,
  /\bs+h+i+t+\b/i,
  /\bb+i+t+c+h/i,
  /\bbastard\b/i,
  /\bsex(?:ual|y)?\b/i,
  /\bporn/i,
  /\bnaked\b/i,
  /\bsuicide\b/i,
  /\bkill\s+(?:yourself|urself)\b/i,
  /\bdrugs?\b/i,
  /\balcohol\b/i,
  /\bgun\b/i,
];

/** True when a model reply is safe to show a child: no personal details, links or adult content. */
export function isSafeReply(text: string): boolean {
  if (!text || text.length > 1200) return false;
  if (detectPersonalInfo(text)) return false;
  return !NEVER_SAY.some((re) => re.test(text));
}

export const MAX_QUESTION_LENGTH = 300;
