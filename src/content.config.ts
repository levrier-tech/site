// The guides: the technical side of the site, written in Markdown, one file
// per guide and per language in src/content/guides/<language>/.
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { GUIDE_SECTIONS } from "./data/guides";

const guides = defineCollection({
  loader: glob({ base: "./src/content/guides", pattern: "*/*.md" }),
  schema: z.object({
    title: z.string(),
    /** One or two sentences: shown under the title and to search engines. */
    description: z.string(),
    /** The last part of the page's address, in the language of the page. */
    address: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    /** Where the side menu lists the guide. */
    section: z.enum(GUIDE_SECTIONS),
    /** The place of the guide in its section. */
    order: z.number().int(),
    /** "preview" while the guide does not go all the way yet. */
    stage: z.enum(["preview", "stable"]),
    /** The day the guide was last checked against what it describes. */
    updated: z.coerce.date(),
  }),
});

export const collections = { guides };
