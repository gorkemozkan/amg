import { useId } from "react";
import { type FieldValues, useController } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import type { FieldProps } from "./field-props";

export function CheckboxField<
  Values extends FieldValues,
  Output extends FieldValues,
>({ control, name, label }: FieldProps<Values, Output>) {
  const id = useId();
  const { field } = useController({ control, name });

  return (
    <Field orientation="horizontal">
      <Checkbox
        id={id}
        ref={field.ref}
        checked={field.value}
        onCheckedChange={(checked) => field.onChange(checked === true)}
      />
      <FieldLabel htmlFor={id} className="font-normal">
        {label}
      </FieldLabel>
    </Field>
  );
}
