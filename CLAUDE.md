@AGENTS.md

# Gurukul Stories — Product & UX Principles

Apply these automatically to any UI/UX or content work in this repo.

**Audience:** children (roughly 6–12) learning with a parent or teacher. Everything should feel like a cute,
warm storybook forest gurukul — rishis, students, trees, rivers, lotuses — never like a dashboard.

**Content is data.** All stories, chapters, glossary and quiz live in `lib/content/<collection>/`. The UI never
hard-codes teaching text. New collections are added to `lib/content/collections.ts`.

**Faithfulness rules (non-negotiable):**
- Retell in our own words: engaging and simple, but never lose the crux of the original.
- Verse translations come ONLY from John Richards (public domain), quoted exactly. Partial quotes end with "…".
  Never paste copyrighted modern translations (Nityaswarupananda, Chinmayananda, Byrom, Osho…).
- Every story shows its source. Later tradition is labelled "Later teaching tale — not in the Mahabharata".
- Say "leather-workers / cobblers", never the caste term. Present historical attitudes as history, not teaching.
- Don't invent content. Unknowns are marked (`draft: true`, TODO notes) until the real content arrives.

**Learning loop:** stories = illustrated pages → think (thinking lamp) → reveal → "what this teaches".
Chapters = Where are we? → Learn (big idea + key verse) → See it (interactive picture) → Think → Try it.
Think before reveal. One task per screen. Interactions must teach something.

**Gamification:** a lotus blooms on the journey path only on real completion. No points, coins, streaks or
locks. Small celebration for a story/chapter, bigger only for finishing the Story Grove or the whole Gita.

**Motion:** Framer Motion for UI; CSS/SVG classes (`anim-*` in `app/globals.css`) for the living forest.
Calm mode and `prefers-reduced-motion` pause scenery; components use `useReducedMotion`.

**Accessibility:** 44px targets, keyboard friendly, visible focus, `lang="sa-Latn"` on IAST, aria-live feedback,
works with animation off, no horizontal scroll at 320px.

**Engineering:** run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` after meaningful changes.
