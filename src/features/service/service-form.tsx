import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { CheckboxField } from "@/components/form/checkbox-field";
import { DateField } from "@/components/form/date-field";
import { FormSheet } from "@/components/form/form-sheet";
import { PartsField } from "@/components/form/parts-field";
import { TextField } from "@/components/form/text-field";
import { deleteRecord, saveServiceRecord } from "@/data/actions";
import type { ServiceRecord } from "@/data/schema";
import { useFormat } from "@/lib/format";
import { today } from "@/lib/today";
import { serviceFormSchema, toServiceFormValues } from "./service-form-schema";
import { ServiceItemFields } from "./service-item-fields";
import { ServiceLaborFields } from "./service-labor-fields";
import { ServiceTotalField } from "./service-total-field";

export type ServiceDraft = Partial<
  Pick<ServiceRecord, "title" | "items" | "partIds">
>;

type ServiceFormProps = {
  record?: ServiceRecord;
  draft?: ServiceDraft;
  onClose: () => void;
};

export function ServiceForm({ record, draft, onClose }: ServiceFormProps) {
  const t = useTranslations();
  const format = useFormat();
  const form = useForm({
    resolver: zodResolver(serviceFormSchema),
    defaultValues: toServiceFormValues(record ?? createRecord(draft), format),
  });
  const { control } = form;

  const handleSubmit = form.handleSubmit((values) => {
    saveServiceRecord({ ...values, id: record?.id ?? crypto.randomUUID() });
    toast.success(t("service.saved"));
    onClose();
  });

  const handleDelete = () => {
    if (record) deleteRecord("serviceRecords", record.id);
    toast.success(t("service.deleted"));
    onClose();
  };

  return (
    <FormSheet
      title={t(record ? "service.edit" : "service.add")}
      description={t("service.formHint")}
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
      onDelete={record && handleDelete}
    >
      <TextField
        control={control}
        name="title"
        label={t("service.title")}
        placeholder={t("service.titlePlaceholder")}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <DateField control={control} name="date" label={t("service.date")} />
        <div className="space-y-2">
          <TextField
            control={control}
            name="km"
            label={t("service.mileage")}
            inputMode="numeric"
            placeholder={format.input(150_000)}
          />
          <CheckboxField
            control={control}
            name="kmApproximate"
            label={t("service.approximate")}
          />
        </div>
      </div>
      <TextField
        control={control}
        name="place"
        label={t("service.place")}
        placeholder={t("service.placePlaceholder")}
      />
      <ServiceItemFields control={control} />
      <ServiceLaborFields control={control} />
      <ServiceTotalField form={form} />
      <TextField
        control={control}
        name="invoiceNumber"
        label={t("service.invoiceNumber")}
      />
      <PartsField
        control={control}
        name="partIds"
        label={t("common.relatedParts")}
        description={t("service.partsHint")}
      />
      <TextField
        control={control}
        name="notes"
        label={t("common.notes")}
        description={t("form.notePerLine")}
        multiline
      />
      <TextField
        control={control}
        name="openQuestions"
        label={t("common.openQuestions")}
        description={t("form.questionPerLine")}
        multiline
      />
    </FormSheet>
  );
}

function createRecord(draft: ServiceDraft = {}): Omit<ServiceRecord, "id"> {
  return {
    title: "",
    date: today(),
    mileage: null,
    place: null,
    items: [],
    labor: [],
    laborIncludesVat: true,
    total: null,
    invoiceNumber: null,
    notes: [],
    openQuestions: [],
    partIds: [],
    ...draft,
  };
}
