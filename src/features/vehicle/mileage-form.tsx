import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { DateField } from "@/components/form/date-field";
import { FormSheet } from "@/components/form/form-sheet";
import { TextField } from "@/components/form/text-field";
import { saveVehicle } from "@/data/actions";
import { partialDate } from "@/data/schema";
import { useVehicleStore } from "@/data/vehicle-store";
import { requiredKm } from "@/lib/form-fields";
import { useFormat } from "@/lib/format";
import { today } from "@/lib/today";

const mileageSchema = z.object({ km: requiredKm, date: partialDate });

export function MileageForm({ onClose }: { onClose: () => void }) {
  const t = useTranslations();
  const format = useFormat();
  const vehicle = useVehicleStore((state) => state.vehicle);
  const form = useForm({
    resolver: zodResolver(mileageSchema),
    defaultValues: { km: format.input(vehicle.mileage?.km), date: today() },
  });

  const handleSubmit = form.handleSubmit((mileage) => {
    saveVehicle({ ...vehicle, mileage });
    toast.success(t("vehicle.mileageSaved"));
    onClose();
  });

  return (
    <FormSheet
      title={t("overview.updateMileage")}
      description={t("vehicle.mileageHint")}
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <TextField
        control={form.control}
        name="km"
        label={t("service.mileage")}
        inputMode="numeric"
      />
      <DateField control={form.control} name="date" label={t("service.date")} />
    </FormSheet>
  );
}
