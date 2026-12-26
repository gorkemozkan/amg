import { LinkRow } from "@/components/link-row";
import type { ServiceRecord } from "@/data/schema";
import { formatDate } from "@/lib/format";
import { formatMileage } from "./format-mileage";

export function ServiceRow({ record }: { record: ServiceRecord }) {
  return (
    <LinkRow href={`/service#${record.id}`}>
      <span className="min-w-0 flex-1">
        {record.title}
        <span className="block text-muted-foreground text-xs tabular-nums">
          {formatDate(record.date)}
          {record.mileage && ` · ${formatMileage(record.mileage)}`}
        </span>
      </span>
    </LinkRow>
  );
}
