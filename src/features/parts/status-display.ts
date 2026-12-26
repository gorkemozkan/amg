import type { PartStatus } from "@/data/part-status";

type StatusDisplay = { label: string; dotClass: string };

export const partStatusDisplay: Record<PartStatus, StatusDisplay> = {
  critical: { label: "Öncelikli arıza", dotClass: "bg-status-critical" },
  issue: { label: "Arızalı", dotClass: "bg-status-issue" },
  monitoring: { label: "İzleniyor", dotClass: "bg-status-monitoring" },
  task: { label: "İş bekliyor", dotClass: "bg-status-task" },
  serviced: { label: "Servis gördü", dotClass: "bg-status-serviced" },
  none: { label: "Kayıt yok", dotClass: "bg-status-none" },
};
