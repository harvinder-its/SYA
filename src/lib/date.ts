// Locale-aware date formatting shared across event UI.

const dateFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});
const yearFmt = new Intl.DateTimeFormat("en-US", { year: "numeric" });
const fullFmt = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

/** "Jan 15" */
export function monthDay(iso: string): string {
  return dateFmt.format(new Date(iso));
}

/** "2027" */
export function yearOf(iso: string): string {
  return yearFmt.format(new Date(iso));
}

/** "January 23, 2027" */
export function longDate(iso: string): string {
  return fullFmt.format(new Date(iso));
}
