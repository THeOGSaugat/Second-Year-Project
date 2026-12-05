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

// Attendance times are real moments (date + time), so they are shown in the server's local time.
// Example: "05 Dec 2026"
export function formatVisitDate(date: Date) {
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

// Example: "06:30 pm"
export function formatVisitTime(date: Date) {
  return date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: true });
}
