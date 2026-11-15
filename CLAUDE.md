@AGENTS.md

# Grandpa’s Story Bag — Product & UX Principles

Apply these automatically to any UI/UX or content work in this repo.

**Audience:** children (roughly 6–12) learning with a parent or teacher. Everything should feel like a cute,
warm storybook forest — rishis, students, trees, rivers, lotuses — told by Grandpa, never like a dashboard.

**Grandpa:** the narrator. Use his stickers (`<Grandpa mood=…>` / `<GrandpaSays>`, moods in `lib/grandpa.ts`) where
the feeling matches the moment. Every one of the 137 moods must stay in use (a test enforces this).

**Ask Grandpa (chat):** story questions only — anything else gets the fixed replies in `lib/grandpa-replies.ts`, never
model text. Personal details are blocked before sending (`lib/safety.ts`, client and server). Never log questions,
never store chats, keep answers child-safe. Any change here needs a test in `lib/ask-grandpa.test.ts`.

**Content is data.** Story and chapter words live in `content/<collection>/*.md` (source of truth) and are compiled
by `npm run content` into `lib/content/<collection>/generated/`. Staging, interactions and visuals are layered on
in `lib/content/<collection>/*.ts`. The UI never hard-codes teaching text. New collections go in
`lib/content/collections.ts`.

**Faithfulness rules (non-negotiable):**
- Retell in our own words: engaging and simple, but never lose the crux of the original.
- Key verses show our own paraphrase. Richards' public-domain wording is added ONLY when fetched from
  realization.org / Wikisource (or supplied with sources); otherwise it stays TODO. Never reconstruct it from memory.
  Never paste copyrighted modern translations (Nityaswarupananda, Chinmayananda, Byrom, Osho…).
- Every story shows its source. Later tradition is labelled "Later teaching tale — not in the Mahabharata".
- Say "leather-workers / cobblers", never the caste term. Present historical attitudes as history, not teaching.
- Don't invent content. Interactive pages copy their text verbatim from the markdown (a test enforces this).

**Storytelling:** a story is a deck of sliding cards — cover → part title → one card per beat (paragraph) → games →
think → lessons → lotus. Every beat has a hand-picked Grandpa mood (`BEAT_MOODS` in `lib/content/ashtavakra/stories.ts`;
the build fails if counts don't match). Use the full width on desktop: Grandpa narrating on the left, scene + story
map on the right. Chapter overviews use the same card idea (`OverviewDeck`).

**Learning loop:** stories = cards → think (thinking lamp) → reveal → "what this teaches".
Chapters = Where are we? → Learn (big idea + key verse) → See it (interactive picture) → Think → Try it.
Think before reveal. One task per screen. Interactions must teach something.

**Gamification:** a lotus blooms on the journey path only on real completion. No points, coins, streaks or
locks. Small celebration for a story/chapter, bigger only for finishing the Story Grove or the whole Gita.

**Motion:** Framer Motion for UI; CSS/SVG classes (`anim-*` in `app/globals.css`) for the living forest.
Calm mode and `prefers-reduced-motion` pause scenery; components use `useReducedMotion`.

**Accessibility:** 44px targets, keyboard friendly, visible focus, `lang="sa-Latn"` on IAST, aria-live feedback,
works with animation off, no horizontal scroll at 320px.

**Engineering:** run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` after meaningful changes.
