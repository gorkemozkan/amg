import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/routing";

/** Keeps the unit on the same line as the number. */
const NBSP = "\u00a0";

const regions: Record<Locale, string> = { en: "en-GB", tr: "tr-TR" };

export function createFormat(locale: Locale) {
  const region = regions[locale];
  const number = (options: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat(region, options);
  const date = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(region, { ...options, timeZone: "UTC" });

  const cents = { minimumFractionDigits: 2, maximumFractionDigits: 2 };
  const decimal = number({ maximumFractionDigits: 2 });
  const twoDecimals = number(cents);
  const integer = number({ maximumFractionDigits: 0 });
  const percent = number({ style: "percent", maximumFractionDigits: 0 });
  const fullDate = date({ day: "numeric", month: "long", year: "numeric" });
  const monthDate = date({ month: "long", year: "numeric" });

  const km = (value: number) => `${integer.format(value)}${NBSP}km`;

  return {
    price: (amount: number) => `${twoDecimals.format(amount)}${NBSP}TL`,
    roundPrice: (amount: number) => `${integer.format(amount)}${NBSP}TL`,
    km,
    mileage: (mileage: { km: number; approximate: boolean }) =>
      `${mileage.approximate ? "~" : ""}${km(mileage.km)}`,
    /** From 0 to 1. */
    percent: (share: number) => percent.format(share),
    twoDecimals: (value: number) => twoDecimals.format(value),
    /** For a text field, where an unknown number is empty. */
    input: (value: number | null | undefined) =>
      value === null || value === undefined ? "" : decimal.format(value),
    /** Accepts a full date (2025-10-04) or only a month (2025-07). */
    date: (value: string) =>
      (value.length > 7 ? fullDate : monthDate).format(new Date(value)),
  };
}

export type Format = ReturnType<typeof createFormat>;

const formats: Record<Locale, Format> = {
  en: createFormat("en"),
  tr: createFormat("tr"),
};

export function useFormat(): Format {
  return formats[useLocale()];
}
