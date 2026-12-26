import { useTranslations } from "next-intl";
import { useId, useState } from "react";
import { type FieldValues, useController } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { FieldProps } from "./field-props";
import { useErrorMessage } from "./use-error-message";

const MONTH_LENGTH = "2025-07".length;

/** Holds a full ISO date, or year and month when the day is not known. */
export function DateField<
  Values extends FieldValues,
  Output extends FieldValues,
>({ control, name, label }: FieldProps<Values, Output>) {
  const t = useTranslations("form");
  const id = useId();
  const { field, fieldState } = useController({ control, name });
  const error = useErrorMessage(fieldState.error);
  const [monthOnly, setMonthOnly] = useState(
    field.value.length === MONTH_LENGTH,
  );

  const changePrecision = (nextMonthOnly: boolean) => {
    setMonthOnly(nextMonthOnly);
    if (!field.value) return;
    const month = field.value.slice(0, MONTH_LENGTH);
    field.onChange(nextMonthOnly ? month : `${month}-01`);
  };

  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        {...field}
        id={id}
        type={monthOnly ? "month" : "date"}
        placeholder={monthOnly ? "2025-07" : undefined}
        aria-invalid={fieldState.invalid}
      />
      <Field orientation="horizontal">
        <Checkbox
          id={`${id}-month`}
          checked={monthOnly}
          onCheckedChange={(checked) => changePrecision(checked === true)}
        />
        <FieldLabel htmlFor={`${id}-month`} className="font-normal">
          {t("unknownDay")}
        </FieldLabel>
      </Field>
      <FieldError errors={[error]} />
    </Field>
  );
}
