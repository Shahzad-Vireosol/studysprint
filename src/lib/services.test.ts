import { beforeEach, describe, expect, it } from "vitest";
import { createMemoryStore } from "./db/memory-store";
import type { DataStore } from "./db/store";
import * as services from "./services";

let store: DataStore;

beforeEach(() => {
  store = createMemoryStore();
});

describe("createDeck", () => {
  it("saves a trimmed deck name", async () => {
    const result = await services.createDeck(store, { name: "  Chemistry " });
    expect(result.ok).toBe(true);
    const decks = await store.listDecks();
    expect(decks.map((d) => d.name)).toEqual(["Chemistry"]);
  });

  it("saves nothing when the name is invalid", async () => {
    const result = await services.createDeck(store, { name: "   " });
    expect(result).toEqual({ ok: false, errors: { name: "Name is required" } });
    expect(await store.listDecks()).toHaveLength(0);
  });

  it("lists the newest deck first", async () => {
    await services.createDeck(store, { name: "First" });
    await services.createDeck(store, { name: "Second" });
    const decks = await store.listDecks();
    expect(decks.map((d) => d.name)).toEqual(["Second", "First"]);
  });
});

describe("addCard", () => {
  async function deckId() {
    const result = await services.createDeck(store, { name: "Physics" });
    if (!result.ok) throw new Error("setup failed");
    return result.data.id;
  }

  it("saves a trimmed card in box 1", async () => {
    const id = await deckId();
    const result = await services.addCard(store, id, { front: " F = ? ", back: " ma " });
    expect(result.ok).toBe(true);
    const cards = await store.listCards(id);
    expect(cards).toHaveLength(1);
    expect(cards[0]).toMatchObject({ deckId: id, front: "F = ?", back: "ma", box: 1 });
  });

  it("saves nothing when the card is invalid", async () => {
    const id = await deckId();
    const result = await services.addCard(store, id, { front: "", back: "x" });
    expect(result).toEqual({ ok: false, errors: { front: "Front is required" } });
    expect(await store.listCards(id)).toHaveLength(0);
  });

  it("rejects a card for a deck that does not exist", async () => {
    const result = await services.addCard(store, "missing-deck", { front: "Q", back: "A" });
    expect(result).toEqual({ ok: false, errors: { form: "Deck not found" } });
  });

  it("updates the deck's card count", async () => {
    const id = await deckId();
    await services.addCard(store, id, { front: "Q1", back: "A1" });
    await services.addCard(store, id, { front: "Q2", back: "A2" });
    const [deck] = await store.listDecks();
    expect(deck.cardCount).toBe(2);
  });
});
