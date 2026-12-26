import { z } from "zod";
import { parseDecimal } from "./decimal";

/**
 * Building blocks for form schemas. Inputs hold plain text; these turn the
 * text into the values we store and carry the messages shown to the user.
 */

const REQUIRED = "Bu alan gerekli";

export const requiredText = z.string().trim().min(1, REQUIRED);

export const nullableText = z
  .string()
  .trim()
  .transform((text) => text || null);

export const optionalText = z
  .string()
  .trim()
  .transform((text) => text || undefined);

/** One entry per line. */
export const textLines = z.string().transform((text) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean),
);

const nullableNumber = (message: string) =>
  z.string().transform((text, context) => {
    if (!text.trim()) return null;
    const value = parseDecimal(text);
    if (value === null) {
      context.addIssue({ code: "custom", message });
      return z.NEVER;
    }
    return value;
  });

function rejectNull(value: number | null, context: z.RefinementCtx): number {
  if (value !== null) return value;
  context.addIssue({ code: "custom", message: REQUIRED });
  return z.NEVER;
}

export const nullablePrice = nullableNumber("Tutar yaz, örnek: 1.250,50");

export const optionalPrice = nullablePrice.transform(
  (amount) => amount ?? undefined,
);

export const requiredPrice = nullablePrice.transform(rejectNull);

const WHOLE_KM = "Tam sayı yaz, örnek: 150.000";

export const nullableKm = nullableNumber(WHOLE_KM).refine(
  (km) => km === null || Number.isInteger(km),
  WHOLE_KM,
);

export const requiredKm = nullableKm.transform(rejectNull);

export const joinLines = (lines: string[]) => lines.join("\n");
