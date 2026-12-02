// The address of every page in every language. Plain data with no import:
// the Worker reads it too, to send a form posted without JavaScript to the
// right "thank you" page.
//
// Adding a language: add it to LOCALES and to ROUTES here, write its
// dictionary next to fr.ts, and register it in index.ts. TypeScript then
// lists everything that is missing.

import type { Locale } from "../data/tools";

export const LOCALES: readonly Locale[] = ["fr", "en"];

/** The language of the pages at the root of the site. */
export const DEFAULT_LOCALE: Locale = "fr";

export type PageId =
  "home" | "how" | "tools" | "pricing" | "selfhost" | "thanks";

export const PAGE_IDS: readonly PageId[] = [
  "home",
  "how",
  "tools",
  "pricing",
  "selfhost",
  "thanks",
];

export const ROUTES: Record<Locale, Record<PageId, string>> = {
  fr: {
    home: "/",
    how: "/fonctionnement/",
    tools: "/outils/",
    pricing: "/tarif/",
    selfhost: "/auto-hebergement/",
    thanks: "/merci/",
  },
  en: {
    home: "/en/",
    how: "/en/how-it-works/",
    tools: "/en/tools/",
    pricing: "/en/pricing/",
    selfhost: "/en/self-hosting/",
    thanks: "/en/thanks/",
  },
};
