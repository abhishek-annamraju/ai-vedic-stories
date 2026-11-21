@AGENTS.md

# Grandpa’s Story Bag — Product & UX Principles

Apply these automatically to any UI/UX or content work in this repo.

**Audience:** children (roughly 6–12) learning with a parent or teacher. Everything should feel like a cute,
warm storybook forest — rishis, students, trees, rivers, lotuses — told by Grandpa, never like a dashboard.

**Grandpa:** the narrator. Use his stickers (`<Grandpa mood=…>` / `<GrandpaSays>`, moods in `lib/grandpa.ts`) where
the feeling matches the moment. Every one of the 137 moods must stay in use, and every mood must point at a high-resolution sticker (tests enforce this).
No other figures: no cartoon cast or scene drawings — just Grandpa (and the children in his stickers).

**Ask Grandpa (chat):** story questions only — anything else gets the fixed replies in `lib/grandpa-replies.ts`, never
model text. Personal details are blocked before sending (`lib/safety.ts`, client and server). Never log questions,
never store chats, keep answers child-safe. Any change here needs a test in `lib/ask-grandpa.test.ts`.

**Content is data.** Story and chapter words live in `content/<collection>/*.md` (source of truth) and are compiled
by `npm run content` into `lib/content/<collection>/generated/`. Staging, interactions and visuals are layered on
in `lib/content/<collection>/*.ts`. The UI never hard-codes teaching text. New collections go in
`lib/content/collections.ts`. Translations (Telugu now, Hindi next) are markdown twins in `content/<collection>/<lang>/`
with exactly the same structure. In Telugu mode every word changes language except buttons; app words use
`<T en te>` (`components/ui/T.tsx`). The language switch sits at the top right of every page; Telugu is the default.

**Faithfulness rules (non-negotiable):**
- Retell in our own words: engaging and simple, but never lose the crux of the original.
- Key verses show our own paraphrase. Richards' public-domain wording is added ONLY when fetched from
  realization.org / Wikisource (or supplied with sources); otherwise it stays TODO. Never reconstruct it from memory.
  Never paste copyrighted modern translations (Nityaswarupananda, Chinmayananda, Byrom, Osho…).
- Every story shows its source. Later tradition is labelled "Later teaching tale — not in the Mahabharata";
  stories from the minor Upanishads are labelled "Minor Upanishad — later text".
- Say "leather-workers / cobblers", never the caste term. Present historical attitudes as history, not teaching.
- Don't invent content. Interactive pages copy their text verbatim from the markdown (a test enforces this).

**It's a story app, not a learning app.** No quizzes, glossaries, checklists or lesson steps. Everything Grandpa
tells — stories and Gita chapters — is a deck of parchment cards (`lib/deck.ts` → `components/deck/StoryDeck.tsx`):
Grandpa big on the left, the card on the right, Read to me · dots · Next below. A story screen is exactly one screen
tall — never a page scroll (cards shrink their text to fit). One moment per card. Every story beat has a hand-picked Grandpa mood (`BEAT_MOODS` in
`lib/content/ashtavakra/stories.ts` and `lib/content/upanishads/moods.ts`; the build fails if counts don't match). Reaching "The End" completes the story.

**Progress:** a lotus blooms on the path when a story reaches The End. No points, coins, streaks or
locks. Small celebration for a story/chapter, bigger only for finishing the Story Grove or the whole Gita.

**Motion:** Framer Motion for UI; CSS/SVG classes (`anim-*` in `app/globals.css`) for the living forest.
Calm mode and `prefers-reduced-motion` pause scenery; components use `useReducedMotion`.

**Accessibility:** 44px targets, keyboard friendly, visible focus, `lang="sa-Latn"` on IAST, aria-live feedback,
works with animation off, no horizontal scroll at 320px.

**Engineering:** run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` after meaningful changes.
