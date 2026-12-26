import { LinkRow } from "@/components/link-row";
import type { ServiceRecord } from "@/data/schema";
import { useFormat } from "@/lib/format";

export function ServiceRow({ record }: { record: ServiceRecord }) {
  const format = useFormat();
  return (
    <LinkRow href={`/service#${record.id}`}>
      <span className="min-w-0 flex-1">
        {record.title}
        <span className="block text-muted-foreground text-xs tabular-nums">
          {format.date(record.date)}
          {record.mileage && ` · ${format.mileage(record.mileage)}`}
        </span>
      </span>
    </LinkRow>
  );
}
