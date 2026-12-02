import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const css = readFileSync(
  fileURLToPath(new URL("./tokens.css", import.meta.url)),
  "utf8",
);

type Palette = Record<string, string>;

/** The colour tokens of the block that follows `opening`. */
function palette(opening: string): Palette {
  const start = css.indexOf(opening);
  if (start === -1) throw new Error(`No block starts with: ${opening}`);
  const block = css.slice(start + opening.length, css.indexOf("}", start));
  return Object.fromEntries(
    [...block.matchAll(/--([a-z-]+):\s*(#[0-9a-f]{6});/g)].map((match) => [
      match[1],
      match[2],
    ]),
  );
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((at) => Number.parseInt(hex.slice(at, at + 2), 16) / 255)
    .map((v) => (v <= 0.039_28 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)) as [
    number,
    number,
    number,
  ];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** The WCAG contrast ratio of two colours, from 1 to 21. */
function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].toSorted(
    (x, y) => y - x,
  ) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

const light = palette(":root {");
const darkBySystem = palette(':root:not([data-theme="light"]) {');
const darkByChoice = palette(':root[data-theme="dark"] {');
const band = palette(".band {");

const BACKGROUNDS = ["bg", "surface", "raised", "tint"];
const TEXT = [
  "ink",
  "body",
  "muted",
  "accent-text",
  "tech-text",
  "ok",
  "danger",
];
const DRAWING = ["accent", "tech", "frame"];

describe("the colour tokens", () => {
  it("define the same tokens in both themes and in the band", () => {
    expect(Object.keys(darkByChoice).toSorted()).toEqual(
      Object.keys(light).toSorted(),
    );
    expect(Object.keys(band).toSorted()).toEqual(Object.keys(light).toSorted());
  });

  it("write the night theme twice, identically", () => {
    expect(darkBySystem).toEqual(darkByChoice);
  });
});

describe.each([
  ["light", light],
  ["dark", darkByChoice],
  ["band", band],
])("the %s palette", (_name, theme) => {
  const colour = (token: string): string => {
    const value = theme[token];
    if (!value) throw new Error(`Missing token --${token}`);
    return value;
  };

  it.each(TEXT.flatMap((text) => BACKGROUNDS.map((bg) => [text, bg])))(
    "--%s reads at 7:1 (AAA) on --%s",
    (text, background) => {
      expect(
        contrast(colour(text!), colour(background!)),
      ).toBeGreaterThanOrEqual(7);
    },
  );

  it.each(DRAWING.flatMap((mark) => BACKGROUNDS.map((bg) => [mark, bg])))(
    "--%s shows at 3:1 on --%s",
    (mark, background) => {
      expect(
        contrast(colour(mark!), colour(background!)),
      ).toBeGreaterThanOrEqual(3);
    },
  );

  it.each(BACKGROUNDS)(
    "--accent-display reads at 4.5:1 (AAA for large text) on --%s",
    (background) => {
      expect(
        contrast(colour("accent-display"), colour(background)),
      ).toBeGreaterThanOrEqual(4.5);
    },
  );

  it("keeps button labels at 7:1 (AAA), hovered or not", () => {
    expect(
      contrast(colour("cta-ink"), colour("cta-bg")),
    ).toBeGreaterThanOrEqual(7);
    expect(
      contrast(colour("cta-ink"), colour("cta-hover")),
    ).toBeGreaterThanOrEqual(7);
    expect(
      contrast(colour("on-accent"), colour("accent-fill")),
    ).toBeGreaterThanOrEqual(7);
  });
});
