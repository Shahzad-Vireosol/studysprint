"use client";

import { useActionState } from "react";
import { addCardAction, type CardFormState } from "@/app/actions";

const initialState: CardFormState = { status: "idle" };

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(addCardAction, initialState);

  return (
    <form key={state.savedAt} action={formAction} noValidate className="mt-4 space-y-3 rounded border border-stone-200 bg-white p-4">
      <input type="hidden" name="deckId" value={deckId} />
      <Field name="front" label="Front (question)" error={state.errors?.front} defaultValue={state.values?.front} />
      <Field name="back" label="Back (answer)" error={state.errors?.back} defaultValue={state.values?.back} />
      {state.errors?.form && <p className="text-sm text-red-700">{state.errors.form}</p>}
      <button type="submit" disabled={pending} className="rounded bg-stone-900 px-4 py-2 text-white disabled:opacity-50">
        {pending ? "Saving…" : "Add card"}
      </button>
    </form>
  );
}

function Field(props: { name: "front" | "back"; label: string; error?: string; defaultValue?: string }) {
  const id = `card-${props.name}`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium">
        {props.label}
      </label>
      <textarea
        id={id}
        name={props.name}
        rows={2}
        defaultValue={props.defaultValue}
        aria-invalid={Boolean(props.error)}
        aria-describedby={props.error ? `${id}-error` : undefined}
        className="rounded border border-stone-300 px-3 py-2"
      />
      {props.error && (
        <p id={`${id}-error`} className="text-sm text-red-700">
          {props.error}
        </p>
      )}
    </div>
  );
}
