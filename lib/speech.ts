/** Plain words for the speech engine: drop the light markdown the content uses. */
export function toSpeech(blocks: string[]): string {
  return blocks
    .map((b) => b.replace(/^[->]\s+/, "").replace(/\*\*|\*/g, ""))
    .join(". ")
    .replace(/\.\s*\./g, ".");
}
