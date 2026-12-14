"use server";

import { revalidatePath } from "next/cache";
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
