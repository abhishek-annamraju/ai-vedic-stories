import { describe, expect, it } from "vitest";
import { feelingOf, pickGrandpaVoice, splitPhrases, voicePlan } from "./grandpa-voice";

describe("Grandpa's reading voice", () => {
  it("splits a card into sentences and quoted lines", () => {
    expect(splitPhrases('The room went silent. "Father, you are not reciting it correctly." Who said that?')).toEqual([
      { text: "The room went silent.", quoted: false },
      { text: "Father, you are not reciting it correctly.", quoted: true },
      { text: "Who said that?", quoted: false },
    ]);
  });

  it("sounds different for different feelings", () => {
    const line = "And Kahoda lost.";
    const sad = voicePlan(line, "sad-tear")[0];
    const happy = voicePlan(line, "yay")[0];
    const drama = voicePlan(line, "drama-cape")[0];
    expect(sad.rate).toBeLessThan(happy.rate);
    expect(sad.volume).toBeLessThan(happy.volume);
    expect(drama.pitch).toBeLessThan(happy.pitch);
    expect(sad.pauseAfter).toBeGreaterThan(happy.pauseAfter);
  });

  it("lifts questions and quoted speech, slows down for a trailing pause", () => {
    const [q] = voicePlan("Who is trying?", "explain");
    const [plain] = voicePlan("He is trying.", "explain");
    const [quoted] = voicePlan('"He is trying."', "explain");
    const [trail] = voicePlan("And then…", "explain");
    expect(q.pitch).toBeGreaterThan(plain.pitch);
    expect(quoted.pitch).toBeGreaterThan(plain.pitch);
    expect(trail.pauseAfter).toBeGreaterThan(plain.pauseAfter);
    expect(trail.rate).toBeLessThan(plain.rate);
  });

  it("stays in a grandpa range (slow-ish, low-ish)", () => {
    for (const mood of ["yay", "sad-tear", "shh", "laugh", "king", "serene", undefined] as const) {
      for (const p of voicePlan("Once upon a time! Was it real? Yes… it was.", mood)) {
        expect(p.rate).toBeLessThanOrEqual(1.2);
        expect(p.pitch).toBeLessThanOrEqual(1.2);
      }
    }
    expect(feelingOf("king")).toBe("dramatic");
    expect(feelingOf(undefined)).toBe("warm");
  });

  it("prefers an Indian-English male voice and never picks a known female one", () => {
    const voices = [
      { name: "Samantha", lang: "en-US" },
      { name: "Veena", lang: "en-IN" },
      { name: "Daniel", lang: "en-GB" },
      { name: "Rishi", lang: "en-IN" },
    ];
    expect(pickGrandpaVoice(voices)?.name).toBe("Rishi");
    expect(pickGrandpaVoice(voices.slice(0, 3))?.name).toBe("Daniel");
    expect(pickGrandpaVoice([{ name: "Samantha", lang: "en-US" }])).toBeNull();
  });
});
