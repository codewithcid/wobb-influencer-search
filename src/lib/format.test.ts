import { describe, expect, it } from "vitest";
import {
  formatCompact,
  formatEngagementRate,
  formatFollowers,
  formatNumber,
} from "./format";

describe("formatCompact", () => {
  it("formats thousands, millions and billions", () => {
    expect(formatCompact(999)).toBe("999");
    expect(formatCompact(12_400)).toBe("12.4K");
    expect(formatCompact(1_000_000)).toBe("1M");
    expect(formatCompact(1_250_000)).toBe("1.3M");
    expect(formatCompact(600_709_593)).toBe("600.7M");
    expect(formatCompact(2_500_000_000)).toBe("2.5B");
  });

  it("handles invalid input", () => {
    expect(formatCompact(NaN)).toBe("—");
  });
});

describe("formatEngagementRate", () => {
  it("treats the value as a fraction (×100, not ×10000)", () => {
    // Regression test for the starter bug that multiplied by 10_000.
    expect(formatEngagementRate(0.012551)).toBe("1.26%");
    expect(formatEngagementRate(0.00024667)).toBe("0.02%");
  });

  it("returns a dash for undefined", () => {
    expect(formatEngagementRate(undefined)).toBe("—");
  });
});

describe("formatNumber / formatFollowers", () => {
  it("groups digits", () => {
    expect(formatNumber(1_250_000)).toBe("1,250,000");
    expect(formatNumber(undefined)).toBe("—");
  });

  it("suffixes followers", () => {
    expect(formatFollowers(12_400)).toBe("12.4K followers");
  });
});
