import type { DataStore } from "./db/store";
import type { Card, Deck } from "./types";
import { validateCard, validateDeckName, type CardField, type CardInput, type FieldErrors } from "./validation";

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

export async function addCard(
  store: DataStore,
  deckId: string,
  input: CardInput,
): Promise<ServiceResult<Card, CardField | "form">> {
  const checked = validateCard(input);
  if (!checked.ok) return checked;
  const deck = await store.getDeck(deckId);
  if (!deck) return { ok: false, errors: { form: "Deck not found" } };
  const card = await store.addCard(deck.id, checked.value);
  return { ok: true, data: card };
}
