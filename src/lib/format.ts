/**
 * Formatting helpers shared across the app.
 *
 * The starter had three slightly different follower formatters copy-pasted
 * across components (with inconsistent rounding and an off-by-100x engagement
 * bug). They are consolidated here as the single source of truth.
 */

/** Compact number formatting: 1_250_000 -> "1.3M", 12_400 -> "12.4K". */
export function formatCompact(value: number): string {
  if (!Number.isFinite(value)) return "—";
  if (Math.abs(value) >= 1_000_000_000) {
    return trimZero(value / 1_000_000_000) + "B";
  }
  if (Math.abs(value) >= 1_000_000) {
    return trimZero(value / 1_000_000) + "M";
  }
  if (Math.abs(value) >= 1_000) {
    return trimZero(value / 1_000) + "K";
  }
  // Pin the locale so grouping is consistent regardless of the user's region
  // (e.g. en-IN would otherwise render 1,250,000 as "12,50,000").
  return value.toLocaleString("en-US");
}

/** "1.0M" -> "1M", but "1.3M" stays "1.3M". */
function trimZero(value: number): string {
  return value.toFixed(1).replace(/\.0$/, "");
}

/** Full grouped number: 1250000 -> "1,250,000". */
export function formatNumber(value: number | undefined): string {
  if (value === undefined || !Number.isFinite(value)) return "—";
  return value.toLocaleString("en-US");
}

/**
 * Engagement rate is stored as a fraction (e.g. 0.012551 == 1.26%).
 * The starter's detail page multiplied by 10_000 instead of 100 — this is the
 * corrected, shared implementation.
 */
export function formatEngagementRate(rate: number | undefined): string {
  if (rate === undefined || !Number.isFinite(rate)) return "—";
  return (rate * 100).toFixed(2) + "%";
}

/** "1250000 followers" style label used on cards. */
export function formatFollowers(value: number): string {
  return `${formatCompact(value)} followers`;
}
