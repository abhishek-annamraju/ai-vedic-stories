# Gurukul Stories 🪷

Cute, animated, kid-friendly retellings of Vedic stories and teachings — set in a living forest gurukul with
rishis, students, swaying trees, birds, butterflies and (at night) fireflies.

**First scroll: the Ashtavakra Gita.** A boy with eight bends out-thinks a royal court, then teaches King Janaka
who he really is.

## What's in it

- **Home** — the forest gurukul and the scroll shelf.
- **My Path** (`/ashtavakra`) — a winding journey map: the *Story Grove* (13 stories) → the *Gate to Gita Hill* →
  the 20 chapters (298 verses). A lotus blooms on each stop you finish; the little rishi sits where you're up to.
- **Stories** — the full retellings, as illustrated pages with source badges. Three pages are interactive:
  guess Janaka's riddles one at a time, climb the 1→12 counting debate tap by tap, and put out the sun, moon, fire
  and speech to find "the Self itself is his light". Each story ends with the *thinking lamp* (think before
  reveal), then "What this teaches" and the version notes.
- **Chapters** — Where are we? (in one line + where we are in the story) → Learn (overview + every key verse as
  our plain-English paraphrase, Richards' wording where we have it, Sanskrit IAST on tap) → See it (an interactive
  picture of the chapter's analogy: cinema screen, gold, sky & smoke, sugar in milk, space in a room, deep sea,
  monkey & jar, endless to-do list, rented flat, weather, muddy water, child at play, waking from a dream, trying
  to sleep, clear lake, thorns, after the play) → Think → Try it (the daily practice).
  Chapters 4 & 6 show an "Editions differ" label.
- **Wise words** (diacritic-insensitive search), **Quiz**, **Settings** (night forest, calm mode, text size,
  reset), **For grown-ups** (sources, translation policy, scholarly uncertainties).
- Progress is stored in the browser (`localStorage`) — no accounts, no backend.

## Content

The words live in **`content/ashtavakra/*.md`** — the markdown is the source of truth. After editing it:

```bash
npm run content
```

This regenerates `lib/content/ashtavakra/generated/*.json`. Staging (which scene and characters each story page
shows), the three interactive story pages and each chapter's picture are added in
`lib/content/ashtavakra/stories.ts` and `chapters.ts`. Tests check that the app's text matches the markdown
word for word.

**Richards' translation:** only the excerpts supplied with the original research are shown
(`RICHARDS` in `chapters.ts`). The rest are TODO until the text can be fetched from realization.org or
Wikisource (both blocked from the build sandbox) — never fill them in from memory.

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
