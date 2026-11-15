# Grandpa’s Story Bag 🎒

Grandpa opens his old cloth bag and pulls out a story. Cute, animated, kid-friendly retellings of Vedic stories
and teachings, told by a grandpa with 97 faces, in a living forest with rishis, students, swaying trees, birds,
butterflies and (at night) fireflies.

**First scroll: the Ashtavakra Gita.** A boy with eight bends out-thinks a royal court, then teaches King Janaka
who he really is.

## What's in it

- **Story cards** — every story is told as a deck of cute sliding cards: a cover, a title card per part, then one
  card per moment with Grandpa's face for that exact moment (worried, gasping, counting 1-2-3, a happy tear…).
  Swipe, use ← →, or tap Next. On wide screens Grandpa narrates from the left while the scene, who's in it and a
  story map sit on the right. Optional “Read it to me” uses the browser's own speech engine.
- **Grandpa** — the storyteller. His 137 stickers (`public/grandpa/`, named moods in `lib/grandpa.ts`) appear
  wherever the feeling fits: on every story page, reacting inside every chapter picture, in quiz feedback,
  celebrations, settings, the chat and the time-of-day greeting on the home page. A test makes sure every
  sticker is used somewhere. Kids can browse them all in **Grandpa’s sticker book** (`/grandpa`).
- **Ask Grandpa** — a chat that answers ONLY questions about the stories, their characters and teachings (see
  "Ask Grandpa safety" below).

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

## Ask Grandpa safety

`app/api/ask-grandpa/route.ts` → `lib/ask-grandpa.ts`, guards in `lib/safety.ts`, tests in `lib/ask-grandpa.test.ts`.

1. **No personal data leaves the device.** Names, ages, schools, addresses, phone numbers, emails, handles and links
   are caught in the browser and again on the server; such questions never reach the AI.
2. **Story questions only.** The model (Claude Opus 5.5, low effort, structured JSON output) is grounded in the
   app's own story text and must classify every message. Anything not about the stories gets a **fixed** reply
   written in code — the model's own words are only ever shown for on-topic answers.
3. **Child-safe answers.** Short, gentle, grandpa-voiced; answers are re-checked for personal details, links and
   adult words before display. If a child seems sad, scared or unsafe, Grandpa suggests talking to a trusted grown-up.
4. **Nothing stored.** No accounts, no saved chats, questions are never logged; a small per-visitor rate limit.

Server-side refusal fallbacks are enabled (`fallbacks: "default"`), and the 21k-token grounding prompt is cached.

## Stack

Next.js 16 (App Router, all pages statically generated) + React 19 + TypeScript + Tailwind CSS v4 +
Framer Motion + Zustand (persisted) + Vitest + the Claude API (`@anthropic-ai/sdk`) for Ask Grandpa — the same stack
as the other projects.

## Running it

```bash
npm install
cp .env.local.example .env.local   # add ANTHROPIC_API_KEY for Ask Grandpa
npm run dev
```

Checks:

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

## Deploying

Import the repo into Vercel (or Netlify / Cloudflare Pages) and set `ANTHROPIC_API_KEY` in the project’s
environment variables. Everything except Ask Grandpa works without it.

## Stickers

The stickers were cut from the sticker sheets (sheets 6–8 are tile grids: `scripts/sticker-tiles-sheet{6,7,8}.json`;
only the 40 new faces were kept) with `scripts/slice-stickers.py` using hand-measured boxes
(`scripts/sticker-boxes-sheet{1,2,3}.json`), with white backgrounds removed:

```bash
python3 -I scripts/slice-stickers.py public/grandpa sheet1.webp:scripts/sticker-boxes-sheet1.json sheet2.webp:scripts/sticker-boxes-sheet2.json sheet3.webp:scripts/sticker-boxes-sheet3.json
```
