import { StatusDot } from "@/components/status-dot";
import type { PartStatus } from "@/data/part-status";
import { partStatusDisplay } from "@/features/parts/status-display";

const legendStatuses: PartStatus[] = [
  "critical",
  "issue",
  "monitoring",
  "task",
  "serviced",
  "none",
];

export function StatusLegend() {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-muted-foreground text-xs lg:flex-col">
      {legendStatuses.map((status) => (
        <li key={status} className="flex items-center gap-2">
          <StatusDot {...partStatusDisplay[status]} />
          {partStatusDisplay[status].label}
        </li>
      ))}
    </ul>
  );
}
