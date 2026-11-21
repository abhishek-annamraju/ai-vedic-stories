import { beforeEach, describe, expect, it } from "vitest";
import { useProgress } from "./progress-store";

const GROVE = ["s01", "s02", "s03"];

describe("lotuses and celebrations", () => {
  beforeEach(() => useProgress.getState().reset());

  it("celebrates the whole Story Grove only when every Grove story is done", () => {
    const { completeStory } = useProgress.getState();
    // Upanishad stories finished first must not count towards the Grove.
    completeStory("u01-know-one-know-all", "The Proud Student Comes Home");
    completeStory("u02-the-fifteen-day-fast", "The Fifteen-Day Fast");
    completeStory("u03-honey-rivers-tree", "Honey, Rivers and the Living Tree");
    expect(useProgress.getState().celebration).toMatchObject({ kind: "story" });
    completeStory("s01", "One", GROVE);
    completeStory("s02", "Two", GROVE);
    expect(useProgress.getState().celebration).toMatchObject({ kind: "story", id: "s02" });
    completeStory("s03", "Three", GROVE);
    expect(useProgress.getState().celebration).toEqual({ kind: "grove-complete" });
  });

  it("only blooms a lotus once per story", () => {
    const { completeStory } = useProgress.getState();
    completeStory("u05-salt-in-water", "Salt in Water");
    completeStory("u05-salt-in-water", "Salt in Water");
    expect(useProgress.getState().storiesDone).toEqual(["u05-salt-in-water"]);
  });
});
