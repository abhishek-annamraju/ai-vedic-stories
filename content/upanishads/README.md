# Stories from the Upanishads (next collection)

**Status:** research catalogue in place; retellings to come. Nothing here is shown as a story yet — the app shows this
collection as "coming next", with the planned stories from `research/04` (`lib/content/upanishads/plan.ts`).

## What's here

- `research/01-master-index-all-108.md` — all 108 Upanishads of the Muktika canon, and which have stories.
- `research/02-principal-upanishads-stories.md` — the stories in the principal Upanishads, with locations.
- `research/03-minor-upanishads-stories-and-frames.md` — stories and teacher–student frames in the minor ones.
- `research/04-retelling-order-misattributions-caveats.md` — the order to retell them in, popular stories that are
  *not* Upanishadic, and what to handle with care.

These are research notes, not app text: the build does not read them.

## Adding the retellings

Write the stories in the same format as `content/ashtavakra/*-stories-*.md` (one file per batch, e.g.
`01-stories-chandogya-6.md`): `## Story N — Title`, the `id`, `subtitle`, `sourceKind` (`upanishad`, or
`later-tradition` for the minor Upanishads, which are medieval), `sourceBadge` (e.g. "From the Chandogya Upanishad
· 6.1"), `readingTime`, then `### Page N — Title` pages, `### Reflection` (Question / Reveal), `### What this teaches`
and `### Version notes`. A Telugu twin goes in `te/` with the same structure.

Keep the faithfulness rules from the project's CLAUDE.md, and the caveats in `research/04`: label later tradition,
flag misattributed stories, and present caste/gender attitudes as history (e.g. Satyakama, Raikva, Chandogya 5.10.7).
