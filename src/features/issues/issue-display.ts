import type { Issue } from "@/data/schema";

export const severityLabels: Record<Issue["severity"], string> = {
  high: "Yüksek",
  medium: "Orta",
  low: "Düşük",
};

export const severityDotClasses: Record<Issue["severity"], string> = {
  high: "bg-status-critical",
  medium: "bg-status-issue",
  low: "bg-status-serviced",
};

export const issueStatusLabels: Record<Issue["status"], string> = {
  open: "Açık",
  monitoring: "İzleniyor",
  resolved: "Çözüldü",
};
