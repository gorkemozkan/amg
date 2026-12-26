import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { CheckboxField } from "@/components/form/checkbox-field";
import { DateField } from "@/components/form/date-field";
import { FormSheet } from "@/components/form/form-sheet";
import { PartsField } from "@/components/form/parts-field";
import { TextField } from "@/components/form/text-field";
import { deleteRecord, saveServiceRecord } from "@/data/actions";
import type { ServiceRecord } from "@/data/schema";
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
  const form = useForm({
    resolver: zodResolver(serviceFormSchema),
    defaultValues: toServiceFormValues(record ?? createRecord(draft)),
  });
  const { control } = form;

  const handleSubmit = form.handleSubmit((values) => {
    saveServiceRecord({ ...values, id: record?.id ?? crypto.randomUUID() });
    toast.success("Servis kaydı kaydedildi");
    onClose();
  });

  const handleDelete = () => {
    if (record) deleteRecord("serviceRecords", record.id);
    toast.success("Servis kaydı silindi");
    onClose();
  };

  return (
    <FormSheet
      title={record ? "Servis kaydını düzenle" : "Servis ekle"}
      description="Bilmediğin alanları boş bırak, kayıtta eksik bilgi olarak görünür."
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
      onDelete={record && handleDelete}
    >
      <TextField
        control={control}
        name="title"
        label="Yapılan iş"
        placeholder="Periyodik bakım"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <DateField control={control} name="date" label="Tarih" />
        <div className="space-y-2">
          <TextField
            control={control}
            name="km"
            label="Kilometre"
            inputMode="numeric"
            placeholder="150.000"
          />
          <CheckboxField
            control={control}
            name="kmApproximate"
            label="Yaklaşık"
          />
        </div>
      </div>
      <TextField
        control={control}
        name="place"
        label="Yer"
        placeholder="Servisin adı"
      />
      <ServiceItemFields control={control} />
      <ServiceLaborFields control={control} />
      <ServiceTotalField form={form} />
      <TextField control={control} name="invoiceNumber" label="Fatura no" />
      <PartsField
        control={control}
        name="partIds"
        label="İlgili parçalar"
        description="Kayıt, seçtiğin parçaların geçmişinde de görünür."
      />
      <TextField
        control={control}
        name="notes"
        label="Notlar"
        description="Her satır ayrı bir not olur."
        multiline
      />
      <TextField
        control={control}
        name="openQuestions"
        label="Açık sorular"
        description="Her satır ayrı bir soru olur."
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
