import { useFieldArray } from "react-hook-form";
import { Row, RowList } from "@/components/form/row-list";
import { TextField } from "@/components/form/text-field";
import type { ServiceControl } from "./service-control";
import { emptyItem } from "./service-form-schema";

export function ServiceItemFields({ control }: { control: ServiceControl }) {
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  return (
    <RowList
      title="Kalemler"
      addLabel="Kalem ekle"
      onAdd={() => append(emptyItem)}
    >
      {fields.map((field, index) => (
        <Row key={field.id} onRemove={() => remove(index)}>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-3">
              <TextField
                control={control}
                name={`items.${index}.name`}
                label="Parça veya işlem"
              />
            </div>
            <TextField
              control={control}
              name={`items.${index}.partNumber`}
              label="Parça no"
            />
            <TextField
              control={control}
              name={`items.${index}.quantity`}
              label="Adet"
            />
            <TextField
              control={control}
              name={`items.${index}.amount`}
              label="Tutar (KDV dahil)"
              inputMode="decimal"
            />
          </div>
        </Row>
      ))}
    </RowList>
  );
}
