"use client";

import { useActionState } from "react";
import { createDeckAction, type DeckFormState } from "@/app/actions";
import { button, errorText, field } from "./ui";

const initialState: DeckFormState = { status: "idle" };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);
  const error = state.errors?.name ?? state.message;

  return (
    <form action={formAction} noValidate className="mt-8">
      <label htmlFor="deck-name" className="block font-semibold">
        New deck
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          defaultValue={state.values?.name}
          placeholder="Organic chemistry, chapter 3"
          autoComplete="off"
          aria-invalid={Boolean(state.errors?.name)}
          aria-describedby={error ? "deck-name-error" : undefined}
          className={`${field} min-h-14 text-lg`}
        />
        <button type="submit" disabled={pending} className={`${button.primary} min-h-14 shrink-0 text-lg`}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      <p id="deck-name-error" aria-live="polite" className={`${errorText} mt-2 min-h-5`}>
        {error}
      </p>
    </form>
  );
}
