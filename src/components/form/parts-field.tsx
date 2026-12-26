import { ChevronsUpDown, X } from "lucide-react";
import { useId } from "react";
import { type FieldValues, useController } from "react-hook-form";
import { PartCommand } from "@/components/part-command";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { findPart, type PartId } from "@/data/parts";
import type { FieldProps } from "./field-props";

export function PartsField<
  Values extends FieldValues,
  Output extends FieldValues,
>({ control, name, label, description }: FieldProps<Values, Output>) {
  const id = useId();
  const { field } = useController({ control, name });
  const selected: PartId[] = field.value;

  const toggle = (partId: PartId) =>
    field.onChange(
      selected.includes(partId)
        ? selected.filter((item) => item !== partId)
        : [...selected, partId],
    );

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Popover modal>
        <PopoverTrigger asChild>
          <Button
            id={id}
            ref={field.ref}
            variant="outline"
            className="justify-between font-normal text-muted-foreground"
          >
            Parça ara ve seç
            <ChevronsUpDown />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-(--radix-popover-trigger-width) p-0"
        >
          <PartCommand
            onSelect={(part) => toggle(part.id)}
            isSelected={(part) => selected.includes(part.id)}
          />
        </PopoverContent>
      </Popover>
      {selected.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {selected.map((partId) => (
            <li key={partId}>
              <Badge asChild variant="secondary">
                <button type="button" onClick={() => toggle(partId)}>
                  {findPart(partId)?.name}
                  <X aria-label="Kaldır" />
                </button>
              </Badge>
            </li>
          ))}
        </ul>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}
    </Field>
  );
}
