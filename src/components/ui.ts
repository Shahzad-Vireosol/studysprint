/** Shared class names, so every button and field looks and behaves the same. */

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-55";

export const button = {
  primary: `${base} bg-pen text-white hover:bg-pen-deep active:bg-pen-deep`,
  secondary: `${base} border border-ink/25 bg-stock text-ink hover:border-ink/50 hover:bg-white`,
  danger: `${base} bg-danger text-white hover:bg-danger/90`,
  link: "font-semibold text-pen underline decoration-pen/30 underline-offset-4 hover:decoration-pen",
};

export const field =
  "w-full rounded-md border border-edge bg-white px-3.5 py-2.5 text-ink placeholder:text-ink-soft/70 focus-visible:border-pen aria-[invalid=true]:border-danger";

export const errorText = "text-sm font-medium text-danger";
