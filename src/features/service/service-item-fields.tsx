import { useTranslations } from "next-intl";
import { useFieldArray } from "react-hook-form";
import { Row, RowList } from "@/components/form/row-list";
import { TextField } from "@/components/form/text-field";
import type { ServiceControl } from "./service-control";
import { emptyItem } from "./service-form-schema";

export function ServiceItemFields({ control }: { control: ServiceControl }) {
  const t = useTranslations("service");
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  return (
    <RowList
      title={t("items")}
      addLabel={t("addItem")}
      onAdd={() => append(emptyItem)}
    >
      {fields.map((field, index) => (
        <Row key={field.id} onRemove={() => remove(index)}>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-3">
              <TextField
                control={control}
                name={`items.${index}.name`}
                label={t("itemName")}
              />
            </div>
            <TextField
              control={control}
              name={`items.${index}.partNumber`}
              label={t("partNumber")}
            />
            <TextField
              control={control}
              name={`items.${index}.quantity`}
              label={t("quantity")}
            />
            <TextField
              control={control}
              name={`items.${index}.amount`}
              label={t("amountWithVat")}
              inputMode="decimal"
            />
          </div>
        </Row>
      ))}
    </RowList>
  );
}
