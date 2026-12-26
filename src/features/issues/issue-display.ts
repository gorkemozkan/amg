import type { Issue } from "@/data/schema";

export const severityDotClasses: Record<Issue["severity"], string> = {
  high: "bg-status-critical",
  medium: "bg-status-issue",
  low: "bg-status-serviced",
};
