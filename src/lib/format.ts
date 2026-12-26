const LOCALE = "tr-TR";
/** Keeps the unit on the same line as the number. */
const NBSP = "\u00a0";

const currency = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const integer = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 0 });
const fullDate = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const monthDate = new Intl.DateTimeFormat(LOCALE, {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatPrice(amount: number): string {
  return `${currency.format(amount)}${NBSP}TL`;
}

export function formatRoundPrice(amount: number): string {
  return `${integer.format(amount)}${NBSP}TL`;
}

export function formatKm(km: number): string {
  return `${integer.format(km)}${NBSP}km`;
}

/** Accepts a full date (2025-10-04) or only a month (2025-07). */
export function formatDate(date: string): string {
  const hasDay = date.length > 7;
  return (hasDay ? fullDate : monthDate).format(new Date(date));
}
