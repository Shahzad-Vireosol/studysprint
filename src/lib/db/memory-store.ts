import type { DataStore } from "./store";
import type { Deck } from "@/lib/types";

/**
 * In-memory DataStore. Used by the test suite, and by `npm run dev`
 * when no Supabase keys are configured yet. Data is lost on restart.
 */
export function createMemoryStore(): DataStore {
  const decks: Deck[] = [];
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
        .map((deck) => ({ ...deck, cardCount: 0 }));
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
  };
}
