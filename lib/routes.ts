/** Pages where Grandpa is telling a story: they fill exactly one screen, so no footer or floating buttons. */
export function isStoryScreen(pathname: string) {
  return /^\/ashtavakra\/(stories|chapters)\/[^/]+/.test(pathname);
}
