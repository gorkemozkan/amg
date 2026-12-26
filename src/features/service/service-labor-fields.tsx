import { useTranslations } from "next-intl";
import { useFieldArray } from "react-hook-form";
import { CheckboxField } from "@/components/form/checkbox-field";
import { Row, RowList } from "@/components/form/row-list";
import { TextField } from "@/components/form/text-field";
import type { ServiceControl } from "./service-control";

export function ServiceLaborFields({ control }: { control: ServiceControl }) {
  const t = useTranslations("service");
  const { fields, append, remove } = useFieldArray({ control, name: "labor" });

  return (
    <RowList
      title={t("labor")}
      addLabel={t("addLabor")}
      onAdd={() => append({ name: t("labor"), amount: "" })}
    >
      {fields.map((field, index) => (
        <Row key={field.id} onRemove={() => remove(index)}>
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              control={control}
              name={`labor.${index}.name`}
              label={t("laborName")}
            />
            <TextField
              control={control}
              name={`labor.${index}.amount`}
              label={t("amount")}
              inputMode="decimal"
            />
          </div>
        </Row>
      ))}
      {fields.length > 0 && (
        <CheckboxField
          control={control}
          name="laborIncludesVat"
          label={t("laborIncludesVat")}
        />
      )}
    </RowList>
  );
}
