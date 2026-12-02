import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, LOCALES, PAGE_IDS, ROUTES } from "./routes";

describe("the routes", () => {
  const all = LOCALES.flatMap((locale) =>
    PAGE_IDS.map((page) => ROUTES[locale][page]),
  );

  it("give every page of every language its own address", () => {
    expect(new Set(all).size).toBe(all.length);
  });

  it("start and end with a slash, as the build writes them", () => {
    for (const path of all) expect(path).toMatch(/^\/([a-z0-9-]+\/)*$/);
  });

  it("put the default language at the root, the others under their code", () => {
    for (const locale of LOCALES) {
      const prefix = locale === DEFAULT_LOCALE ? "/" : `/${locale}/`;
      for (const page of PAGE_IDS) {
        expect(ROUTES[locale][page].startsWith(prefix)).toBe(true);
      }
      expect(ROUTES[locale].home).toBe(prefix);
    }
  });

  it("keep /api/ for the Worker", () => {
    for (const path of all) expect(path.startsWith("/api/")).toBe(false);
  });
});
