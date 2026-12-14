import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validation";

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
