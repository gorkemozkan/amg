import type { PartStatus } from "@/data/part-status";

export const partStatusDotClasses: Record<PartStatus, string> = {
  critical: "bg-status-critical",
  issue: "bg-status-issue",
  monitoring: "bg-status-monitoring",
  task: "bg-status-task",
  serviced: "bg-status-serviced",
  none: "bg-status-none",
};
