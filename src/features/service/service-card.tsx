import { NoteList } from "@/components/note-list";
import { StatusBadge } from "@/components/status-badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ServiceRecord } from "@/data/schema";
import { PartLinks } from "@/features/parts/part-links";
import { EditRecordButton } from "@/features/record-forms/record-form-buttons";
import { formatPrice } from "@/lib/format";
import { getMissingInfo } from "./missing-info";
import { ServiceItems } from "./service-items";

export function ServiceCard({ record }: { record: ServiceRecord }) {
  const missingInfo = getMissingInfo(record);

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>{record.title}</h2>
        </CardTitle>
        {record.place && <CardDescription>{record.place}</CardDescription>}
        <CardAction className="flex items-center gap-1.5 font-semibold text-base tabular-nums">
          {record.total !== null && formatPrice(record.total)}
          <EditRecordButton
            form={{ kind: "service", record }}
            label={`Düzenle: ${record.title}`}
          />
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-5">
        <ServiceItems record={record} />
        <NoteList title="Notlar" notes={record.notes} />
        <NoteList title="Açık sorular" notes={record.openQuestions} />
        <PartLinks partIds={record.partIds} />
        {record.invoiceNumber && (
          <p className="text-muted-foreground">
            Fatura no:{" "}
            <span className="font-mono text-xs">{record.invoiceNumber}</span>
          </p>
        )}
        {missingInfo.length > 0 && (
          <StatusBadge
            label={`Eksik bilgi: ${missingInfo.join(", ")}`}
            dotClass="bg-status-issue"
          />
        )}
      </CardContent>
    </Card>
  );
}
