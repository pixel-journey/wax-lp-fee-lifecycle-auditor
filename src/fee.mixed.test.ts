import { describe, expect, it } from "vitest";
import { SAMPLE_SEQUENCES, classify, isAllIdle, isMixedOutcome } from "./fee";

describe("isMixedOutcome", () => {
  it("is true for idle collect + compound", () => {
    const sample = SAMPLE_SEQUENCES.find((s) => s.id === "mixed")!;
    const r = classify(sample.moves, sample.windowSec);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(isMixedOutcome(r)).toBe(true);
    expect(isAllIdle(r)).toBe(false);
  });
});
