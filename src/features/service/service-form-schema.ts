import { z } from "zod";
import { partIds, partialDate, type ServiceRecord } from "@/data/schema";
import {
  joinLines,
  nullableKm,
  nullablePrice,
  nullableText,
  optionalPrice,
  optionalText,
  requiredPrice,
  requiredText,
  textLines,
} from "@/lib/form-fields";
import type { Format } from "@/lib/format";

export const serviceFormSchema = z
  .object({
    title: requiredText,
    date: partialDate,
    km: nullableKm,
    kmApproximate: z.boolean(),
    place: nullableText,
    items: z.array(
      z.object({
        name: requiredText,
        partNumber: optionalText,
        quantity: optionalText,
        amount: optionalPrice,
      }),
    ),
    labor: z.array(z.object({ name: requiredText, amount: requiredPrice })),
    laborIncludesVat: z.boolean(),
    total: nullablePrice,
    invoiceNumber: nullableText,
    notes: textLines,
    openQuestions: textLines,
    partIds,
  })
  .transform(
    ({ km, kmApproximate, ...values }): Omit<ServiceRecord, "id"> => ({
      ...values,
      mileage: km === null ? null : { km, approximate: kmApproximate },
    }),
  );

export type ServiceFormValues = z.input<typeof serviceFormSchema>;

export const emptyItem: ServiceFormValues["items"][number] = {
  name: "",
  partNumber: "",
  quantity: "",
  amount: "",
};

export function toServiceFormValues(
  record: Omit<ServiceRecord, "id">,
  format: Format,
): ServiceFormValues {
  return {
    title: record.title,
    date: record.date,
    km: format.input(record.mileage?.km),
    kmApproximate: record.mileage?.approximate ?? false,
    place: record.place ?? "",
    items: record.items.map((item) => ({
      name: item.name,
      partNumber: item.partNumber ?? "",
      quantity: item.quantity ?? "",
      amount: format.input(item.amount),
    })),
    labor: record.labor.map((line) => ({
      name: line.name,
      amount: format.input(line.amount),
    })),
    laborIncludesVat: record.laborIncludesVat,
    total: format.input(record.total),
    invoiceNumber: record.invoiceNumber ?? "",
    notes: joinLines(record.notes),
    openQuestions: joinLines(record.openQuestions),
    partIds: record.partIds,
  };
}
