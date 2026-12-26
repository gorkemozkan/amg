import type { PartId } from "./parts";
import type { VehicleData } from "./schema";

export type PartStatus =
  | "critical"
  | "issue"
  | "monitoring"
  | "task"
  | "serviced"
  | "none";

type StatusSources = Pick<VehicleData, "issues" | "tasks" | "serviceRecords">;

/** Status is always derived from linked records; the most urgent one wins. */
export function getPartStatus(
  partId: PartId,
  { issues, tasks, serviceRecords }: StatusSources,
): PartStatus {
  const isLinked = (record: { partIds: PartId[] }) =>
    record.partIds.includes(partId);

  const linkedIssues = issues.filter(isLinked);
  const openIssues = linkedIssues.filter((issue) => issue.status === "open");

  if (openIssues.some((issue) => issue.severity === "high")) return "critical";
  if (openIssues.length > 0) return "issue";
  if (linkedIssues.some((issue) => issue.status === "monitoring")) {
    return "monitoring";
  }
  if (tasks.some((task) => task.status !== "done" && isLinked(task)))
    return "task";
  if (serviceRecords.some(isLinked)) return "serviced";
  return "none";
}
