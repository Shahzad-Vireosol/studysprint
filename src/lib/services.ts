import type { DataStore } from "./db/store";
import type { Deck } from "./types";
import { validateDeckName, type FieldErrors } from "./validation";

/** Use cases. Each takes the store as an argument so tests can pass the in-memory one. */
export type ServiceResult<T, K extends string = string> =
  | { ok: true; data: T }
  | { ok: false; errors: FieldErrors<K> };

export async function createDeck(
  store: DataStore,
  input: { name: unknown },
): Promise<ServiceResult<Deck, "name">> {
  const checked = validateDeckName(input.name);
  if (!checked.ok) return checked;
  const deck = await store.createDeck(checked.value.name);
  return { ok: true, data: deck };
}
