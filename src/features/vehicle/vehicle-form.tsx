import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { CheckboxField } from "@/components/form/checkbox-field";
import { DateField } from "@/components/form/date-field";
import { FormSheet } from "@/components/form/form-sheet";
import { Row, RowList } from "@/components/form/row-list";
import { TextField } from "@/components/form/text-field";
import { saveVehicle } from "@/data/actions";
import { partialDate } from "@/data/schema";
import { useVehicleStore } from "@/data/vehicle-store";
import { type FormErrorKey, requiredText } from "@/lib/form-fields";

const VIN_LENGTH = 17;

const vehicleFormSchema = z.object({
  name: requiredText,
  trim: z.string().trim(),
  plate: z.string().trim(),
  vin: z
    .string()
    .trim()
    .refine(
      (vin) => vin === "" || vin.length === VIN_LENGTH,
      "vin" satisfies FormErrorKey,
    ),
  purchasedOn: z.literal("").or(partialDate),
  warning: z.string().trim(),
  specs: z.array(
    z.object({
      label: requiredText,
      value: requiredText,
      verified: z.boolean(),
    }),
  ),
});

export function VehicleForm({ onClose }: { onClose: () => void }) {
  const t = useTranslations();
  const vehicle = useVehicleStore((state) => state.vehicle);
  const form = useForm({
    resolver: zodResolver(vehicleFormSchema),
    defaultValues: { ...vehicle, purchasedOn: vehicle.purchasedOn ?? "" },
  });
  const { control } = form;
  const specs = useFieldArray({ control, name: "specs" });

  const handleSubmit = form.handleSubmit(({ purchasedOn, ...values }) => {
    saveVehicle({
      ...vehicle,
      ...values,
      purchasedOn: purchasedOn || null,
    });
    toast.success(t("vehicle.saved"));
    onClose();
  });

  return (
    <FormSheet
      title={t("overview.editVehicle")}
      description={t("vehicle.formHint")}
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <TextField control={control} name="name" label={t("vehicle.name")} />
      <TextField control={control} name="trim" label={t("vehicle.trim")} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField control={control} name="plate" label={t("vehicle.plate")} />
        <TextField control={control} name="vin" label={t("vehicle.vin")} />
      </div>
      <DateField
        control={control}
        name="purchasedOn"
        label={t("vehicle.purchasedOn")}
      />
      <RowList
        title={t("vehicle.specs")}
        addLabel={t("vehicle.addSpec")}
        onAdd={() => specs.append({ label: "", value: "", verified: false })}
      >
        {specs.fields.map((field, index) => (
          <Row key={field.id} onRemove={() => specs.remove(index)}>
            <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
              <TextField
                control={control}
                name={`specs.${index}.label`}
                label={t("vehicle.specName")}
              />
              <TextField
                control={control}
                name={`specs.${index}.value`}
                label={t("vehicle.specValue")}
              />
              <CheckboxField
                control={control}
                name={`specs.${index}.verified`}
                label={t("vehicle.verified")}
              />
            </div>
          </Row>
        ))}
      </RowList>
      <TextField
        control={control}
        name="warning"
        label={t("vehicle.warning")}
        description={t("vehicle.warningHint")}
        multiline
      />
    </FormSheet>
  );
}
