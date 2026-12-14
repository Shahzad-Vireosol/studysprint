"use client";

import { useActionState } from "react";
import { createDeckAction, type DeckFormState } from "@/app/actions";

const initialState: DeckFormState = { status: "idle" };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);
  const error = state.errors?.name;

  return (
    <form action={formAction} className="mt-6 flex flex-col gap-2" noValidate>
      <label htmlFor="deck-name" className="font-medium">
        New deck
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          defaultValue={state.values?.name}
          placeholder="e.g. Biology – Cell structure"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "deck-name-error" : undefined}
          className="flex-1 rounded border border-stone-300 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-stone-900 px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "Saving…" : "Create deck"}
        </button>
      </div>
      {error && (
        <p id="deck-name-error" className="text-sm text-red-700">
          {error}
        </p>
      )}
      {state.message && <p className="text-sm text-red-700">{state.message}</p>}
    </form>
  );
}
