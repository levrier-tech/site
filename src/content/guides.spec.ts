import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { LOCALES } from "~/i18n/routes";

const ROOT = fileURLToPath(new URL("./guides/", import.meta.url));

describe("guides", () => {
  it("has one folder per language, and nothing else", () => {
    expect(readdirSync(ROOT).toSorted()).toEqual(LOCALES.toSorted());
  });

  it("writes every guide in every language", () => {
    const [first, ...others] = LOCALES.map((locale) =>
      readdirSync(`${ROOT}${locale}`).toSorted(),
    );
    for (const files of others) expect(files).toEqual(first);
  });
});
