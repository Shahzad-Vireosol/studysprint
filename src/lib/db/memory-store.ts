import type { DataStore } from "./store";
import type { Card, Deck } from "@/lib/types";

/**
 * In-memory DataStore. Used by the test suite, and by `npm run dev`
 * when no Supabase keys are configured yet. Data is lost on restart.
 */
export function createMemoryStore(): DataStore {
  const decks: Deck[] = [];
  let cards: Card[] = [];
  let lastTime = 0;

  // Strictly increasing timestamps keep "newest/oldest first" ordering stable.
  function timestamp(): string {
    lastTime = Math.max(Date.now(), lastTime + 1);
    return new Date(lastTime).toISOString();
  }

  return {
    async listDecks() {
      return [...decks]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map((deck) => ({
          ...deck,
          cardCount: cards.filter((card) => card.deckId === deck.id).length,
        }));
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

    async listCards(deckId) {
      return cards
        .filter((card) => card.deckId === deckId)
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
        .map((card) => ({ ...card }));
    },

    async addCard(deckId, { front, back }) {
      if (!decks.some((deck) => deck.id === deckId)) throw new Error(`Deck ${deckId} not found`);
      const card: Card = { id: crypto.randomUUID(), deckId, front, back, box: 1, createdAt: timestamp() };
      cards = [...cards, card];
      return { ...card };
    },

    async getCard(id) {
      const card = cards.find((c) => c.id === id);
      return card ? { ...card } : null;
    },

    async setCardBox(id, box) {
      const card = cards.find((c) => c.id === id);
      if (!card) throw new Error(`Card ${id} not found`);
      card.box = box;
      return { ...card };
    },
  };
}
