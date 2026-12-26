import type { Control, FieldPath, FieldValues } from "react-hook-form";

export type FieldProps<
  Values extends FieldValues,
  Output extends FieldValues,
> = {
  control: Control<Values, unknown, Output>;
  name: FieldPath<Values>;
  label: string;
  description?: string;
};
