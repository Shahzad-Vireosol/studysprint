import type { DataStore } from "./store";
import { countByBox } from "@/lib/leitner";
import type { Card, Deck } from "@/lib/types";

/** The data lives apart from the methods, so a hot reload can rebuild the methods but keep the data. */
export type MemoryState = { decks: Deck[]; cards: Card[]; lastTime: number };

export function emptyMemoryState(): MemoryState {
  return { decks: [], cards: [], lastTime: 0 };
}

/**
 * In-memory DataStore. Used by the test suite, and by `npm run dev`
 * when no Supabase keys are configured yet. Data is lost on restart.
 */
export function createMemoryStore(state: MemoryState = emptyMemoryState()): DataStore {
  const { decks } = state;

  // Strictly increasing timestamps keep "newest/oldest first" ordering stable.
  function timestamp(): string {
    state.lastTime = Math.max(Date.now(), state.lastTime + 1);
    return new Date(state.lastTime).toISOString();
  }

  return {
    async listDecks() {
      return [...decks]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map((deck) => {
          const cards = state.cards.filter((card) => card.deckId === deck.id);
          return { ...deck, cardCount: cards.length, boxCounts: countByBox(cards) };
        });
    },

    async getDeck(id) {
      const deck = decks.find((d) => d.id === id);
      return deck ? { ...deck } : null;
    },

    async createDeck(name) {
      const deck: Deck = { id: crypto.randomUUID(), name, createdAt: timestamp() };
      decks.push(deck);
      return { ...deck };
    },

    async deleteDeck(id) {
      const index = decks.findIndex((d) => d.id === id);
      if (index === -1) return false;
      decks.splice(index, 1);
      // Same as `on delete cascade` in Postgres.
      state.cards = state.cards.filter((card) => card.deckId !== id);
      return true;
    },

    async listCards(deckId) {
      return state.cards
        .filter((card) => card.deckId === deckId)
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
        .map((card) => ({ ...card }));
    },

    async addCard(deckId, { front, back }) {
      if (!decks.some((deck) => deck.id === deckId)) throw new Error(`Deck ${deckId} not found`);
      const card: Card = { id: crypto.randomUUID(), deckId, front, back, box: 1, createdAt: timestamp() };
      state.cards.push(card);
      return { ...card };
    },

    async getCard(id) {
      const card = state.cards.find((c) => c.id === id);
      return card ? { ...card } : null;
    },

    async setCardBox(id, box) {
      const card = state.cards.find((c) => c.id === id);
      if (!card) throw new Error(`Card ${id} not found`);
      card.box = box;
      return { ...card };
    },
  };
}
