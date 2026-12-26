import { useTranslations } from "next-intl";

export function UnavailableNote() {
  const t = useTranslations("share");
  return (
    <div className="py-24 text-center">
      <h1 className="font-semibold text-xl">{t("unavailable")}</h1>
      <p className="mt-2 text-muted-foreground">{t("unavailableHint")}</p>
    </div>
  );
}
