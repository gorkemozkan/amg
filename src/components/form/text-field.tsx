import { type ComponentProps, useId } from "react";
import { type FieldValues, useController } from "react-hook-form";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { FieldProps } from "./field-props";
import { useErrorMessage } from "./use-error-message";

type TextFieldProps<
  Values extends FieldValues,
  Output extends FieldValues,
> = FieldProps<Values, Output> &
  Pick<ComponentProps<"input">, "placeholder" | "inputMode"> & {
    multiline?: boolean;
  };

export function TextField<
  Values extends FieldValues,
  Output extends FieldValues,
>({
  control,
  name,
  label,
  description,
  multiline = false,
  ...inputProps
}: TextFieldProps<Values, Output>) {
  const id = useId();
  const { field, fieldState } = useController({ control, name });
  const error = useErrorMessage(fieldState.error);
  const Control = multiline ? Textarea : Input;

  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Control
        {...field}
        {...inputProps}
        id={id}
        autoComplete="off"
        aria-invalid={fieldState.invalid}
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      <FieldError errors={[error]} />
    </Field>
  );
}
