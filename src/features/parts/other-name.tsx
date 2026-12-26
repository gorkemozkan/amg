import { useLocale } from "next-intl";
import type { Localized } from "@/i18n/text";

/** The name in the other language, for talking to a garage or finding parts. */
export function OtherName({ name }: { name: Localized }) {
  const other = useLocale() === "tr" ? "en" : "tr";
  return <span lang={other}>{name[other]}</span>;
}
