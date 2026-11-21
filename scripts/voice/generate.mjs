#!/usr/bin/env node
/**
 * Records Grandpa's voice with OpenAI text-to-speech, once.
 *
 *   npx tsx scripts/voice/export.ts > scripts/voice/narration.json   # what to record
 *   node scripts/voice/generate.mjs [--limit N] [--prune] [--lang en|te] [--jobs N]   # record what's missing
 *
 * Needs OPENAI_API_KEY (or a proxy that injects it), curl and ffmpeg. Each clip is compressed to a small mono
 * MP3 in public/voice/<id>.mp3, and lib/voice-manifest.json lists the clips that exist so the app knows which
 * cards have a recording. Already-recorded clips are skipped, so it is safe to re-run after editing stories.
 */
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { tmpdir } from "node:os";

const run = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = join(root, "public/voice");
const MANIFEST = join(root, "lib/voice-manifest.json");
const MODEL = "gpt-4o-mini-tts";
const VOICE = /export const TTS_VOICE = "([a-z]+)"/.exec(readFileSync(join(root, "lib/narration.ts"), "utf8"))[1];

const args = process.argv.slice(2);
const limit = args.includes("--limit") ? Number(args[args.indexOf("--limit") + 1]) : Infinity;
const prune = args.includes("--prune");
// --lang en / te: record only English or only Telugu lines (Telugu cards have Telugu letters). --jobs: how many at once.
const onlyLang = args.includes("--lang") ? args[args.indexOf("--lang") + 1] : null;
const jobs = args.includes("--jobs") ? Number(args[args.indexOf("--jobs") + 1]) : 4;
const isTelugu = (t) => /[\u0C00-\u0C7F]/.test(t);
const key = process.env.OPENAI_API_KEY || "proxy-injected";

const lines = JSON.parse(readFileSync(join(root, "scripts/voice/narration.json"), "utf8"));
mkdirSync(OUT, { recursive: true });
const todo = lines
  .filter((l) => !existsSync(join(OUT, `${l.id}.mp3`)))
  .filter((l) => !onlyLang || (onlyLang === "te") === isTelugu(l.text))
  .slice(0, limit);
const already = lines.filter((l) => existsSync(join(OUT, `${l.id}.mp3`))).length;
console.log(`${lines.length} clips, ${already} already recorded, recording ${todo.length} with voice "${VOICE}"`);

async function record(line) {
  const tmp = join(tmpdir(), `grandpa-${line.id}`);
  writeFileSync(`${tmp}.json`, JSON.stringify({ model: MODEL, voice: VOICE, input: line.text, instructions: line.instructions, response_format: "mp3" }));
  for (let attempt = 1; attempt <= 4; attempt++) {
    // curl follows the HTTPS proxy settings of the environment.
    const { stdout } = await run("curl", [
      "-sS", "-m", "180", "-o", `${tmp}.raw.mp3`, "-w", "%{http_code}",
      "https://api.openai.com/v1/audio/speech",
      "-H", `Authorization: Bearer ${key}`, "-H", "Content-Type: application/json",
      "--data", `@${tmp}.json`,
    ]).catch((e) => ({ stdout: `curl:${e.code}` }));
    if (stdout === "200") break;
    const body = existsSync(`${tmp}.raw.mp3`) ? readFileSync(`${tmp}.raw.mp3`, "utf8").slice(0, 200) : "";
    if (attempt === 4 || !/^(429|5\d\d|curl:)/.test(stdout)) throw new Error(`HTTP ${stdout} ${body}`);
    await new Promise((r) => setTimeout(r, 2000 * attempt * attempt));
  }
  // Mono, 48 kbps: plenty for a voice, and small enough to ship with the app.
  await run("ffmpeg", ["-v", "error", "-y", "-i", `${tmp}.raw.mp3`, "-ac", "1", "-ar", "24000", "-b:a", "48k", join(OUT, `${line.id}.mp3`)]);
  rmSync(`${tmp}.raw.mp3`, { force: true });
  rmSync(`${tmp}.json`, { force: true });
}

let done = 0;
let failed = 0;
const queue = [...todo];
await Promise.all(
  Array.from({ length: jobs }, async () => {
    while (queue.length) {
      const line = queue.shift();
      try {
        await record(line);
        done++;
        if (done % 25 === 0 || done === todo.length) console.log(`  ${done}/${todo.length}`);
      } catch (e) {
        failed++;
        console.error(`  failed ${line.id}: ${e.message}`);
      }
    }
  })
);

const wanted = new Set(lines.map((l) => l.id));
if (prune) for (const f of readdirSync(OUT)) if (f.endsWith(".mp3") && !wanted.has(f.slice(0, -4))) rmSync(join(OUT, f));
const have = readdirSync(OUT).filter((f) => f.endsWith(".mp3")).map((f) => f.slice(0, -4)).filter((id) => wanted.has(id)).sort();
writeFileSync(MANIFEST, JSON.stringify(have) + "\n");
console.log(`recorded ${done}, failed ${failed}; ${have.length}/${lines.length} clips available`);
if (failed) process.exit(1);
