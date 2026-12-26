import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { CheckboxField } from "@/components/form/checkbox-field";
import { DateField } from "@/components/form/date-field";
import { FormSheet } from "@/components/form/form-sheet";
import { PartsField } from "@/components/form/parts-field";
import { TextField } from "@/components/form/text-field";
import { deleteRecord, savePriceNote } from "@/data/actions";
import type { PriceNote } from "@/data/schema";
import { useFormat } from "@/lib/format";
import {
  emptyPriceNote,
  priceNoteFormSchema,
  toPriceNoteFormValues,
} from "./price-note-form-schema";

type PriceNoteFormProps = { note?: PriceNote; onClose: () => void };

export function PriceNoteForm({ note, onClose }: PriceNoteFormProps) {
  const t = useTranslations();
  const format = useFormat();
  const form = useForm({
    resolver: zodResolver(priceNoteFormSchema),
    defaultValues: note
      ? toPriceNoteFormValues(note, format)
      : { ...emptyPriceNote, preference: t("costs.defaultPreference") },
  });
  const { control } = form;

  const handleSubmit = form.handleSubmit((values) => {
    savePriceNote({ ...values, id: note?.id ?? crypto.randomUUID() });
    toast.success(t("costs.priceSaved"));
    onClose();
  });

  const handleDelete = () => {
    if (note) deleteRecord("priceNotes", note.id);
    toast.success(t("costs.priceDeleted"));
    onClose();
  };

  return (
    <FormSheet
      title={t(note ? "costs.editPriceNote" : "costs.newPriceNote")}
      description={t("costs.priceFormHint")}
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
      onDelete={note && handleDelete}
    >
      <TextField control={control} name="name" label={t("costs.part")} />
      <TextField
        control={control}
        name="preference"
        label={t("costs.preference")}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          control={control}
          name="min"
          label={t("costs.min")}
          inputMode="decimal"
        />
        <TextField
          control={control}
          name="max"
          label={t("costs.max")}
          inputMode="decimal"
        />
      </div>
      <CheckboxField
        control={control}
        name="estimated"
        label={t("costs.estimated")}
      />
      <TextField
        control={control}
        name="source"
        label={t("costs.source")}
        placeholder={t("costs.sourcePlaceholder")}
      />
      <DateField control={control} name="date" label={t("costs.priceDate")} />
      <PartsField
        control={control}
        name="partIds"
        label={t("common.relatedParts")}
      />
    </FormSheet>
  );
}
