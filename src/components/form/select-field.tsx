import { useId } from "react";
import { type FieldValues, useController } from "react-hook-form";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FieldProps } from "./field-props";

type SelectFieldProps<
  Values extends FieldValues,
  Output extends FieldValues,
> = FieldProps<Values, Output> & { options: Record<string, string> };

export function SelectField<
  Values extends FieldValues,
  Output extends FieldValues,
>({ control, name, label, options }: SelectFieldProps<Values, Output>) {
  const id = useId();
  const { field } = useController({ control, name });

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select value={field.value} onValueChange={field.onChange}>
        <SelectTrigger id={id} ref={field.ref}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(options).map(([value, text]) => (
            <SelectItem key={value} value={value}>
              {text}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
