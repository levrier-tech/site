import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { satteri } from "@astrojs/markdown-satteri";
import { codePanelsPlugin, frenchSpacesPlugin } from "./src/lib/markdown";

// Fully static site. The Worker in worker/index.ts serves dist/ and sends a
// Content-Security-Policy that allows no inline script and no inline style:
// both settings below keep the build output within it (scripts/check-dist.mjs
// fails the build if a page ends up with either).
export default defineConfig({
  site: "https://levrier.tech",
  trailingSlash: "always",
  // Compression drops the line break between a word and a tag that starts the
  // next line, which glues the two together. Cloudflare compresses the
  // response anyway.
  compressHTML: false,
  build: {
    format: "directory",
    inlineStylesheets: "never",
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
  markdown: {
    // The highlighter colours code with style attributes, which the
    // Content-Security-Policy refuses.
    syntaxHighlight: false,
    processor: satteri({
      mdastPlugins: [frenchSpacesPlugin],
      hastPlugins: [codePanelsPlugin],
    }),
  },
  integrations: [
    sitemap({
      // The pages a form redirects to are not entry points.
      filter: (page) => !/\/(merci|thanks)\/$/.test(page),
      i18n: {
        defaultLocale: "fr",
        locales: { fr: "fr", en: "en" },
      },
    }),
  ],
  devToolbar: { enabled: false },
  server: { host: "0.0.0.0" },
});
