// How the Markdown of the guides becomes HTML, on top of what Astro does.
// Both are plugins for Sätteri, Astro's Markdown processor
// (astro.config.mjs).
import { defineHastPlugin, defineMdastPlugin } from "satteri";
import { frenchSpaces } from "./typography";

/**
 * French punctuation spaces for the French guides, as the dictionary gets
 * them: the files are typed with plain spaces. Code is left alone, since
 * only text is visited.
 */
export const frenchSpacesPlugin = defineMdastPlugin({
  name: "french-spaces",
  text(node, ctx) {
    if (!ctx.fileURL?.pathname.includes("/guides/fr/")) return;
    const value = frenchSpaces(node.value);
    if (value !== node.value) ctx.setField(node, "value", value);
  },
});

/**
 * Frames each code block as a night-blue panel (the `band` palette of
 * tokens.css), under a bar that names its language when it has one to name:
 * src/scripts/guide.ts adds the copy button to that bar. A block marked
 * `text` is something the reader sees, not something to type: no bar.
 */
export const codePanelsPlugin = defineHastPlugin({
  name: "code-panels",
  element: {
    filter: ["pre"],
    visit(node, ctx) {
      const code = node.children.find(
        (child) => child.type === "element" && child.tagName === "code",
      );
      const classes =
        code?.type === "element" ? code.properties.className : undefined;
      // `language-sh` on the <code> says the block is written in "sh".
      const language = (Array.isArray(classes) ? classes : [])
        .map(String)
        .find((name) => name.startsWith("language-"))
        ?.slice("language-".length);

      const bar: typeof node.children =
        language && language !== "text"
          ? [
              {
                type: "element",
                tagName: "div",
                properties: { className: ["code__bar"] },
                children: [
                  {
                    type: "element",
                    tagName: "span",
                    properties: { className: ["code__language"] },
                    children: [{ type: "text", value: language }],
                  },
                ],
              },
            ]
          : [];
      ctx.replaceNode(node, {
        type: "element",
        tagName: "div",
        properties: { className: ["code", "band"] },
        children: [
          ...bar,
          {
            ...node,
            // A block wider than the page scrolls: the keyboard must reach it.
            properties: { ...node.properties, tabIndex: 0 },
          },
        ],
      });
    },
  },
});
