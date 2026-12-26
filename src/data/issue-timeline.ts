import type { Issue, ServiceRecord } from "./schema";

export type TimelineEntry = {
  kind: "event" | "service";
  date: string;
  text: string;
  details?: string;
  mileage?: ServiceRecord["mileage"];
};

/** The issue's own events and the services on its parts, oldest first. */
export function getIssueTimeline(
  issue: Issue,
  serviceRecords: ServiceRecord[],
): TimelineEntry[] {
  // Events are saved newest first.
  const events = issue.events
    .toReversed()
    .map(({ date, text }): TimelineEntry => ({ kind: "event", date, text }));
  const services = serviceRecords
    .filter(({ partIds }) => partIds.some((id) => issue.partIds.includes(id)))
    .map(
      ({ date, title, items, mileage }): TimelineEntry => ({
        kind: "service",
        date,
        text: title,
        details: items.map(({ name }) => name).join(", "),
        mileage,
      }),
    );
  return [...events, ...services].sort((a, b) => a.date.localeCompare(b.date));
}
