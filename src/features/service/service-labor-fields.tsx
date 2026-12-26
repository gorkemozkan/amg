import { useFieldArray } from "react-hook-form";
import { CheckboxField } from "@/components/form/checkbox-field";
import { Row, RowList } from "@/components/form/row-list";
import { TextField } from "@/components/form/text-field";
import type { ServiceControl } from "./service-control";

export function ServiceLaborFields({ control }: { control: ServiceControl }) {
  const { fields, append, remove } = useFieldArray({ control, name: "labor" });

  return (
    <RowList
      title="İşçilik"
      addLabel="İşçilik ekle"
      onAdd={() => append({ name: "İşçilik", amount: "" })}
    >
      {fields.map((field, index) => (
        <Row key={field.id} onRemove={() => remove(index)}>
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              control={control}
              name={`labor.${index}.name`}
              label="Ad"
            />
            <TextField
              control={control}
              name={`labor.${index}.amount`}
              label="Tutar"
              inputMode="decimal"
            />
          </div>
        </Row>
      ))}
      {fields.length > 0 && (
        <CheckboxField
          control={control}
          name="laborIncludesVat"
          label="İşçilik tutarına KDV dahil"
        />
      )}
    </RowList>
  );
}
