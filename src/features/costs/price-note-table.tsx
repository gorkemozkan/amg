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
import { formatDate, formatRoundPrice } from "@/lib/format";

export function PriceNoteTable({ notes }: { notes: PriceNote[] }) {
  if (notes.length === 0) return <EmptyNote>Fiyat notu yok.</EmptyNote>;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Parça</TableHead>
          <TableHead>Tercih</TableHead>
          <TableHead>Fiyat</TableHead>
          <TableHead>Kaynak</TableHead>
          <TableHead>Tarih</TableHead>
          <TableHead>
            <span className="sr-only">Düzenle</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {notes.map((note) => (
          <TableRow key={note.id} className="*:whitespace-normal">
            <TableCell className="min-w-36">{note.name}</TableCell>
            <TableCell className="min-w-28">{note.preference}</TableCell>
            <TableCell className="min-w-40 tabular-nums">
              {formatRange(note)}
            </TableCell>
            <TableCell className="min-w-44">{note.source}</TableCell>
            <TableCell className="min-w-32">
              {note.date ? formatDate(note.date) : "—"}
            </TableCell>
            <TableCell className="text-right">
              <EditRecordButton
                form={{ kind: "price-note", record: note }}
                label={`Düzenle: ${note.name}`}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function formatRange({ range, estimated }: PriceNote): string {
  if (range === null) return "Bilinmiyor";
  const text =
    range.min === range.max
      ? formatRoundPrice(range.min)
      : `${formatRoundPrice(range.min)} – ${formatRoundPrice(range.max)}`;
  return estimated ? `${text} (tahmini)` : text;
}
