// Finding the guides of src/content/guides and their addresses.
//
// The file "fr/install.md" is the French page of the guide "install": the
// file name pairs the translations of a guide, and each page says in its own
// language how its address ends.
import { getCollection, type CollectionEntry } from "astro:content";
import { GUIDE_SECTIONS, type GuideSection } from "~/data/guides";
import { LOCALES, ROUTES, type Alternate, type Locale } from "~/i18n";

export type Guide = CollectionEntry<"guides">;

export function localeOf(guide: Guide): Locale {
  const locale = guide.id.split("/")[0];
  const known = LOCALES.find((candidate) => candidate === locale);
  if (!known) throw new Error(`No language for the guide ${guide.id}`);
  return known;
}

function nameOf(guide: Guide): string {
  return guide.id.slice(guide.id.indexOf("/") + 1);
}

export function guidePath(guide: Guide): string {
  return `${ROUTES[localeOf(guide)].guides}${guide.data.address}/`;
}

/** The guides written in one language, in the order of the list. */
export async function guidesIn(locale: Locale): Promise<Guide[]> {
  const guides = await getCollection(
    "guides",
    (guide) => localeOf(guide) === locale,
  );
  return guides.toSorted((a, b) => a.data.order - b.data.order);
}

/** The sections that have a guide in one language, each with its guides. */
export async function sectionsIn(
  locale: Locale,
): Promise<{ id: GuideSection; guides: Guide[] }[]> {
  const guides = await guidesIn(locale);
  return GUIDE_SECTIONS.map((id) => ({
    id,
    guides: guides.filter((guide) => guide.data.section === id),
  })).filter((section) => section.guides.length > 0);
}

/** The same guide in every language it is written in. */
export async function translationsOf(guide: Guide): Promise<Alternate[]> {
  const name = nameOf(guide);
  const pages = await getCollection(
    "guides",
    (other) => nameOf(other) === name,
  );
  return LOCALES.flatMap((locale) =>
    pages
      .filter((page) => localeOf(page) === locale)
      .map((page) => ({ locale, path: guidePath(page) })),
  );
}

/** The address of a guide known by its file name, for a link from a page. */
export async function guideLink(locale: Locale, name: string): Promise<string> {
  const guides = await guidesIn(locale);
  const guide = guides.find((candidate) => nameOf(candidate) === name);
  if (!guide) throw new Error(`No guide named ${name} in ${locale}`);
  return guidePath(guide);
}
