import { z } from "zod";
import { type PriceNote, partIds, partialDate } from "@/data/schema";
import {
  type FormErrorKey,
  nullablePrice,
  requiredText,
} from "@/lib/form-fields";
import type { Format } from "@/lib/format";

export const priceNoteFormSchema = z
  .object({
    name: requiredText,
    preference: requiredText,
    min: nullablePrice,
    max: nullablePrice,
    estimated: z.boolean(),
    source: requiredText,
    date: z.literal("").or(partialDate),
    partIds,
  })
  .refine(({ min, max }) => min === null || max === null || min <= max, {
    path: ["max"],
    message: "maxPrice" satisfies FormErrorKey,
  })
  .transform(({ min, max, date, ...values }): Omit<PriceNote, "id"> => {
    const single = min ?? max;
    return {
      ...values,
      date: date || null,
      range:
        single === null ? null : { min: min ?? single, max: max ?? single },
    };
  });

export type PriceNoteFormValues = z.input<typeof priceNoteFormSchema>;

export const emptyPriceNote: PriceNoteFormValues = {
  name: "",
  preference: "",
  min: "",
  max: "",
  estimated: false,
  source: "",
  date: "",
  partIds: [],
};

export function toPriceNoteFormValues(
  note: PriceNote,
  format: Format,
): PriceNoteFormValues {
  return {
    name: note.name,
    preference: note.preference,
    min: format.input(note.range?.min),
    max: format.input(note.range?.max),
    estimated: note.estimated,
    source: note.source,
    date: note.date ?? "",
    partIds: note.partIds,
  };
}
