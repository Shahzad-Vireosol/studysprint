import { describe, expect, it } from "vitest";
import { createMemoryStore, emptyMemoryState } from "./memory-store";

describe("memory store", () => {
  it("keeps data when the store is rebuilt from the same state (hot reload)", async () => {
    const state = emptyMemoryState();
    const before = createMemoryStore(state);
    const deck = await before.createDeck("Geography");
    const card = await before.addCard(deck.id, { front: "Capital of Pakistan?", back: "Islamabad" });

    const after = createMemoryStore(state);
    expect(await after.getCard(card.id)).toMatchObject({ front: "Capital of Pakistan?", box: 1 });
    expect((await after.listDecks())[0].cardCount).toBe(1);
  });

  it("returns copies, so callers cannot change stored cards by accident", async () => {
    const store = createMemoryStore();
    const deck = await store.createDeck("Maths");
    const card = await store.addCard(deck.id, { front: "7 × 8", back: "56" });
    card.box = 5;
    expect((await store.getCard(card.id))?.box).toBe(1);
  });
});
