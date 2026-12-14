export const LIMITS = {
  deckName: 80,
} as const;

export type FieldErrors<K extends string> = Partial<Record<K, string>>;

export type Validation<T, K extends string> =
  | { ok: true; value: T }
  | { ok: false; errors: FieldErrors<K> };

/** Form fields arrive as `FormDataEntryValue | null`; anything that isn't text counts as empty. */
function clean(raw: unknown): string {
  return typeof raw === "string" ? raw.trim() : "";
}

export function validateDeckName(raw: unknown): Validation<{ name: string }, "name"> {
  const name = clean(raw);
  if (name.length === 0) return { ok: false, errors: { name: "Name is required" } };
  if (name.length > LIMITS.deckName) {
    return { ok: false, errors: { name: `Name must be ${LIMITS.deckName} characters or fewer` } };
  }
  return { ok: true, value: { name } };
}
