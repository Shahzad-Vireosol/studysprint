"use client";

import { useActionState, useState } from "react";
import { addCardAction, type CardFormState } from "@/app/actions";
import { charCount, LIMITS } from "@/lib/validation";
import { button, errorText, field } from "./ui";

const initialState: CardFormState = { status: "idle" };

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(addCardAction, initialState);
  const justSaved = state.status === "success";

  return (
    // A new key after each save remounts the form: fields and counters start empty again.
    <form key={state.savedAt ?? "new"} action={formAction} noValidate className="index-card overflow-hidden">
      <div className="flex h-14 items-center justify-between border-b-2 border-margin px-5">
        <p className="font-bold">New card</p>
        <p aria-live="polite" className="text-sm font-semibold text-pen">
          {justSaved ? "Card added" : ""}
        </p>
      </div>
      <div className="space-y-5 p-5">
        <input type="hidden" name="deckId" value={deckId} />
        <CardField
          name="front"
          label="Front"
          hint="The question"
          autoFocus={justSaved}
          error={state.errors?.front}
          defaultValue={state.values?.front}
        />
        <CardField
          name="back"
          label="Back"
          hint="The answer"
          error={state.errors?.back}
          defaultValue={state.values?.back}
        />
        {state.errors?.form && <p className={errorText}>{state.errors.form}</p>}
        <button type="submit" disabled={pending} className={`${button.primary} w-full sm:w-auto`}>
          {pending ? "Adding…" : "Add card"}
        </button>
      </div>
    </form>
  );
}

type FieldProps = {
  name: "front" | "back";
  label: string;
  hint: string;
  error?: string;
  defaultValue?: string;
  autoFocus?: boolean;
};

function CardField({ name, label, hint, error, defaultValue = "", autoFocus }: FieldProps) {
  const [count, setCount] = useState(() => charCount(defaultValue.trim()));
  const id = `card-${name}`;
  const over = count > LIMITS.cardSide;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-semibold">
          {label} <span className="font-normal text-ink-soft">{hint}</span>
        </label>
        <span id={`${id}-count`} className={`text-sm tabular-nums ${over ? "font-semibold text-danger" : "text-ink-soft"}`}>
          {count}/{LIMITS.cardSide}
        </span>
      </div>
      <textarea
        id={id}
        name={name}
        rows={3}
        autoFocus={autoFocus}
        defaultValue={defaultValue}
        onChange={(event) => setCount(charCount(event.target.value.trim()))}
        aria-invalid={Boolean(error)}
        aria-describedby={`${id}-count${error ? ` ${id}-error` : ""}`}
        className={`${field} mt-1.5 resize-y`}
      />
      {error && (
        <p id={`${id}-error`} className={`${errorText} mt-1.5`}>
          {error}
        </p>
      )}
    </div>
  );
}
