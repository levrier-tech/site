// French typography: the space before ":", ";", "?", "!" and "»", after "«",
// and before "€" must not break, or the mark ends up alone at the start of a
// line. The dictionaries are typed with plain spaces; this puts the right
// ones in.

const NBSP = " ";
/** Narrow no-break space: what French uses before ; ? and ! */
const NNBSP = " ";

export function frenchSpaces(text: string): string {
  return text
    .replace(/ ([;?!])/g, `${NNBSP}$1`)
    .replace(/ ([:»€])/g, `${NBSP}$1`)
    .replace(/« /g, `«${NBSP}`);
}

/** Applies `change` to every string of a dictionary, whatever its shape. */
export function mapStrings<T>(value: T, change: (text: string) => string): T {
  if (typeof value === "string") return change(value) as T;
  if (Array.isArray(value)) {
    return value.map((item) => mapStrings(item, change)) as T;
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        mapStrings(item, change),
      ]),
    ) as T;
  }
  return value;
}
