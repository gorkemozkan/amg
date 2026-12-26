import { useLocale } from "next-intl";
import type { Localized } from "@/i18n/text";
import { cn } from "@/lib/utils";

type EnglishNameProps = { name: Localized; className?: string };

/** Shown next to the Turkish name, for finding parts and reading manuals. */
export function EnglishName({ name, className }: EnglishNameProps) {
  if (useLocale() === "en") return null;
  return (
    <span lang="en" className={cn("text-muted-foreground", className)}>
      {name.en}
    </span>
  );
}
