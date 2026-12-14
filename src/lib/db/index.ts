import "server-only";
import type { DataStore } from "./store";
import { createMemoryStore } from "./memory-store";
import { supabaseStore } from "./supabase-store";

export type StorageMode = "supabase" | "memory";

const globalForStore = globalThis as unknown as { __studysprintMemory?: DataStore };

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
  // Survive hot reloads in `next dev`.
  globalForStore.__studysprintMemory ??= createMemoryStore();
  return globalForStore.__studysprintMemory;
}

export type { DataStore } from "./store";
