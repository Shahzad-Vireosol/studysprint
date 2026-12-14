import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { DataStore } from "./store";
import { countByBox } from "@/lib/leitner";
import type { Card, Deck } from "@/lib/types";

type DeckRow = { id: string; name: string; created_at: string };
type CardRow = { id: string; deck_id: string; front: string; back: string; box: number; created_at: string };

const CARD_COLUMNS = "id, deck_id, front, back, box, created_at";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

let client: SupabaseClient | null = null;

function db(): SupabaseClient {
  if (client) return client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("SUPABASE_URL and SUPABASE_SECRET_KEY must be set on the server.");
  }
  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}

function toDeck(row: DeckRow): Deck {
  return { id: row.id, name: row.name, createdAt: row.created_at };
}

function toCard(row: CardRow): Card {
  return {
    id: row.id,
    deckId: row.deck_id,
    front: row.front,
    back: row.back,
    box: row.box,
    createdAt: row.created_at,
  };
}

export const supabaseStore: DataStore = {
  async listDecks() {
    const { data, error } = await db()
      .from("decks")
      .select("id, name, created_at, cards(box)")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((row) => {
      const cards = (row.cards ?? []) as { box: number }[];
      return { ...toDeck(row), cardCount: cards.length, boxCounts: countByBox(cards) };
    });
  },

  async getDeck(id) {
    if (!UUID.test(id)) return null;
    const { data, error } = await db()
      .from("decks")
      .select("id, name, created_at")
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    return data ? toDeck(data) : null;
  },

  async createDeck(name) {
    const { data, error } = await db()
      .from("decks")
      .insert({ name })
      .select("id, name, created_at")
      .single();
    if (error) throw error;
    return toDeck(data);
  },

  async deleteDeck(id) {
    if (!UUID.test(id)) return false;
    // Cards go with it: cards.deck_id has `on delete cascade`.
    const { data, error } = await db().from("decks").delete().eq("id", id).select("id");
    if (error) throw error;
    return (data ?? []).length > 0;
  },

  async listCards(deckId) {
    if (!UUID.test(deckId)) return [];
    const { data, error } = await db()
      .from("cards")
      .select(CARD_COLUMNS)
      .eq("deck_id", deckId)
      .order("created_at", { ascending: true });
    if (error) throw error;
    return (data ?? []).map(toCard);
  },

  async addCard(deckId, { front, back }) {
    const { data, error } = await db()
      .from("cards")
      .insert({ deck_id: deckId, front, back })
      .select(CARD_COLUMNS)
      .single();
    if (error) throw error;
    return toCard(data);
  },

  async getCard(id) {
    if (!UUID.test(id)) return null;
    const { data, error } = await db().from("cards").select(CARD_COLUMNS).eq("id", id).maybeSingle();
    if (error) throw error;
    return data ? toCard(data) : null;
  },

  async setCardBox(id, box) {
    const { data, error } = await db()
      .from("cards")
      .update({ box })
      .eq("id", id)
      .select(CARD_COLUMNS)
      .single();
    if (error) throw error;
    return toCard(data);
  },
};
