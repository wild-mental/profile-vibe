/** Separators that should end a line rather than start the next one. */
const LEADING_SEPARATOR = / (?=[·—–+→~] )/g;

const cache = new WeakMap<object, unknown>();

/**
 * Binds separators such as "·" or "—" to the preceding word with a no-break
 * space, so a wrapped line never begins with one. Walks strings, arrays and
 * plain objects; anything else (e.g. React elements) is returned untouched.
 * Results are cached to keep object identity stable across renders.
 */
export function glueSeparators<T>(value: T): T {
  if (typeof value === "string") {
    return value.replace(LEADING_SEPARATOR, "\u00a0") as T;
  }
  if (typeof value !== "object" || value === null || "$$typeof" in value) {
    return value;
  }
  const cached = cache.get(value);
  if (cached) return cached as T;

  const result = Array.isArray(value)
    ? value.map(glueSeparators)
    : Object.fromEntries(
        Object.entries(value).map(([key, v]) => [key, glueSeparators(v)]),
      );
  cache.set(value, result);
  return result as T;
}
