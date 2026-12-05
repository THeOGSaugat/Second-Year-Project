// Plan dates are calendar dates (no time), stored as midnight UTC, so show them in UTC.
// Example: 2026-12-07 -> "07 Dec 2026"
export function formatPlanDate(date: Date) {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
