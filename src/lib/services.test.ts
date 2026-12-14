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

describe("answerCard", () => {
  async function newCard() {
    const deck = await services.createDeck(store, { name: "History" });
    if (!deck.ok) throw new Error("setup failed");
    const card = await services.addCard(store, deck.data.id, { front: "1066?", back: "Battle of Hastings" });
    if (!card.ok) throw new Error("setup failed");
    return card.data;
  }

  it("moves a card up one box on a correct answer and saves it", async () => {
    const card = await newCard();
    const result = await services.answerCard(store, card.id, "correct");
    expect(result).toMatchObject({ ok: true, data: { from: 1, to: 2 } });
    expect((await store.getCard(card.id))?.box).toBe(2);
  });

  it("uses the box stored in the database, not one sent by the browser", async () => {
    const card = await newCard();
    await store.setCardBox(card.id, 4);
    const result = await services.answerCard(store, card.id, "wrong");
    expect(result).toMatchObject({ ok: true, data: { from: 4, to: 1 } });
    expect((await store.getCard(card.id))?.box).toBe(1);
  });

  it("rejects an unknown card", async () => {
    expect(await services.answerCard(store, "nope", "correct")).toEqual({
      ok: false,
      errors: { form: "Card not found" },
    });
  });

  it("rejects an answer that is not 'correct' or 'wrong' and leaves the box alone", async () => {
    const card = await newCard();
    const result = await services.answerCard(store, card.id, "maybe");
    expect(result).toEqual({ ok: false, errors: { form: "Answer must be correct or wrong" } });
    expect((await store.getCard(card.id))?.box).toBe(1);
  });
});

describe("deleteDeck", () => {
  it("removes the deck and all of its cards", async () => {
    const deck = await services.createDeck(store, { name: "Old notes" });
    if (!deck.ok) throw new Error("setup failed");
    const card = await services.addCard(store, deck.data.id, { front: "Q", back: "A" });
    if (!card.ok) throw new Error("setup failed");

    expect(await services.deleteDeck(store, deck.data.id)).toEqual({ ok: true, data: { id: deck.data.id } });
    expect(await store.getDeck(deck.data.id)).toBeNull();
    expect(await store.getCard(card.data.id)).toBeNull();
  });

  it("leaves other decks alone", async () => {
    const keep = await services.createDeck(store, { name: "Keep" });
    const drop = await services.createDeck(store, { name: "Drop" });
    if (!keep.ok || !drop.ok) throw new Error("setup failed");
    await services.deleteDeck(store, drop.data.id);
    expect((await store.listDecks()).map((d) => d.name)).toEqual(["Keep"]);
  });

  it("reports a deck that does not exist", async () => {
    expect(await services.deleteDeck(store, "missing")).toEqual({ ok: false, errors: { form: "Deck not found" } });
  });
});

describe("listDecks box counts", () => {
  it("counts cards per box for each deck", async () => {
    const deck = await services.createDeck(store, { name: "Chemistry" });
    if (!deck.ok) throw new Error("setup failed");
    const a = await services.addCard(store, deck.data.id, { front: "H", back: "Hydrogen" });
    await services.addCard(store, deck.data.id, { front: "O", back: "Oxygen" });
    if (!a.ok) throw new Error("setup failed");
    await services.answerCard(store, a.data.id, "correct");

    const [summary] = await store.listDecks();
    expect(summary.cardCount).toBe(2);
    expect(summary.boxCounts).toEqual([1, 1, 0, 0, 0]);
  });
});
