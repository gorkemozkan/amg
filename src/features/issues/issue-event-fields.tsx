import { useTranslations } from "next-intl";
import { useFieldArray } from "react-hook-form";
import { DateField } from "@/components/form/date-field";
import { Row, RowList } from "@/components/form/row-list";
import { TextField } from "@/components/form/text-field";
import { today } from "@/lib/today";
import type { IssueControl } from "./issue-form-schema";

export function IssueEventFields({ control }: { control: IssueControl }) {
  const t = useTranslations();
  const { fields, prepend, remove } = useFieldArray({
    control,
    name: "events",
  });

  return (
    <RowList
      title={t("issues.timeline")}
      addLabel={t("issues.addEvent")}
      onAdd={() => prepend({ date: today(), text: "" })}
    >
      {fields.map((field, index) => (
        <Row key={field.id} onRemove={() => remove(index)}>
          <div className="grid gap-3">
            <DateField
              control={control}
              name={`events.${index}.date`}
              label={t("service.date")}
            />
            <TextField
              control={control}
              name={`events.${index}.text`}
              label={t("issues.eventText")}
              multiline
            />
          </div>
        </Row>
      ))}
    </RowList>
  );
}
