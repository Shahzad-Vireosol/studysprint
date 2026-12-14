import type { Deck, DeckSummary } from "@/lib/types";

/**
 * Everything the app needs from a database. Services depend on this interface,
 * so tests can swap Supabase for the in-memory store.
 */
export interface DataStore {
  /** Newest deck first. */
  listDecks(): Promise<DeckSummary[]>;
  getDeck(id: string): Promise<Deck | null>;
  createDeck(name: string): Promise<Deck>;
}
