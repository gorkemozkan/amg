import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { FormSheet } from "@/components/form/form-sheet";
import { TextField } from "@/components/form/text-field";
import { saveQualityRules } from "@/data/actions";
import { useVehicleStore } from "@/data/vehicle-store";
import { joinLines, textLines } from "@/lib/form-fields";

const qualityRulesSchema = z.object({ rules: textLines });

export function QualityRulesForm({ onClose }: { onClose: () => void }) {
  const rules = useVehicleStore((state) => state.qualityRules);
  const form = useForm({
    resolver: zodResolver(qualityRulesSchema),
    defaultValues: { rules: joinLines(rules) },
  });

  const handleSubmit = form.handleSubmit((values) => {
    saveQualityRules(values.rules);
    toast.success("Kalite kuralı kaydedildi");
    onClose();
  });

  return (
    <FormSheet
      title="Kalite kuralını düzenle"
      description="Parça alırken uyduğun kurallar."
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <TextField
        control={form.control}
        name="rules"
        label="Kurallar"
        description="Her satıra bir kural."
        multiline
      />
    </FormSheet>
  );
}
