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
