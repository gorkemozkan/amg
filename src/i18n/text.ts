import { useLocale } from "next-intl";
import type { Locale } from "./routing";

/** Text that ships with the app in every language, unlike the user's records. */
export type Localized = Record<Locale, string>;

export function inLocale(text: Localized | string, locale: Locale): string {
  return typeof text === "string" ? text : text[locale];
}

/** Returns a function that picks the reader's language. */
export function useText() {
  const locale = useLocale();
  return (text: Localized | string) => inLocale(text, locale);
}
