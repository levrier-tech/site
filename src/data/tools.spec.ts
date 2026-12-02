import { describe, expect, it } from "vitest";
import { CATEGORIES, IDEAS, IDEA_IDS, LAUNCH_TOOLS, MAX_VOTES } from "./tools";

describe("the ideas put to the vote", () => {
  it("are the fifty the pages announce", () => {
    expect(IDEAS).toHaveLength(50);
  });

  it("have ids that are unique and safe to store and to put in a URL", () => {
    expect(IDEA_IDS.size).toBe(IDEAS.length);
    for (const idea of IDEAS) expect(idea.id).toMatch(/^[a-z][a-z0-9-]*$/);
  });

  it("do not reuse the id of a tool that already exists", () => {
    for (const tool of LAUNCH_TOOLS) expect(IDEA_IDS.has(tool.id)).toBe(false);
  });

  it("each belong to a known category, and no category is empty", () => {
    const known = new Set<string>(CATEGORIES.map((category) => category.id));
    for (const idea of IDEAS) expect(known.has(idea.category)).toBe(true);
    for (const category of CATEGORIES) {
      expect(IDEAS.some((idea) => idea.category === category.id)).toBe(true);
    }
  });

  it("are written in both languages", () => {
    for (const { name, text } of [
      ...IDEAS,
      ...LAUNCH_TOOLS,
      ...CATEGORIES.map((c) => ({ name: c.name, text: c.name })),
    ]) {
      for (const sentence of [name.fr, name.en, text.fr, text.en]) {
        expect(sentence.trim()).not.toBe("");
      }
    }
  });

  it("leave fewer votes than ideas", () => {
    expect(MAX_VOTES).toBeGreaterThan(0);
    expect(MAX_VOTES).toBeLessThan(IDEAS.length);
  });
});
