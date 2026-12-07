import { describe, expect, it } from "vitest";
import { SAMPLE_SEQUENCES, classify, isAllExtract, isAllIdle } from "./fee";

describe("isAllExtract", () => {
  it("is true for collect → swap inside the window", () => {
    const sample = SAMPLE_SEQUENCES.find((s) => s.id === "extract")!;
    const row = classify(sample.moves, sample.windowSec);
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(isAllExtract(row)).toBe(true);
    expect(isAllIdle(row)).toBe(false);
  });
});
