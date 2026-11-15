import { describe, expect, it } from "vitest";
import { CODE_WORDS, NAME_WORDS, checkName, formatCode, funName, mergeProgress, nameKey, parseCode, progressOnLogin, randomCode, sanitizeProgress } from "./account";

describe("story codes", () => {
  it("are a simple word and a number from 1 to 99", () => {
    for (let i = 0; i < 200; i++) {
      const c = randomCode();
      expect(CODE_WORDS.map((w) => w.word)).toContain(c.word);
      expect(c.number).toBeGreaterThanOrEqual(1);
      expect(c.number).toBeLessThanOrEqual(99);
      expect(parseCode(formatCode(c))).toEqual(c);
    }
  });

  it("understand however a child types them", () => {
    for (const t of ["mango 42", "Mango 42", "MANGO42", "mango-42", "  mango   42 "]) expect(parseCode(t)).toEqual({ word: "mango", number: 42 });
    for (const t of ["", "mango", "42", "dragon 4", "mango 0", "mango 100", "mango 4 2x"]) expect(parseCode(t)).toBeNull();
  });
});

describe("story names", () => {
  it("treat case as the same name, so nobody can copy an existing one", () => {
    expect(nameKey("Laddoo")).toBe(nameKey("laddoo"));
    expect(nameKey("LADDOO7")).toBe(nameKey("laddoo7"));
  });

  it("are one easy word (a small number at the end is OK)", () => {
    for (const ok of ["Laddoo", "Kulfi", "Mango7", "Peacock42"]) expect(checkName(ok), ok).toBeNull();
    for (const bad of ["ab", "x".repeat(15), "7tigers", "Mango123", "kid@mail.com", "Riya9876543210", "admin", "Grandpa", "sexycat", "Lad-doo"])
      expect(checkName(bad), bad).not.toBeNull();
  });

  it("suggests only free one-word names", () => {
    for (let i = 0; i < 100; i++) expect(checkName(funName())).toBeNull();
    // With every plain word taken, Grandpa adds a small number instead.
    const allTaken = new Set(NAME_WORDS.map((w) => nameKey(w)));
    const n = funName(Math.random, allTaken);
    expect(n).toMatch(/^[A-Za-z]+\d{1,2}$/);
    expect(allTaken.has(nameKey(n))).toBe(false);
  });
});

describe("progress", () => {
  it("merges two devices without losing anything", () => {
    expect(mergeProgress({ storiesDone: ["s01"], chaptersDone: [3] }, { storiesDone: ["s01", "s02"], chaptersDone: [1] })).toEqual({
      storiesDone: ["s01", "s02"],
      chaptersDone: [1, 3],
    });
  });

  it("only accepts well-formed progress", () => {
    expect(sanitizeProgress({ storiesDone: ["s01-x", "<script>", 4], chaptersDone: [1, 1, 0, 2.5, 20] })).toEqual({
      storiesDone: ["s01-x"],
      chaptersDone: [1, 20],
    });
    expect(sanitizeProgress({ storiesDone: "s01" })).toBeNull();
    expect(sanitizeProgress(null)).toBeNull();
  });
});

describe("progress when a story bag opens on a device", () => {
  const device = { storiesDone: ["s01"], chaptersDone: [] };
  const empty = { storiesDone: [], chaptersDone: [] };

  it("a brand-new name does NOT get another child's lotuses", () => {
    expect(progressOnLogin(device, "rivertiger12", empty, "sunnylotus69")).toEqual({ progress: empty, carried: 0 });
  });

  it("a guest's own reading comes along when they sign up", () => {
    expect(progressOnLogin(device, null, empty, "sunnylotus69")).toEqual({ progress: device, carried: 1 });
  });

  it("the same child keeps everything from both places", () => {
    const saved = { storiesDone: ["s02"], chaptersDone: [1] };
    expect(progressOnLogin(device, "sunnylotus69", saved, "sunnylotus69").progress).toEqual({ storiesDone: ["s02", "s01"], chaptersDone: [1] });
  });

  it("logging in as another child shows only that child's lotuses", () => {
    const saved = { storiesDone: ["s05"], chaptersDone: [] };
    expect(progressOnLogin(device, "rivertiger12", saved, "sunnylotus69").progress).toEqual(saved);
  });
});
