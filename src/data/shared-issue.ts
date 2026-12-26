import { getIssueTimeline, type TimelineEntry } from "./issue-timeline";
import type { Issue, Vehicle, VehicleData } from "./schema";

/** Everything a visitor with the link gets to see, and nothing else. */
export type SharedIssue = {
  vehicle: Pick<Vehicle, "name" | "trim" | "mileage">;
  issue: Issue;
  timeline: TimelineEntry[];
};

export function toSharedIssue(
  { vehicle, issues, serviceRecords }: VehicleData,
  issueId: string,
): SharedIssue | null {
  const issue = issues.find(({ id }) => id === issueId);
  if (!issue) return null;
  return {
    vehicle: {
      name: vehicle.name,
      trim: vehicle.trim,
      mileage: vehicle.mileage,
    },
    issue,
    timeline: getIssueTimeline(issue, serviceRecords),
  };
}
