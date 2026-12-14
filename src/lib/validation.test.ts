import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "./validation";

describe("validateDeckName", () => {
  it("accepts a normal name and trims surrounding spaces", () => {
    expect(validateDeckName("  Biology  ")).toEqual({ ok: true, value: { name: "Biology" } });
  });

  it("rejects an empty name with 'Name is required'", () => {
    expect(validateDeckName("")).toEqual({ ok: false, errors: { name: "Name is required" } });
  });

  it("treats a spaces-only name as empty", () => {
    expect(validateDeckName("     ")).toEqual({ ok: false, errors: { name: "Name is required" } });
  });

  it("treats a missing form field as empty", () => {
    expect(validateDeckName(null)).toEqual({ ok: false, errors: { name: "Name is required" } });
  });

  it("accepts exactly 80 characters", () => {
    expect(validateDeckName("a".repeat(80)).ok).toBe(true);
  });

  it("rejects 81 characters", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      errors: { name: "Name must be 80 characters or fewer" },
    });
  });
});

describe("validateCard", () => {
  const ok = { front: "What is the powerhouse of the cell?", back: "The mitochondria" };

  it("accepts a valid card and trims both sides", () => {
    expect(validateCard({ front: "  2 + 2  ", back: " 4 " })).toEqual({
      ok: true,
      value: { front: "2 + 2", back: "4" },
    });
  });

  it("rejects an empty front with 'Front is required'", () => {
    expect(validateCard({ ...ok, front: "" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects an empty back with 'Back is required'", () => {
    expect(validateCard({ ...ok, back: "" })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("treats spaces-only text as empty", () => {
    expect(validateCard({ front: "   ", back: "\n\t " })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard({ ...ok, back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard({ ...ok, front: "f".repeat(201) })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("accepts exactly 200 characters on both sides", () => {
    expect(validateCard({ front: "f".repeat(200), back: "b".repeat(200) }).ok).toBe(true);
  });

  it("counts an emoji as one character, like Postgres char_length", () => {
    // "🧠".length is 2 in JavaScript but char_length('🧠') is 1 in Postgres.
    expect(validateCard({ ...ok, back: "🧠".repeat(200) }).ok).toBe(true);
  });

  it("checks length after trimming", () => {
    expect(validateCard({ ...ok, back: `  ${"b".repeat(200)}  ` }).ok).toBe(true);
  });
});
