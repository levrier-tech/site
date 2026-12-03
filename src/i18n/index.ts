import type { Locale, Localized } from "~/data/tools";
import { frenchSpaces, mapStrings } from "~/lib/typography";
import { en } from "./en";
import { fr, type Dictionary } from "./fr";
import { LOCALES, ROUTES, type PageId } from "./routes";

export {
  DEFAULT_LOCALE,
  LOCALES,
  PAGE_IDS,
  ROUTES,
  type PageId,
} from "./routes";
export type { Dictionary } from "./fr";
export type { Locale } from "~/data/tools";

const DICTIONARIES: Record<Locale, Dictionary> = {
  fr: mapStrings(fr, frenchSpaces),
  en,
};

/** How each language names itself, for the language switch. */
export const LANGUAGE_NAMES: Record<Locale, string> = {
  fr: "Français",
  en: "English",
};

export function dictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

/** A sentence of src/data in the visitor's language. */
export function localized(text: Localized, locale: Locale): string {
  return locale === "fr" ? frenchSpaces(text.fr) : text[locale];
}

export function route(locale: Locale, page: PageId): string {
  return ROUTES[locale][page];
}

/** "a, b et c" in French, "a, b and c" in English. */
export function list(items: string[], locale: Locale): string {
  return new Intl.ListFormat(locale, { type: "conjunction" }).format(items);
}

/** Replaces {name} in a sentence of the dictionary. */
export function fill(
  text: string,
  values: Record<string, string | number>,
): string {
  return text.replace(/\{(\w+)\}/g, (whole, name: string) =>
    name in values ? String(values[name]) : whole,
  );
}

/**
 * An address as the catch-all page takes it: "/en/pricing/" is the path
 * "en/pricing", and the home page has none.
 */
export function pathParam(path: string): string | undefined {
  return path.replace(/^\/|\/$/g, "") || undefined;
}

/** One page in one language. */
export interface Alternate {
  locale: Locale;
  path: string;
}

/** The same page in every language, for the switch and for search engines. */
export function alternates(page: PageId): Alternate[] {
  return LOCALES.map((locale) => ({ locale, path: ROUTES[locale][page] }));
}
