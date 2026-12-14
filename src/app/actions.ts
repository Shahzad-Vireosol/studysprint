"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getStore } from "@/lib/db";
import * as services from "@/lib/services";

export type DeckFormState = {
  status: "idle" | "error" | "success";
  errors?: { name?: string };
  message?: string;
  values?: { name: string };
};

export async function createDeckAction(
  _prev: DeckFormState,
  formData: FormData,
): Promise<DeckFormState> {
  const name = formData.get("name");
  const values = { name: typeof name === "string" ? name : "" };

  try {
    const result = await services.createDeck(getStore(), { name });
    if (!result.ok) return { status: "error", errors: result.errors, values };
  } catch (error) {
    console.error("createDeck failed", error);
    return { status: "error", message: "Could not save the deck. Please try again.", values };
  }

  revalidatePath("/");
  return { status: "success" };
}

export type CardFormState = {
  status: "idle" | "error" | "success";
  errors?: { front?: string; back?: string; form?: string };
  values?: { front: string; back: string };
  /** Changes on every successful save so the form can reset itself. */
  savedAt?: number;
};

function text(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

export async function addCardAction(
  _prev: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  const deckId = text(formData.get("deckId"));
  const values = { front: text(formData.get("front")), back: text(formData.get("back")) };

  try {
    const result = await services.addCard(getStore(), deckId, values);
    if (!result.ok) return { status: "error", errors: result.errors, values };
  } catch (error) {
    console.error("addCard failed", error);
    return { status: "error", errors: { form: "Could not save the card. Please try again." }, values };
  }

  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  return { status: "success", savedAt: Date.now() };
}

export type AnswerResponse = { ok: true; from: number; to: number } | { ok: false; message: string };

export async function answerCardAction(cardId: string, answer: unknown): Promise<AnswerResponse> {
  try {
    const result = await services.answerCard(getStore(), cardId, answer);
    if (!result.ok) return { ok: false, message: result.errors.form ?? "Could not save your answer." };
    revalidatePath(`/decks/${result.data.card.deckId}`);
    revalidatePath("/");
    return { ok: true, from: result.data.from, to: result.data.to };
  } catch (error) {
    console.error("answerCard failed", error);
    return { ok: false, message: "Could not save your answer. Check your connection and try again." };
  }
}

export async function deleteDeckAction(deckId: string): Promise<{ ok: false; message: string }> {
  try {
    const result = await services.deleteDeck(getStore(), deckId);
    if (!result.ok) return { ok: false, message: "This deck was already deleted." };
  } catch (error) {
    console.error("deleteDeck failed", error);
    return { ok: false, message: "Could not delete the deck. Please try again." };
  }
  revalidatePath("/");
  // Outside the try block: redirect() works by throwing.
  redirect("/");
}
