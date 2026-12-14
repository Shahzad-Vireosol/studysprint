export const LIMITS = {
  deckName: 80,
  cardSide: 200,
} as const;

export type FieldErrors<K extends string> = Partial<Record<K, string>>;

export type Validation<T, K extends string> =
  | { ok: true; value: T }
  | { ok: false; errors: FieldErrors<K> };

/** Form fields arrive as `FormDataEntryValue | null`; anything that isn't text counts as empty. */
function clean(raw: unknown): string {
  return typeof raw === "string" ? raw.trim() : "";
}

/**
 * Length in Unicode code points, the same unit as Postgres `char_length`.
 * `"🧠".length` is 2 in JavaScript, which would reject text the database accepts.
 */
export function charCount(value: string): number {
  return Array.from(value).length;
}

function checkText(label: string, value: string, max: number): string | undefined {
  if (value.length === 0) return `${label} is required`;
  if (charCount(value) > max) return `${label} must be ${max} characters or fewer`;
  return undefined;
}

export function validateDeckName(raw: unknown): Validation<{ name: string }, "name"> {
  const name = clean(raw);
  const error = checkText("Name", name, LIMITS.deckName);
  return error ? { ok: false, errors: { name: error } } : { ok: true, value: { name } };
}

export type CardInput = { front: unknown; back: unknown };
export type CardField = "front" | "back";

export function validateCard(input: CardInput): Validation<{ front: string; back: string }, CardField> {
  const front = clean(input.front);
  const back = clean(input.back);
  const errors: FieldErrors<CardField> = {};

  const frontError = checkText("Front", front, LIMITS.cardSide);
  const backError = checkText("Back", back, LIMITS.cardSide);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;

  if (frontError || backError) return { ok: false, errors };
  return { ok: true, value: { front, back } };
}
