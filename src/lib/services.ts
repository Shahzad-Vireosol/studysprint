import type { DataStore } from "./db/store";
import { isAnswer, nextBox } from "./leitner";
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

export type AnswerOutcome = { card: Card; from: number; to: number };

/** The browser only says right or wrong; the new box is always computed here from the stored box. */
export async function answerCard(
  store: DataStore,
  cardId: string,
  answer: unknown,
): Promise<ServiceResult<AnswerOutcome, "form">> {
  if (!isAnswer(answer)) return { ok: false, errors: { form: "Answer must be correct or wrong" } };
  const card = await store.getCard(cardId);
  if (!card) return { ok: false, errors: { form: "Card not found" } };
  const to = nextBox(card.box, answer);
  const updated = await store.setCardBox(card.id, to);
  return { ok: true, data: { card: updated, from: card.box, to } };
}

export async function deleteDeck(store: DataStore, deckId: string): Promise<ServiceResult<{ id: string }, "form">> {
  const deleted = await store.deleteDeck(deckId);
  if (!deleted) return { ok: false, errors: { form: "Deck not found" } };
  return { ok: true, data: { id: deckId } };
}
