import { describe, expect, it } from "vitest";
import { d1Store } from "./store";
import { sqliteD1 } from "./testing/sqlite-d1";

describe("the D1 store", () => {
  it("keeps one row per address", async () => {
    const store = d1Store(sqliteD1());
    const first = await store.saveSubscriber("ada@example.org", "fr");
    const again = await store.saveSubscriber("ada@example.org", "en");
    const other = await store.saveSubscriber("grace@example.org", "fr");
    expect(again).toBe(first);
    expect(other).not.toBe(first);
  });

  it("counts the votes of everyone", async () => {
    const store = d1Store(sqliteD1());
    const ada = await store.saveSubscriber("ada@example.org", "fr");
    const grace = await store.saveSubscriber("grace@example.org", "en");
    await store.replaceVotes(ada, ["notes", "photos"]);
    await store.replaceVotes(grace, ["notes"]);
    expect(await store.countVotes()).toEqual({ notes: 2, photos: 1 });
  });

  it("replaces a ballot as a whole", async () => {
    const store = d1Store(sqliteD1());
    const ada = await store.saveSubscriber("ada@example.org", "fr");
    await store.replaceVotes(ada, ["notes", "photos", "music"]);
    await store.replaceVotes(ada, ["calendar"]);
    expect(await store.countVotes()).toEqual({ calendar: 1 });
  });

  it("keeps the previous ballot when the new one cannot be written", async () => {
    const store = d1Store(sqliteD1());
    const ada = await store.saveSubscriber("ada@example.org", "fr");
    await store.replaceVotes(ada, ["notes"]);
    // The same tool twice breaks the primary key, after the delete.
    await expect(store.replaceVotes(ada, ["music", "music"])).rejects.toThrow(
      /UNIQUE/,
    );
    expect(await store.countVotes()).toEqual({ notes: 1 });
  });
});
