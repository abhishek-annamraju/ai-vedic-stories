# Grandpa’s Story Bag 🎒

Grandpa opens his old cloth bag and pulls out a story. Cute, animated, kid-friendly retellings of Vedic stories
and teachings, told by a grandpa with over a hundred faces, in a living forest with swaying trees, birds,
butterflies and (at night) fireflies.

**First scroll: the Ashtavakra Gita.** A boy with eight bends out-thinks a royal court, then teaches King Janaka
who he really is.

## What's in it

A story app — no quizzes, no lessons to tick off. Just Grandpa telling stories.

- **Story cards** — each story fills exactly one screen, with no scrolling: Grandpa, big and high-resolution, on the left
  (peeking over the card on phones), his face changing with every moment; the story on a parchment card with a
  storybook title, a curly divider and a big first letter. Long cards shrink their text to fit. Swipe, use ← →, tap the
  side arrows or Next. Dots show the parts of the story. “Read to me” uses the browser's own speech engine.
  Reaching *The End* blooms a lotus on the path.
- **18 stories** — the full retellings (13 from the Mahabharata, Purana and Upanishad, plus 5 more teaching tales about Janaka). Three cards are little games: Janaka's riddles, the 1→12 counting debate,
  and putting out the lights to find "the Self itself is his light". Each story ends with one question from Grandpa
  and the story's moral.
- **20 Gita chapters** — told the same way: where we are, the big idea, key verses in plain words (Richards' wording
  where we have it, Sanskrit IAST), a picture to play with (cinema screen, gold, sugar in milk, monkey & jar…), one
  question and one small thing to try.
- **Grandpa** — the storyteller, with 137 moods drawn from 118 high-resolution stickers (`public/grandpa/`, `lib/grandpa.ts`). A test makes
  sure every sticker is used somewhere. Kids can browse them all in **Grandpa’s sticker book** (`/grandpa`).
- **Ask Grandpa** — a chat that answers ONLY questions about the stories and their characters (see below).
- **Me** (`/me`): my path of stories and chapters (`#path`), my story bag (`#bag`) and settings (`#settings` —
  night forest, calm mode, text size, reset). The bottom bar is just Home · Me. **For grown-ups** (sources,
  translation policy, scholarly uncertainties). Progress lives in the browser (`localStorage`).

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

## Stories from the Upanishads

57 stories (U01–U57), retold in original plain English in a beginner's order, with Telugu twins. Their path is on the
Me page (`/me#upanishads`, grouped by Upanishad); each story is at `/upanishads/stories/<id>`.

- Words: `content/upanishads/NN-stories-*.md` (converted from the deliveries in `content/upanishads/incoming/`, with
  their app notes applied) and `content/upanishads/te/`. Research catalogue: `content/upanishads/research/`.
- Faces: `lib/content/upanishads/moods.ts` (a hand-picked face per page and per card). Sources: worked out per story
  in `lib/content/upanishads/stories.ts` (the story's own reference + the public-domain translation to check against).
- U43–U57 come from minor Upanishads and carry the badge "Minor Upanishad — later text"; some of their details are
  still to be checked against a translation (noted in each story's version notes and on the grown-ups page).
- Stories share one builder (`lib/content/story-builder.ts`) with the Ashtavakra stories. Short "…said:" lead-ins
  join the card they introduce in this collection.
- Ask Grandpa knows these stories too. Recorded voice: not yet (OpenAI credits); English cards use the device voice.

## Languages (English · తెలుగు)

The **EN | తె** switch sits at the top right of every page. **Telugu is the default**; the choice is remembered on
the device and switches every word in the app to Telugu — stories, chapters, games, Grandpa's voice and replies, the
home page, My Path, Me, the welcome, celebrations and the grown-ups page — **except buttons**, which stay English.

- **Stories and chapters** are markdown twins in `content/ashtavakra/<lang>/` (Telugu: `te/`) with the same pages,
  paragraphs, lists, quotes, key-verse numbers and `~sound effects~`. `npm run content` writes
  `generated/{stories,chapters}.<lang>.json` plus small title maps; `stories.te.ts` / `chapters.te.ts` lay the words
  over the English structure, so every card keeps its Grandpa face and switching mid-story keeps the child's place.
  Only the opened story's translation is sent to the browser. The Telugu is simple spoken Telugu for 6–8-year-olds.
- **Games**: `interactive.te.ts` (copied word for word from the Telugu markdown) and Telugu notices in
  `components/visuals/AnalogyVisual.tsx`.
- **App words**: `<T en="…" te="…" />` / `useTx()` (`components/ui/T.tsx`). Account messages: `lib/account-messages.ts`.
- **Ask Grandpa** answers in Telugu (an extra system instruction after the cached rules), with Telugu fixed replies,
  and catches personal details written in Telugu too (`lib/safety.ts`, tested in `lib/ask-grandpa.test.ts`).
- **Voice**: “Read to me” is English-only for now — the Telugu mode shows no speaker button, and switching to
  Telugu stops any reading. (Telugu clips recorded so far stay in `public/voice/` for when it comes back.) `lib/content/translations.test.ts` checks all of the above.
- **Adding Hindi**: `content/ashtavakra/hi/`, `stories.hi.ts` / `chapters.hi.ts` / `interactive.hi.ts`, `"hi"` in
  `lib/i18n.ts`, a `hi` string next to each `te` one, a Devanagari font in `app/layout.tsx`.

## Admin page (`/admin`)

For the app's owner: every story bag and how it is used — last active, visits (one per 30 quiet minutes), devices
logged in, lotuses in each collection, joined — plus totals (active today / 7 / 30 days, new this week) and the most
finished stories. Set **`ADMIN_PASSKEY`** (any passkey) on the server — for every Vercel environment you use (Production, Preview) — and redeploy; without it the page stays locked. The
passkey unlocks a signed, httpOnly cookie for 12 hours (changing the passkey logs everyone out); tries are limited to
5 a minute and 20 an hour. The page is never linked from the app and is not indexed. Ask Grandpa questions are never
logged, so they are not counted.

## My story bag (saving progress)

`/me` — a child picks a unique one-word story name like “Laddoo” (checked live; Grandpa suggests only free names, adding a small number once a word is taken). To
open the bag on another device they just type that name — no code or password. Their lotuses merge with the device's and
every new one is saved. Real first names (common Indian and English ones) are refused, so the name never identifies a child.

- Stored in Postgres (Neon) via `DATABASE_URL`; tables are created automatically (`lib/server/db.ts`).
- Only the story name and the finished stories/chapters. No real names, emails or
  passwords. Names that look like phone numbers or emails are refused, and “Make one up for me” suggests fun names.
- Anyone who knows a story name can open that bag (it only holds lotuses). Sign-up, log-in and name checks are
  rate-limited per visitor to stop name guessing.
- Without `DATABASE_URL` everything still works and progress stays on the device.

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
cp .env.local.example .env.local   # ANTHROPIC_API_KEY (Ask Grandpa), DATABASE_URL (saving progress)
npm run dev
```

Checks:

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

## Deploying

Import the repo into Vercel and set `ANTHROPIC_API_KEY` and `DATABASE_URL` (your Neon connection string) in the
project’s environment variables. Without them the stories still work; Grandpa naps and progress stays on the device.

## Grandpa's voice

“Read to me” plays recordings of Grandpa — a warm Indian-English grandfather (OpenAI `gpt-4o-mini-tts`, voice
`ash`), with acting directions that follow his mood on each card and Indian names spelled out for the voice
(`SAY_LIKE` in `lib/narration.ts`; the screen always shows the real spelling). Clips live in `public/voice/` and
are listed in `lib/voice-manifest.json`; cards without a recording fall back to the browser's own voice.

After editing stories, record only what changed (needs `OPENAI_API_KEY`, `curl` and `ffmpeg`):

```bash
npx tsx scripts/voice/export.ts > scripts/voice/narration.json
node scripts/voice/generate.mjs --prune
```

## Stickers

The stickers were cut from the sticker sheets (sheets 6–8 are tile grids: `scripts/sticker-tiles-sheet{6,7,8}.json`;
only the 40 new faces were kept) with `scripts/slice-stickers.py` using hand-measured boxes
(`scripts/sticker-boxes-sheet{1,2,3}.json`), with white backgrounds removed:

```bash
python3 -I scripts/slice-stickers.py public/grandpa sheet1.webp:scripts/sticker-boxes-sheet1.json sheet2.webp:scripts/sticker-boxes-sheet2.json sheet3.webp:scripts/sticker-boxes-sheet3.json
```
