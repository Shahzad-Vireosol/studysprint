import { describe, expect, it } from "vitest";
import { formatCardCount } from "./format";

describe("formatCardCount", () => {
  it.each([
    [0, "0 cards"],
    [1, "1 card"],
    [12, "12 cards"],
  ])("formats %i as '%s'", (count, label) => {
    expect(formatCardCount(count)).toBe(label);
  });
});
