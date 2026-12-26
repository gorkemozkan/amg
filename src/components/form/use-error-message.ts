import { useTranslations } from "next-intl";
import type { FieldError } from "react-hook-form";
import type { FormErrorKey } from "@/lib/form-fields";

/** Schemas report a message key; this turns it into the reader's language. */
export function useErrorMessage(error?: FieldError) {
  const t = useTranslations("form.errors");
  if (!error) return undefined;
  const key = error.message as FormErrorKey;
  return { message: t.has(key) ? t(key) : t("invalid") };
}
