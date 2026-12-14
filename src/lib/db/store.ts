import type { Card, Deck, DeckSummary } from "@/lib/types";

/**
 * Everything the app needs from a database. Services depend on this interface,
 * so tests can swap Supabase for the in-memory store.
 */
export interface DataStore {
  /** Newest deck first. */
  listDecks(): Promise<DeckSummary[]>;
  getDeck(id: string): Promise<Deck | null>;
  createDeck(name: string): Promise<Deck>;
  /** Deletes the deck and its cards. Returns false if there was no such deck. */
  deleteDeck(id: string): Promise<boolean>;
  /** Oldest card first. */
  listCards(deckId: string): Promise<Card[]>;
  addCard(deckId: string, card: { front: string; back: string }): Promise<Card>;
  getCard(id: string): Promise<Card | null>;
  setCardBox(id: string, box: number): Promise<Card>;
}
