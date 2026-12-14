import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { DataStore } from "./store";
import type { Deck } from "@/lib/types";

type DeckRow = { id: string; name: string; created_at: string };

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

export const supabaseStore: DataStore = {
  async listDecks() {
    const { data, error } = await db()
      .from("decks")
      .select("id, name, created_at, cards(count)")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((row) => ({
      ...toDeck(row),
      cardCount: (row.cards as { count: number }[])[0]?.count ?? 0,
    }));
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
};
