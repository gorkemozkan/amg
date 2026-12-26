import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { DateField } from "@/components/form/date-field";
import { FormSheet } from "@/components/form/form-sheet";
import { TextField } from "@/components/form/text-field";
import { saveVehicle } from "@/data/actions";
import { partialDate } from "@/data/schema";
import { useVehicleStore } from "@/data/vehicle-store";
import { formatDecimal } from "@/lib/decimal";
import { requiredKm } from "@/lib/form-fields";
import { today } from "@/lib/today";

const mileageSchema = z.object({ km: requiredKm, date: partialDate });

export function MileageForm({ onClose }: { onClose: () => void }) {
  const vehicle = useVehicleStore((state) => state.vehicle);
  const form = useForm({
    resolver: zodResolver(mileageSchema),
    defaultValues: { km: formatDecimal(vehicle.mileage?.km), date: today() },
  });

  const handleSubmit = form.handleSubmit((mileage) => {
    saveVehicle({ ...vehicle, mileage });
    toast.success("Kilometre güncellendi");
    onClose();
  });

  return (
    <FormSheet
      title="Kilometreyi güncelle"
      description="Göstergede yazan değeri gir."
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <TextField
        control={form.control}
        name="km"
        label="Kilometre"
        inputMode="numeric"
      />
      <DateField control={form.control} name="date" label="Tarih" />
    </FormSheet>
  );
}
