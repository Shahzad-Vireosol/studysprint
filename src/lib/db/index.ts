import "server-only";
import type { DataStore } from "./store";
import { createMemoryStore, emptyMemoryState, type MemoryState } from "./memory-store";
import { supabaseStore } from "./supabase-store";

export type StorageMode = "supabase" | "memory";

// Keep only the *data* on globalThis. Caching the store object itself meant that after
// a hot reload, `next dev` kept serving an old object without newly added methods.
const globalForStore = globalThis as unknown as { __studysprintMemoryState?: MemoryState };

/** Supabase when both env vars exist. In local dev without keys, a temporary in-memory store. */
export function storageMode(): StorageMode {
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY) return "supabase";
  if (process.env.NODE_ENV === "production") {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SECRET_KEY. Add them in Vercel → Settings → Environment Variables.");
  }
  return "memory";
}

export function getStore(): DataStore {
  if (storageMode() === "supabase") return supabaseStore;
  globalForStore.__studysprintMemoryState ??= emptyMemoryState();
  return createMemoryStore(globalForStore.__studysprintMemoryState);
}

export type { DataStore } from "./store";
