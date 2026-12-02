import { describe, expect, it } from "vitest";
import { frenchSpaces, mapStrings } from "./typography";

describe("frenchSpaces", () => {
  it("keeps the mark with the word before it", () => {
    expect(frenchSpaces("Et ensuite ? Un seul prix : 1 € par mois !")).toBe(
      "Et ensuite ? Un seul prix : 1 € par mois !",
    );
  });

  it("keeps the quotation marks with what they quote", () => {
    expect(frenchSpaces("« libre »")).toBe("« libre »");
  });

  it("leaves the rest alone", () => {
    expect(frenchSpaces("Perso, travail, association…")).toBe(
      "Perso, travail, association…",
    );
  });
});

const shout = (text: string) => text.toUpperCase();

describe("mapStrings", () => {
  it("reaches the strings of nested objects and lists", () => {
    expect(mapStrings({ a: "x", b: [{ c: "y" }], d: 3 }, shout)).toEqual({
      a: "X",
      b: [{ c: "Y" }],
      d: 3,
    });
  });
});
