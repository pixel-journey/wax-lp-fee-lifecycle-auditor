import { describe, expect, it } from "vitest";
import { classify, hasIdleCollects, isAllIdle } from "./fee";

describe("hasIdleCollects", () => {
  it("is true on the late-swap sample", () => {
    const row = classify(
      [
        { at: 100, kind: "collect" },
        { at: 140, kind: "swap" },
      ],
      30
    );
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(isAllIdle(row)).toBe(true);
    expect(hasIdleCollects(row)).toBe(true);
  });
});
