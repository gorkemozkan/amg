import { useTranslations } from "next-intl";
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
import { useFormat } from "@/lib/format";
import { getMissingInfo } from "./missing-info";
import { ServiceItems } from "./service-items";

export function ServiceCard({ record }: { record: ServiceRecord }) {
  const t = useTranslations();
  const format = useFormat();
  const missingInfo = getMissingInfo(record);

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>{record.title}</h2>
        </CardTitle>
        {record.place && <CardDescription>{record.place}</CardDescription>}
        <CardAction className="flex items-center gap-1.5 font-semibold text-base tabular-nums">
          {record.total !== null && format.price(record.total)}
          <EditRecordButton
            form={{ kind: "service", record }}
            label={t("common.editRecord", { title: record.title })}
          />
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-5">
        <ServiceItems record={record} />
        <NoteList title={t("common.notes")} notes={record.notes} />
        <NoteList
          title={t("common.openQuestions")}
          notes={record.openQuestions}
        />
        <PartLinks partIds={record.partIds} />
        {record.invoiceNumber && (
          <p className="text-muted-foreground">
            {t("service.invoiceNumber")}:{" "}
            <span className="font-mono text-xs">{record.invoiceNumber}</span>
          </p>
        )}
        {missingInfo.length > 0 && (
          <StatusBadge
            label={t("service.missing", {
              fields: missingInfo
                .map((field) => t(`service.missingFields.${field}`))
                .join(", "),
            })}
            dotClass="bg-status-issue"
          />
        )}
      </CardContent>
    </Card>
  );
}
