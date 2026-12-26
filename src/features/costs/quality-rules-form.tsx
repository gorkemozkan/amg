import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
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
  const t = useTranslations();
  const rules = useVehicleStore((state) => state.qualityRules);
  const form = useForm({
    resolver: zodResolver(qualityRulesSchema),
    defaultValues: { rules: joinLines(rules) },
  });

  const handleSubmit = form.handleSubmit((values) => {
    saveQualityRules(values.rules);
    toast.success(t("costs.rulesSaved"));
    onClose();
  });

  return (
    <FormSheet
      title={t("costs.editRules")}
      description={t("costs.rulesFormHint")}
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <TextField
        control={form.control}
        name="rules"
        label={t("costs.rulesLabel")}
        description={t("form.onePerLine")}
        multiline
      />
    </FormSheet>
  );
}
