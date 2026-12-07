import { describe, expect, it } from "vitest";
import {
  classify,
  isAllIdle,
  isDominantIdle,
  SAMPLE_SEQUENCES,
} from "./fee";

describe("isDominantIdle", () => {
  it("matches the late-swap sample", () => {
    const sample = SAMPLE_SEQUENCES.find((s) => s.id === "idle")!;
    const row = classify(sample.moves, sample.windowSec);
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(isAllIdle(row)).toBe(true);
    expect(isDominantIdle(row)).toBe(true);
  });
});
