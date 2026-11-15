# Gurukul Stories 🪷

Cute, animated, kid-friendly retellings of Vedic stories and teachings — set in a living forest gurukul with
rishis, students, swaying trees, birds, butterflies and (at night) fireflies.

**First scroll: the Ashtavakra Gita.** A boy with eight bends out-thinks a royal court, then teaches King Janaka
who he really is.

## What's in this base version

- **Home** — the forest gurukul and the scroll shelf.
- **My Path** (`/ashtavakra`) — a winding journey map: the *Story Grove* (10 stories) → the *Gate to Gita Hill* →
  the 20 chapters (298 verses). A lotus blooms on each stop you finish; the little rishi sits where you're up to.
- **Stories** — illustrated, paged readers with source badges, plus small interactions: guess-the-riddle,
  climb the 1→13 counting debate, put out the lights (Brihadaranyaka 4.3). Each ends with the *thinking lamp*
  (think before reveal) and “What this story teaches”.
- **Chapters** — Where are we? → Learn (big idea + key verse in Richards’ public-domain translation, Sanskrit
  IAST on tap) → See it (an interactive picture: waves & water, rope & snake, space & jar, gold & bracelets,
  boat & ocean, thought clouds, thorns & tweezers, dream & waking, the watcher) → Think → Try it.
  Chapters 4 & 6 show an “Editions differ” label.
- **Wise words** (diacritic-insensitive search), **Quiz** (kind, explained feedback), **Settings** (night forest,
  calm mode, text size, reset), **For grown-ups** (sources, translation policy, scholarly uncertainties).
- Progress is stored in the browser (`localStorage`) — no accounts, no backend.

## Content status

The stories and per-chapter analogies/reflections/practices are **first-draft retellings** (`draft: true` in
`lib/content/ashtavakra/*.ts`) built from the condensed research. They will be replaced with the full retellings.
Data shapes are final, so content can be swapped without touching the UI.

## Stack

Next.js 16 (App Router, all pages statically generated) + React 19 + TypeScript + Tailwind CSS v4 +
Framer Motion + Zustand (persisted) + Vitest — the same stack as the other projects.

## Running it

```bash
npm install
npm run dev
```

Checks:

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

## Deploying

Import the repo into Vercel (or Netlify / Cloudflare Pages). No environment variables are needed.
