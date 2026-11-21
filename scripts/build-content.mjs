#!/usr/bin/env node
/**
 * Turns the Ashtavakra content files (content/ashtavakra/*.md) into JSON the app imports.
 *
 * The markdown is the source of truth — edit it, then run `npm run content`. Text is copied as written;
 * only structure is extracted. Staging (scenes, characters), interactive pages and visuals are added in
 * lib/content/ashtavakra/stories.ts and chapters.ts.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(root, "content/ashtavakra");
const OUT = join(root, "lib/content/ashtavakra/generated");

const files = readdirSync(SRC).filter((f) => f.endsWith(".md")).sort();
const read = (f) => readFileSync(join(SRC, f), "utf8").replace(/\r\n/g, "\n");

/** Split text into "## " blocks. */
function splitBy(text, marker) {
  const parts = [];
  let cur = null;
  for (const line of text.split("\n")) {
    if (line.startsWith(marker)) {
      if (cur) parts.push(cur);
      cur = { heading: line.slice(marker.length).trim(), lines: [] };
    } else if (cur) cur.lines.push(line);
  }
  if (cur) parts.push(cur);
  return parts;
}

/** Field bullets like "- **id:** `x`" at the top of a block. */
function fields(lines) {
  const out = {};
  for (const l of lines) {
    const m = l.match(/^- \*\*([A-Za-z]+):\*\* (.*)$/);
    if (m) out[m[1]] = m[2].replace(/^`|`$/g, "").trim();
  }
  return out;
}

/**
 * Paragraph-ish rich text: blank lines separate paragraphs; list items stay one per entry ("- ...");
 * nested items ("  - ...") are folded into their parent item; "> " lines become callouts.
 */
function rich(lines) {
  const out = [];
  let para = [];
  const flush = () => {
    if (para.length) out.push(para.join(" ").trim());
    para = [];
  };
  for (const raw of lines) {
    const line = raw.replace(/\s+$/, "");
    if (!line.trim() || line.trim() === "---") {
      flush();
      continue;
    }
    if (/^\s{2,}- /.test(line)) {
      flush();
      const item = line.trim().slice(2);
      if (out.length && out[out.length - 1].startsWith("- ")) out[out.length - 1] += " " + item;
      else out.push("- " + item);
    } else if (/^(- |\d+\. )/.test(line)) {
      flush();
      out.push("- " + line.replace(/^(- |\d+\. )/, ""));
    } else if (line.startsWith("> ")) {
      flush();
      out.push(line);
    } else para.push(line.trim());
  }
  flush();
  return out.filter(Boolean);
}

const bulletsOf = (lines) => rich(lines).filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
const strip = (s) => s.replace(/\*\*/g, "").trim();

function qa(lines) {
  const items = bulletsOf(lines);
  const get = (k) => {
    const it = items.find((i) => i.startsWith(`**${k}:**`));
    if (!it) throw new Error(`Missing ${k}`);
    return it.replace(`**${k}:**`, "").trim();
  };
  return { question: get("Question"), reveal: get("Reveal") };
}

/* ---------------- stories ---------------- */
/** Stories from every "*stories*.md" in a folder. Translations (content/ashtavakra/<lang>/) use the same format. */
function parseStories(dir) {
const stories = [];
const mdFiles = readdirSync(dir).filter((f) => f.endsWith(".md") && f.includes("stories")).sort();
for (const f of mdFiles) {
  for (const block of splitBy(readFileSync(join(dir, f), "utf8").replace(/\r\n/g, "\n"), "## ")) {
    const m = block.heading.match(/^Story (\d+) — (.+)$/);
    if (!m) continue;
    const meta = fields(block.lines);
    const sections = splitBy(block.lines.join("\n"), "### ");
    const pages = [];
    let reflection, teaches = [], versionNotes = [];
    for (const s of sections) {
      const pm = s.heading.match(/^Page (\d+) — (.+)$/);
      if (pm) pages.push({ title: pm[2], body: rich(s.lines) });
      else if (s.heading === "Reflection") reflection = qa(s.lines);
      else if (s.heading === "What this teaches") teaches = bulletsOf(s.lines);
      else if (s.heading === "Version notes") versionNotes = bulletsOf(s.lines);
    }
    stories.push({
      number: Number(m[1]),
      id: meta.id,
      title: m[2],
      subtitle: meta.subtitle,
      sourceKind: meta.sourceKind,
      sourceBadge: meta.sourceBadge,
      readingTime: meta.readingTime,
      pages,
      reflection,
      teaches,
      versionNotes,
    });
  }
}
return stories.sort((a, b) => a.number - b.number);
}
const stories = parseStories(SRC);

/* ---------------- chapters ---------------- */
function speakerOf(raw) {
  const text = strip(raw);
  if (/^Editions differ/.test(text)) return { speaker: "Janaka", editionsDiffer: true, speakerNote: text };
  if (/^Janaka asks/.test(text)) return { speaker: "Ashtavakra", speakerNote: text };
  if (text === "Janaka" || text === "Ashtavakra") return { speaker: text };
  throw new Error(`Unknown speaker: ${raw}`);
}

function boldLead(text) {
  // "**Title.** rest" → { title, text }
  const m = text.match(/^\*\*(.+?)\.?\*\*\s*(?:\((.+?)\)\.?)?\s*(.*)$/s);
  if (!m) throw new Error(`Expected bold lead: ${text.slice(0, 40)}`);
  return { title: m[1].replace(/\.$/, ""), note: m[2], text: m[3].trim() };
}

const chapters = [];
for (const f of files.filter((f) => f.includes("chapters"))) {
  for (const block of splitBy(read(f), "## ")) {
    const m = block.heading.match(/^Chapter (\d+) — (.+)$/);
    if (!m) continue;
    const number = Number(m[1]);
    const meta = fields(block.lines);
    const sp = speakerOf(meta.speaker);
    if (meta.speakerNote) sp.speakerNote = `${sp.speakerNote} ${strip(meta.speakerNote)}`.trim();
    const sections = splitBy(block.lines.join("\n"), "### ");
    const ch = {
      number,
      title: strip(meta.title ?? m[2]),
      altTitles: (meta.altTitles ?? "").split(" · ").map((s) => s.trim()).filter(Boolean),
      ...sp,
      verseCount: Number(meta.verseCount),
      inOneLine: meta.inOneLine,
      whereWeAre: "",
      overview: [],
      keyVerses: [],
      analogy: null,
      reflection: null,
      practice: null,
      commentatorNotes: [],
    };
    const sanskrit = {};
    for (const s of sections) {
      const h = s.heading;
      if (h.startsWith("Where we are")) ch.whereWeAre = rich(s.lines).join(" ");
      else if (h.startsWith("Overview")) ch.overview = rich(s.lines);
      else if (h.startsWith("Key verses")) {
        for (const item of bulletsOf(s.lines)) {
          const km = item.match(/^\*\*(\d+\.\d+)(?::)?\*\*\s*(?:\((Janaka|Ashtavakra)\))?:?\s*(.+)$/);
          if (!km) throw new Error(`Bad key verse in ch ${number}: ${item}`);
          ch.keyVerses.push({ ref: km[1], speaker: km[2] ?? ch.speaker, paraphrase: km[3].trim() });
        }
      } else if (h === "Analogy") {
        const a = boldLead(rich(s.lines).join(" "));
        ch.analogy = { title: a.title, source: a.note, text: a.text };
      } else if (h === "Reflection") ch.reflection = qa(s.lines);
      else if (h === "Daily practice") {
        const p = boldLead(rich(s.lines).join(" "));
        ch.practice = { title: p.title.replace(/^"|"$/g, ""), text: p.text };
      } else if (h === "Commentator notes") ch.commentatorNotes = rich(s.lines);
      else if (h.startsWith("Sanskrit")) {
        for (const item of bulletsOf(s.lines)) {
          const sm = item.match(/^\*\*(\d+\.\d+):\*\*\s*\*(.+)\*$/);
          if (sm) sanskrit[sm[1]] = sm[2].trim();
        }
      }
    }
    for (const v of ch.keyVerses) if (sanskrit[v.ref]) v.sanskritIAST = sanskrit[v.ref];
    for (const ref of Object.keys(sanskrit))
      if (!ch.keyVerses.some((v) => v.ref === ref)) throw new Error(`Sanskrit ${ref} has no key verse`);
    for (const k of ["analogy", "reflection", "practice"]) if (!ch[k]) throw new Error(`Chapter ${number} missing ${k}`);
    chapters.push(ch);
  }
}

chapters.sort((a, b) => a.number - b.number);
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "stories.json"), JSON.stringify(stories, null, 2) + "\n");
writeFileSync(join(OUT, "chapters.json"), JSON.stringify(chapters, null, 2) + "\n");
/**
 * A translated chapter's words: only what Grandpa tells on the cards (title, one line, where we are, overview, key
 * verse paraphrases, the picture, the question and the daily practice). Verse numbers, speakers, Sanskrit and
 * commentator notes come from the English chapter.
 */
function parseChapterWords(dir) {
  const out = [];
  const mdFiles = readdirSync(dir).filter((f) => f.endsWith(".md") && f.includes("chapters")).sort();
  for (const f of mdFiles) {
    for (const block of splitBy(readFileSync(join(dir, f), "utf8").replace(/\r\n/g, "\n"), "## ")) {
      const m = block.heading.match(/^Chapter (\d+) — (.+)$/);
      if (!m) continue;
      const number = Number(m[1]);
      const meta = fields(block.lines);
      const ch = { number, title: strip(meta.title ?? m[2]), inOneLine: meta.inOneLine, whereWeAre: "", overview: [], keyVerses: [] };
      for (const s of splitBy(block.lines.join("\n"), "### ")) {
        const h = s.heading;
        if (h.startsWith("Where we are")) ch.whereWeAre = rich(s.lines).join(" ");
        else if (h.startsWith("Overview")) ch.overview = rich(s.lines);
        else if (h.startsWith("Key verses")) {
          for (const item of bulletsOf(s.lines)) {
            const km = item.match(/^\*\*(\d+\.\d+)(?::)?\*\*\s*(?:\((Janaka|Ashtavakra)\))?:?\s*(.+)$/);
            if (!km) throw new Error(`Bad key verse in ${f} ch ${number}: ${item}`);
            ch.keyVerses.push({ ref: km[1], paraphrase: km[3].trim() });
          }
        } else if (h === "Analogy") {
          const a = boldLead(rich(s.lines).join(" "));
          ch.analogy = { title: a.title, text: a.text };
        } else if (h === "Reflection") ch.reflection = qa(s.lines);
        else if (h === "Daily practice") {
          const p = boldLead(rich(s.lines).join(" "));
          ch.practice = { title: p.title.replace(/^"|"$/g, ""), text: p.text };
        }
      }
      for (const k of ["inOneLine", "analogy", "reflection", "practice"]) if (!ch[k]) throw new Error(`${f}: chapter ${number} missing ${k}`);
      out.push(ch);
    }
  }
  return out.sort((a, b) => a.number - b.number);
}

/* ---------------- translations ---------------- */
// content/ashtavakra/<lang>/*.md → generated/stories.<lang>.json (words only; structure, faces and sources come
// from the English stories, which the app checks the translation against).
const translations = readdirSync(SRC, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
for (const lang of translations) {
  const translated = parseStories(join(SRC, lang)).map(({ id, title, subtitle, sourceBadge, pages, reflection, teaches }) => ({
    id, title, subtitle, sourceBadge, pages, reflection, teaches,
  }));
  writeFileSync(join(OUT, `stories.${lang}.json`), JSON.stringify(translated, null, 2) + "\n");
  const titles = Object.fromEntries(translated.map((t) => [t.id, { title: t.title, subtitle: t.subtitle }]));
  writeFileSync(join(OUT, `story-titles.${lang}.json`), JSON.stringify(titles, null, 2) + "\n");
  const tch = parseChapterWords(join(SRC, lang));
  writeFileSync(join(OUT, `chapters.${lang}.json`), JSON.stringify(tch, null, 2) + "\n");
  writeFileSync(join(OUT, `chapter-titles.${lang}.json`), JSON.stringify(Object.fromEntries(tch.map((c) => [c.number, c.title])), null, 2) + "\n");
  if (tch.length) console.log(`Wrote ${tch.length} ${lang} chapters`);
  console.log(`Wrote ${translated.length} ${lang} stories`);
}
console.log(`Wrote ${stories.length} stories and ${chapters.length} chapters to ${OUT}`);

/* ---------------- other collections (stories only) ---------------- */
// content/<collection>/*-stories-*.md → lib/content/<collection>/generated/stories.json, and the same for any
// translation folder inside it. Research notes and raw deliveries (research/, incoming/) are not read.
for (const collection of ["upanishads"]) {
  const src = join(root, "content", collection);
  const out = join(root, "lib/content", collection, "generated");
  mkdirSync(out, { recursive: true });
  const own = parseStories(src);
  writeFileSync(join(out, "stories.json"), JSON.stringify(own, null, 2) + "\n");
  // A light list for the path and links, so pages that only show titles don't load every story's words.
  writeFileSync(join(out, "stories-index.json"), JSON.stringify(own.map(({ id, title, subtitle, sourceBadge }) => ({ id, title, subtitle, sourceBadge })), null, 2) + "\n");
  const langs = readdirSync(src, { withFileTypes: true }).filter((d) => d.isDirectory() && /^[a-z]{2}$/.test(d.name)).map((d) => d.name);
  for (const lang of langs) {
    const words = parseStories(join(src, lang)).map(({ id, title, subtitle, sourceBadge, pages, reflection, teaches }) => ({ id, title, subtitle, sourceBadge, pages, reflection, teaches }));
    writeFileSync(join(out, `stories.${lang}.json`), JSON.stringify(words, null, 2) + "\n");
    writeFileSync(join(out, `story-titles.${lang}.json`), JSON.stringify(Object.fromEntries(words.map((t) => [t.id, { title: t.title, subtitle: t.subtitle }])), null, 2) + "\n");
  }
  for (const lang of ["te"]) if (!langs.includes(lang)) {
    writeFileSync(join(out, `stories.${lang}.json`), "[]\n");
    writeFileSync(join(out, `story-titles.${lang}.json`), "{}\n");
  }
  console.log(`Wrote ${own.length} ${collection} stories${langs.length ? ` (+ ${langs.join(", ")})` : ""}`);
}
