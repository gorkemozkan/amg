import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { CheckboxField } from "@/components/form/checkbox-field";
import { DateField } from "@/components/form/date-field";
import { FormSheet } from "@/components/form/form-sheet";
import { PartsField } from "@/components/form/parts-field";
import { TextField } from "@/components/form/text-field";
import { deleteRecord, savePriceNote } from "@/data/actions";
import type { PriceNote } from "@/data/schema";
import {
  priceNoteFormSchema,
  toPriceNoteFormValues,
} from "./price-note-form-schema";

type PriceNoteFormProps = { note?: PriceNote; onClose: () => void };

export function PriceNoteForm({ note, onClose }: PriceNoteFormProps) {
  const form = useForm({
    resolver: zodResolver(priceNoteFormSchema),
    defaultValues: toPriceNoteFormValues(note),
  });
  const { control } = form;

  const handleSubmit = form.handleSubmit((values) => {
    savePriceNote({ ...values, id: note?.id ?? crypto.randomUUID() });
    toast.success("Fiyat notu kaydedildi");
    onClose();
  });

  const handleDelete = () => {
    if (note) deleteRecord("priceNotes", note.id);
    toast.success("Fiyat notu silindi");
    onClose();
  };

  return (
    <FormSheet
      title={note ? "Fiyat notunu düzenle" : "Fiyat notu ekle"}
      description="Fiyatı bilmiyorsan boş bırak."
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
      onDelete={note && handleDelete}
    >
      <TextField control={control} name="name" label="Parça" />
      <TextField control={control} name="preference" label="Tercih" />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          control={control}
          name="min"
          label="En düşük fiyat"
          inputMode="decimal"
        />
        <TextField
          control={control}
          name="max"
          label="En yüksek fiyat"
          inputMode="decimal"
        />
      </div>
      <CheckboxField control={control} name="estimated" label="Tahmini fiyat" />
      <TextField
        control={control}
        name="source"
        label="Kaynak"
        placeholder="Servis teklifi, satıcı, internet"
      />
      <DateField control={control} name="date" label="Fiyatın tarihi" />
      <PartsField control={control} name="partIds" label="İlgili parçalar" />
    </FormSheet>
  );
}
