import { z } from "zod";
import { type PriceNote, partIds, partialDate } from "@/data/schema";
import { formatDecimal } from "@/lib/decimal";
import { nullablePrice, requiredText } from "@/lib/form-fields";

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
    message: "Üst fiyat alt fiyattan küçük olamaz",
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

export function toPriceNoteFormValues(note?: PriceNote): PriceNoteFormValues {
  return {
    name: note?.name ?? "",
    preference: note?.preference ?? "Orijinal MB",
    min: formatDecimal(note?.range?.min),
    max: formatDecimal(note?.range?.max),
    estimated: note?.estimated ?? false,
    source: note?.source ?? "",
    date: note?.date ?? "",
    partIds: note?.partIds ?? [],
  };
}
