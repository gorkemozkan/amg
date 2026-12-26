import { useTranslations } from "next-intl";
import { EmptyNote } from "@/components/empty-note";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { PriceNote } from "@/data/schema";
import { EditRecordButton } from "@/features/record-forms/record-form-buttons";
import { useFormat } from "@/lib/format";

export function PriceNoteTable({ notes }: { notes: PriceNote[] }) {
  const t = useTranslations();
  const format = useFormat();
  if (notes.length === 0)
    return <EmptyNote>{t("costs.noPriceNotes")}</EmptyNote>;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("costs.part")}</TableHead>
          <TableHead>{t("costs.preference")}</TableHead>
          <TableHead>{t("costs.price")}</TableHead>
          <TableHead>{t("costs.source")}</TableHead>
          <TableHead>{t("costs.date")}</TableHead>
          <TableHead>
            <span className="sr-only">{t("common.edit")}</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {notes.map((note) => (
          <TableRow key={note.id} className="*:whitespace-normal">
            <TableCell className="min-w-36">{note.name}</TableCell>
            <TableCell className="min-w-28">{note.preference}</TableCell>
            <TableCell className="min-w-40 tabular-nums">
              <PriceRange note={note} />
            </TableCell>
            <TableCell className="min-w-44">{note.source}</TableCell>
            <TableCell className="min-w-32">
              {note.date ? format.date(note.date) : "—"}
            </TableCell>
            <TableCell className="text-right">
              <EditRecordButton
                form={{ kind: "price-note", record: note }}
                label={t("common.editRecord", { title: note.name })}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function PriceRange({ note }: { note: PriceNote }) {
  const t = useTranslations("costs");
  const format = useFormat();
  const { range, estimated } = note;
  if (range === null) return t("unknownPrice");

  const price = [...new Set([range.min, range.max])]
    .map(format.roundPrice)
    .join(" – ");
  return estimated ? t("estimatedPrice", { price }) : price;
}
